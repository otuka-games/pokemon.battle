/* ============================================================
   AI V12 + テラスタル/ダイマックス対応（V12.1）
   「その時点で一番アドバンテージが大きい行動」を選ぶCPU
   ------------------------------------------------------------
   ・追加: 行動候補を「技 x (通常 / テラスタル / ダイマックス)」に拡張し、
          盤面シミュレーションにテラス(防御タイプ変化・STAB)と
          ダイマックス(HP2倍・3ターン・ダイ技・ダイウォール・終了時HP半減)を実装。
          使い切りの資源なので「今使う価値」と「後で使う価値」を比べて
          一番いいタイミングで発動する（確率のサイコロは使わない）
   ・追加: テラスタイプは「相手の3匹との1対1の勝敗」で一番伸びるタイプを選ぶ
   ・方針: CPUは相手のこのターンの予約(pendingTera/pendingDynamax)を見ない
   ------------------------------------------------------------
   ・選出   : 相手6匹を見て、3匹の組み合わせごとに
              「相手のどの3匹が来ても詰まない」かを評価して選ぶ
   ・技/交代: 自分の各行動 x 相手の各行動 の結果表を作り、
              最悪ケースでも崩れない手（マキシミン）を優先。
              同程度に安全なら、より有利（詰めに近い）手を選ぶ
   ai.js の後に読み込み、V11 を上書きする。失敗時は旧AIへフォールバック。
   ============================================================ */
(function () {
    "use strict";

    if (window.__AI_V12__) return;
    window.__AI_V12__ = true;

    const CFG = {
        debug: false,
        worstWeight: 0.6,        // 「最悪ケース」の重み（残りは相手の予想行動での期待値）
        switchPenalty: 0.03,     // 無駄な交代を避ける
        fpIterations: 240,       // 相手の行動予測（仮想プレイ）の反復回数
        maxFoeSwitches: 2,
        maxMySwitches: 2,
        raceTurns: 12,
        holdLambda: 0.8,         // 「後で使えるかも」の価値をどれだけ信じるか
        holdScale: 0.22,         // 1対1の勝敗差 → 盤面評価の単位への換算
        useMargin: 0.012,        // 同程度なら温存する（ムダ打ち防止）
        teraTypeNoise: 0.0,
        foeSpecialProb: 0.12,    // 相手がテラス/ダイマを「今ターンに使う」と見込む確率（使える1種類あたり）
        adapt: true,             // 相手(人間)のこれまでの行動傾向を読みに反映する
        adaptPrior: 4,           // 傾向を信じ始めるまでの「仮の観測数」。大きいほど慎重
        protectCap: 0.3,         // 相手が「まもる」を使うと見込む確率の上限（1ターン評価では守るが常に最善に見えてしまうため）
        priorMix: 0.2,           // 「普通の相手ならこうする」という事前分布を混ぜる割合
        damageBonus: 0.07        // 評価が同程度なら、与ダメージが大きい攻撃を選ぶための加点（相手の残りHPに対する割合 x この値）
    };
    const TERA_TYPES = ["ノーマル", "ほのお", "みず", "でんき", "くさ", "こおり", "かくとう", "どく", "じめん",
        "ひこう", "エスパー", "むし", "いわ", "ゴースト", "ドラゴン", "あく", "はがね", "フェアリー"];

    /** index.html のクロージャ内から渡される橋渡しオブジェクト */
    const BR = function () { return window.AI_BRIDGE || {}; };

    const log = function () {
        if (CFG.debug) console.log.apply(console, ["[AI V12]"].concat([].slice.call(arguments)));
    };

    /* ---------------------------------------------------------
       基本ユーティリティ
       --------------------------------------------------------- */
    const num = (v, d) => (Number.isFinite(Number(v)) ? Number(v) : (d === undefined ? 0 : d));
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const hp = p => Math.max(0, num(p && p.currentHp, 0));
    const maxHp = p => Math.max(1, num(p && p.maxHp, 1));
    const alive = p => !!p && hp(p) > 0;
    const hpRate = p => hp(p) / maxHp(p);
    const typesOf = p => (Array.isArray(p && p.types) ? p.types : [p && p.types].filter(Boolean));

    function cm(p) {
        const c = Object.assign({}, p);
        c.statStages = Object.assign({}, (p && p.statStages) || {});
        c.item = p && p.item ? Object.assign({}, p.item) : (p ? p.item : null);
        return c;
    }

    function stageMult(n) {
        n = clamp(num(n), -6, 6);
        return n >= 0 ? (2 + n) / 2 : 2 / (2 - n);
    }

    function itemName(p) {
        return p && p.item && !p.item.used ? p.item.name : "";
    }

    // 登場して最初の技のときだけ成功する技（2ターン目以降は必ず失敗する）
    const FIRST_TURN_ONLY = new Set(["ねこだまし", "であいがしら"]);
    function usableMoves(p) {
        const ms = Array.isArray(p && p.moves) ? p.moves : [];
        const first = !p || p.firstMovePending !== false;
        return ms.filter(m => m && (m.currentPp === undefined ? num(m.pp, 1) > 0 : num(m.currentPp) > 0) &&
            (first || !FIRST_TURN_ONLY.has(m.name)));
    }

    function choiceLocked(p) {
        try {
            const br = BR();
            if (br.hasChoiceItem && br.hasChoiceItem(p) && p.choiceLockedMove) {
                return p.choiceLockedMove;
            }
        } catch (e) { /* ignore */ }
        return null;
    }

    function speedOf(p) {
        try {
            const br = BR();
            if (br.getPokemonSpeed) {
                const v = br.getPokemonSpeed(p);
                if (Number.isFinite(v)) return v;
            }
        } catch (e) { /* ignore */ }
        let s = num(p.speed, 50) * stageMult((p.statStages || {}).speed || 0);
        if (p.status === "paralyze") s *= 0.5;
        if (itemName(p) === "こだわりスカーフ") s *= 1.5;
        return s;
    }

    /* ---------------------------------------------------------
       テラスタル / ダイマックス（シミュレーション用）
       --------------------------------------------------------- */
    function rules() {
        try {
            const br = BR();
            if (br.rules) return br.rules() || { tera: false, dynamax: false };
        } catch (e) { /* ignore */ }
        return { tera: false, dynamax: false };
    }

    function canTera(p) {
        return !!p && rules().tera && !!p.teraType && !p.teraUsed && !p.teraActive;
    }

    function canDynamax(p) {
        return !!p && rules().dynamax && !!BR().makeDynamaxMove && !p.dynamaxUsed && !p.dynamaxActive && !p.isRampaging;
    }

    /** テラスタル: 防御タイプはテラスタイプ単独。元タイプはSTAB用に残る（ゲーム本体と同じ） */
    function applyTera(p) {
        if (!Array.isArray(p.originalTypes) || !p.originalTypes.length) p.originalTypes = typesOf(p).slice();
        p.teraActive = true;
        p.teraUsed = true;
        p.types = [p.teraType];
        return p;
    }

    /** ダイマックス: HP2倍・3ターン */
    function applyDynamax(p) {
        const base = maxHp(p);
        p.dynamaxActive = true;
        p.dynamaxUsed = true;
        p.dynamaxTurns = 3;
        p.originalMaxHp = base;
        p.maxHp = base * 2;
        p.currentHp = Math.min(p.maxHp, hp(p) * 2);
        return p;
    }

    function revertDynamax(p) {
        if (!p || !p.dynamaxActive) return p;
        const base = num(p.originalMaxHp, 0) > 0 ? num(p.originalMaxHp) : Math.floor(maxHp(p) / 2);
        p.dynamaxActive = false;
        p.dynamaxTurns = 0;
        p.maxHp = base;
        p.currentHp = hp(p) <= 0 ? 0 : Math.min(base, Math.ceil(hp(p) / 2));
        return p;
    }

    function tickDynamax(p) {
        if (!p || !p.dynamaxActive || !alive(p)) return;
        p.dynamaxTurns = num(p.dynamaxTurns, 0) - 1;
        if (p.dynamaxTurns <= 0) revertDynamax(p);
    }

    /** ダイマックス中の技（通常技→ダイ技、変化技→ダイウォール）。取得できなければ null */
    function toMaxMove(dynP, move) {
        try {
            const c = BR().makeDynamaxMove(dynP, move);
            return c && c !== move ? c : null;
        } catch (e) { return null; }
    }

    /** 今ターンに実際に使う技の一覧（ダイマックス中なら変換後） [{move, base}] */
    function simMoves(p) {
        const ms = usableMoves(p);
        if (!(p && p.dynamaxActive && BR().makeDynamaxMove)) return ms.map(m => ({ move: m, base: m }));
        const out = [];
        let guard = false;
        ms.forEach(m => {
            const c = toMaxMove(p, m);
            if (!c) { out.push({ move: m, base: m }); return; }
            if (c.isMaxGuard) { if (guard) return; guard = true; }
            out.push({ move: c, base: m });
        });
        return out;
    }

    function teraAttackTypes(a) {
        const orig = Array.isArray(a.originalTypes) ? a.originalTypes : [];
        return orig.indexOf(a.teraType) >= 0 ? orig.slice() : orig.concat([a.teraType]);
    }

    function rawDamage(move, a, d) {
        try {
            let atk = a;
            let fix = 1;
            if (a && a.teraActive && a.teraType) {
                // ゲーム本体のAIダメージ予測はテラスタルのSTABを知らないので、ここで補正する
                atk = Object.assign({}, a, { types: teraAttackTypes(a) });
                const orig = Array.isArray(a.originalTypes) ? a.originalTypes : [];
                const mt = [].concat(move && move.type);
                if (a.ability !== "てきおうりょく" && mt.indexOf(a.teraType) >= 0 && orig.indexOf(a.teraType) >= 0) fix = 2 / 1.5;
            }
            return Math.max(0, num(BR().getAIDamage(move, atk, d), 0)) * fix;
        } catch (e) {
            return 0;
        }
    }

    function accuracyOf(move) {
        try {
            if (BR().getAIAccuracy) return clamp(num(BR().getAIAccuracy(move), 1), 0, 1);
        } catch (e) { /* ignore */ }
        const a = move && move.accuracy;
        return a === undefined || a === null || a >= 101 ? 1 : clamp(a / 100, 0, 1);
    }

    function typeEff(moveType, defTypes) {
        try {
            if (BR().calculateTypeEffectiveness) {
                return num(BR().calculateTypeEffectiveness(moveType, defTypes), 1);
            }
        } catch (e) { /* ignore */ }
        return 1;
    }

    /* ---------------------------------------------------------
       技の分類
       --------------------------------------------------------- */
    const RECOVER = new Set(["じこさいせい", "はねやすめ", "なまける", "ミルクのみ", "タマゴうみ",
        "あさのひざし", "こうごうせい", "つきのひかり", "すなあつめ", "かいふくしれい", "ヒールウェーブ"]);
    const SETUP = {
        "つるぎのまい": { attack: 2 },
        "りゅうのまい": { attack: 1, speed: 1 },
        "わるだくみ": { spAttack: 2 },
        "めいそう": { spAttack: 1, spDefense: 1 },
        "ちょうのまい": { spAttack: 1, spDefense: 1, speed: 1 },
        "からをやぶる": { attack: 2, spAttack: 2, speed: 2, defense: -1, spDefense: -1 },
        "ビルドアップ": { attack: 1, defense: 1 },
        "コスモパワー": { defense: 1, spDefense: 1 },
        "てっぺき": { defense: 2 },
        "こうそくいどう": { speed: 2 },
        "ロックカット": { speed: 2 },
        "ドわすれ": { spDefense: 2 },
        "ふるいたてる": { attack: 1, spAttack: 1 },
        "とぐろをまく": { attack: 1, defense: 1 },
        "かたくなる": { defense: 1 },
        "まるくなる": { defense: 1 },
        "ほおばる": { defense: 2 }
    };
    const INFLICT = {
        "でんじは": { status: "paralyze", immuneTypes: ["でんき", "じめん"] },
        "しびれごな": { status: "paralyze", immuneTypes: ["でんき", "くさ"] },
        "おにび": { status: "burn", immuneTypes: ["ほのお"] },
        "どくどく": { status: "toxic", immuneTypes: ["どく", "はがね"] },
        "どくのこな": { status: "poison", immuneTypes: ["どく", "はがね", "くさ"] },
        "ねむりごな": { status: "sleep", immuneTypes: ["くさ"] },
        "キノコのほうし": { status: "sleep", immuneTypes: ["くさ"] },
        "さいみんじゅつ": { status: "sleep", immuneTypes: [] },
        "うたう": { status: "sleep", immuneTypes: [] },
        "あくまのキッス": { status: "sleep", immuneTypes: [] },
        "ダークホール": { status: "sleep", immuneTypes: [] }
    };
    const STATUS_BLOCK_ABILITY = {
        paralyze: ["じゅうなん", "マジックミラー"],
        burn: ["みずのベール", "マジックミラー"],
        toxic: ["めんえき", "マジックミラー"],
        poison: ["めんえき", "マジックミラー"],
        sleep: ["ふみん", "やるき", "マジックミラー"]
    };
    const HAZARD = new Set(["ステルスロック", "まきびし"]);
    const PROTECT = new Set(["まもる", "みきり", "キングシールド", "ブロッキング", "トーチカ", "ニードルガード"]);
    const SELF_KO = new Set(["だいばくはつ", "じばく", "ミストバースト", "いのちがけ"]);
    const PIVOT = new Set(["とんぼがえり", "ボルトチェンジ", "クイックターン", "フリップターン"]);
    const RECOIL_THIRD = new Set(["ブレイブバード", "フレアドライブ", "ウッドハンマー", "すてみタックル",
        "ボルテッカー", "ワイルドボルト", "ウェーブタックル"]);
    const DRAIN_RE = /ドレイン|すいとる|パラボラチャージ|ギガドレイン/;

    function isDamaging(m) {
        return !!m && m.category !== "status" && num(m.power, 0) > 0;
    }

    function movePriority(m) {
        if (!m) return 0;
        if (PROTECT.has(m.name)) return 4;
        return num(m.priority, 0);
    }

    function inflictValid(move, foe, foeTeam) {
        const spec = INFLICT[move.name];
        if (!spec) return false;
        if (foe.status && foe.status !== "none") return false;
        if (foe.hasSubstitute) return false;
        if (typesOf(foe).some(t => spec.immuneTypes.indexOf(t) >= 0)) return false;
        const blockers = STATUS_BLOCK_ABILITY[spec.status] || [];
        if (blockers.indexOf(foe.ability) >= 0) return false;
        if (spec.status === "sleep" && Array.isArray(foeTeam) && foeTeam.some(p => alive(p) && p.status === "sleep")) return false;
        return true;
    }

    /** 行動としての意味がある技か（未知の変化技は「何もしない」扱い） */
    function classify(move) {
        if (isDamaging(move)) return "attack";
        const n = move.name;
        if (RECOVER.has(n) || n === "ねむる") return "recover";
        if (SETUP[n]) return "setup";
        if (INFLICT[n]) return "inflict";
        if (HAZARD.has(n)) return "hazard";
        if (PROTECT.has(n)) return "protect";
        return "other";
    }

    /* ---------------------------------------------------------
       1対1の勝負予測（race）
       ---------------------------------------------------------
       a と b が互いに最大打点の技を撃ち合った場合の結末。
       {aWins: true/false/null(決着つかず), aLeft, bLeft(残HP割合)}
       --------------------------------------------------------- */
    function attackSet(a, b, later) {
        const lock = choiceLocked(a);
        const out = [];
        simMoves(a).forEach(sm => {
            const m = sm.move;
            if (!isDamaging(m) || SELF_KO.has(m.name)) return;
            if (later && FIRST_TURN_ONLY.has(sm.base.name)) return;   // 2ターン目以降は使えない
            if (lock && sm.base.name !== lock) return;
            let d = rawDamage(m, a, b);
            if (d <= 0) return;
            let acc = accuracyOf(m);
            if (m.name === "ふいうち") acc *= 0.7;
            out.push({ d: d, acc: acc, prio: movePriority(m) });
        });
        return out;
    }

    function pickAttack(set, targetHp) {
        let best = null;
        for (let i = 0; i < set.length; i++) {
            const s = set[i];
            if (s.prio > 0 && s.d >= targetHp) return s;
            if (!best || s.d * s.acc > best.d * best.acc) best = s;
        }
        return best;
    }

    function statusMult(p) {
        if (p.status === "sleep") return 0.35;
        if (p.status === "freeze") return 0.3;
        if (p.status === "paralyze") return 0.75;
        if (p.isConfused) return 0.67;
        return 1;
    }

    function chipPerTurn(p) {
        const mh = maxHp(p);
        let c = 0;
        if (p.status === "burn") c += mh / 16;
        else if (p.status === "poison") c += mh / 8;
        else if (p.status === "toxic") c += mh * clamp(num(p.toxicCounter, 1) + 1, 1, 8) / 16;
        const it = itemName(p);
        if (it === "たべのこし") c -= mh / 16;
        if (it === "くろいヘドロ") c += typesOf(p).indexOf("どく") >= 0 ? -mh / 16 : mh / 8;
        if (it === "いのちのたま") c += 0; // 反動は攻撃時のみ。ここでは無視
        return c;
    }

    function canOutheal(p, incomingPerTurn) {
        return usableMoves(p).some(m => RECOVER.has(m.name)) && incomingPerTurn < maxHp(p) * 0.42;
    }

    function race(a, b) {
        let sa = attackSet(a, b);
        let sb = attackSet(b, a);
        let ah = hp(a), bh = hp(b);
        let am = maxHp(a), bm = maxHp(b);
        const ma = statusMult(a), mb = statusMult(b);
        let ca = chipPerTurn(a), cb = chipPerTurn(b);
        // ダイマックスの残りターン（0なら通常）。切れた時にHPが半分に戻る
        let aDr = a.dynamaxActive ? Math.max(1, num(a.dynamaxTurns, 1)) : 0;
        let bDr = b.dynamaxActive ? Math.max(1, num(b.dynamaxTurns, 1)) : 0;

        const bestA0 = pickAttack(sa, bh), bestB0 = pickAttack(sb, ah);
        const dpA = bestA0 ? bestA0.d * bestA0.acc * ma : 0;
        const dpB = bestB0 ? bestB0.d * bestB0.acc * mb : 0;
        let healA = !a.dynamaxActive && canOutheal(a, dpB);
        let healB = !b.dynamaxActive && canOutheal(b, dpA);

        const out = function (aWins, aL, bL) {
            return { aWins: aWins, aLeft: aL, bLeft: bL, aDyna: aDr, bDyna: bDr };
        };

        if (!bestA0 && !bestB0 && ca <= 0 && cb <= 0) {
            return out(null, ah / am, bh / bm);
        }

        const sA = speedOf(a), sB = speedOf(b);

        let later = false;   // 1ターン目が終わったら true（最初のターン限定の技を外す）
        const revertA = function () {
            const r = cm(a); r.currentHp = ah; r.maxHp = am; revertDynamax(r);
            ah = hp(r); am = maxHp(r);
            sa = attackSet(r, b, later); ca = chipPerTurn(r);
            const d = pickAttack(sb, ah);
            healA = canOutheal(r, d ? d.d * d.acc * mb : 0);
        };
        const revertB = function () {
            const r = cm(b); r.currentHp = bh; r.maxHp = bm; revertDynamax(r);
            bh = hp(r); bm = maxHp(r);
            sb = attackSet(r, a, later); cb = chipPerTurn(r);
            const d = pickAttack(sa, bh);
            healB = canOutheal(r, d ? d.d * d.acc * ma : 0);
        };

        for (let t = 0; t < CFG.raceTurns; t++) {
            const pa = pickAttack(sa, bh), pb = pickAttack(sb, ah);
            let aFirst;
            const prA = pa ? pa.prio : 0, prB = pb ? pb.prio : 0;
            if (prA !== prB) aFirst = prA > prB;
            else aFirst = sA === sB ? true : sA > sB;

            const actA = function () {
                if (healA && ah < am * 0.5) { ah = Math.min(am, ah + am * 0.5); return; }
                if (pa) bh -= pa.d * pa.acc * ma;
            };
            const actB = function () {
                if (healB && bh < bm * 0.5) { bh = Math.min(bm, bh + bm * 0.5); return; }
                if (pb) ah -= pb.d * pb.acc * mb;
            };

            if (aFirst) {
                actA();
                if (bh <= 0) return out(true, clamp(ah / am, 0, 1), 0);
                actB();
            } else {
                actB();
                if (ah <= 0) return out(false, 0, clamp(bh / bm, 0, 1));
                actA();
            }
            if (ah <= 0 && bh <= 0) return out(aFirst, aFirst ? 0.05 : 0, aFirst ? 0 : 0.05);
            if (bh <= 0) return out(true, clamp(ah / am, 0, 1), 0);
            if (ah <= 0) return out(false, 0, clamp(bh / bm, 0, 1));

            ah = Math.min(am, ah - ca);
            bh = Math.min(bm, bh - cb);
            if (ah <= 0 && bh <= 0) return out(aFirst, 0, 0);
            if (bh <= 0) return out(true, clamp(ah / am, 0, 1), 0);
            if (ah <= 0) return out(false, 0, clamp(bh / bm, 0, 1));

            if (aDr > 0 && --aDr === 0) revertA();
            if (bDr > 0 && --bDr === 0) revertB();
            if (!later) {
                later = true;
                sa = attackSet(a, b, true);
                sb = attackSet(b, a, true);
                // ダイマックスが切れて作り直した場合も later を反映済み（revert側で再生成）
            }
        }
        return out(null, clamp(ah / am, 0, 1), clamp(bh / bm, 0, 1));
    }

    /** 勝った側は残りHPを引き継いで次の相手と戦う（見ている先の長さを揃えるための予測） */
    function withHpFrac(p, frac, dyna) {
        const c = cm(p);
        if (c.dynamaxActive) {
            if (num(dyna, 0) > 0) c.dynamaxTurns = num(dyna);
            else revertDynamax(c);                       // 勝負の途中でダイマックスが切れている
        }
        c.currentHp = Math.max(1, Math.round(clamp(frac, 0, 1) * maxHp(c)));
        return c;
    }

    /** 盤面評価: 自分(CPU)視点で -1 .. +1
        決着がつくまで「1対1の勝者が残りHPのまま次の相手と戦う」を繰り返して予測する */
    function positionValue(me, foe, benchMe, benchFoe) {
        const w = p => 0.5 + 0.5 * hpRate(p);
        let a = me, b = foe;
        let bm = benchMe.slice(), bf = benchFoe.slice();
        let aAlive = true, bAlive = true;

        for (let step = 0; step < 8; step++) {
            const R = race(a, b);
            if (R.aWins === null) break;                       // 決着つかず（受け合い）
            if (R.aWins) {
                a = withHpFrac(a, R.aLeft, R.aDyna);
                bAlive = false;
                if (!bf.length) break;
                const nb = bestBench(bf, a, "foe");              // 相手は一番有利な控えを出す
                if (!nb) { bf = []; break; }
                bf = bf.filter(o => o !== nb);
                b = enterMon(nb.p, "foe", a);
                if (!alive(b)) { b = null; break; }
                bAlive = true;
            } else {
                b = withHpFrac(b, R.bLeft, R.bDyna);
                aAlive = false;
                if (!bm.length) break;
                const nb = bestBench(bm, b, "me");
                if (!nb) { bm = []; break; }
                bm = bm.filter(o => o !== nb);
                a = enterMon(nb.p, "me", b);
                if (!alive(a)) { a = null; break; }
                aAlive = true;
            }
        }

        let mine = 0, theirs = 0;
        bm.forEach(o => { mine += w(o.p || o); });
        bf.forEach(o => { theirs += w(o.p || o); });
        if (a && aAlive) mine += w(a);
        if (b && bAlive) theirs += w(b);
        const rollout = mine - theirs;
        const cur = (benchMe.reduce((s2, o) => s2 + w(o.p || o), 0) + w(me)) -
            (benchFoe.reduce((s2, o) => s2 + w(o.p || o), 0) + w(foe));
        return clamp((0.85 * rollout + 0.15 * cur) / 3, -1, 1);
    }

    /* ---------------------------------------------------------
       盤面・登場処理
       --------------------------------------------------------- */
    function hazardOn(side) {
        try {
            const h = BR().hazards();
            if (side === "me") return { rocks: !!h.opponentStealthRock, spikes: num(h.opponentSpikes, 0) };
            return { rocks: !!h.playerStealthRock, spikes: num(h.playerSpikes, 0) };
        } catch (e) {
            return { rocks: false, spikes: 0 };
        }
    }

    function enterMon(orig, side, other) {
        const c = cm(orig);
        c.statStages = { attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0 };
        c.firstMovePending = true;                              // 場に出た直後は「最初の技」
        const hz = hazardOn(side);
        if (itemName(c) !== "あつぞこブーツ") {
            let loss = 0;
            if (hz.rocks) loss += Math.floor(maxHp(c) * typeEff("いわ", typesOf(c)) / 8);
            const grounded = typesOf(c).indexOf("ひこう") < 0 && c.ability !== "ふゆう" && itemName(c) !== "ふうせん";
            if (hz.spikes > 0 && grounded) loss += Math.floor(maxHp(c) / ([8, 6, 4][Math.min(hz.spikes, 3) - 1]));
            if (loss > 0) c.currentHp = Math.max(0, hp(c) - loss);
        }
        if (c.ability === "いかく" && other && other.statStages && alive(c)) {
            other.statStages.attack = clamp(num(other.statStages.attack) - 1, -6, 6);
        }
        return c;
    }

    function makeState() {
        const gs = window.GAME_STATE;
        const myTeam = gs.getOpponentTeam();
        const foeTeam = gs.getPlayerTeam();
        const mi = gs.getOpponentActiveIndex();
        const fi = gs.getPlayerActiveIndex();
        const meObj = myTeam[mi], foeObj = foeTeam[fi];
        const meC = cm(meObj), foeC = cm(foeObj);
        [meC, foeC].forEach(c => { c.pendingTera = false; c.pendingDynamax = false; c.pendingMega = false; c.selectedMove = null; });
        observeFoe();
        return {
            me: meC, foe: foeC,
            meIdx: mi, foeIdx: fi,
            myTeam: myTeam, foeTeam: foeTeam,
            myBench: myTeam.map((p, i) => ({ p: p, i: i })).filter(o => o.i !== mi && alive(o.p)),
            foeBench: foeTeam.map((p, i) => ({ p: p, i: i })).filter(o => o.i !== fi && alive(o.p))
        };
    }

    /** 控えの中で、foe相手に一番有利な1匹 */
    function bestBench(bench, foe, side) {
        let best = null, bestScore = -Infinity;
        bench.forEach(o => {
            const c = enterMon(o.p, side, foe);
            if (!alive(c)) return;
            const R = race(c, foe);
            let s = R.aWins === true ? 1 + R.aLeft : (R.aWins === false ? -1 - R.bLeft : 0);
            s += hpRate(c) * 0.3;
            if (s > bestScore) { bestScore = s; best = o; }
        });
        return best;
    }

    /* ---------------------------------------------------------
       1ターンの解決（決定的な1パターン）
       --------------------------------------------------------- */
    /** ダイマックス技の追加効果のうち能力変化のもの（天候・フィールドは未対応） */
    const MAX_EFFECT = {
        "ノーマル": ["foe", "speed", -1], "かくとう": ["self", "attack", 1], "どく": ["self", "spAttack", 1],
        "じめん": ["self", "spDefense", 1], "ひこう": ["self", "speed", 1], "はがね": ["self", "defense", 1],
        "むし": ["foe", "spAttack", -1], "ゴースト": ["foe", "defense", -1], "ドラゴン": ["foe", "attack", -1],
        "あく": ["foe", "spDefense", -1]
    };

    function applyMaxEffect(move, att, def) {
        const e = MAX_EFFECT[[].concat(move.type)[0]];
        if (!e) return;
        const t = e[0] === "self" ? att : def;
        if (!t || !t.statStages || !alive(t)) return;
        t.statStages[e[1]] = clamp(num(t.statStages[e[1]]) + e[2], -6, 6);
    }

    function execMove(att, def, move, side, hit, ctx, bench, S) {
        if (!alive(att) || !move) return;
        att.firstMovePending = false;                           // 以降は ねこだまし・であいがしら が使えない
        const other = side === "me" ? "foe" : "me";
        const kind = classify(move);

        if (kind === "protect") return;                       // ctx.protect は事前設定済み
        if (kind === "recover") {
            if (move.name === "ねむる") { att.currentHp = maxHp(att); att.status = "sleep"; }
            else att.currentHp = Math.min(maxHp(att), hp(att) + Math.floor(maxHp(att) / 2));
            return;
        }
        if (kind === "setup") {
            const st = SETUP[move.name];
            Object.keys(st).forEach(k => { att.statStages[k] = clamp(num(att.statStages[k]) + st[k], -6, 6); });
            return;
        }
        if (kind === "inflict") {
            if (!hit || ctx.protect[other]) return;
            if (inflictValid(move, def, side === "me" ? S.foeTeam : S.myTeam)) {
                const spec = INFLICT[move.name];
                def.status = spec.status;
                if (spec.status === "toxic") def.toxicCounter = 1;
            }
            return;
        }
        if (kind !== "attack") return;

        if (!hit || ctx.protect[other]) {
            if (SELF_KO.has(move.name)) att.currentHp = 0;
            return;
        }
        if (move.name === "ふいうち" && !ctx.attacking[other]) return;

        let d = rawDamage(move, att, def);
        if (side === "foe") d *= 1.04;                        // 相手の乱数は少し高めに見積もる
        d = Math.floor(d);
        if (d > 0 && hp(def) === maxHp(def) && itemName(def) === "きあいのタスキ") d = Math.min(d, hp(def) - 1);
        d = Math.min(d, hp(def));
        def.currentHp = hp(def) - d;

        if (itemName(att) === "いのちのたま" && d > 0) att.currentHp = Math.max(0, hp(att) - Math.floor(maxHp(att) / 10));
        if (RECOIL_THIRD.has(move.name)) att.currentHp = Math.max(0, hp(att) - Math.floor(d / 3));
        if (DRAIN_RE.test(move.name)) att.currentHp = Math.min(maxHp(att), hp(att) + Math.floor(d / 2));
        if (SELF_KO.has(move.name)) att.currentHp = 0;
        if (move.self && Array.isArray(move.self.stats)) {
            move.self.stats.forEach(s => {
                if (s && s.stat) att.statStages[s.stat] = clamp(num(att.statStages[s.stat]) + num(s.stage), -6, 6);
            });
        }
        if (PIVOT.has(move.name)) ctx.pivot[side] = true;
        if (move.isDynamaxMove && d > 0) applyMaxEffect(move, att, def);
    }

    function endTurnChip(p) {
        if (!alive(p)) return;
        const c = chipPerTurn(p);
        if (c !== 0) p.currentHp = clamp(hp(p) - Math.floor(c), 0, maxHp(p));
        if (p.status === "toxic") p.toxicCounter = num(p.toxicCounter, 1) + 1;
    }

    function resolveTurn(S, a, b, meFirst, mHit, fHit) {
        let me = cm(S.me), foe = cm(S.foe);
        let benchMe = S.myBench.slice(), benchFoe = S.foeBench.slice();
        const ctx = { protect: { me: false, foe: false }, pivot: { me: false, foe: false }, attacking: { me: false, foe: false } };

        if (a.type === "switch") {
            const k = benchMe.findIndex(o => o.i === a.index);
            const o = benchMe[k];
            benchMe.splice(k, 1, { p: S.me, i: S.meIdx });
            me = enterMon(o.p, "me", foe);
        }
        if (b.type === "switch") {
            const k = benchFoe.findIndex(o => o.i === b.index);
            const o = benchFoe[k];
            benchFoe.splice(k, 1, { p: S.foe, i: S.foeIdx });
            foe = enterMon(o.p, "foe", me);
        }

        // テラスタル/ダイマックスは技の前に発動する（ダイマックス→テラスタルの順）
        if (a.type === "move" && a.special) {
            if (a.special.dyna) applyDynamax(me);
            if (a.special.tera) applyTera(me);
        }
        if (b.type === "move" && b.special) {
            if (b.special.dyna) applyDynamax(foe);
            if (b.special.tera) applyTera(foe);
        }

        const mvA = a.type === "move" ? a.move : null;
        const mvB = b.type === "move" ? b.move : null;
        ctx.attacking.me = !!mvA && isDamaging(mvA);
        ctx.attacking.foe = !!mvB && isDamaging(mvB);
        if (mvA && PROTECT.has(mvA.name)) ctx.protect.me = true;
        if (mvB && PROTECT.has(mvB.name)) ctx.protect.foe = true;

        const order = meFirst ? ["me", "foe"] : ["foe", "me"];
        order.forEach(side => {
            if (side === "me") {
                if (mvA && alive(me)) {
                    execMove(me, foe, mvA, "me", mHit, ctx, benchMe, S);
                    if (ctx.pivot.me && alive(me) && benchMe.length) {
                        const nb = bestBench(benchMe, foe, "me");
                        if (nb) {
                            const k = benchMe.findIndex(o => o.i === nb.i);
                            benchMe.splice(k, 1, { p: me, i: S.meIdx });
                            me = enterMon(nb.p, "me", foe);
                        }
                    }
                }
            } else if (mvB && alive(foe)) {
                execMove(foe, me, mvB, "foe", fHit, ctx, benchFoe, S);
                if (ctx.pivot.foe && alive(foe) && benchFoe.length) {
                    const nb = bestBench(benchFoe, me, "foe");
                    if (nb) {
                        const k = benchFoe.findIndex(o => o.i === nb.i);
                        benchFoe.splice(k, 1, { p: foe, i: S.foeIdx });
                        foe = enterMon(nb.p, "foe", me);
                    }
                }
            }
        });

        endTurnChip(me);
        endTurnChip(foe);
        tickDynamax(me);
        tickDynamax(foe);
        return finalValue(me, foe, benchMe, benchFoe);
    }

    /** 倒れた側は控えから最適な1匹を出して評価する */
    function finalValue(me, foe, benchMe, benchFoe) {
        benchMe = benchMe.filter(o => alive(o.p));
        benchFoe = benchFoe.filter(o => alive(o.p));
        if (!alive(me)) {
            if (!benchMe.length) return alive(foe) || benchFoe.length ? -1 : 0;
            const nb = bestBench(benchMe, foe, "me");
            if (!nb) return -1;
            benchMe = benchMe.filter(o => o !== nb);
            me = enterMon(nb.p, "me", foe);
        }
        if (!alive(foe)) {
            if (!benchFoe.length) return alive(me) ? 1 : 0;
            // 相手は自分に一番有利な1匹を出してくる想定
            let pick = null, worst = Infinity;
            benchFoe.forEach(o => {
                const c = enterMon(o.p, "foe", me);
                if (!alive(c)) return;
                const v = positionValue(me, c, benchMe, benchFoe.filter(x => x !== o));
                if (v < worst) { worst = v; pick = { o: o, c: c }; }
            });
            if (!pick) return 1;
            benchFoe = benchFoe.filter(x => x !== pick.o);
            foe = pick.c;
        }
        if (!alive(me)) return -1;
        return positionValue(me, foe, benchMe, benchFoe);
    }

    /* ---------------------------------------------------------
       行動の組 → 価値（命中・先攻の分岐を確率で平均）
       --------------------------------------------------------- */
    function moveAcc(act) {
        if (act.type !== "move") return 1;
        const k = classify(act.move);
        if (k === "attack" || k === "inflict") return accuracyOf(act.move);
        return 1;
    }

    function cellValue(S, a, b) {
        const pm = moveAcc(a), pf = moveAcc(b);
        let pFirst;
        if (a.type === "switch" && b.type !== "switch") pFirst = 1;
        else if (b.type === "switch" && a.type !== "switch") pFirst = 0;
        else if (a.type === "switch" && b.type === "switch") pFirst = 1;
        else {
            const pa = movePriority(a.move), pb = movePriority(b.move);
            if (pa !== pb) pFirst = pa > pb ? 1 : 0;
            else {
                const sm = speedOf(S.me), sf = speedOf(S.foe);
                pFirst = sm === sf ? 0.5 : (sm > sf ? 1 : 0);
            }
        }
        const hitsM = pm >= 0.999 ? [[true, 1]] : [[true, pm], [false, 1 - pm]];
        const hitsF = pf >= 0.999 ? [[true, 1]] : [[true, pf], [false, 1 - pf]];
        const orders = pFirst === 1 ? [[true, 1]] : (pFirst === 0 ? [[false, 1]] : [[true, 0.5], [false, 0.5]]);
        let total = 0, wsum = 0;
        hitsM.forEach(hm => hitsF.forEach(hf => orders.forEach(od => {
            const w = hm[1] * hf[1] * od[1];
            if (w <= 0) return;
            total += w * resolveTurn(S, a, b, od[0], hm[0], hf[0]);
            wsum += w;
        })));
        return wsum > 0 ? total / wsum : 0;
    }

    /* ---------------------------------------------------------
       行動候補
       --------------------------------------------------------- */
    /** 自分の技の候補。テラスタル/ダイマックスが使えるなら「技 x 発動」も候補にする */
    function myMoveActs(S) {
        const me = S.me;
        const acts = [];
        const lock = choiceLocked(me);
        const all = simMoves(me);
        let base = all.filter(sm => !lock || sm.base.name === lock);
        if (!base.length) base = all;
        const tera = canTera(me), dyna = canDynamax(me);
        base.forEach(sm => {
            // 直前に使った守る系は連続で失敗するので除外
            if (PROTECT.has(sm.move.name) && (me.protectUsed || me.lastMoveName === sm.base.name || me.lastMoveName === sm.move.name)) return;
            acts.push({ type: "move", move: sm.move, base: sm.base, special: null });
            if (tera) acts.push({ type: "move", move: sm.move, base: sm.base, special: { tera: true } });
        });
        if (dyna) {
            // ダイマックスするとこだわりの技固定は解ける。変化技はダイウォールになる
            const tmp = applyDynamax(cm(me));
            let guard = false;
            usableMoves(me).forEach(m => {
                const c = toMaxMove(tmp, m);
                if (!c) return;
                if (c.isMaxGuard) { if (guard) return; guard = true; }
                acts.push({ type: "move", move: c, base: m, special: { dyna: true } });
            });
        }
        return acts;
    }

    /** 相手が今ターンにテラスタル/ダイマックスしてくる場合の、最も痛い攻撃 */
    function foeSpecialActs(S) {
        const f = S.foe, acts = [];
        const atk = usableMoves(f).filter(m => isDamaging(m) && !SELF_KO.has(m.name));
        if (!atk.length) return acts;
        const lock = choiceLocked(f);
        const bestOf = function (p, list, conv) {
            let best = null, bv = -1;
            list.forEach(m => {
                const mv = conv ? conv(m) : m;
                if (!mv || !isDamaging(mv)) return;
                const v = rawDamage(mv, p, S.me) * accuracyOf(mv);
                if (v > bv) { bv = v; best = { move: mv, base: m }; }
            });
            return best;
        };
        if (canTera(f)) {
            const t = applyTera(cm(f));
            const b = bestOf(t, lock ? atk.filter(m => m.name === lock) : atk, null);
            if (b) acts.push({ type: "move", move: b.move, base: b.base, special: { tera: true } });
        }
        if (canDynamax(f)) {
            const d = applyDynamax(cm(f));
            const b = bestOf(d, atk, m => toMaxMove(d, m));
            if (b) acts.push({ type: "move", move: b.move, base: b.base, special: { dyna: true } });
        }
        return acts;
    }

    function myActions(S, allowSwitch) {
        const acts = myMoveActs(S);
        if (allowSwitch && S.myBench.length) {
            const scored = S.myBench.map(o => {
                const c = enterMon(o.p, "me", cm(S.foe));
                const R = alive(c) ? race(c, S.foe) : { aWins: false, bLeft: 1 };
                const s = R.aWins === true ? 1 + R.aLeft : (R.aWins === false ? -1 - R.bLeft : 0);
                return { o: o, s: s + hpRate(c) * 0.3 };
            }).sort((x, y) => y.s - x.s).slice(0, CFG.maxMySwitches);
            scored.forEach(x => acts.push({ type: "switch", index: x.o.i }));
        }
        return acts;
    }

    function foeActions(S) {
        const acts = [];
        const lock = choiceLocked(S.foe);
        let ms = simMoves(S.foe);
        if (lock) ms = ms.filter(sm => sm.base.name === lock);
        ms.forEach(sm => {
            const m = sm.move;
            const k = classify(m);
            if (k === "protect" && S.foe.protectUsed) return;          // 連続の守るは失敗するので、相手の選択肢から外す
            if (k === "attack" || k === "recover" || k === "setup" || k === "protect") acts.push({ type: "move", move: m, base: sm.base, special: null });
            else if (k === "inflict" && inflictValid(m, S.me, S.myTeam)) acts.push({ type: "move", move: m, base: sm.base, special: null });
        });
        if (!acts.length) acts.push({ type: "move", move: { name: "（なにもしない）", category: "status" }, special: null });
        foeSpecialActs(S).forEach(a => acts.push(a));

        // 相手が不利な時は交代も警戒する
        if (S.foeBench.length) {
            const R = race(S.foe, S.me);
            const pressured = R.aWins === false || hpRate(S.foe) < 0.35;
            if (pressured) {
                S.foeBench.map(o => {
                    const c = enterMon(o.p, "foe", cm(S.me));
                    const r = alive(c) ? race(c, S.me) : { aWins: false, aLeft: 0, bLeft: 1 };
                    return { o: o, s: (r.aWins === true ? 1 + r.aLeft : (r.aWins === false ? -1 - r.bLeft : 0)) };
                }).sort((x, y) => y.s - x.s).slice(0, CFG.maxFoeSwitches)
                    .forEach(x => acts.push({ type: "switch", index: x.o.i }));
            }
        }
        return acts;
    }

    /* ---------------------------------------------------------
       テラスタル/ダイマックスは1試合1回の使い切り。
       「今使う価値」が「あとで使えば得られる価値」を上回る時だけ発動する。
       あとで使う価値 = 控えを含む他の対面で、発動によって増える1対1の勝ちやすさの最大値
       --------------------------------------------------------- */
    function holdValue(S, side, kind) {
        const mineTeam = side === "me" ? S.myTeam : S.foeTeam;
        const oppTeam = side === "me" ? S.foeTeam : S.myTeam;
        const curP = side === "me" ? S.meIdx : S.foeIdx;
        const curQ = side === "me" ? S.foeIdx : S.meIdx;
        let best = 0;
        mineTeam.forEach((p, i) => {
            if (!alive(p)) return;
            if (kind === "tera" ? !canTera(p) : !canDynamax(p)) return;
            oppTeam.forEach((q, j) => {
                if (!alive(q) || (i === curP && j === curQ)) return;   // 今の対面は「今使う」側で評価済み
                const qc = cm(q);
                const pe = i === curP ? cm(p) : enterMon(p, side, qc);
                if (!alive(pe)) return;
                const base = matchup(pe, qc);
                const sp = kind === "tera" ? applyTera(cm(pe)) : applyDynamax(cm(pe));
                const g = matchup(sp, qc) - base;
                if (g > best) best = g;
            });
        });
        return CFG.holdLambda * CFG.holdScale * best;
    }

    function holdValues(S) {
        const H = { meTera: 0, meDyna: 0, foeTera: 0, foeDyna: 0 };
        if (canTera(S.me)) H.meTera = holdValue(S, "me", "tera");
        if (canDynamax(S.me)) H.meDyna = holdValue(S, "me", "dyna");
        if (canTera(S.foe)) H.foeTera = holdValue(S, "foe", "tera");
        if (canDynamax(S.foe)) H.foeDyna = holdValue(S, "foe", "dyna");
        return H;
    }

    function actLabel(S, a) {
        if (a.type !== "move") return "交代:" + (S.myTeam[a.index] || {}).name;
        const sp = a.special ? (a.special.tera ? "[テラス]" : "[ダイマ]") : "";
        return sp + (a.base ? a.base.name : a.move.name);
    }

    /* ---------------------------------------------------------
       マトリクスを解く（仮想プレイで相手の行動分布を推定）
       --------------------------------------------------------- */
    function foeDistribution(M) {
        const R = M.length, C = M[0].length;
        const rowCnt = new Array(R).fill(0), colCnt = new Array(C).fill(0);
        const rowSum = new Array(R).fill(0), colSum = new Array(C).fill(0); // 各行/列の累積（相手の戦略/自分の戦略に対する）
        let r = 0, c = 0;
        for (let t = 1; t <= CFG.fpIterations; t++) {
            rowCnt[r]++; colCnt[c]++;
            for (let i = 0; i < R; i++) rowSum[i] += M[i][c];   // 相手が c を選んだ時の各行の価値
            for (let j = 0; j < C; j++) colSum[j] += M[r][j];   // 自分が r を選んだ時の各列の価値
            let br = 0, bv = -Infinity;
            for (let i = 0; i < R; i++) if (rowSum[i] > bv) { bv = rowSum[i]; br = i; }
            let bc = 0, cv = Infinity;
            for (let j = 0; j < C; j++) if (colSum[j] < cv) { cv = colSum[j]; bc = j; }
            r = br; c = bc;
        }
        const total = colCnt.reduce((s, x) => s + x, 0) || 1;
        return colCnt.map(x => x / total);
    }

    function solve(S, allowSwitch, diff) {
        const mine = myActions(S, allowSwitch);
        const allFoes = foeActions(S);
        // 相手のテラス/ダイマは「毎ターン確実に来る最悪ケース」にはせず、確率つきの可能性として別枠で扱う
        const foes = allFoes.filter(b => !b.special);
        const spFoes = allFoes.filter(b => b.special);
        if (!mine.length) return null;

        const H = holdValues(S);
        const myAdj = a => a.special ? (a.special.tera ? H.meTera : 0) + (a.special.dyna ? H.meDyna : 0) : 0;
        const M = mine.map(a => foes.map(b => cellValue(S, a, b) - myAdj(a)));   // 使い切りの資源を今使うなら、あとで使う価値を差し引く
        const pSp = Math.min(0.3, CFG.foeSpecialProb * spFoes.length);
        const q = adaptQ(regularizeQ(foeDistribution(M), foes, S), foes);
        const credible = foes.map((_, j) => j).filter(j => q[j] >= 0.05);
        const cred = credible.length ? credible : foes.map((_, j) => j);

        const worstW = diff === "hard" ? CFG.worstWeight : CFG.worstWeight - 0.1;
        const noise = diff === "hard" ? 0.004 : 0.04;

        const rows = mine.map((a, i) => {
            let worst = Infinity, exp = 0;
            cred.forEach(j => { worst = Math.min(worst, M[i][j]); });
            foes.forEach((_, j) => { exp += q[j] * M[i][j]; });
            let bonus = 0;
            if (a.type === "move") {
                const k = classify(a.move);
                if (k === "attack") {
                    // 勝敗が変わらない範囲では評価がほぼ同点になるので、与ダメージの大きい技を優先する
                    const att = a.special ? (a.special.dyna ? applyDynamax(cm(S.me)) : applyTera(cm(S.me))) : S.me;
                    const dealt = rawDamage(a.move, att, S.foe) * accuracyOf(a.move);
                    bonus += CFG.damageBonus * Math.min(1, dealt / Math.max(1, hp(S.foe)));
                } else if (k === "hazard") {
                    const hz = hazardOn("foe");
                    const already = a.move.name === "ステルスロック" ? hz.rocks : hz.spikes >= 3;
                    if (!already && S.foeBench.length) bonus += Math.min(0.1, 0.04 + 0.03 * S.foeBench.length);
                    else bonus -= 0.08;                                  // 設置済み・相手の控えなし
                } else if (k === "recover") {
                    if (hpRate(S.me) > 0.9) bonus -= 0.08;               // ほぼ満タンで回復しても意味がない
                } else if (k === "setup") {
                    const st = SETUP[a.move.name];
                    const useful = Object.keys(st).some(key => st[key] > 0 && num(S.me.statStages[key]) < 4);
                    if (!useful) bonus -= 0.08;
                } else if (k === "inflict") {
                    if (!inflictValid(a.move, S.foe, S.foeTeam)) bonus -= 0.12;   // 効かない/すでに状態異常
                } else if (k === "protect") {
                    bonus -= 0.02;
                } else if (k === "other") {
                    bonus -= 0.03;                                       // 効果を把握できていない変化技は控えめに
                }
            } else {
                bonus -= CFG.switchPenalty;
            }
            if (a.special) bonus -= CFG.useMargin;
            let score = worstW * worst + (1 - worstW) * exp + bonus;
            if (spFoes.length) {
                // 相手が今ターンにテラス/ダイマを切ってきた場合の一番痛い結果を、確率 pSp で混ぜる
                let sv = Infinity;
                spFoes.forEach(b => {
                    const v = cellValue(S, a, b) - myAdj(a) + (b.special.tera ? H.foeTera : 0) + (b.special.dyna ? H.foeDyna : 0);
                    if (v < sv) sv = v;
                });
                score = (1 - pSp) * score + pSp * (sv + bonus);
            }
            return { act: a, worst: worst, exp: exp, score: score, noisy: score + (Math.random() - 0.5) * 2 * noise };
        });
        rows.sort((x, y) => y.noisy - x.noisy);
        if (CFG.debug) {
            console.table(rows.map(r => ({
                action: actLabel(S, r.act),
                worst: r.worst.toFixed(3), expected: r.exp.toFixed(3), score: r.score.toFixed(3)
            })));
        }
        return { best: rows[0], rows: rows, foes: foes, q: q };
    }

    /* ---------------------------------------------------------
       ゲーム側へのインターフェース
       ・戻り値が null / undefined の時、ゲーム側は従来ロジックにフォールバックする
       --------------------------------------------------------- */
    function bridgeReady() {
        const br = BR();
        return !!(br.getAIDamage && br.getDifficulty && br.hazards && window.GAME_STATE);
    }

    function diffKey() {
        try { return BR().getDifficulty(); } catch (e) { return "normal"; }
    }

    function isEasy(d) { return d === "easy" || d === "かんたん" || d === "online"; }

    /* ---------------------------------------------------------
       相手(人間)の傾向の学習
       ・「交代する/守る/攻撃する/その他」の実績から、均衡計算で出した相手の行動分布を補正する
       ・観測してよいのは「1ターン前までに確定した行動」だけ。
         このターンの技は、ゲーム側が先にPPを減らしているので、PPの増減は
         1ターン遅らせて読む（今ターンの行動を覗かない）
       --------------------------------------------------------- */
    const PRIOR = { sw: 0.15, prot: 0.10, nonatk: 0.25, atk: 0.50 };
    let mem = null;
    function memReset() { mem = { turn: -1, prev1: null, prev2: null, n: 0, sw: 0, prot: 0, nonatk: 0, atk: 0 }; }
    memReset();

    function ppMap(p) {
        const o = {};
        (p && p.moves || []).forEach(m => { o[m.name] = num(m.currentPp, 0); });
        return o;
    }

    function observeFoe() {
        if (!CFG.adapt) return;
        try {
            const br = BR();
            if (!br.getTurn) return;
            const t = num(br.getTurn(), -1);
            if (t < 1 || t === mem.turn) return;
            if (t < mem.turn || t === 1) memReset();
            const gs = window.GAME_STATE;
            const idx = gs.getPlayerActiveIndex();
            const team = gs.getPlayerTeam();
            const foe = team[idx];
            const snap = { turn: t, idx: idx, pp: ppMap(foe) };
            const p1 = mem.prev1, p2 = mem.prev2;
            if (p1 && t === p1.turn + 1) {
                // 1ターン前の行動を判定
                if (idx !== p1.idx) {
                    const was = team[p1.idx];
                    if (was && hp(was) > 0) { mem.sw++; mem.n++; }        // 倒れていないのに入れ替わった = 自発的な交代
                } else if (p2 && p2.turn === p1.turn - 1 && p2.idx === p1.idx) {
                    let used = null;
                    (foe.moves || []).forEach(m => { if (num(p1.pp[m.name], 0) < num(p2.pp[m.name], 0)) used = m; });
                    if (used) {
                        mem.n++;
                        if (PROTECT.has(used.name)) mem.prot++;
                        else if (isDamaging(used)) mem.atk++;
                        else mem.nonatk++;
                    }
                }
            }
            mem.prev2 = p1; mem.prev1 = snap; mem.turn = t;
        } catch (e) { /* 観測に失敗しても判断は続ける */ }
    }

    function foeCategory(b) {
        if (b.type === "switch") return "sw";
        const k = classify(b.move);
        if (k === "protect") return "prot";
        if (k === "attack") return "atk";
        return "nonatk";
    }

    /** 均衡で出した相手の行動分布 q を整える。
     *  1ターンだけを見るモデルでは「守る」が常にノーリスクで最善に見え、q が守るに偏って
     *  こちらの全攻撃が同じ評価になり、技がランダムに選ばれてしまう。そこで
     *   (1) 守るの確率に上限をつけ、 (2) 強い攻撃ほど選ばれやすい事前分布を混ぜる。 */
    function regularizeQ(q, foes, S) {
        const n = q.length;
        if (n <= 1) return q;
        const isProt = foes.map(b => b.type === "move" && classify(b.move) === "protect");
        let pm = 0;
        q.forEach((v, j) => { if (isProt[j]) pm += v; });
        let q1 = q.slice();
        if (pm > CFG.protectCap && pm > 0) {
            const k = CFG.protectCap / pm;
            const rest = pm < 0.999 ? (1 - CFG.protectCap) / (1 - pm) : 0;
            q1 = q.map((v, j) => isProt[j] ? v * k : v * rest);
            const sum = q1.reduce((a, b) => a + b, 0);
            if (sum <= 0) q1 = q.map((v, j) => isProt[j] ? 0 : 1);
        }
        // 事前分布: 攻撃は与ダメージが大きいほど、他は控えめ
        const dmg = foes.map(b => {
            if (b.type !== "move" || classify(b.move) !== "attack") return 0;
            return rawDamage(b.move, S.foe, S.me) * accuracyOf(b.move);
        });
        const mx = Math.max.apply(null, dmg.concat([1]));
        const prior = foes.map((b, j) => {
            if (b.type === "switch") return 0.25;
            const k = classify(b.move);
            if (k === "attack") return 1 + 2 * (dmg[j] / mx);
            if (k === "protect") return 0.2;
            return 0.4;
        });
        const ps = prior.reduce((a, b) => a + b, 0);
        const qs = q1.reduce((a, b) => a + b, 0);
        return q1.map((v, j) => (1 - CFG.priorMix) * (v / qs) + CFG.priorMix * (prior[j] / ps));
    }

    /** 均衡で出した相手の行動分布 q を、実際に見てきた傾向で補正する */
    function adaptQ(q, foes) {
        if (!CFG.adapt || !mem || mem.n < 1) return q;
        const k = CFG.adaptPrior, n = mem.n;
        const w = {};
        Object.keys(PRIOR).forEach(c => {
            w[c] = clamp(((mem[c] + k * PRIOR[c]) / (n + k)) / PRIOR[c], 0.25, 2.5);
        });
        const adj = q.map((v, j) => v * w[foeCategory(foes[j])]);
        const sum = adj.reduce((a, b) => a + b, 0);
        return sum > 0 ? adj.map(v => v / sum) : q;
    }

    let cache = { sig: "", plan: null };

    function signature() {
        const gs = window.GAME_STATE;
        const p = gs.getPlayerTeam(), o = gs.getOpponentTeam();
        const flag = x => (x.teraActive ? 1 : 0) + "" + (x.teraUsed ? 1 : 0) + (x.dynamaxActive ? 1 : 0) + (x.dynamaxUsed ? 1 : 0) + num(x.dynamaxTurns, 0);
        return [gs.getPlayerActiveIndex(), gs.getOpponentActiveIndex(),
        p.map(flag).join(","), o.map(flag).join(","),
        p.map(x => hp(x) + ":" + (x.status || "")).join(","),
        o.map(x => hp(x) + ":" + (x.status || "") + ":" + (x.choiceLockedMove || "")).join(","),
        JSON.stringify(((gs.getPlayerPokemon() || {}).statStages) || {}),
        JSON.stringify(((gs.getOpponentPokemon() || {}).statStages) || {})].join("|");
    }

    function getPlan() {
        const sig = signature();
        if (cache.sig === sig && cache.plan) return cache.plan;
        const S = makeState();
        let plan = null;
        if (alive(S.me) && alive(S.foe)) {
            const res = solve(S, true, diffKey());
            if (res) plan = { S: S, res: res, act: res.best.act };
        }
        cache = { sig: sig, plan: plan, fb: undefined };
        return plan;
    }

    /** このターンに「技を出す」場合の行動（交代が最善でも、交代できない時のために技だけで解いた結果を持つ） */
    function currentMoveAct(S, d) {
        const plan = getPlan();
        if (plan && plan.act.type === "move") return plan.act;
        if (cache.fb !== undefined) return cache.fb;
        const res = solve(S, false, d);
        cache.fb = res && res.best.act.type === "move" ? res.best.act : null;
        return cache.fb;
    }

    function apiGetMove() {
        if (!bridgeReady()) return null;
        const d = diffKey();
        if (isEasy(d)) return null;
        try {
            const cur = window.GAME_STATE.getOpponentPokemon();
            if (!cur || cur.isRampaging) return null;      // げきりん等は従来処理
            const S = makeState();
            if (!alive(S.me) || !alive(S.foe)) return null;
            // 交代しない前提で技だけを選ぶ（交代の判断は apiShouldSwitch 側）
            const act = currentMoveAct(S, d);
            if (act && act.type === "move") {
                // ダイマックス技などに変換済みの場合は、元の技を返す（変換はゲーム側が行う）
                const baseName = (act.base || act.move).name;
                const real = cur.moves.find(m => m.name === baseName);
                if (real) return real;
            }
        } catch (e) {
            console.error("[AI V12] move error", e);
        }
        return null;
    }

    /** 今ターンにテラスタル/ダイマックスするか。true/false、判断できない時は undefined（従来ロジックへ） */
    function apiSpecial(kind) {
        if (!bridgeReady()) return undefined;
        const d = diffKey();
        if (isEasy(d)) return undefined;
        try {
            const cur = window.GAME_STATE.getOpponentPokemon();
            if (!cur) return undefined;
            if (cur.isRampaging) return false;
            const S = makeState();
            if (!alive(S.me) || !alive(S.foe)) return undefined;
            const act = currentMoveAct(S, d);
            if (!act) return false;
            return !!(act.special && act.special[kind]);
        } catch (e) {
            console.error("[AI V12] special error", e);
        }
        return undefined;
    }

    function apiShouldSwitch() {
        if (!bridgeReady()) return undefined;
        if (isEasy(diffKey())) return undefined;
        try {
            const plan = getPlan();
            if (plan) return plan.act.type === "switch";
        } catch (e) {
            console.error("[AI V12] shouldSwitch error", e);
        }
        return undefined;
    }

    function apiChooseSwitch() {
        if (!bridgeReady()) return undefined;
        const d = diffKey();
        if (isEasy(d)) return undefined;
        try {
            const S = makeState();
            if (!S.myBench.length) return undefined;

            // 通常の交代判断で交代が選ばれているならその行き先
            const plan = alive(S.me) && alive(S.foe) ? getPlan() : null;
            if (plan && plan.act.type === "switch") return plan.act.index;

            // 倒れた後・強制交代など: 各候補を実際に出した盤面を解いて最良を選ぶ
            let best = null, bestV = -Infinity;
            S.myBench.forEach(o => {
                const c = enterMon(o.p, "me", cm(S.foe));
                if (!alive(c)) return;
                const S2 = Object.assign({}, S, {
                    me: c, meIdx: o.i,
                    myBench: S.myBench.filter(x => x !== o).concat(alive(S.me) ? [{ p: S.me, i: S.meIdx }] : [])
                });
                if (!alive(S2.foe)) { best = best || o; return; }
                const res = solve(S2, false, d);
                const v = res ? res.best.score : -1;
                if (v > bestV) { bestV = v; best = o; }
            });
            if (best) return best.i;
        } catch (e) {
            console.error("[AI V12] chooseSwitch error", e);
        }
        return undefined;
    }

    /* =========================================================
       選出（見せ合い後に6匹から3匹）
       ---------------------------------------------------------
       ・全員の1対1の相性表を作る
       ・相手が選びそうな3匹（20通り）ごとに、こちらの3匹の組が
         「どの相手にも答えがあるか」「役割のない1匹がいないか」を評価
       ・相手の選出は、相手側から見て強い組ほど来やすいと見て重み付け
       ========================================================= */
    function makeInstance(key, itemNameStr, custom) {
        const br = BR();
        const base = (custom && br.customOriginalPokemonBaseData[key]) || br.pokemonBaseData[key];
        if (!base) return null;
        const inst = br.createPokemonInstance(base);
        inst.item = { name: itemNameStr && itemNameStr !== "random" ? itemNameStr : "なにも持たせない", used: false };
        return inst;
    }

    function matchup(a, b) {
        const R = race(a, b);
        if (R.aWins === true) return 0.4 + 0.6 * R.aLeft;
        if (R.aWins === false) return -(0.4 + 0.6 * R.bLeft);
        return 0;
    }

    function combos3(n) {
        const out = [];
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) out.push([i, j, k]);
        return out;
    }

    function cpuChooseTeamIndicesV12(cpuKeys, playerKeys, cpuItems, diff) {
        if (!(bridgeReady() && BR().createPokemonInstance && BR().pokemonBaseData)) return null;
        const mine = cpuKeys.map((k, i) => makeInstance(k, cpuItems && cpuItems[i], true));
        const theirs = playerKeys.map(k => makeInstance(k, null, false));
        if (mine.some(x => !x) || theirs.some(x => !x)) return null;
        const N = mine.length, P = theirs.length;
        if (N < 3 || P < 1) return null;

        const M = mine.map(a => theirs.map(b => matchup(a, b)));      // 自分i vs 相手j
        const Mp = theirs.map((b, j) => mine.map((a, i) => -M[i][j])); // 相手j から見た相手 vs 自分i（対称近似）

        const myTrios = combos3(N);
        const foeTrios = P >= 3 ? combos3(P) : [theirs.map((_, j) => j)];

        // 相手が選びそうな3匹: 相手から見て、こちらの6匹に強い組ほど重い
        const foeStrength = foeTrios.map(T => {
            let s = 0;
            for (let i = 0; i < N; i++) s += Math.max.apply(null, T.map(j => Mp[j][i]));
            return s / N;
        });
        const maxS = Math.max.apply(null, foeStrength);
        const foeW = foeStrength.map(s => Math.exp((s - maxS) * 2.5));
        const wSum = foeW.reduce((a, b) => a + b, 0);

        const scored = myTrios.map(S => {
            let total = 0;
            foeTrios.forEach((T, ti) => {
                // 相手の各ポケモンに対して、こちらに「答え」がいるか
                let cover = 0, threatSum = 0, holes = 0;
                T.forEach(j => {
                    const best = Math.max.apply(null, S.map(i => M[i][j]));
                    const threat = 1 + Math.max(0, Math.max.apply(null, S.map(i => -M[i][j])));   // こちらを崩す力が強い相手ほど重視
                    cover += best * threat;
                    threatSum += threat;
                    if (best < -0.2) holes += 1;
                });
                let v = cover / threatSum;
                v -= holes * 0.35;
                // 役割のない1匹（誰にも通らない）を避ける
                const usefulness = S.map(i => T.reduce((a, j) => a + M[i][j], 0) / T.length);
                v += 0.25 * Math.min.apply(null, usefulness) + 0.2 * Math.max.apply(null, usefulness);
                total += foeW[ti] * v;
            });
            return { S: S, v: total / wSum };
        });

        const noise = diff === "hard" ? 0.02 : 0.15;
        scored.forEach(x => { x.v += (Math.random() - 0.5) * 2 * noise; });
        scored.sort((a, b) => b.v - a.v);
        if (CFG.debug) console.log("[AI V12] team preview", scored.slice(0, 5).map(x => x.S.map(i => cpuKeys[i]).join("/") + " " + x.v.toFixed(3)));
        return scored[0].S;
    }

    /* =========================================================
       テラスタイプの決定（選出後、相手の3匹が分かっている時点）
       ---------------------------------------------------------
       18タイプそれぞれについて、相手の3匹との1対1の勝敗を
       「テラスタルしなかった場合」と比べ、一番伸びるタイプを選ぶ。
         ・どれか1匹に対して決定的に有利になる（最大の伸び）
         ・全体でも崩れにくい（平均の伸び・平均の強さ）
       ========================================================= */
    function chooseTeraTypesV12(cpuKeys, cpuItems, playerKeys, playerItems, diff) {
        if (!(bridgeReady() && BR().createPokemonInstance && BR().pokemonBaseData)) return null;
        const foes = (playerKeys || []).map((k, i) => makeInstance(k, playerItems && playerItems[i], false));
        if (!foes.length || foes.some(x => !x)) return null;
        const noise = diff === "hard" ? 0 : 0.03;
        const picks = [];
        for (let idx = 0; idx < cpuKeys.length; idx++) {
            const m = makeInstance(cpuKeys[idx], cpuItems && cpuItems[idx], true);
            if (!m) return null;
            const orig = typesOf(m).slice();
            const moveTypes = new Set();
            (m.moves || []).forEach(mv => { if (isDamaging(mv)) [].concat(mv.type).forEach(t => moveTypes.add(t)); });
            const base = foes.map(f => matchup(m, f));
            let bestT = null, bestS = -Infinity;
            const table = [];
            TERA_TYPES.forEach(t => {
                const mt = cm(m);
                mt.teraType = t;
                applyTera(mt);
                const tv = foes.map(f => matchup(mt, f));
                const gains = tv.map((v, j) => v - base[j]);
                const maxG = Math.max.apply(null, gains);
                const meanG = gains.reduce((a, b) => a + b, 0) / gains.length;
                const meanV = tv.reduce((a, b) => a + b, 0) / tv.length;
                let sc = 0.5 * maxG + 0.3 * meanG + 0.2 * meanV;
                if (moveTypes.has(t)) sc += 0.04;          // そのタイプの技があればSTABが乗る
                if (orig.indexOf(t) >= 0) sc += 0.02;      // 元タイプなら火力2倍補正
                sc += (Math.random() - 0.5) * 2 * noise;
                table.push({ t: t, sc: sc });
                if (sc > bestS) { bestS = sc; bestT = t; }
            });
            if (CFG.debug) console.log("[AI V12] tera", cpuKeys[idx], table.sort((x, y) => y.sc - x.sc).slice(0, 4).map(x => x.t + ":" + x.sc.toFixed(2)).join(" "));
            picks.push(bestT || orig[0] || "ノーマル");
        }
        return picks;
    }

    window.AI_V12 = {
        ready: true,
        config: CFG,
        getMove: apiGetMove,
        shouldSwitch: apiShouldSwitch,
        chooseSwitch: apiChooseSwitch,
        chooseTeam: cpuChooseTeamIndicesV12,
        chooseTeraTypes: chooseTeraTypesV12,
        shouldTera: function () { return apiSpecial("tera"); },
        shouldDynamax: function () { return apiSpecial("dyna"); },
        version: "12.1-tera-dynamax",
        solve: function () { return solve(makeState(), true, diffKey()); },
        debugOn: function () { CFG.debug = true; },
        debugOff: function () { CFG.debug = false; }
    };

    if (window.__AI_V12_TEST__) {
        window.AI_V12._test = { attackSet: attackSet, simMoves: simMoves, pickAttack: pickAttack, speedOf: speedOf, race: race, matchup: matchup, applyTera: applyTera, applyDynamax: applyDynamax, revertDynamax: revertDynamax, tickDynamax: tickDynamax, cm: cm, holdValue: holdValue, makeState: makeState, resolveTurn: resolveTurn };
    }

    console.log("[AI V12] loaded");
})();
