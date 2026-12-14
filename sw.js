<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="google-site-verification" content="mK-xeR3niDS1hRP5NpyX07wGfYDwl9f0RLs1SubhxpQ" />
      <link rel="icon" type="image/png" href="master-ball.png">
    <title>ポケモン対戦シミュレーター｜3対3・オンライン対戦</title>
    <meta name="description" content="ポケモンを選んで3対3のバトルに挑戦！ CPU対戦やオンライン対戦を楽しもう。性格・能力ポイント・技のカスタマイズに加え、テラスタルやダイマックスにも対応した非公式ファンゲームです。">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Press+Start+2P', cursive;
            touch-action: manipulation;
        }
        .sub-marker {
        display: none;
        background: #98FB98;
        color: block;
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 4px;
        margin-top: 2px;
    }
        .nes-container {
            border: 4px solid black;
            border-radius: 8px;
            box-shadow: 0 6px 0 black;
        }
        .hp-bar-container {
            background-color: #e5e7eb;
            border: 2px solid #1f2937;
            border-radius: 8px;
            overflow: hidden;
            height: 20px;
        }
        .hp-bar {
            height: 100%;
            transition: width 1.1s ease-in-out; /* HPの減少速度を調整 */
            background-color: #22c55e;
        }
        .hp-bar.low {
            background-color: #facc15;
        }
        .hp-bar.critical {
            background-color: #ef4444;
        }
        .sprite-shake {
            animation: shake 0.5s;
        }
        @keyframes shake {
            0% { transform: translate(1px, 1px) rotate(0deg); } 10% { transform: translate(-1px, -2px) rotate(-1deg); } 20% { transform: translate(-3px, 0px) rotate(1deg); } 30% { transform: translate(3px, 2px) rotate(0deg); } 40% { transform: translate(1px, -1px) rotate(1deg); } 50% { transform: translate(-1px, 2px) rotate(-1deg); } 60% { transform: translate(-3px, 1px) rotate(0deg); } 70% { transform: translate(3px, 1px) rotate(-1deg); } 80% { transform: translate(-1px, -1px) rotate(1deg); } 90% { transform: translate(1px, 2px) rotate(0deg); } 100% { transform: translate(1px, -2px) rotate(-1deg); }
        }
        .pokemon-card, .item-card, .difficulty-card {
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .pokemon-card:hover, .item-card:hover, .difficulty-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 8px black;
        }
        .sprite-faint {
            transition: opacity 1s ease-out, transform 1s ease-out;
            opacity: 0;
            transform: translateY(50px);
        }
        #screen-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: black;
            opacity: 0;
            pointer-events: none;
            transition: opacity 1.5s ease-in;
            z-index: 20;
        }
        #screen-overlay.active {
            opacity: 1;
            pointer-events: all;
        }
        .status-badge {
            font-size: 0.6rem;
            padding: 2px 4px;
            border-radius: 4px;
            color: white;
            margin-left: 4px;
        }
        .condition-marker {
            display: inline-flex !important;
            width: auto !important;
            min-width: 0;
            height: auto !important;
            align-items: center;
            justify-content: center;
            padding: 2px 7px !important;
            border: 1px solid rgba(17,24,39,.55);
            border-radius: 5px;
            font-size: 0.62rem !important;
            font-weight: 700;
            line-height: 1.35;
            margin-left: 5px;
            box-sizing: border-box;
            white-space: nowrap;
        }
        body {
    background-image: url("sensyutu.png");
    background-size: cover;        /* 画面いっぱいに表示 */
    background-position: center;   /* 中央に配置 */
    background-repeat: no-repeat;  /* 繰り返さない */
    background-attachment: fixed;  /* スクロールしても固定 */
}
        .text-outline {
    color: white;
    text-shadow:
        1px 0 black,
       -1px 0 black,
        0 1px black,
        0 -1px black;
}
        #selection-screen,
#item-selection-screen,
#opponent-selection-screen,
#opponent-item-selection-screen,
#difficulty-selection-screen{
    background: transparent !important;
}
            /* メッセージ欄が縦に広がった分だけ、HP欄とポケモン画像も上へ移動 */
            .battle-ui-shift {
                transform: translateY(calc(-1 * var(--menu-expand-shift, 0px)));
                transition: transform 0.15s ease-out;
            }

            #battle-screen{
        background-image: url("kusa.png");
        background-size: cover;
        background-position: center;
    }
        /* 天候・フィールド演出 */
        #battle-screen { background-color: #8fbd72; transition: background-color .35s ease, background-image .35s ease; }
        #battle-screen.field-grass { background-image: linear-gradient(rgba(45,150,65,.30),rgba(45,150,65,.48)),url("kusa.png"); }
        #battle-screen.field-psyco { background-image: linear-gradient(rgba(255,105,180,.34),rgba(255,105,180,.48)),url("kusa.png"); }
        #battle-screen.field-electric { background-image: linear-gradient(rgba(255,220,35,.36),rgba(255,220,35,.50)),url("kusa.png"); }
        #battle-screen.field-misty { background-image: linear-gradient(rgba(160,95,210,.36),rgba(160,95,210,.50)),url("kusa.png"); }
        /* フィールドの色は画面全体ではなく、地面側に帯状の色として重ねる。
           ダークモード側の background-image:none にも負けないよう個別指定する。 */
        #battle-screen.field-grass,
        body.dark-mode #battle-screen.field-grass {
            background-image: linear-gradient(to top, rgba(45,150,65,.62) 0%, rgba(45,150,65,.42) 27%, transparent 58%), url("kusa.png") !important;
        }
        #battle-screen.field-psyco,
        body.dark-mode #battle-screen.field-psyco {
            background-image: linear-gradient(to top, rgba(220,75,165,.62) 0%, rgba(220,75,165,.40) 27%, transparent 58%), url("kusa.png") !important;
        }
        #battle-screen.field-electric,
        body.dark-mode #battle-screen.field-electric {
            background-image: linear-gradient(to top, rgba(225,185,35,.66) 0%, rgba(225,185,35,.42) 27%, transparent 58%), url("kusa.png") !important;
        }
        #battle-screen.field-misty,
        body.dark-mode #battle-screen.field-misty {
            background-image: linear-gradient(to top, rgba(145,105,220,.64) 0%, rgba(145,105,220,.42) 27%, transparent 58%), url("kusa.png") !important;
        }
        #battle-screen::before {
            content:""; position:absolute; inset:0; z-index:4; pointer-events:none; opacity:0;
        }
        /* 雨：青みのかかった空気＋太さの異なる斜めの雨筋 */
        #battle-screen.weather-rain::before {
            opacity: 1;
            background-color: rgba(25, 65, 105, .22);
            background-image:
                repeating-linear-gradient(108deg, transparent 0 8px, rgba(235,248,255,.92) 9px 10px, rgba(105,170,220,.72) 11px 12px, transparent 13px 25px),
                repeating-linear-gradient(108deg, transparent 0 23px, rgba(30,83,135,.72) 24px 26px, transparent 27px 48px),
                linear-gradient(180deg, rgba(35,75,115,.16), rgba(15,45,80,.28));
            background-size: 100% 125px, 100% 190px, 100% 100%;
            animation: battle-rain .34s linear infinite;
        }
        /* 砂嵐：黄土色の砂煙と横なぐりの砂粒 */
        #battle-screen.weather-sandstorm::before {
            opacity: 1;
            background-color: rgba(183, 132, 54, .30);
            background-image:
                repeating-linear-gradient(7deg, transparent 0 10px, rgba(255,224,158,.78) 11px 13px, transparent 14px 25px),
                repeating-linear-gradient(-4deg, transparent 0 21px, rgba(128,83,31,.56) 22px 25px, transparent 26px 43px),
                radial-gradient(ellipse at 50% 55%, rgba(226,178,95,.30), rgba(112,78,39,.18));
            background-size: 210px 100%, 310px 100%, 100% 100%;
            animation: battle-sand .72s linear infinite;
        }
        #battle-screen.weather-sun::before {
            opacity:.42;
            background: radial-gradient(ellipse at 78% 12%, rgba(255,245,160,.85), rgba(255,220,90,.18) 28%, transparent 65%);
        }
        #battle-screen.weather-snow::before {
            opacity:.72;
            background-image: radial-gradient(circle, rgba(255,255,255,.95) 1.5px, transparent 2px), radial-gradient(circle, rgba(255,255,255,.8) 1px, transparent 1.8px);
            background-size: 46px 52px, 71px 78px;
            animation: battle-snow 4s linear infinite;
        }
        @keyframes battle-rain {
            from { background-position: 0 -125px, 0 -190px, 0 0; }
            to { background-position: 0 0, 0 0, 0 0; }
        }
        @keyframes battle-sand {
            from { background-position: -210px 0, 310px 0, 0 0; }
            to { background-position: 0 0, 0 0, 0 0; }
        }
        @keyframes battle-snow { from { background-position: 0 -80px, 20px -110px; } to { background-position: 0 80px, 20px 110px; } }


        /* 能力ランク変化：波をポケモン画像と同じ矩形に重ねて表示 */
        .stat-stage-wave {
            position:absolute; pointer-events:none; z-index:9;
            overflow:visible; isolation:isolate;
        }
        .stat-stage-wave::before,.stat-stage-wave::after {
            content:""; position:absolute; left:50%; top:50%;
            width:100%; height:48%; box-sizing:border-box;
            border:5px solid currentColor; border-left-color:transparent;
            border-right-color:transparent; border-radius:50%;
            filter:drop-shadow(0 0 8px currentColor) drop-shadow(0 0 3px currentColor);
            opacity:0; transform:translate(-50%,-50%);
        }
        .stat-stage-wave::before { animation:stat-wave-main .8s ease-out both; }
        .stat-stage-wave::after { animation:stat-wave-secondary .8s .09s ease-out both; }
        .stat-stage-wave.up { color:#e00000; }
        .stat-stage-wave.down { color:#0057d9; }
        @keyframes stat-wave-main {
            0% { opacity:0; transform:translate(-50%,-50%) scale(.55) rotate(-8deg); }
            18% { opacity:1; }
            100% { opacity:0; transform:translate(-50%,-145%) scale(1.18) rotate(8deg); }
        }
        @keyframes stat-wave-secondary {
            0% { opacity:0; transform:translate(-50%,-50%) scale(.7) rotate(8deg); }
            20% { opacity:.85; }
            100% { opacity:0; transform:translate(-50%,-125%) scale(1.05) rotate(-8deg); }
        }
        .stat-stage-wave.down::before { animation-name:stat-wave-main-down; }
        .stat-stage-wave.down::after { animation-name:stat-wave-secondary-down; }
        @keyframes stat-wave-main-down {
            0% { opacity:0; transform:translate(-50%,-145%) scale(1.18) rotate(8deg); }
            18% { opacity:1; }
            100% { opacity:0; transform:translate(-50%,-50%) scale(.55) rotate(-8deg); }
        }
        @keyframes stat-wave-secondary-down {
            0% { opacity:0; transform:translate(-50%,-125%) scale(1.05) rotate(-8deg); }
            20% { opacity:.85; }
            100% { opacity:0; transform:translate(-50%,-50%) scale(.7) rotate(8deg); }
        }
        @media (prefers-reduced-motion:reduce) { .stat-stage-wave::before,.stat-stage-wave::after { animation-duration:.3s; } }

        /* 効果音コントロール */
        #sound-volume { accent-color: #477eaf; cursor: pointer; }
        body.dark-mode .sound-volume-label { background:#24364e !important; color:#e5edf8 !important; border-color:#526780 !important; }
        /* 変身演出はメッセージ欄を避けて画面上部～中央に表示 */
        #battle-effect-layer { position:absolute; z-index:8; pointer-events:none; overflow:visible; display:flex; align-items:center; justify-content:center; }
        .battle-transformation-flash { position:absolute; left:50%; top:50%; width:min(90%,180px); aspect-ratio:1; transform:translate(-50%,-50%); border-radius:50%; background:radial-gradient(circle,rgba(255,255,255,.96) 0%,currentColor 9%,transparent 68%); filter:drop-shadow(0 0 18px currentColor); animation:transformation-burst .95s ease-out both; }
        .battle-transformation-flash::after { content:""; position:absolute; inset:12%; border:3px solid currentColor; border-radius:50%; box-shadow:0 0 22px currentColor,inset 0 0 18px currentColor; }
        .battle-transformation-flash.mega { color:#ffe58a; }
        .battle-transformation-flash.dynamax { color:#ff9b9b; }
        .battle-transformation-flash.tera { color:#a9f4ff; }
        .battle-transformation-flash.zmove { color:#ffe99b; }
        @keyframes transformation-burst {
            0% { opacity:0; filter:brightness(2.8); transform:translate(-50%,-50%) scale(.25) rotate(-7deg); }
            22% { opacity:1; filter:brightness(1.6); transform:translate(-50%,-50%) scale(1.08) rotate(2deg); }
            48% { opacity:1; filter:brightness(1.15); transform:translate(-50%,-50%) scale(.98); }
            100% { opacity:0; filter:brightness(1); transform:translate(-50%,-50%) scale(1.16); }
        }
        #battle-effect-layer::before { content:""; position:absolute; left:50%; top:50%; width:10px; height:10px; border:3px solid rgba(255,255,255,.9); border-radius:50%; transform:translate(-50%,-50%); animation:transformation-ring .85s ease-out both; }
        @keyframes transformation-ring { 0% { opacity:.95; width:8px; height:8px; } 100% { opacity:0; width:min(100%,190px); height:min(100%,190px); } }
        @media (prefers-reduced-motion:reduce) { .battle-transformation-flash,#battle-effect-layer::before { animation-duration:.25s; } }
        body.dark-mode #sound-volume + b { color:#e5edf8; }
        body.dark-mode #opening-screen label[for="sound-volume"],
        body.dark-mode #opening-screen label:has(#sound-volume) {
            background:#24364e !important; color:#e5edf8 !important; border-color:#526780 !important;
        }

        /* ============================================================
           オープニング・対戦履歴
           ============================================================ */
        #opening-screen,
        #history-screen {
            width: 100%;
            max-width: 720px;
        }

        .opening-panel {
            background: rgba(255,255,255,0.94);
            border: 4px solid #000;
            border-radius: 10px;
            box-shadow: 0 8px 0 #000;
            padding: 28px 20px;
        }

        .opening-title {
            font-size: clamp(1.1rem, 4vw, 1.8rem);
            line-height: 1.8;
            text-align: center;
            margin-bottom: 8px;
        }

        .opening-subtitle {
            text-align: center;
            font-size: 0.65rem;
            line-height: 2;
            margin-bottom: 24px;
        }

        .opening-stats {
            border: 3px solid #111;
            border-radius: 8px;
            padding: 12px;
            margin-bottom: 18px;
            background: rgba(245,245,245,0.95);
            line-height: 2;
            font-size: 0.72rem;
            text-align: center;
        }

        .opening-button {
            width: 100%;
            border: 3px solid #111;
            border-radius: 8px;
            padding: 13px 10px;
            margin-top: 10px;
            font-weight: bold;
            box-shadow: 0 4px 0 #111;
            transition: transform .1s, box-shadow .1s;
        }

        .opening-button:active {
            transform: translateY(3px);
            box-shadow: 0 1px 0 #111;
        }



        /* バトルをする → カスタマイズ → 履歴/対人戦(横2つ) → 設定系4つ(横一列) */
        .opening-button-row {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 6px;
            margin-top: 14px;
        }
        .opening-button-row-5 {
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 6px;
            margin-top: 10px;
        }
        .opening-button-row-6 { grid-template-columns:repeat(6,minmax(0,1fr)); gap:6px; margin-top:10px; align-items:stretch; }
        .opening-button-row-6 > .opening-button { min-width:0; min-height:64px; padding:7px 3px; font-size:clamp(.46rem,.72vw,.64rem); line-height:1.45; overflow-wrap:anywhere; }
        .sound-setting-cell { min-width:0; display:flex; flex-direction:column; justify-content:center; gap:4px; }
        .sound-setting-cell .opening-button { min-height:34px; padding:4px 2px; font-size:.62rem; }
        .sound-volume-label { display:flex; align-items:center; justify-content:center; gap:3px; min-width:0; padding:4px 2px; border:1px solid #8aa4c2; border-radius:6px; background:rgba(255,255,255,.7); font-size:.52rem; white-space:nowrap; }
        .sound-volume-label input { width:42%; min-width:20px; }
        .sound-volume-label b { font-size:.52rem; }
        @media (max-width:600px) {
            .opening-button-row-6 { gap:3px; }
            .opening-button-row-6 > .opening-button { min-height:62px; font-size:.43rem; padding:5px 1px; }
            .sound-setting-cell .opening-button { font-size:.52rem; }
            .sound-volume-label,.sound-volume-label b { font-size:.43rem; }
            .sound-volume-label { gap:1px; }
        }
        .opening-button-row-5 .opening-button {
            min-width: 0;
            min-height: 64px;
            padding: 8px 3px;
            font-size: clamp(0.48rem, 0.8vw, 0.68rem);
            line-height: 1.5;
            overflow-wrap: anywhere;
            word-break: normal;
        }
        @media (max-width: 600px) {
            .opening-button-row-5 { gap: 4px; }
            .opening-button-row-5 .opening-button { font-size: 0.48rem; padding: 6px 2px; min-height: 62px; }
        }
        .opening-button-row-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
            margin-top: 10px;
        }
        .opening-button-row-2 .opening-button {
            font-size: clamp(0.88rem, 2.5vw, 1.05rem);
            line-height: 1.6;
            min-height: 52px;
            padding: 12px 8px;
            overflow-wrap: anywhere;
        }
        .opening-button-row .opening-button {
            margin-top: 0;
            padding: 10px 2px;
            font-size: 0.58rem;
            line-height: 1.5;
            word-break: break-all;
            min-height: 64px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
        }

        .copyright-disclaimer {
            margin-top: 18px;
            padding: 14px 14px 12px;
            border: 2px solid #777;
            border-radius: 8px;
            background: rgba(245,245,245,0.95);
            color: #333;
            font-size: 0.58rem;
            line-height: 1.8;
            text-align: left;
        }

        .copyright-disclaimer-title {
            margin-bottom: 7px;
            font-size: 0.72rem;
            font-weight: 900;
            text-align: center;
            color: #111;
        }

        .copyright-disclaimer p {
            margin: 4px 0;
        }

        .history-list {
            max-height: 55vh;
            overflow-y: auto;
            border: 3px solid #111;
            border-radius: 8px;
            background: rgba(255,255,255,0.96);
        }

        .history-row {
            display: grid;
            grid-template-columns: 52px minmax(0, 1fr) 105px;
            gap: 8px;
            align-items: center;
            padding: 10px;
            border-bottom: 1px solid #aaa;
            font-size: 0.65rem;
        }

        .history-result > strong {
            display: block;
            margin-bottom: 5px;
        }

        .history-teams {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            line-height: 1.6;
        }

        .history-team-label {
            display: inline-block;
            margin-bottom: 2px;
            font-weight: bold;
            text-decoration: underline;
        }

        .history-row:last-child { border-bottom: none; }
        .history-win { background: rgba(134,239,172,0.35); }
        .history-lose { background: rgba(252,165,165,0.35); }

        #online-lobby {
            position: fixed; inset: 0; z-index: 200; display: none;
            align-items: center; justify-content: center;
            background: rgba(0,0,0,.72); padding: 16px;
        }
        .online-lobby-panel {
            width: min(92vw, 520px); background: #fff; border: 4px solid #111;
            border-radius: 10px; padding: 24px; box-shadow: 0 14px 40px rgba(0,0,0,.35);
        }
        .online-code {
            font-size: clamp(1.5rem, 7vw, 2.4rem); font-weight: 900; letter-spacing: .18em;
            text-align:center; padding: 12px; background:#f3f3f3; border:2px dashed #333;
            margin: 12px 0; word-break: break-all;
        }
        .online-status { min-height: 2.8em; text-align:center; margin:12px 0; line-height:1.7; }
        .online-input { width:100%; border:2px solid #111; border-radius:6px; padding:12px; font-size:1rem; box-sizing:border-box; }
        /* スマホモード：画面中央に縦長のゲーム画面を固定し、左右を暗くする */
        body.smartphone-mode { background:#101014 !important; min-height:100dvh; align-items:flex-start !important; justify-content:center !important; overflow-x:hidden; }
        body.smartphone-mode #game-container { width:min(100vw,432px) !important; max-width:432px !important; height:100dvh; min-height:560px; padding:0 !important; margin:0 auto; box-sizing:border-box; }
        body.smartphone-mode #battle-screen { width:100% !important; height:100dvh !important; min-height:560px; max-height:100dvh; aspect-ratio:auto !important; border-radius:0; overflow:hidden; padding:8px !important; box-sizing:border-box; }
        body.smartphone-mode #opponent-area { top:2% !important; right:2% !important; width:48% !important; max-width:none !important; }
        body.smartphone-mode #opponent-area > .nes-container, body.smartphone-mode #player-area > .nes-container { background:rgba(245,248,250,.82) !important; border-radius:22px; padding:12px !important; }
        body.smartphone-mode #opponent-sprite { max-width:100%; max-height:25dvh; object-fit:contain; }
        body.smartphone-mode #player-area { left:2% !important; width:49% !important; max-width:none !important; bottom:var(--smart-player-bottom, 195px) !important; }
        body.smartphone-mode #player-area > .nes-container { margin-top:0 !important; top:0 !important; }
        /* スマホではメニュー上端に合わせる bottom 計算を使うため、
           メニュー高に応じた追加 transform を重ねてHP欄が離れるのを防ぐ */
        body.smartphone-mode #player-area.battle-ui-shift { transform:none !important; }
        body.smartphone-mode #player-sprite { max-width:100%; max-height:clamp(90px, 19dvh, 180px); object-fit:contain; }
        body.smartphone-mode #menu { bottom:1% !important; left:2% !important; right:2% !important; width:96% !important; height:clamp(150px, 25dvh, 220px) !important; min-height:150px !important; max-height:42dvh !important; margin:0 !important; padding:6px !important; border:6px solid #000 !important; border-radius:22px; grid-template-columns:34% minmax(0,1fr) !important; gap:5px !important; font-size:12px !important; box-sizing:border-box; align-items:stretch; }
        body.smartphone-mode #message-log { min-width:0; min-height:0; height:100% !important; align-self:stretch; padding:4px !important; border:5px solid #111 !important; border-radius:20px; overflow-wrap:anywhere; box-sizing:border-box; }
        body.smartphone-mode #message-text { font-size:clamp(9px,2.6vw,13px); line-height:1.4; }
        @media (max-height: 620px) {
            body.smartphone-mode #menu { height:clamp(138px, 27dvh, 175px) !important; min-height:138px !important; }
        }
        body.smartphone-mode #battle-menu, body.smartphone-mode #moves-container { min-width:0; min-height:0; width:100%; gap:4px !important; align-content:stretch; align-self:stretch; }
        body.smartphone-mode #moves-container { grid-template-columns:repeat(2,minmax(0,1fr)) !important; grid-auto-rows:minmax(24px,auto); overflow:visible; }
        body.smartphone-mode #battle-menu button, body.smartphone-mode #moves-container button { min-width:0; min-height:clamp(24px,4.5dvh,42px) !important; height:auto; max-height:none; padding:3px 2px !important; font-size:clamp(9px,2.5vw,12px) !important; line-height:1.2; overflow-wrap:anywhere; word-break:break-word; }
        body.smartphone-mode #moves-container button { display:flex; align-items:center; justify-content:center; text-align:center; }
        body.smartphone-mode #menu:has(#moves-container:not(.hidden)) { max-height:42dvh !important; }
        @media (max-height: 720px) {
            body.smartphone-mode #menu { max-height:45dvh !important; }
            body.smartphone-mode #player-sprite { max-height:15dvh; }
            body.smartphone-mode #battle-screen { min-height:0; }
        }
        #battle-status-stack #rating-display,
        #battle-status-stack #opponent-team-button,
        #battle-status-stack #weather-indicator,
        #battle-status-stack #field-indicator { position:static !important; transform:none !important; max-width:100%; white-space:normal; line-height:1.35; }
        body.smartphone-mode #turn-counter, body.smartphone-mode #rating-display, body.smartphone-mode #opponent-team-button,
        body.smartphone-mode #weather-indicator, body.smartphone-mode #field-indicator { font-size:10px !important; }
        body.smartphone-mode #opening-screen, body.smartphone-mode #history-screen { width:min(100vw,432px); margin:0 auto; }
        body:not(.smartphone-mode) #game-container { height:auto; }

        @media (max-width: 480px) {
            .opening-panel { padding: 22px 14px; }
            .opening-button { font-size: 0.72rem; }
            .opening-button-row .opening-button { font-size: 0.5rem; padding: 8px 1px; min-height: 58px; }
            .opening-button-row-2 .opening-button { font-size: 0.78rem; line-height: 1.6; padding: 10px 5px; min-height: 56px; }
            .history-row {
                grid-template-columns: 42px minmax(0, 1fr) 88px;
                font-size: 0.58rem;
            }
            .history-teams { gap: 5px; }
        }


        /* ============================================================
           ボタン配色の統一パレット
           primary(黄)=主役・ON状態 / 灰白=その他すべて / danger(赤)=破壊的操作のみ
           ============================================================ */
        :root {
            --ui-ink: #111827;
            --ui-primary:   #fbbf24; --ui-primary-h:   #f59e0b;
            --ui-secondary: #f3f4f6; --ui-secondary-h: #e5e7eb;
            --ui-accent:    #f3f4f6; --ui-accent-h:    #e5e7eb;
            --ui-neutral:   #f3f4f6; --ui-neutral-h:   #e5e7eb;
            --ui-danger:    #fca5a5; --ui-danger-h:    #f87171;
            --ui-success:   #fbbf24; --ui-success-h:   #f59e0b;
        }
        .btn-primary, .opening-battle-button   { background: var(--ui-primary);   color: var(--ui-ink); }
        .btn-secondary, .opening-history-button{ background: var(--ui-secondary); color: var(--ui-ink); }
        .btn-accent                            { background: var(--ui-accent);    color: var(--ui-ink); }
        .btn-neutral, .opening-back-button     { background: var(--ui-neutral);   color: var(--ui-ink); }
        .btn-danger, .opening-reset-button     { background: var(--ui-danger);    color: var(--ui-ink); }
        .btn-success                           { background: var(--ui-success);   color: var(--ui-ink); }
        .btn-primary:hover:not(:disabled),   .opening-battle-button:hover:not(:disabled)  { background: var(--ui-primary-h); }
        .btn-secondary:hover:not(:disabled), .opening-history-button:hover:not(:disabled) { background: var(--ui-secondary-h); }
        .btn-accent:hover:not(:disabled)  { background: var(--ui-accent-h); }
        .btn-neutral:hover:not(:disabled), .opening-back-button:hover:not(:disabled)      { background: var(--ui-neutral-h); }
        .btn-danger:hover:not(:disabled),  .opening-reset-button:hover:not(:disabled)     { background: var(--ui-danger-h); }
        .btn-success:hover:not(:disabled) { background: var(--ui-success-h); }
        .btn-primary:disabled, .btn-secondary:disabled, .btn-accent:disabled,
        .btn-neutral:disabled, .btn-danger:disabled, .btn-success:disabled { opacity: .5; cursor: not-allowed; }
        .btn-primary, .btn-secondary, .btn-accent, .btn-neutral, .btn-danger, .btn-success { cursor: pointer; font-weight: bold; }


        /* ============================================================
           オープニング画面などの見た目統一（枠・余白・見出し）
           ============================================================ */
        .opening-panel, .online-lobby-panel { border: 4px solid var(--ui-ink); }
        .opening-panel { background: rgba(255,255,255,0.96); }
        .opening-title { color: var(--ui-ink); padding-bottom: 12px; margin-bottom: 10px; border-bottom: 4px solid var(--ui-primary); }
        .opening-stats { border: 3px solid var(--ui-ink); background: #f9fafb; }
        .opening-section-label {
            margin: 22px 0 8px; padding-left: 8px;
            font-size: .62rem; font-weight: bold; color: #374151;
            border-left: 5px solid var(--ui-primary); line-height: 1.4;
        }
        .opening-button-row-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 0; }
        .opening-button-row-4 .opening-button { min-height: 72px; white-space: pre-line; }
        .opening-button-row.opening-button-row-2 .opening-button { font-size: clamp(0.88rem, 2.5vw, 1.05rem); min-height: 52px; padding: 12px 8px; }
        .opening-small-button {
            margin-top: 14px; padding: 9px 10px; font-size: .62rem;
            box-shadow: 0 3px 0 var(--ui-ink);
        }
        .opening-button, .btn-primary, .btn-secondary, .btn-accent, .btn-neutral, .btn-danger, .btn-success {
            border-color: var(--ui-ink);
        }
        .history-win  { background: rgba(251,191,36,0.28); }
        .history-lose { background: rgba(252,165,165,0.45); }
        .copyright-disclaimer { border: 2px solid #9ca3af; background: #f3f4f6; }
        .online-code { border-color: var(--ui-ink); background: #f9fafb; }
        .online-input { border-color: var(--ui-ink); }
        .history-list:not(:has(.history-row)) { padding: 18px 12px; text-align: center; font-size: .7rem; line-height: 1.8; margin-bottom: 4px; }
     
        /* ============================================================
           視認性を優先したゲームUI
           ============================================================ */
        body {
            font-family: system-ui, -apple-system, BlinkMacSystemFont, "Noto Sans JP", "Yu Gothic", sans-serif !important;
            color: #172033;
            background-color: #101827;
        }
        #game-container { max-width: 1100px !important; }
        #selection-screen, #item-selection-screen, #opponent-selection-screen,
        #opponent-item-selection-screen, #tera-selection-screen, #difficulty-selection-screen {
            background: rgba(15, 23, 42, .94) !important;
            border: 1px solid rgba(255,255,255,.16);
            border-radius: 18px;
            box-shadow: 0 18px 48px rgba(0,0,0,.28);
            padding: clamp(14px, 3vw, 28px) !important;
        }
        #selection-title, #item-selection-title, #tera-selection-title,
        #opponent-selection-screen h2, #difficulty-selection-screen h2,
        #opponent-item-selection-title {
            color: #f8fafc;
            text-shadow: none;
            font-size: clamp(1.05rem, 2.5vw, 1.45rem);
            font-weight: 800;
            line-height: 1.5;
        }
        /* ===== 検索ツールバー（ポケモン・もちもの） ===== */
        .poke-search-toolbar { max-width: 860px; margin: 0 auto 14px; display: flex; flex-direction: column; gap: 8px; }
        .poke-search-toolbar .pst-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: center; }
        .poke-search-toolbar .pst-chip { border: 2px solid #333; border-radius: 999px; padding: 4px 10px; font-size: .75rem; line-height: 1.3; cursor: pointer; background: #fff !important; color: #111 !important; min-height: 30px; }
        .poke-search-toolbar .pst-chip[aria-pressed="true"] { box-shadow: 0 0 0 3px #f59e0b; font-weight: 800; transform: translateY(-1px); }
        .poke-search-toolbar .pst-toggle[aria-pressed="true"] { background: #fde68a !important; }
        .poke-search-toolbar .pst-reset { background: #e2e8f0 !important; }
        .poke-search-toolbar .pst-sort { font-size: .75rem; color: #fff; text-shadow: 1px 1px #111; display: inline-flex; align-items: center; gap: 4px; }
        .poke-search-toolbar .pst-sort select { padding: 4px 6px; border: 2px solid #333; border-radius: 6px; color: #111; background: #fff; font-size: .8rem; }
        .poke-search-toolbar .pst-input { width: 100%; max-width: 520px; padding: 10px 12px; border: 2px solid #333; border-radius: 8px; color: #111; background: #fff; font-size: 16px; box-sizing: border-box; }
        .poke-search-toolbar .pst-count, .poke-search-toolbar .pst-empty { text-align: center; font-size: .8rem; color: #fff; text-shadow: 1px 1px #111; margin: 0; }
        .poke-search-toolbar .pst-empty { font-weight: 800; padding: 10px 0; }
        #player-pokemon-search, #opponent-pokemon-search {
            border: 2px solid #64748b !important;
            border-radius: 12px !important;
            padding: 12px 14px !important;
            font-size: 16px !important;
            background: #fff;
            box-shadow: 0 3px 0 rgba(0,0,0,.2);
        }
        #pokemon-selection-grid, #opponent-pokemon-selection-grid {
            gap: 12px !important;
        }
        .pokemon-card, .item-card, .difficulty-card {
            border: 1px solid #cbd5e1 !important;
            border-radius: 14px !important;
            background: linear-gradient(180deg,#fff 0%,#f1f5f9 100%) !important;
            box-shadow: 0 4px 0 rgba(2,6,23,.28) !important;
            padding: 10px 8px !important;
            min-height: 126px;
            color: #172033;
            font-weight: 700;
        }
        .pokemon-card:hover, .item-card:hover, .difficulty-card:hover {
            transform: translateY(-3px);
            border-color: #fbbf24 !important;
            box-shadow: 0 7px 0 rgba(2,6,23,.25) !important;
        }
        .pokemon-card img {
            width: 100%;
            height: 76px;
            object-fit: contain;
            image-rendering: pixelated;
            image-rendering: crisp-edges;
        }
        #battle-screen {
            border: 3px solid #0b1220 !important;
            border-radius: 18px !important;
            overflow: hidden;
            box-shadow: 0 18px 45px rgba(0,0,0,.32) !important;
        }

        /* ポケモンの足元：楕円の台座は使わず、浮遊するポケモンだけ上下に動かす */
        .pokemon-sprite-stage {
            position: relative; display: flex; align-items: flex-end; justify-content: center;
            width: 100%; min-height: 180px; padding-bottom: 0; box-sizing: border-box;
        }
        .pokemon-sprite-stage img {
            position: relative; z-index: 1; display: block;
            transform-origin: 50% 90%;
        }
        .pokemon-sprite-stage.is-floating img {
            transform: translateY(-13px);
            animation: pokemon-hover 2.2s ease-in-out infinite;
        }
        @keyframes pokemon-hover {
            0%,100% { translate: 0 0; }
            50% { translate: 0 -7px; }
        }
        body.smartphone-mode .pokemon-sprite-stage { min-height: clamp(100px,20dvh,170px); padding-bottom: 0; }
        body.smartphone-mode .pokemon-sprite-stage { min-height: clamp(100px,20dvh,170px); padding-bottom: 0; }
        body.smartphone-mode .pokemon-sprite-stage.is-floating img { transform: translateY(-10px); }

        #player-sprite, #opponent-sprite {
            image-rendering: pixelated;
            image-rendering: crisp-edges;
            object-fit: contain;
            filter: drop-shadow(0 5px 3px rgba(0,0,0,.22));
        }
        #player-area .nes-container, #opponent-area .nes-container {
            border: 2px solid #1e293b !important;
            border-radius: 12px !important;
            box-shadow: 0 4px 0 rgba(15,23,42,.28) !important;
            background: rgba(255,255,255,.96) !important;
        }
        .hp-bar-container { height: 14px; border: 1px solid #334155; border-radius: 99px; }
        .hp-bar { border-radius: 99px; }
        button, input, select { font-family: inherit; }
        button { line-height: 1.45; }
        .opening-panel, .online-lobby-panel, #history-screen {
            border-radius: 18px !important;
            box-shadow: 0 14px 38px rgba(0,0,0,.24) !important;
        }
        .opening-button, .btn-primary, .btn-secondary, .btn-accent,
        .btn-neutral, .btn-danger, .btn-success {
            border-radius: 10px !important;
            min-height: 44px;
            font-size: .9rem;
            box-shadow: 0 3px 0 rgba(15,23,42,.25);
        }
        @media (max-width: 640px) {
            #game-container { padding: 8px !important; }
            #selection-screen, #item-selection-screen, #opponent-selection-screen,
            #opponent-item-selection-screen, #tera-selection-screen, #difficulty-selection-screen {
                border-radius: 14px;
                padding: 12px !important;
            }
            #pokemon-selection-grid, #opponent-pokemon-selection-grid {
                grid-template-columns: repeat(2,minmax(0,1fr)) !important;
                gap: 9px !important;
            }
            .pokemon-card { min-height: 112px; }
            .pokemon-card img { height: 68px; }
            #player-area, #opponent-area { max-width: 48% !important; }
            #player-area .nes-container, #opponent-area .nes-container { padding: 7px !important; }
        }


        /* Simple blue theme */
        :root { color-scheme:light; }
        body { background:#eaf3ff !important; color:#183153; }
        #opening-screen, #history-screen { max-width:760px; margin:20px auto; }
        .opening-panel {
            background:#ffffff !important; color:#183153 !important;
            border:1px solid #c8dcf5 !important; border-radius:14px !important;
            padding:clamp(16px,3vw,26px) !important;
            box-shadow:0 4px 16px rgba(35,91,155,.09) !important;
        }
        .opening-title, .opening-subtitle, .opening-section-label {
            color:#174a82 !important; text-shadow:none !important;
        }
        .opening-stats {
            background:#f1f7ff !important; border:1px solid #d6e6fa !important;
            border-radius:9px; padding:10px; color:#355575;
        }
        .opening-button {
            background:#edf5ff !important; border:1px solid #b8d2f1 !important;
            color:#245487 !important; border-radius:9px !important; box-shadow:none !important;
        }
        .opening-button:hover { background:#dcecff !important; }
        .opening-battle-button {
            background:#2878cf !important; border-color:#2878cf !important;
            color:#fff !important;
        }
        .opening-battle-button:hover { background:#1e67b6 !important; }
        .opening-history-button {
            background:#e7f1ff !important; border-color:#b8d2f1 !important;
            color:#245487 !important;
        }
        .copyright-disclaimer {
            color:#58718e !important; border-color:#d6e6fa !important;
            background:#f7faff !important;
        }
        #game-container { max-width:960px !important; margin-inline:auto !important; }
        #battle-screen {
            width:min(100%,900px) !important; max-width:900px !important;
            margin:0 auto !important; aspect-ratio:4/3;
            background:#eaf3ff !important; border:1px solid #c8dcf5 !important;
            border-radius:12px !important; box-shadow:0 4px 16px rgba(35,91,155,.08) !important;
        }
        #player-sprite, #opponent-sprite { max-width:200px; max-height:180px; }
        .pokemon-selection-preview {
            display:flex; align-items:center; justify-content:center; flex-wrap:wrap;
            gap:8px; margin:0 auto 14px; padding:10px; max-width:760px; min-height:68px;
            border:1px solid #c8dcf5; border-radius:10px;
            background:#f7faff; color:#245487;
        }
        .pokemon-selection-preview .preview-slot {
            display:flex; align-items:center; gap:6px; min-width:0;
            padding:5px 9px; border:1px solid #d6e6fa; border-radius:8px;
            background:#edf5ff; color:#24476c; font-size:.78rem; font-weight:700;
        }
        .pokemon-selection-preview img {
            width:38px; height:38px; object-fit:contain; image-rendering:pixelated;
        }
        .pokemon-selection-preview .preview-empty { color:#7890aa; font-size:.78rem; }
        .pokemon-card {
            border:1px solid #d2e2f5 !important; border-radius:10px !important;
            box-shadow:none !important; transition:border-color .15s,background .15s;
        }
        .pokemon-card.is-selected {
            border:2px solid #2878cf !important; background:#e7f1ff !important;
            box-shadow:0 0 0 2px rgba(40,120,207,.12) !important;
            position:relative; transform:none;
        }
        .pokemon-card.is-selected::after {
            content:"✓ 選択済み"; position:absolute; top:5px; right:5px;
            background:#2878cf; color:white; border-radius:5px; padding:3px 6px;
            font-size:.65rem; font-weight:700;
        }
        .item-card.is-selected {
            border:2px solid #2878cf !important;
            background:#e7f1ff !important;
            box-shadow:0 0 0 2px rgba(40,120,207,.12) !important;
        }
        .item-card.is-selected::after {
            content:"✓ 選択済み"; display:block; margin-top:6px;
            color:#2878cf; font-size:.7rem; font-weight:700;
        }
        .item-card:disabled { opacity:.45; cursor:not-allowed; }
        .pokemon-card img { image-rendering:pixelated; }
        .btn-primary { background:#2878cf !important; border-color:#1f65ad !important; }
        @media (max-width:640px) {
            #battle-screen { width:100% !important; max-width:100% !important; }
            #player-sprite, #opponent-sprite { max-width:125px; max-height:115px; }
            #opening-screen, #history-screen { margin:8px auto; }
            .opening-panel { padding:14px !important; }
        }

        
        /* ============================================================
           ダークモード：明暗設定。選択は localStorage に保存する。
           ============================================================ */
        body.dark-mode {
            color-scheme:dark;
            background:#101827 !important;
            color:#e5edf8 !important;
            background-image:none !important;
        }
        body.dark-mode #opening-screen,
        body.dark-mode #history-screen,
        body.dark-mode #game-container { color:#e5edf8 !important; }
        body.dark-mode .opening-panel,
        body.dark-mode .online-lobby-panel {
            background:#1b293d !important; color:#e5edf8 !important;
            border-color:#344963 !important; box-shadow:0 4px 16px rgba(0,0,0,.28) !important;
        }
        body.dark-mode .opening-title,
        body.dark-mode .opening-subtitle,
        body.dark-mode .opening-section-label,
        body.dark-mode .copyright-disclaimer-title { color:#d7e9ff !important; }
        body.dark-mode .opening-stats,
        body.dark-mode .copyright-disclaimer,
        body.dark-mode .history-list {
            background:#24364e !important; color:#e5edf8 !important;
            border-color:#405875 !important;
        }
        body.dark-mode .copyright-disclaimer { color:#c3d2e5 !important; }
        body.dark-mode .history-row { color:#e5edf8 !important; border-color:#405875 !important; }
        body.dark-mode .history-win { background:rgba(22,101,52,.28) !important; }
        body.dark-mode .history-lose { background:rgba(153,27,27,.25) !important; }
        body.dark-mode #battle-screen {
            background:#17263a !important; background-image:none !important;
            border-color:#344963 !important; box-shadow:0 4px 16px rgba(0,0,0,.25) !important;
        }
        body.dark-mode #selection-screen,
        body.dark-mode #item-selection-screen,
        body.dark-mode #opponent-selection-screen,
        body.dark-mode #opponent-item-selection-screen,
        body.dark-mode #difficulty-selection-screen,
        body.dark-mode #tera-selection-screen {
            background:#1b293d !important; color:#e5edf8 !important;
            border-color:#405875 !important;
        }
        body.dark-mode .pokemon-card,
        body.dark-mode .item-card,
        body.dark-mode .difficulty-card {
            background:#24364e !important; color:#e5edf8 !important;
            border-color:#405875 !important;
        }
        body.dark-mode .pokemon-card.is-selected {
            background:#254a72 !important; border-color:#69aef5 !important;
        }
        body.dark-mode .pokemon-selection-preview {
            background:#20334b !important; color:#d7e9ff !important; border-color:#405875 !important;
        }
        body.dark-mode .pokemon-selection-preview .preview-slot {
            background:#2c4563 !important; color:#e5edf8 !important; border-color:#496887 !important;
        }
        body.dark-mode .pokemon-selection-preview .preview-empty { color:#a9bfd9 !important; }
        body.dark-mode #player-area > .nes-container,
        body.dark-mode #opponent-area > .nes-container {
            background:rgba(27,41,61,.94) !important; color:#e5edf8 !important;
            border-color:#526780 !important; box-shadow:0 4px 0 #0b1421 !important;
        }
        body.dark-mode #menu,
        body.dark-mode #message-log,
        body.dark-mode #battle-menu,
        body.dark-mode #moves-container {
            background:#1b293d !important; color:#e5edf8 !important; border-color:#526780 !important;
        }
        body.dark-mode .hp-bar-container { background:#34445a !important; border-color:#a8bad0 !important; }
        body.dark-mode input,
        body.dark-mode select,
        body.dark-mode textarea,
        body.dark-mode .online-input,
        body.dark-mode .online-code {
            background:#24364e !important; color:#f1f6fd !important; border-color:#58718f !important;
        }
        body.dark-mode .bg-white,
        body.dark-mode .bg-gray-100,
        body.dark-mode .bg-gray-200,
        body.dark-mode .bg-slate-50,
        body.dark-mode .bg-slate-100 {
            background-color:#24364e !important; color:#e5edf8 !important;
        }
        body.dark-mode .text-black,
        body.dark-mode .text-gray-900,
        body.dark-mode .text-gray-800,
        body.dark-mode .text-gray-700,
        body.dark-mode .text-slate-900,
        body.dark-mode .text-slate-800,
        body.dark-mode .text-slate-700 { color:#e5edf8 !important; }
        body.dark-mode .border-black,
        body.dark-mode .border-gray-800,
        body.dark-mode .border-gray-900 { border-color:#526780 !important; }
        body.dark-mode .opening-button:not(.opening-battle-button):not(.opening-history-button) {
            background:#2a405b !important; color:#e5edf8 !important; border-color:#526f90 !important;
        }
        body.dark-mode .opening-button:hover { background:#365577 !important; }
        body.dark-mode .opening-battle-button { background:#2878cf !important; color:#fff !important; }
        body.dark-mode .opening-history-button { background:#2a405b !important; color:#d7e9ff !important; }
        body.dark-mode .btn-primary { background:#2878cf !important; color:#fff !important; }
        body.dark-mode .btn-secondary,
        body.dark-mode .btn-neutral,
        body.dark-mode .btn-accent { background:#2a405b !important; color:#e5edf8 !important; border-color:#526f90 !important; }
        body.dark-mode .status-badge { color:#fff !important; }
        /* ダークモードのポケモン詳細ツールチップ */
        body.dark-mode #selection-tooltip {
            background: rgba(20, 33, 51, .98) !important;
            color: #f1f6ff !important;
            border: 2px solid #7895b8 !important;
            box-shadow: 0 8px 26px rgba(0,0,0,.55) !important;
        }
        body.dark-mode #selection-tooltip p,
        body.dark-mode #selection-tooltip span,
        body.dark-mode #selection-tooltip strong,
        body.dark-mode #selection-tooltip b {
            color: #f1f6ff !important;
        }
        body.dark-mode #selection-tooltip .font-bold {
            color: #ffffff !important;
        }

    
        /* 追加調整：ダークモードの各選択パーツの文字・背景コントラスト */
        body.dark-mode .pokemon-card,
        body.dark-mode .item-card,
        body.dark-mode .difficulty-card,
        body.dark-mode #tera-selection-grid > *,
        body.dark-mode #selection-screen,
        body.dark-mode #item-selection-screen,
        body.dark-mode #opponent-selection-screen,
        body.dark-mode #opponent-item-selection-screen,
        body.dark-mode #difficulty-selection-screen,
        body.dark-mode #tera-selection-screen {
            background-color:#24364e !important;
            color:#f1f6ff !important;
            border-color:#526b88 !important;
        }
        body.dark-mode .pokemon-card p,
        body.dark-mode .pokemon-card small,
        body.dark-mode .item-card p,
        body.dark-mode .item-card small,
        body.dark-mode .difficulty-card p,
        body.dark-mode .difficulty-card small,
        body.dark-mode #tera-selection-grid p,
        body.dark-mode #tera-selection-grid small,
        body.dark-mode #selection-screen p,
        body.dark-mode #item-selection-screen p,
        body.dark-mode #opponent-selection-screen p,
        body.dark-mode #opponent-item-selection-screen p,
        body.dark-mode #difficulty-selection-screen p,
        body.dark-mode #tera-selection-screen p {
            color:#e5edf8 !important;
        }
        body.dark-mode .text-gray-900,
        body.dark-mode .text-gray-800,
        body.dark-mode .text-gray-700,
        body.dark-mode .text-gray-600,
        body.dark-mode .text-gray-500,
        body.dark-mode .text-slate-900,
        body.dark-mode .text-slate-800,
        body.dark-mode .text-slate-700,
        body.dark-mode .text-slate-600,
        body.dark-mode .text-slate-500,
        body.dark-mode .text-zinc-900,
        body.dark-mode .text-zinc-800,
        body.dark-mode .text-zinc-700,
        body.dark-mode .text-neutral-900,
        body.dark-mode .text-neutral-800,
        body.dark-mode .text-stone-900,
        body.dark-mode .text-stone-800 {
            color:#e5edf8 !important;
        }
        body.dark-mode .bg-white,
        body.dark-mode .bg-gray-50,
        body.dark-mode .bg-gray-100,
        body.dark-mode .bg-gray-200,
        body.dark-mode .bg-slate-50,
        body.dark-mode .bg-slate-100,
        body.dark-mode .bg-zinc-50,
        body.dark-mode .bg-neutral-50,
        body.dark-mode .bg-stone-50 {
            background-color:#24364e !important;
            color:#e5edf8 !important;
        }
        body.dark-mode #selection-tooltip,
        body.dark-mode #move-tooltip,
        body.dark-mode #opponent-tooltip,
        body.dark-mode #player-tooltip {
            background:#142133 !important;
            color:#f1f6ff !important;
            border-color:#7895b8 !important;
        }
        body.dark-mode #selection-tooltip *,
        body.dark-mode #move-tooltip *,
        body.dark-mode #opponent-tooltip *,
        body.dark-mode #player-tooltip * {
            color:#f1f6ff !important;
        }

        /* 天候演出は上部のバトル背景だけに限定し、下部UIには重ねない */
        #battle-screen::before {
            top:0 !important;
            left:0 !important;
            right:0 !important;
            bottom:clamp(190px, 34%, 245px) !important;
            z-index:1 !important;
        }
        #battle-screen.weather-rain::before {
            opacity:.24 !important;
            background-color:rgba(25,65,105,.06) !important;
            background-image:
                repeating-linear-gradient(108deg, transparent 0 11px, rgba(235,248,255,.48) 12px 13px, transparent 14px 31px),
                repeating-linear-gradient(108deg, transparent 0 29px, rgba(30,83,135,.25) 30px 31px, transparent 32px 58px) !important;
        }
        #battle-screen.weather-sandstorm::before {
            opacity:.20 !important;
            background-color:transparent !important;
            background-image:
                repeating-linear-gradient(7deg, transparent 0 14px, rgba(255,224,158,.42) 15px 16px, transparent 17px 32px),
                repeating-linear-gradient(-4deg, transparent 0 28px, rgba(128,83,31,.22) 29px 30px, transparent 31px 54px) !important;
        }
        #battle-screen.weather-sun::before { opacity:.16 !important; }
        #battle-screen.weather-snow::before { opacity:.24 !important; }
        @media (max-width:640px) {
            #battle-screen::before {
                bottom:clamp(175px, 31dvh, 225px) !important;
            }
        }
        /* カスタマイズ画面：ダークモードでも白固定のパネル・表・説明文を読みやすくする */
        body.dark-mode #customize-modal > div {
            background:#17263a !important;
            color:#edf4ff !important;
            border-color:#526b88 !important;
            box-shadow:0 8px 24px rgba(0,0,0,.42) !important;
        }
        body.dark-mode #customize-modal h2,
        body.dark-mode #customize-modal h3,
        body.dark-mode #customize-modal label,
        body.dark-mode #customize-modal p,
        body.dark-mode #customize-modal span,
        body.dark-mode #customize-modal strong,
        body.dark-mode #customize-modal b {
            color:#edf4ff !important;
        }
        body.dark-mode #customize-modal p[style*="color"] {
            color:#c7d8ec !important;
        }
        body.dark-mode #customize-modal #custom-pokemon-picker,
        body.dark-mode #customize-modal #custom-pokemon-suggestions,
        body.dark-mode #customize-modal #custom-pokemon-suggestions > *,
        body.dark-mode #customize-modal #custom-moves-editor > *,
        body.dark-mode #customize-modal #custom-moves-reference > *,
        body.dark-mode #customize-modal #custom-stats-grid > * {
            background:#243a54 !important;
            color:#edf4ff !important;
            border-color:#58718f !important;
        }
        body.dark-mode #customize-modal input,
        body.dark-mode #customize-modal select,
        body.dark-mode #customize-modal textarea,
        body.dark-mode #customize-modal button:not(.opening-battle-button) {
            background:#263e5a !important;
            color:#f4f8ff !important;
            border-color:#6b86a5 !important;
        }
        body.dark-mode #customize-modal input::placeholder {
            color:#a9bdd5 !important;
        }
        body.dark-mode #customize-modal table {
            background:#1e324a !important;
            color:#edf4ff !important;
            border-color:#58718f !important;
        }
        body.dark-mode #customize-modal th,
        body.dark-mode #customize-modal td {
            background:#243a54 !important;
            color:#edf4ff !important;
            border-color:#58718f !important;
        }
        body.dark-mode #customize-modal #customize-status {
            color:#d9e8fa !important;
        }
        body.dark-mode #customize-modal button:disabled {
            opacity:.55;
        }


    </style>
<style id="team-preview-style">
#team-preview-screen{background:rgba(15,23,42,.94)!important;border:1px solid rgba(255,255,255,.16);border-radius:18px;box-shadow:0 18px 48px rgba(0,0,0,.28);padding:clamp(14px,3vw,28px)!important;}
#team-preview-screen h2{color:#f8fafc;text-shadow:none;font-size:clamp(1.05rem,2.5vw,1.45rem);font-weight:800;line-height:1.5;}
.tp-wrap{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;align-items:stretch;}
.tp-panel{flex:1 1 280px;max-width:430px;border:3px solid;border-radius:12px;overflow:hidden;}
.tp-panel.tp-player{border-color:#1d4ed8;background:linear-gradient(#bfe3f5,#7fc0e6);}
.tp-panel.tp-opponent{border-color:#c2410c;background:linear-gradient(#fbd3a6,#f4a261);}
.tp-name{color:#fff;font-weight:800;padding:6px 12px;font-size:1rem;}
.tp-player .tp-name{background:#1d4ed8;}
.tp-opponent .tp-name{background:#c2410c;}
.tp-list{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px;}
.tp-card{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border-radius:8px;background:rgba(255,255,255,.55);border:3px solid transparent;color:#111;font-size:.75rem;font-weight:700;text-align:center;min-height:118px;font-family:inherit;}
.tp-card img{width:64px;height:64px;object-fit:contain;image-rendering:pixelated;}
.tp-card .tp-lv{font-size:.7rem;color:#374151;}
.tp-card .tp-types{font-size:.65rem;color:#475569;font-weight:600;}
.tp-card .tp-item{font-size:.65rem;color:#1d4ed8;font-weight:700;overflow-wrap:anywhere;}
button.tp-clickable{cursor:pointer;transition:transform .12s,border-color .12s;}
button.tp-clickable:hover{transform:translateY(-2px);border-color:#fff;}
.tp-card.is-picked{border-color:#facc15;background:rgba(255,255,255,.92);box-shadow:0 0 0 3px rgba(250,204,21,.5);}
.tp-badge{position:absolute;top:4px;left:4px;width:22px;height:22px;border-radius:50%;background:#facc15;color:#111;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:.8rem;}
.tp-timer{margin:16px auto 0;max-width:420px;text-align:center;border:3px solid #cbd5e1;border-radius:12px;background:linear-gradient(#374151,#111827);color:#fff;padding:8px 12px;}
.tp-timer-label{font-size:.8rem;letter-spacing:.08em;}
.tp-time{font-size:1.5rem;font-weight:800;}
.tp-timer.is-low .tp-time{color:#f87171;}
.tp-order{text-align:center;color:#e2e8f0;margin:12px 0;font-weight:700;min-height:1.5em;}
.tp-actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}
@media (max-width:640px){.tp-card{min-height:104px}.tp-card img{width:52px;height:52px}}
#moves-container .special-row{grid-column:1 / -1;display:flex;flex-wrap:nowrap;gap:8px;width:100%;}
#moves-container .special-row > button{flex:1 1 0;min-width:0;padding:4px 6px;font-size:clamp(.6rem,1.7vw,.85rem);line-height:1.2;white-space:normal;overflow-wrap:anywhere;}
body.smartphone-mode #moves-container .special-row{gap:4px;}
body.smartphone-mode #moves-container .special-row > button{font-size:clamp(.5rem,2.6vw,.7rem);padding:2px 3px;}
</style>
<style id="item-grid-mobile-style">
/* スマホ表示では持ち物選択を3列にする */
@media (max-width: 640px) {
     #item-selection-grid,
     #opponent-item-selection-grid { display:grid !important; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px !important; justify-items:stretch; align-items:stretch; }
     #item-selection-grid .item-card,
     #opponent-item-selection-grid .item-card { width:auto !important; min-width:0; min-height:0 !important; padding:8px 4px !important; display:flex; flex-direction:column; align-items:center; }
     #item-selection-grid .item-card img,
     #opponent-item-selection-grid .item-card img { width:32px !important; height:32px !important; margin-bottom:4px !important; }
     #item-selection-grid .item-card p,
     #opponent-item-selection-grid .item-card p { word-break:break-word; line-height:1.35; }
     #item-selection-grid .item-card p.text-sm,
     #opponent-item-selection-grid .item-card p.text-sm { font-size:.72rem !important; }
     #item-selection-grid .item-card p.text-xs,
     #opponent-item-selection-grid .item-card p.text-xs { font-size:.58rem !important; margin-top:4px !important; font-weight:400; }
}

body.smartphone-mode #item-selection-grid,
body.smartphone-mode #opponent-item-selection-grid { display:grid !important; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px !important; justify-items:stretch; align-items:stretch; }
body.smartphone-mode #item-selection-grid .item-card,
body.smartphone-mode #opponent-item-selection-grid .item-card { width:auto !important; min-width:0; min-height:0 !important; padding:8px 4px !important; display:flex; flex-direction:column; align-items:center; }
body.smartphone-mode #item-selection-grid .item-card img,
body.smartphone-mode #opponent-item-selection-grid .item-card img { width:32px !important; height:32px !important; margin-bottom:4px !important; }
body.smartphone-mode #item-selection-grid .item-card p,
body.smartphone-mode #opponent-item-selection-grid .item-card p { word-break:break-word; line-height:1.35; }
body.smartphone-mode #item-selection-grid .item-card p.text-sm,
body.smartphone-mode #opponent-item-selection-grid .item-card p.text-sm { font-size:.72rem !important; }
body.smartphone-mode #item-selection-grid .item-card p.text-xs,
body.smartphone-mode #opponent-item-selection-grid .item-card p.text-xs { font-size:.58rem !important; margin-top:4px !important; font-weight:400; }
</style>
</head>
<body class="bg-gray-100 flex items-center justify-center min-h-screen">
<div id="selection-tooltip" class="fixed hidden nes-container bg-white/95 p-2 text-xs z-[100] w-auto pointer-events-none"></div>
    <div id="move-tooltip" class="absolute hidden nes-container bg-white/95 p-2 text-xs z-50 w-auto pointer-events-none"></div>


    <!-- ==================== オープニング画面 ==================== -->
    <div id="opening-screen" style="display:block;">
        <div class="opening-panel">
            <h1 class="opening-title text-outline" style="color:#111;text-shadow:none;">
                ポケモンバトル 3v3
            </h1>
            <p class="opening-subtitle">
                どうする？
            </p>

            <div id="opening-stats" class="opening-stats"></div>

            <div id="party-register-modal" style="display:none;position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.72);padding:16px;overflow-y:auto;align-items:center;justify-content:center;">
                <div style="width:min(760px,100%);max-height:92vh;overflow-y:auto;background:#fff;color:#172033;border:3px solid #222;border-radius:12px;padding:16px;box-shadow:0 8px 30px #0008;">
                    <h2 style="font-size:1.25rem;font-weight:800;text-align:center;margin-bottom:8px;">パーティー登録</h2>
                    <p style="font-size:.85rem;text-align:center;margin-bottom:14px;">最大6つのパーティーをこの端末のブラウザに保存できます。</p>
                    <label for="party-register-number" style="display:block;font-weight:700;font-size:.85rem;margin-bottom:6px;">編集するパーティー</label>
                    <select id="party-register-number" style="width:100%;padding:9px;border:1px solid #94a3b8;border-radius:6px;background:white;color:#111;margin-bottom:12px;">
                      <option value="0">パーティー1</option><option value="1">パーティー2</option><option value="2">パーティー3</option><option value="3">パーティー4</option><option value="4">パーティー5</option><option value="5">パーティー6</option>
                    </select>
                    <div id="party-register-slots" style="display:grid;gap:10px;"></div>
                    <style>
                      @media (max-width:520px) {
                        #party-register-slots > div { grid-template-columns:30px 42px minmax(0,1fr) 36px minmax(0,1fr) !important; gap:5px !important; padding:6px !important; }
                        #party-register-slots select { font-size:11px !important; padding:7px 3px !important; }
                        #party-register-slots > div > div { max-width:100%; }
                      }
                    </style>
                    <p id="party-register-status" role="status" style="font-size:.85rem;margin:12px 0;"></p>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
                        <button id="party-register-save-button" type="button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded">登録内容を保存</button>
                        <button id="party-register-close-button" type="button" class="btn-secondary border-2 border-gray-800 font-bold py-2 px-4 rounded">閉じる</button>
                    </div>
                </div>
            </div>

            <button id="start-battle-button"
                    class="opening-button opening-battle-button">
                ⚔ バトルをする
            </button>
            <button id="party-register-open-button" class="opening-button btn-secondary" type="button" style="margin:10px 0;">📋 パーティーを登録・編集</button>


            <div class="opening-button-row opening-button-row-2">
                <button id="history-button"
                        class="opening-button opening-history-button">
                    📜 履歴を見る
                </button>

                <button id="online-battle-button"
                        class="opening-button btn-secondary">
                    👥 対人戦
                </button>
            </div>

            <div class="opening-section-label">せってい</div>
            <div class="opening-button-row opening-button-row-6">
                <button id="smartphone-mode-toggle-button" class="opening-button btn-neutral">スマホモード
OFF</button>
                <button id="rating-toggle-button" class="opening-button btn-success">レート変動
ON</button>
                <button id="tera-rule-toggle-button" class="opening-button btn-success">テラスタルルール
ON</button>
                <button id="dynamax-rule-toggle-button" class="opening-button btn-success">ダイマックスルール
ON</button>
                <button id="theme-toggle-button" class="opening-button btn-neutral">画面の明暗
自動</button>
                <div class="sound-setting-cell">
                    <button id="sound-toggle-button" class="opening-button btn-success" type="button">効果音
ON</button>
                    <label class="sound-volume-label">
                        音量 <input id="sound-volume" type="range" min="0" max="100" step="5" value="35"> <b id="sound-volume-value">35%</b>
                    </label>
                </div>
            </div>

            <button id="opening-reset-button" class="opening-button opening-reset-button opening-small-button">戦績とレートをリセット</button>

            <div class="copyright-disclaimer">
                <div class="copyright-disclaimer-title">著作権・免責事項</div>
                <p>本サイトは個人が制作した非公式のファンコンテンツです。株式会社ポケモン、任天堂株式会社、株式会社ゲームフリーク、株式会社クリーチャーズその他の権利者とは一切関係ありません。</p>
                <p>「ポケットモンスター」に関する名称・画像・キャラクター等の権利は、それぞれの権利者に帰属します。</p>
                <p>本サイトは公式サービスではなく、掲載内容・ゲーム結果・データ等について、正確性や完全性を保証するものではありません。</p>
                <p>本サイトの利用によって生じた損害について、制作者は責任を負いません。</p>
            </div>
        </div>
    </div>

    <!-- ==================== 履歴画面 ==================== -->
    <div id="history-screen" class="hidden" style="display:none;">
        <div class="opening-panel">
            <h2 class="opening-title" style="color:#111;">対戦履歴</h2>
            <div id="history-summary" class="opening-stats"></div>
            <div id="history-list" class="history-list"></div>

            <button id="history-back-button"
                    class="opening-button opening-back-button">
                ← オープニングへ戻る
            </button>
        </div>
    </div>


    <div id="online-lobby" aria-hidden="true">
    <div class="online-lobby-panel">
        <h2 style="font-size:1.35rem;font-weight:900;text-align:center;">👥 対人戦</h2>
        <div id="online-lobby-status" class="online-status">同じルームコードを使って、別の端末から参加できます。</div>
        <div id="online-create-area">
            <button id="online-create-button" class="opening-button opening-battle-button" style="width:100%;">ルームを作る</button>
        </div>
        <div id="online-join-area" style="margin-top:12px;">
            <input id="online-room-input" class="online-input" maxlength="6" inputmode="numeric" pattern="[0-9]{6}" placeholder="6桁のルームIDを入力">
            <button id="online-join-button" class="opening-button opening-history-button" style="width:100%;margin-top:10px;">ルームに参加</button>
        </div>
        <div id="online-room-code-area" style="display:none;">
            <div>このコードを相手に伝えてください</div>
            <div id="online-room-code" class="online-code"></div>
        </div>
        <button id="online-cancel-button" class="opening-button opening-back-button" style="width:100%;margin-top:10px;">← 戻る</button>
    </div>
</div>

<div id="opponent-team-modal" style="display:none;position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.78);padding:16px;align-items:center;justify-content:center;">
  <div style="width:min(100%,420px);background:#fff8e8;border:4px solid #171717;box-shadow:6px 6px 0 rgba(0,0,0,.45);padding:18px 14px;color:#171717;font-family:'Press Start 2P',monospace;">
    <p style="font-size:clamp(12px,3.5vw,16px);line-height:1.9;font-weight:900;margin:0 0 14px;text-align:center;">あいてのポケモン</p>
    <div id="opponent-team-list" style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;"></div>
    <button id="opponent-team-close" type="button" class="btn-neutral" style="width:100%;margin-top:14px;min-height:44px;border:3px solid #171717;padding:8px 10px;font-weight:900;font-size:14px;cursor:pointer;">とじる</button>
  </div>
</div>

<div id="surrender-confirm-modal" style="display:none;position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.78);padding:16px;align-items:center;justify-content:center;">
  <div style="width:min(100%,360px);background:#fff8e8;border:4px solid #171717;box-shadow:6px 6px 0 rgba(0,0,0,.45);padding:22px 18px;text-align:center;color:#171717;font-family:'Press Start 2P',monospace;">
    <p style="font-size:clamp(12px,3.5vw,16px);line-height:1.9;font-weight:900;margin:0 0 22px;">本当ににげる？</p>
    <div style="display:flex;gap:12px;justify-content:center;">
      <button id="surrender-confirm-yes" type="button" class="btn-danger" style="flex:1;min-height:44px;border:3px solid #171717;padding:8px 10px;font-weight:900;font-size:14px;cursor:pointer;">はい</button>
      <button id="surrender-confirm-no" type="button" class="btn-neutral" style="flex:1;min-height:44px;border:3px solid #171717;padding:8px 10px;font-weight:900;font-size:14px;cursor:pointer;">いいえ</button>
    </div>
  </div>
</div>

<div id="customize-modal" style="display:none;position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.78);padding:14px;overflow-y:auto;">
  <div style="max-width:900px;margin:20px auto;background:#fff;border:4px solid #111;border-radius:10px;padding:18px;">
    <h2 style="font-size:1.15rem;font-weight:900;text-align:center;margin-bottom:14px;">技・能力ポイント・性格カスタマイズ</h2>
    <p style="font-size:.8rem;line-height:1.7;margin-bottom:12px;">ポケモンごとに能力ポイント・性格・技4つを編集できます。能力ポイントは各項目0〜32、合計66までです（ポケモンチャンピオンズ準拠）。技候補には現在の技と、そのポケモンの使用率上位（または定番）の技を表示します。使用率の実データ入力済みのポケモンは「使用率N位」と表示されます。ゲームに無い技は自動で追加されます。技の威力・PP・命中率は原作データを使い、変更はこのブラウザに保存されます。</p>
    <label for="custom-pokemon-picker-trigger">選択中のポケモン</label>
    <button id="custom-pokemon-picker-trigger" type="button" aria-expanded="false" style="display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:2px solid #333;border-radius:6px;padding:12px;margin:5px 0 14px;background:#fff;color:#111;text-align:left;font-weight:800;cursor:pointer;">
      <span id="custom-pokemon-picker-current">ポケモンを選択</span><span aria-hidden="true">⌄</span>
    </button>
    <select id="custom-pokemon-select" aria-hidden="true" tabindex="-1" style="display:none;"></select>
    <div id="custom-pokemon-picker" style="display:none;border:2px solid #333;border-radius:8px;padding:10px;margin:-6px 0 16px;background:#f8fafc;">
      <label for="custom-pokemon-search" style="display:block;font-weight:800;margin-bottom:5px;">名前で検索</label>
      <input id="custom-pokemon-search" type="text" autocomplete="off" placeholder="例：リザードン、ガブリアス" style="width:100%;border:2px solid #555;border-radius:5px;padding:10px;margin-bottom:8px;box-sizing:border-box;">
      <p style="font-size:.72rem;color:#555;margin:0 0 7px;">候補一覧は上下にスワイプして探せます。名前を入力すると絞り込めます。</p>
      <div id="custom-pokemon-suggestions" role="listbox" aria-label="ポケモン候補" style="display:none;max-height:260px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;border:1px solid #aaa;border-radius:5px;background:#fff;"></div>
      <button id="custom-pokemon-picker-done" type="button" class="btn-neutral" style="width:100%;padding:9px;margin-top:8px;border:1px solid #333;border-radius:5px;font-weight:800;">選択を閉じる</button>
    </div>
    <h3 style="font-weight:900;margin:8px 0;">性格</h3>
    <select id="custom-nature-select" style="width:100%;border:2px solid #333;padding:9px;margin:5px 0 14px;"></select>
    <p id="custom-nature-effect" style="font-size:.75rem;line-height:1.6;color:#444;margin-bottom:14px;"></p>
    <h3 style="font-weight:900;margin:8px 0;">種族値</h3>
    <div id="custom-base-stats-reference" style="overflow-x:auto;margin-bottom:14px;"></div>
    <h3 style="font-weight:900;margin:8px 0;">実数値（Lv.50）</h3>
    <p style="font-size:.72rem;line-height:1.6;color:#555;margin-bottom:8px;">能力ポイント・性格を変更すると、実数値はリアルタイムで更新されます。個体値は全て31で固定です。</p>
    <div id="custom-stats-reference" style="overflow-x:auto;margin-bottom:16px;"></div>
    <h3 style="font-weight:900;margin:8px 0;">能力ポイント（合計 <span id="custom-ev-total">0</span> / 66）</h3>
    <div id="custom-stats-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-bottom:16px;"></div>
    <h3 style="font-weight:900;margin:8px 0;">技の変更（4枠）</h3>
    <p style="font-size:.72rem;line-height:1.6;color:#555;margin-bottom:8px;">各枠の技を選び直せます。候補は「現在の技」「おすすめ（使用率上位）」です。おすすめ技が登録済みのポケモンは、インターネット接続なしで使えます。</p>
    <p id="custom-moves-source" style="font-size:.72rem;line-height:1.6;color:#555;margin-bottom:8px;">技候補を読み込みます…</p>
    <p style="font-size:.7rem;line-height:1.6;color:#475569;margin:0 0 8px;">通信できるときに取得した技・習得データはこのブラウザの IndexedDB に保存されます。保存済みデータは通信がない場合も使用できます。初めて開くポケモンのデータは、事前にオンラインで一度読み込む必要があります。</p>
    <div id="custom-moves-editor" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-bottom:12px;"></div>
    <h3 style="font-weight:900;margin:8px 0;">現在の技データ</h3>
    <div id="custom-moves-reference" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-bottom:16px;"></div>
    <button id="custom-api-refresh-button" type="button" class="opening-button btn-secondary" style="flex:1;">保存済みAPIデータを消去して再取得</button>
    <button id="custom-save-button" class="opening-button opening-battle-button" style="flex:1;">保存する</button>
      <button id="custom-reset-one-button" class="opening-button btn-danger" style="flex:1;">このポケモンの設定を初期状態に戻す</button>
      <button id="custom-close-button" class="opening-button opening-back-button" style="flex:1;">閉じる</button>
    <p id="customize-status" role="status" aria-live="polite" style="font-size:.8rem;margin:12px 0 0;line-height:1.6;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere;white-space:normal;color:#111;"></p>
  </div>
</div>

<div id="game-container" class="w-full max-w-4xl p-4" style="display:none;">
        
        <div id="selection-screen" class="hidden p-4">
            <h2 id="selection-title" class="text-center text-lg md:text-2xl mb-4 text-outline ">せんとうに だす ポケモンを えらんでくれ！</h2>
            <div id="player-selection-preview" class="pokemon-selection-preview" aria-live="polite"></div>
            <div style="max-width:520px;margin:0 auto 14px;">
                <input id="player-pokemon-search" type="text" autocomplete="off" placeholder="検索（例：ガブ / ほのお ひこう / 特性:いかく / 技:じしん / メガ）" aria-label="自分のポケモンを検索" style="width:100%;padding:10px;border:2px solid #333;border-radius:6px;color:#111;box-sizing:border-box;">
                <p style="font-size:.75rem;margin-top:4px;color:#fff;text-shadow:1px 1px #111;">スペース区切りで複数条件OK。ひらがな・カタカナどちらでも探せます。タイプ・とくせい・「技:わざ名」でも検索できます。</p>
            </div>
            <div id="pokemon-selection-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
</div>

<div class="text-center mt-4 flex flex-wrap justify-center gap-3">
    <select id="registered-party-select" aria-label="使用する登録パーティー" style="display:none;min-width:150px;padding:8px;border:2px solid #333;border-radius:6px;color:#111;background:#fff;"></select>
    <button id="use-registered-party-button" class="btn-secondary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md" type="button" style="display:none;">登録パーティーを使う</button>
    <button
        id="random-player-button"
        class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md">
        ランダムにえらぶ
    </button>
    <button
        id="confirm-player-selection-button"
        class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md"
        disabled>
        3匹を決定
    </button>
</div>
        </div>
        
       <div id="item-selection-screen" class="hidden p-4">
            <h2 id="item-selection-title" class="text-center text-lg md:text-2xl mb-4 text-outline">もちものを えらんでくれ！</h2>
            <div id="player-item-selection-preview" class="pokemon-selection-preview" aria-live="polite"></div>
            <div id="item-selection-grid" class="flex flex-wrap justify-center items-center gap-4"></div>
            <div class="text-center mt-4">
                <button id="confirm-player-items-button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md" disabled>3匹分の持ち物を決定</button>
            </div>
        </div>

        <div id="opponent-selection-screen" class="hidden p-4">
            <h2 class="text-center text-lg md:text-2xl mb-4 text-outline">あいての ポケモンを 6匹 えらんでくれ！</h2>
            <div id="opponent-selection-preview" class="pokemon-selection-preview" aria-live="polite"></div>
            <div style="max-width:520px;margin:0 auto 14px;">
                <input id="opponent-pokemon-search" type="text" autocomplete="off" placeholder="検索（例：リザ / みず こおり / 特性:いかく / 技:じしん / メガ）" aria-label="相手のポケモンを検索" style="width:100%;padding:10px;border:2px solid #333;border-radius:6px;color:#111;box-sizing:border-box;">
                <p style="font-size:.75rem;margin-top:4px;color:#fff;text-shadow:1px 1px #111;">スペース区切りで複数条件OK。ひらがな・カタカナどちらでも探せます。タイプ・とくせい・「技:わざ名」でも検索できます。</p>
            </div>
            <div id="opponent-pokemon-selection-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            </div>
             <div class="text-center mt-4 flex flex-wrap justify-center gap-3">
                <button id="random-opponent-button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md">ランダムにえらぶ</button>
                <button id="confirm-opponent-selection-button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md" disabled>3匹を決定</button>
            </div>
        </div>
        
        <div id="opponent-item-selection-screen" class="hidden p-4">
            <h2 id="opponent-item-selection-title" class="text-center text-lg md:text-2xl mb-4 text-outline">あいての もちものを えらんでくれ！</h2>
            <div id="opponent-item-selection-preview" class="pokemon-selection-preview" aria-live="polite"></div>
            <div id="opponent-item-selection-grid" class="flex flex-wrap justify-center items-center gap-4"></div>
            <div class="text-center mt-4">
                <button id="confirm-opponent-items-button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md" disabled>3匹分の持ち物を決定</button>
            </div>
        </div>
        
        <div id="tera-selection-screen" class="hidden p-4" style="display:none;">
            <h2 id="tera-selection-title" class="text-center text-lg md:text-2xl mb-2 text-outline">テラスタイプを えらんでくれ！</h2>
            <p id="tera-selection-progress" class="text-center text-sm mb-4 text-outline"></p>
            <div id="tera-selection-grid" class="flex flex-wrap justify-center items-center gap-3"></div>
        </div>

        <div id="difficulty-selection-screen" class="hidden p-4">
            <h2 class="text-center text-lg md:text-2xl mb-4 text-outline">あいての つよさを えらんでくれ！</h2>
            <div id="difficulty-selection-grid" class="flex flex-wrap justify-center items-center gap-4">
            </div>
        </div>

<div id="team-preview-screen" class="hidden p-4" style="display:none;">
            <h2 class="text-center text-lg md:text-2xl mb-4 text-outline">みせあい！ たたかう 3匹を えらんでくれ！</h2>
            <div class="tp-wrap">
                <div class="tp-panel tp-player">
                    <div class="tp-name">じぶん</div>
                    <div id="tp-player-list" class="tp-list"></div>
                </div>
                <div class="tp-panel tp-opponent">
                    <div class="tp-name">あいて</div>
                    <div id="tp-opponent-list" class="tp-list"></div>
                </div>
            </div>
            <div id="tp-timer" class="tp-timer">
                <div class="tp-timer-label">SELECT TIME</div>
                <div id="tp-timer-text" class="tp-time">01:30</div>
            </div>
            <p id="tp-order" class="tp-order"></p>
            <div class="tp-actions">
                <button id="tp-reset-button" type="button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md">えらびなおす</button>
                <button id="tp-confirm-button" type="button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md" disabled>3匹を決定</button>
            </div>
        </div>

<div id="battle-screen"
     class="hidden nes-container relative aspect-[4/3] w-full p-2">
    <div id="turn-counter" class="absolute top-4 left-4 text-sm bg-black/50 text-white p-1 rounded">ターン: 1</div>
    <div id="battle-status-stack" class="absolute top-12 left-4 flex flex-col items-start gap-1 z-20 max-w-[48%]">
        <div id="rating-display" class="text-sm bg-black/50 text-white p-1 rounded" style="display:none !important;"></div>
        <button id="opponent-team-button" type="button" class="text-sm bg-black/50 text-white p-1 rounded border border-white/60 cursor-pointer">相手のポケモン</button>
        <div id="weather-indicator" class="text-sm bg-black/50 text-white p-1 rounded hidden"></div>
        <div id="field-indicator" class="text-sm bg-black/50 text-white p-1 rounded hidden"></div>
    </div>
            <div id="screen-overlay">
                <div id="game-over-screen" class="w-full h-full hidden items-center justify-center flex-col z-30 text-white">
                    <p id="game-over-text" class="text-lg mb-4 text-center"></p>
                    <button id="restart-button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md">はじめから もどる</button>
                </div>
                <div id="reset-confirm-screen"
     class="w-full h-full hidden items-center justify-center flex-col z-30 text-white">

    <p class="text-lg mb-4">
        レートと戦績を<br>
        リセットしますか？
    </p>

    <div class="flex gap-4">
        <button id="reset-yes-button"
            class="btn-danger border-2 border-gray-800 px-4 py-2 rounded">
            はい
        </button>

        <button id="reset-no-button"
            class="btn-neutral border-2 border-gray-800 px-4 py-2 rounded">
            いいえ
        </button>
    </div>

</div>
            </div>
            <div id="opponent-area" class="absolute top-5 right-12 w-2/5 max-w-[300px] flex flex-col items-center">
                <div class="nes-container bg-white/80 p-2 w-full mt-[-2px]">
                    <div class="flex justify-between items-center mb-1">
                        <div class="flex items-center">
                           <span id="opponent-name" class="text-sm"></span>
                           <span id="opponent-status" class="status-badge"></span>
                           <div id="opponent-substitute" class="sub-marker">みがわり</div>
                        </div>
                        <span id="opponent-level" class="text-sm">Lv.50</span>
                    </div>
                    <div class="hp-bar-container">
                        <div id="opponent-hp" class="hp-bar"></div>
                    </div>
                    <div id="opponent-hp-text" class="font-pixel text-xs mt-1 font-bold">
    <span id="opponent-current-hp">--</span>
    <span id="opponent-max-hp">--</span>
</div>
<div id="opponent-stat-display" class="text-xs mt-1 text-left"></div>

                </div>
                <div class="relative pokemon-sprite-stage">
                    <div id="opponent-tooltip" class="absolute top-full mt-2 hidden nes-container bg-white/95 p-2 text-xs z-10 w-48 text-center left-1/2 -translate-x-1/2"></div>
                    <img id="opponent-sprite" src="" alt="Opponent Pokemon">
                </div>
            </div>

<div id="player-area" class="battle-ui-shift absolute bottom-32 sm:bottom-36 left-12 w-2/5 max-w-[300px] flex flex-col items-center">

    <div class="relative pokemon-sprite-stage" style="top:10px;">
        <div id="player-tooltip" class="absolute bottom-full mb-2 hidden nes-container bg-white/95 p-2 text-xs z-10 w-48 text-center left-1/2 -translate-x-1/2"></div>
        <img id="player-sprite" src="" alt="Player Pokemon">
    </div>

    <div class="nes-container bg-white/80 p-2 w-full relative top-2">
        <div class="flex justify-between items-center mb-1">
            <div class="flex items-center">
                <span id="player-name" class="text-sm"></span>
                <span id="player-status" class="status-badge"></span>
                <div id="player-substitute" class="sub-marker">みがわり</div>
            </div>
            <span id="player-level" class="text-sm">Lv.50</span>
        </div>

        <div class="hp-bar-container">
            <div id="player-hp" class="hp-bar"></div>
        </div>

        <div class="text-right text-sm mt-1 font-bold">
            <span id="player-current-hp"></span> /
            <span id="player-max-hp"></span>
        </div>

        <div id="player-stat-display" class="text-xs mt-1 text-right"></div>
    </div>
    </div>

<div id="menu"
     class="absolute bottom-0 left-0 right-0 min-h-[120px] max-h-[220px]
            bg-white nes-container m-2 p-2 grid grid-cols-2 gap-2 text-xs sm:text-base">
          
    <!-- 左側 -->
    <div id="message-log"
         class="col-span-1 p-2 border-2 border-gray-800 rounded flex items-center justify-center">
        <p id="message-text">どうする？</p>
    </div>

    <!-- 右側 -->
    <div class="col-span-1">

        <!-- 最初だけ表示 -->
<div id="battle-menu" class="grid grid-cols-2 gap-2">

<button id="fight-button"
class="border-2 border-gray-800 rounded p-1 btn-primary">
たたかう
</button>

<button id="pokemon-button"
class="border-2 border-gray-800 rounded p-1 btn-secondary">
ポケモン
</button>

<button id="surrender-button"
class="col-span-2 border-2 border-gray-800 rounded p-1 btn-danger">
にげる
</button>

</div>

        <!-- 戦うを押したら表示 -->
        <div id="moves-container"
             class="hidden grid grid-cols-2 gap-2">
        </div>

    </div>

</div>
<div id="win-screen" class="absolute bottom-0 left-0 right-0 h-28 sm:h-32 m-2 p-2 hidden items-center justify-center flex-col">
                <p id="win-text" class="text-lg mb-4"></p>
                <button id="win-restart-button" class="btn-primary border-2 border-gray-800 font-bold py-2 px-4 rounded shadow-md">はじめから もどる</button>
            </div>
    </div>
        </div>
    </div>

<script>
document.addEventListener('DOMContentLoaded', () => {
    // localStorage が無効・容量超過・プライベートモード等でもゲーム本体を停止させない。
    const safeStorage = {
        getItem(key) {
            try { return window.localStorage.getItem(key); } catch (error) { return null; }
        },
        setItem(key, value) {
            try { window.localStorage.setItem(key, String(value)); return true; } catch (error) { return false; }
        },
        removeItem(key) {
            try { window.localStorage.removeItem(key); return true; } catch (error) { return false; }
        }
    };
    const safeSessionStorage = {
        getItem(key) {
            try { return window.sessionStorage.getItem(key); } catch (error) { return null; }
        },
        setItem(key, value) {
            try { window.sessionStorage.setItem(key, String(value)); return true; } catch (error) { return false; }
        },
        removeItem(key) {
            try { window.sessionStorage.removeItem(key); return true; } catch (error) { return false; }
        }
    };
    // スマホ用レイアウトはオープニング画面のスイッチで切替。設定は次回も維持する。
    const smartphoneModeButton = document.getElementById('smartphone-mode-toggle-button');
    let smartphoneModeEnabled = false;
    try { smartphoneModeEnabled = safeStorage.getItem('pokemonBattleSmartphoneMode') === 'on'; } catch (e) {}
    function applySmartphoneMode() {
        document.body.classList.toggle('smartphone-mode', smartphoneModeEnabled);
        if (smartphoneModeButton) {
            smartphoneModeButton.textContent = 'スマホモード\n' + (smartphoneModeEnabled ? 'ON' : 'OFF');
            smartphoneModeButton.classList.toggle('btn-success', smartphoneModeEnabled);
            smartphoneModeButton.classList.toggle('btn-neutral', !smartphoneModeEnabled);
        }
    }
    applySmartphoneMode();

    // 画面の明暗設定：自動 → ライト → ダーク。設定は次回起動時も維持。
    const themeToggleButton = document.getElementById('theme-toggle-button');
    let colorTheme = safeStorage.getItem('pokemonBattleTheme') || 'auto';
    if (!['auto', 'light', 'dark'].includes(colorTheme)) colorTheme = 'auto';
    const systemDarkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    function applyColorTheme() {
        const useDark = colorTheme === 'dark' || (colorTheme === 'auto' && !!systemDarkQuery?.matches);
        document.body.classList.toggle('dark-mode', useDark);
        if (themeToggleButton) {
            const label = { auto: '自動', light: 'ライト', dark: 'ダーク' }[colorTheme];
            themeToggleButton.textContent = '画面の明暗\n' + label;
            themeToggleButton.classList.toggle('btn-success', colorTheme === 'dark');
            themeToggleButton.classList.toggle('btn-neutral', colorTheme !== 'dark');
        }
    }
    applyColorTheme();
    themeToggleButton?.addEventListener('click', () => {
        colorTheme = ({ auto: 'light', light: 'dark', dark: 'auto' })[colorTheme];
        safeStorage.setItem('pokemonBattleTheme', colorTheme);
        applyColorTheme();
    });
    systemDarkQuery?.addEventListener?.('change', () => {
        if (colorTheme === 'auto') applyColorTheme();
    });

    // レトロゲーム風の8bit効果音（Web Audioで合成。外部音源なし）
    let retroAudio = null;
    let retroSoundOn = safeStorage.getItem('pokemonBattleSound') !== 'off';
    const savedRetroVolume = safeStorage.getItem('pokemonBattleSoundVolume');
    let retroVolume = savedRetroVolume === null ? 35 : Number(savedRetroVolume);
    if (!Number.isFinite(retroVolume) || retroVolume < 0 || retroVolume > 100) retroVolume = 35;
    const soundToggleButton = document.getElementById('sound-toggle-button');
    const soundVolume = document.getElementById('sound-volume');
    function syncRetroSoundControls() {
        if (soundToggleButton) {
            soundToggleButton.textContent = '効果音\n' + (retroSoundOn ? 'ON' : 'OFF');
            soundToggleButton.classList.toggle('btn-success', retroSoundOn);
            soundToggleButton.classList.toggle('btn-neutral', !retroSoundOn);
        }
        if (soundVolume) soundVolume.value = String(retroVolume);
        const value = document.getElementById('sound-volume-value');
        if (value) value.textContent = retroVolume + '%';
    }
    async function unlockRetroAudio() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return false;
            if (!retroAudio) retroAudio = new AudioCtx();
            if (retroAudio.state !== 'running') await retroAudio.resume();
            return retroAudio.state === 'running';
        } catch (_) {
            return false;
        }
    }
    function playRetroSound(kind = 'tap') {
        if (!retroSoundOn || retroVolume <= 0) return;
        // resume() の完了前に currentTime を使うと、ブラウザによっては音が欠落する。
        unlockRetroAudio().then(ready => {
            if (!ready || !retroAudio || !retroSoundOn || retroVolume <= 0) return;
            try {
                const now = retroAudio.currentTime;
                const notes = kind === 'select' ? [[660, 0, .075], [990, .075, .09]]
                    : kind === 'confirm' ? [[523, 0, .07], [784, .065, .08], [1047, .13, .11]]
                    : kind === 'hit-heavy' ? [[105, 0, .09], [72, .075, .14], [48, .19, .16]]
                    : kind === 'hit-medium' ? [[145, 0, .065], [95, .06, .105]]
                    : kind === 'hit-light' || kind === 'hit' ? [[220, 0, .045], [165, .045, .065]]
                    : kind === 'faint' ? [[392, 0, .12], [294, .13, .14], [196, .28, .22]]
                    : kind === 'attack' ? [[740, 0, .045], [520, .045, .07]]
                    : kind === 'mega' ? [[392,0,.12],[587,.10,.12],[784,.20,.16],[1175,.34,.24]]
                    : kind === 'dynamax' ? [[110,0,.18],[165,.16,.18],[220,.32,.25],[330,.50,.28]]
                    : kind === 'tera' ? [[523,0,.10],[659,.09,.10],[784,.18,.12],[1047,.30,.22]]
                    : kind === 'zmove' ? [[440,0,.08],[660,.08,.08],[880,.16,.10],[1320,.27,.20]]
                    : kind === 'victory' ? [[523,0,.13],[659,.13,.13],[784,.26,.13],[1047,.39,.28],[784,.70,.12],[1047,.82,.36]]
                    : kind === 'defeat' ? [[659,0,.18],[587,.19,.18],[523,.38,.22],[392,.62,.28],[330,.92,.42]]
                    : kind === 'shiny' ? [[1568,0,.07],[2093,.075,.09],[2637,.17,.16],[3136,.28,.22]]
                    : [[440, 0, .045]];
                notes.forEach(([hz, delay, duration]) => {
                    const oscillator = retroAudio.createOscillator();
                    const gain = retroAudio.createGain();
                    oscillator.type = kind === 'shiny' ? 'sine' : 'square';
                    oscillator.frequency.setValueAtTime(hz, now + delay);
                    gain.gain.setValueAtTime(0.0001, now + delay);
                    gain.gain.linearRampToValueAtTime((retroVolume / 100) * 0.045, now + delay + 0.006);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
                    oscillator.connect(gain);
                    gain.connect(retroAudio.destination);
                    oscillator.start(now + delay);
                    oscillator.stop(now + delay + duration + 0.01);
                    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
                });
            } catch (_) {}
        });
    }
    // 変身・Zワザの専用演出と専用効果音。
    async function playBattleTransformationEffect(kind, pokemon) {
        const battleScreen = document.getElementById('battle-screen');
        if (!battleScreen || !pokemon) return;
        // 演出対象のポケモン画像の位置・大きさに合わせてエフェクトを配置する。
        const sprite = pokemon === playerPokemon
            ? document.getElementById('player-sprite')
            : pokemon === opponentPokemon
                ? document.getElementById('opponent-sprite')
                : null;
        const target = sprite?.closest('.pokemon-sprite-stage') || sprite;
        if (!target) return;
        const screenRect = battleScreen.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        let layer = document.getElementById('battle-effect-layer');
        if (!layer) {
            layer = document.createElement('div');
            layer.id = 'battle-effect-layer';
            battleScreen.appendChild(layer);
        }
        layer.innerHTML = '';
        layer.style.inset = 'auto';
        layer.style.left = (targetRect.left - screenRect.left) + 'px';
        layer.style.top = (targetRect.top - screenRect.top) + 'px';
        layer.style.width = targetRect.width + 'px';
        layer.style.height = targetRect.height + 'px';
        const flash = document.createElement('div');
        flash.className = 'battle-transformation-flash ' + kind;
        flash.setAttribute('aria-hidden', 'true');
        layer.appendChild(flash);
        playRetroSound(kind);
        await new Promise(resolve => setTimeout(resolve, 850));
        if (flash.parentNode === layer) flash.parentNode.removeChild(flash);
        layer.style.cssText = '';
    }

    // iOS / Chrome の自動再生制限に備え、最初のユーザー操作で音声を解放する。
    document.addEventListener('pointerdown', () => { unlockRetroAudio(); }, true);
    document.addEventListener('keydown', () => { unlockRetroAudio(); }, true);
    soundToggleButton?.addEventListener('click', () => {
        retroSoundOn = !retroSoundOn;
        safeStorage.setItem('pokemonBattleSound', retroSoundOn ? 'on' : 'off');
        syncRetroSoundControls();
        if (retroSoundOn) playRetroSound('confirm');
    });
    soundVolume?.addEventListener('input', () => {
        retroVolume = Number(soundVolume.value);
        safeStorage.setItem('pokemonBattleSoundVolume', String(retroVolume));
        syncRetroSoundControls();
    });
    // 実際の操作に合わせて短い8bit音を鳴らす。音声再生は最初の操作後に開始。
    document.addEventListener('click', (event) => {
        const target = event.target?.closest?.('button, .pokemon-card, .item-card, .difficulty-card');
        if (!target || target.disabled || target.id === 'sound-toggle-button') return;
        const id = target.id || '';
        const isDecision = /start|confirm|attack|move|battle|select|online-create|online-join/i.test(id);
        playRetroSound(isDecision ? 'select' : 'tap');
    }, true);
    syncRetroSoundControls();

    smartphoneModeButton?.addEventListener('click', () => {
        smartphoneModeEnabled = !smartphoneModeEnabled;
        try { safeStorage.setItem('pokemonBattleSmartphoneMode', smartphoneModeEnabled ? 'on' : 'off'); } catch (e) {}
        applySmartphoneMode();
    });
    // ============================================================
    // オフライン対応：PokéAPI / 使用率データを IndexedDB に保存
    // 取得済みデータは30日間キャッシュ優先。期限切れなら通信で更新し、
    // 通信に失敗した場合は保存済みデータを利用する。
    // ============================================================
    const POKE_CACHE_DB = 'pokemon-battle-pokeapi-cache-v1';
    const POKE_CACHE_STORE = 'json-responses';
    const POKE_CACHE_MAX_AGE = 30 * 24 * 60 * 60 * 1000;
    const pokeMemoryCache = new Map();
    let pokeDbPromise = null;
    function pokeOpenCacheDb() {
        if (pokeDbPromise) return pokeDbPromise;
        pokeDbPromise = new Promise((resolve, reject) => {
            if (!('indexedDB' in window)) { reject(new Error('IndexedDB is unavailable')); return; }
            const request = indexedDB.open(POKE_CACHE_DB, 1);
            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(POKE_CACHE_STORE)) db.createObjectStore(POKE_CACHE_STORE, { keyPath: 'url' });
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error || new Error('IndexedDB open failed'));
            request.onblocked = () => reject(new Error('IndexedDB open blocked'));
        }).catch(error => { pokeDbPromise = null; throw error; });
        return pokeDbPromise;
    }
    async function pokeCacheRead(url) {
        if (pokeMemoryCache.has(url)) return pokeMemoryCache.get(url);
        try {
            const db = await pokeOpenCacheDb();
            const row = await new Promise((resolve, reject) => {
                const tx = db.transaction(POKE_CACHE_STORE, 'readonly');
                const req = tx.objectStore(POKE_CACHE_STORE).get(url);
                req.onsuccess = () => resolve(req.result || null);
                req.onerror = () => reject(req.error);
            });
            if (row && Object.prototype.hasOwnProperty.call(row, 'data')) {
                pokeMemoryCache.set(url, row);
                return row;
            }
        } catch (e) { /* IndexedDB が使えない環境ではネットワーク取得にフォールバック */ }
        return null;
    }
    async function pokeCacheWrite(url, data) {
        const row = { url, data, savedAt: Date.now() };
        pokeMemoryCache.set(url, row);
        try {
            const db = await pokeOpenCacheDb();
            await new Promise((resolve, reject) => {
                const tx = db.transaction(POKE_CACHE_STORE, 'readwrite');
                tx.objectStore(POKE_CACHE_STORE).put(row);
                tx.oncomplete = resolve;
                tx.onerror = () => reject(tx.error);
                tx.onabort = () => reject(tx.error || new Error('IndexedDB write aborted'));
            });
        } catch (e) { /* メモリキャッシュは引き続き利用 */ }
    }
    async function customFetchJson(url) {
        const cached = await pokeCacheRead(url);
        const isFresh = cached && Number(cached.savedAt) && (Date.now() - cached.savedAt < POKE_CACHE_MAX_AGE);
        if (isFresh) return cached.data;
        try {
            const response = await fetch(url, { cache: 'no-cache' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            await pokeCacheWrite(url, data);
            return data;
        } catch (error) {
            if (cached) return cached.data;
            throw error;
        }
    }
    // GitHub Pages 等の HTTPS 配信では、画面本体と静的アセットも Service Worker で保存。
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    // --- DOM Elements ---
    const gameContainer = document.getElementById('game-container');
    const openingScreen = document.getElementById('opening-screen');
    const historyScreen = document.getElementById('history-screen');
    const openingStats = document.getElementById('opening-stats');
    const historySummary = document.getElementById('history-summary');
    const historyList = document.getElementById('history-list');
    const startBattleButton = document.getElementById('start-battle-button');
    const historyButton = document.getElementById('history-button');
    const openingResetButton = document.getElementById('opening-reset-button');
    const historyBackButton = document.getElementById('history-back-button');
    const onlineBattleButton = document.getElementById('online-battle-button');
    const onlineLobby = document.getElementById('online-lobby');
    const onlineLobbyStatus = document.getElementById('online-lobby-status');
    const onlineCreateButton = document.getElementById('online-create-button');
    const onlineJoinButton = document.getElementById('online-join-button');
    const onlineCancelButton = document.getElementById('online-cancel-button');
    const onlineCreateArea = document.getElementById('online-create-area');
    const onlineJoinArea = document.getElementById('online-join-area');
    const onlineRoomInput = document.getElementById('online-room-input');
    const onlineRoomCodeArea = document.getElementById('online-room-code-area');
    const onlineRoomCode = document.getElementById('online-room-code');

    const selectionScreen = document.getElementById('selection-screen');
    const selectionTitle = document.getElementById('selection-title');
    const pokemonSelectionGrid = document.getElementById('pokemon-selection-grid');
    const randomPlayerButton = document.getElementById('random-player-button');
    const confirmPlayerSelectionButton = document.getElementById('confirm-player-selection-button');
    const confirmOpponentSelectionButton = document.getElementById('confirm-opponent-selection-button');
    const itemSelectionScreen = document.getElementById('item-selection-screen');
    randomPlayerButton.onclick = () => {
    selectRandomPlayerPokemon();
};
    const itemSelectionGrid = document.getElementById('item-selection-grid');
    const itemSelectionTitle = document.getElementById('item-selection-title');
    const confirmPlayerItemsButton = document.getElementById('confirm-player-items-button');
    const confirmOpponentItemsButton = document.getElementById('confirm-opponent-items-button');
    const opponentSelectionScreen = document.getElementById('opponent-selection-screen');
    const opponentPokemonSelectionGrid = document.getElementById('opponent-pokemon-selection-grid');
    const playerPokemonSearch = document.getElementById('player-pokemon-search');
    const opponentPokemonSearch = document.getElementById('opponent-pokemon-search');
    function filterPokemonSelectionCards(grid, query) {
      if(!grid)return;
      const toolbarSide = grid === pokemonSelectionGrid ? 'player' : (grid === opponentPokemonSelectionGrid ? 'opponent' : null);
      if (toolbarSide && typeof pokemonFilterState !== 'undefined' && pokemonFilterState[toolbarSide]) { applyPokemonFilters(toolbarSide); return; }
      const q=String(query||'').trim().toLocaleLowerCase();
      grid.querySelectorAll('[data-pokemon-key]').forEach(card=>{
        const key=card.dataset.pokemonKey;
        const p=pokemonBaseData[key];
        const matches=!q || (p && pokemonSearchMatches(q,key,p));
        card.style.display=matches?'':'none';
      });
    }
    if(playerPokemonSearch)playerPokemonSearch.addEventListener('input',()=>filterPokemonSelectionCards(pokemonSelectionGrid,playerPokemonSearch.value));
    if(opponentPokemonSearch)opponentPokemonSearch.addEventListener('input',()=>filterPokemonSelectionCards(opponentPokemonSelectionGrid,opponentPokemonSearch.value));
    confirmPlayerSelectionButton?.addEventListener('click', () => {
        if (selectedPlayerKeys.length !== getPickCount()) return;
        currentPlayerItemIndex = 0;
        selectedPlayerItemNames = [];
        showItemSelection();
    });
    confirmOpponentSelectionButton?.addEventListener('click', () => {
        if (selectedOpponentKeys.length !== getPickCount()) return;
        currentOpponentItemIndex = 0;
        selectedOpponentItemNames = [];
        showOpponentItemSelection();
    });
    confirmPlayerItemsButton?.addEventListener('click', () => {
        if (selectedPlayerItemNames.length !== getPickCount()) return;
        currentPlayerItemIndex = 3;
        if (onlineMode) {
            onlineLocalItemsReady = true;
            onlineLocalPartySent = true;
            // 相手には6匹の顔ぶれだけを見せる（持ち物は最終の3匹確定まで送らない）
            onlineSend({type:'party', keys:[...selectedPlayerKeys]});
            onlineShowWaiting('6匹の選出が完了しました。相手の選出を待っています…');
            onlineTryShowPreview();
            return;
        }
        showOpponentSelection();
    });
    confirmOpponentItemsButton?.addEventListener('click', () => {
        if (selectedOpponentItemNames.length !== getPickCount()) return;
        currentOpponentItemIndex = getPickCount();
        showDifficultySelection();
    });
    const randomOpponentButton = document.getElementById('random-opponent-button');
    const opponentItemSelectionScreen = document.getElementById('opponent-item-selection-screen');
    const opponentItemSelectionGrid = document.getElementById('opponent-item-selection-grid');
    const opponentItemSelectionTitle = document.getElementById('opponent-item-selection-title');
    const difficultySelectionScreen = document.getElementById('difficulty-selection-screen');
    const difficultySelectionGrid = document.getElementById('difficulty-selection-grid');
    const teamPreviewScreen = document.getElementById('team-preview-screen');
    const battleScreen = document.getElementById('battle-screen');
    const player = { nameEl: document.getElementById('player-name'), hpBar: document.getElementById('player-hp'), currentHpEl: document.getElementById('player-current-hp'), maxHpEl: document.getElementById('player-max-hp'), sprite: document.getElementById('player-sprite'), tooltip: document.getElementById('player-tooltip'), statusEl: document.getElementById('player-status') };
    const opponent = { nameEl: document.getElementById('opponent-name'), hpBar: document.getElementById('opponent-hp'), sprite: document.getElementById('opponent-sprite'), tooltip: document.getElementById('opponent-tooltip'), statusEl: document.getElementById('opponent-status') };
    const messageText = document.getElementById('message-text');
    const movesContainer = document.getElementById('moves-container');
    const menu = document.getElementById('menu');
    const gameOverScreen = document.getElementById('game-over-screen');
    const gameOverText = document.getElementById('game-over-text');
    const restartButton = document.getElementById('restart-button');
    const winScreen = document.getElementById('win-screen');
    const winText = document.getElementById('win-text');
    const winRestartButton = document.getElementById('win-restart-button');
    const screenOverlay = document.getElementById('screen-overlay');
    const resetConfirmScreen =
document.getElementById("reset-confirm-screen");

const resetYesButton =
document.getElementById("reset-yes-button");

const resetNoButton =
document.getElementById("reset-no-button");


    function hideGameScreens() {
        selectionScreen.style.display = 'none';
        itemSelectionScreen.style.display = 'none';
        opponentSelectionScreen.style.display = 'none';
        opponentItemSelectionScreen.style.display = 'none';
        difficultySelectionScreen.style.display = 'none'; if (typeof teamPreviewScreen !== 'undefined' && teamPreviewScreen) teamPreviewScreen.style.display = 'none';
        battleScreen.style.display = 'none';
        if (typeof screenOverlay !== 'undefined') screenOverlay.classList.remove('active');
        if (typeof gameOverScreen !== 'undefined') gameOverScreen.style.display = 'none';
        if (typeof winScreen !== 'undefined') winScreen.style.display = 'none';
    }

    function updateOpeningStats() {
        openingStats.innerHTML = `
            <div>レート：<strong>${rating}</strong></div>
            <div>レート変動：<strong>${ratingEnabled ? 'ON' : 'OFF'}</strong></div>
            <div>テラスタルルール：<strong>${teraRuleEnabled ? 'ON' : 'OFF'}</strong></div>
            <div>ダイマックスルール：<strong>${dynamaxRuleEnabled ? 'ON' : 'OFF'}</strong></div>
            <div>ランク：${getRank()}</div>
            <div>戦績：${winCount}勝 ${loseCount}敗</div>
            <div>連勝：${winStreak}　連敗：${loseStreak}</div>
        `;
    }

    function saveMatchHistory(result, playerTeamForHistory = playerTeam, opponentTeamForHistory = opponentTeam) {
        const playerPokemonNames = Array.isArray(playerTeamForHistory)
            ? playerTeamForHistory.map(p => getShownName(p))
            : [];
        const opponentPokemonNames = Array.isArray(opponentTeamForHistory)
            ? opponentTeamForHistory.map(p => getShownName(p))
            : [];

        matchHistory.push({
            result,
            rating,
            playerPokemonNames,
            opponentPokemonNames,
            date: new Date().toLocaleString('ja-JP', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            })
        });

        // 常に直近30戦だけ保存
        matchHistory = matchHistory.slice(-30);
        safeStorage.setItem('matchHistory', JSON.stringify(matchHistory));
    }

    function renderHistory() {
        historySummary.innerHTML = `
            <div>現在のレート：<strong>${rating}</strong></div>
            <div>通算戦績：${winCount}勝 ${loseCount}敗</div>
            <div>表示：直近${matchHistory.length}戦</div>
        `;

        if (matchHistory.length === 0) {
            historyList.innerHTML = `
                <div class="p-6 text-center text-sm">
                    まだ対戦履歴がありません。
                </div>
            `;
            return;
        }

        const rows = [...matchHistory].reverse().map((match, index) => {
            const isWin = match.result === 'win';
            const playerNames = Array.isArray(match.playerPokemonNames) && match.playerPokemonNames.length
                ? match.playerPokemonNames
                : ['不明', '不明', '不明'];
            const opponentNames = Array.isArray(match.opponentPokemonNames) && match.opponentPokemonNames.length
                ? match.opponentPokemonNames
                : ['不明', '不明', '不明'];

            return `
                <div class="history-row ${isWin ? 'history-win' : 'history-lose'}">
                    <div class="history-number">${matchHistory.length - index}戦目</div>
                    <div class="history-result">
                        <strong>${isWin ? '勝利' : '敗北'}</strong>
                        <div class="history-teams">
                            <div><span class="history-team-label">自分</span>${playerNames.map(name => `<div>${name}</div>`).join('')}</div>
                            <div><span class="history-team-label">相手</span>${opponentNames.map(name => `<div>${name}</div>`).join('')}</div>
                        </div>
                    </div>
                    <div>レート ${match.rating}<br>${match.date}</div>
                </div>
            `;
        }).join('');

        historyList.innerHTML = rows;
    }

    function showOpeningScreen() {
        hideGameScreens();

        // 初回起動でも確実にオープニングを表示
        openingScreen.classList.remove('hidden');
        openingScreen.style.display = 'block';

        historyScreen.classList.add('hidden');
        historyScreen.style.display = 'none';

        gameContainer.style.display = 'none';

        updateOpeningStats();
    }

    function showHistoryScreen() {
        hideGameScreens();

        openingScreen.classList.add('hidden');
        openingScreen.style.display = 'none';

        historyScreen.classList.remove('hidden');
        historyScreen.style.display = 'block';

        gameContainer.style.display = 'none';

        renderHistory();
    }

    function startBattleFromOpening() {
        openingScreen.classList.add('hidden');
        openingScreen.style.display = 'none';

        historyScreen.classList.add('hidden');
        historyScreen.style.display = 'none';

        gameContainer.style.display = 'block';

        // 新しい対戦を始めるたびに、前回の選出状態を完全にリセット
        // （前回と同じポケモンを選んだときに、4匹目まで選べてしまう原因を防止）
        onlineBattleStarted = false;
        onlineBattleStartSent = false;
        selectedPlayerKeys = [];
        selectedPlayerItemNames = [];
        selectedPlayerTeraTypes = [];
        selectedOpponentKeys = [];
        selectedOpponentItemNames = [];
        selectedOpponentTeraTypes = [];
        currentPlayerItemIndex = 0;
        currentOpponentItemIndex = 0;
        selectedPlayerKey = undefined;
        selectedPlayerItemName = undefined;
        selectedOpponentKey = undefined;
        selectedOpponentItemName = undefined;

        showPlayerSelection();
    }

    function resetAllRecords() {
        rating = 1;
        winCount = 0;
        loseCount = 0;
        winStreak = 0;
        loseStreak = 0;
        matchHistory = [];

        safeStorage.setItem("rating", rating);
        safeStorage.setItem("wins", winCount);
        safeStorage.setItem("losses", loseCount);
        safeStorage.setItem("winStreak", winStreak);
        safeStorage.setItem("loseStreak", loseStreak);
        safeStorage.removeItem("matchHistory");

        updateRating();
        updateOpeningStats();
    }

    // ===== 端末保存パーティー（最大6セット） =====
    const PARTY_STORAGE_KEY = 'pokemonBattleSavedPartyV1';
    const PARTY_SLOT_COUNT = 6;
    const partyRegisterModal = document.getElementById('party-register-modal');
    const partyRegisterSlots = document.getElementById('party-register-slots');
    const partyRegisterStatus = document.getElementById('party-register-status');
    const partyRegisterOpenButton = document.getElementById('party-register-open-button');
    const partyRegisterCloseButton = document.getElementById('party-register-close-button');
    const partyRegisterSaveButton = document.getElementById('party-register-save-button');
    const partyRegisterNumber = document.getElementById('party-register-number');
    const useRegisteredPartyButton = document.getElementById('use-registered-party-button');
    const registeredPartySelect = document.getElementById('registered-party-select');
    let partyRegisterSelects = [];
    let editingPartyIndex = 0;

    function isValidSavedParty(party) {
        return Array.isArray(party) && party.length === 6 &&
            party.every(slot => slot && typeof slot.pokemonKey === 'string' &&
                typeof slot.itemName === 'string' && pokemonBaseData[slot.pokemonKey] && items[slot.itemName]);
    }

    function readSavedParties() {
        const empty = Array(PARTY_SLOT_COUNT).fill(null);
        try {
            const value = JSON.parse(safeStorage.getItem(PARTY_STORAGE_KEY) || 'null');
            if (!value) return empty;
            // 以前の形式（6匹分の配列）はパーティー1として引き継ぐ。
            if (isValidSavedParty(value)) {
                empty[0] = value;
                return empty;
            }
            if (value && value.version === 2 && Array.isArray(value.parties)) {
                for (let i = 0; i < PARTY_SLOT_COUNT; i++) {
                    if (isValidSavedParty(value.parties[i])) empty[i] = value.parties[i];
                }
            }
            return empty;
        } catch (error) {
            return empty;
        }
    }

    function saveParties(parties) {
        return safeStorage.setItem(PARTY_STORAGE_KEY, JSON.stringify({version:2,parties}));
    }

    // 他の枠で選択済みのポケモン・持ち物は、選べないようにして「(選択済み)」と表示する
    function refreshPartyDuplicates() {
        const usedPokemon = partyRegisterSelects.map(s => s.pokemonSelect.value).filter(Boolean);
        const usedItems = partyRegisterSelects.map(s => s.itemSelect.value).filter(v => v && v !== 'メガストーン');
        partyRegisterSelects.forEach(({pokemonSelect, itemSelect}) => {
            Array.from(pokemonSelect.options).forEach(opt => {
                if (!opt.value) return;
                const taken = opt.value !== pokemonSelect.value && usedPokemon.includes(opt.value);
                opt.disabled = taken;
                opt.textContent = opt.textContent.replace(/ ?\[選択済み\]$/, '') + (taken ? ' [選択済み]' : '');
            });
            Array.from(itemSelect.options).forEach(opt => {
                if (!opt.value) return;
                const taken = opt.value !== itemSelect.value && usedItems.includes(opt.value);
                opt.disabled = taken;
                opt.textContent = opt.textContent.replace(/ ?\[選択済み\]$/, '') + (taken ? ' [選択済み]' : '');
            });
        });
    }

    function renderPartyRegisterSlots() {
        partyRegisterSlots.innerHTML = '';
        partyRegisterSelects = [];
        const parties = readSavedParties();
        const saved = parties[editingPartyIndex] || [];
        const pokemonOptions = Object.entries(pokemonBaseData).map(([key, pokemon]) => ({value:key,label:pokemon.name + '（' + [].concat(pokemon.types).join('/') + '）'}));
        const itemOptions = Object.keys(items).map(name => ({value:name,label:name}));
        for (let i = 0; i < 6; i++) {
            const row = document.createElement('div');
            row.style.cssText = 'display:grid;grid-template-columns:38px 54px minmax(0,1fr) 46px minmax(0,1fr);gap:8px;align-items:center;padding:8px;border:1px solid #cbd5e1;border-radius:8px;';
            const infoBox = document.createElement('div');
            infoBox.style.cssText = 'grid-column:1 / -1;font-size:.72rem;line-height:1.6;color:#334155;background:#f1f5f9;border-radius:6px;padding:5px 8px;';
            const label = document.createElement('strong');
            label.textContent = String(i + 1) + '匹目';
            label.style.cssText = 'font-size:.8rem;text-align:center;';
            const pokemonImageBox = document.createElement('div');
            const itemImageBox = document.createElement('div');
            pokemonImageBox.style.cssText = 'width:54px;height:54px;display:flex;align-items:center;justify-content:center;';
            itemImageBox.style.cssText = 'width:46px;height:46px;display:flex;align-items:center;justify-content:center;';
            const pokemonSelect = document.createElement('select');
            const itemSelect = document.createElement('select');
            for (const [select, options, placeholder] of [[pokemonSelect,pokemonOptions,'ポケモンを選択'],[itemSelect,itemOptions,'持ち物を選択']]) {
                select.style.cssText = 'min-width:0;width:100%;padding:9px 5px;border:1px solid #94a3b8;border-radius:6px;background:white;color:#111;font-size:.82rem;';
                const empty = document.createElement('option'); empty.value = ''; empty.textContent = placeholder; select.appendChild(empty);
                if (select === itemSelect) {
                    // 持ち物はカテゴリごとにまとめて表示（数が増えても探しやすくする）
                    const groups = new Map();
                    options.forEach(option => { const c = getItemCategories(option.value)[0]; if (!groups.has(c)) groups.set(c, []); groups.get(c).push(option); });
                    ITEM_CATEGORIES.forEach(cat => {
                        const list = groups.get(cat.id); if (!list) return;
                        const og = document.createElement('optgroup'); og.label = cat.label;
                        list.forEach(option => { const el = document.createElement('option'); el.value = option.value; el.textContent = option.label; og.appendChild(el); });
                        select.appendChild(og);
                    });
                } else {
                    options.forEach(option => { const el = document.createElement('option'); el.value = option.value; el.textContent = option.label; select.appendChild(el); });
                }
            }
            // ポケモン名の入力検索：入力すると候補ボタンが出て、タップ/Enterで選べる
            const normSearch = str => String(str || '').normalize('NFKC').toLowerCase()
                .replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
            const allTypeNames = Object.keys(typeColors);
            const searchInput = document.createElement('input');
            searchInput.type = 'text';
            searchInput.placeholder = '🔍 名前で検索（例：がぶ）';
            searchInput.autocomplete = 'off';
            searchInput.setAttribute('enterkeyhint', 'done');
            // 16px未満だとスマホで入力時に画面が拡大されるため16pxにする
            searchInput.style.cssText = 'width:100%;min-width:0;margin-bottom:4px;padding:7px 5px;border:1px solid #94a3b8;border-radius:6px;background:#fffbe6;color:#111;font-size:16px;';
            const suggestBox = document.createElement('div');
            suggestBox.style.cssText = 'display:none;margin-bottom:4px;border:1px solid #94a3b8;border-radius:6px;background:white;max-height:180px;overflow-y:auto;';
            const pickPokemon = key => {
                pokemonSelect.value = key;
                searchInput.value = '';
                suggestBox.style.display = 'none';
                suggestBox.replaceChildren();
                pokemonSelect.dispatchEvent(new Event('change'));
            };
            const currentMatches = () => {
                const q = normSearch(searchInput.value.trim());
                if (!q) return [];
                const takenKeys = partyRegisterSelects.map(sel => sel.pokemonSelect.value).filter(Boolean);
                const scored = [];
                pokemonOptions.forEach(option => {
                    const pk = pokemonBaseData[option.value];
                    const name = normSearch(pk.name);
                    const idText = normSearch((pk.id || '') + ' ' + option.value);
                    const typeHit = allTypeNames.some(t => normSearch(t) === q) && [].concat(pk.types).some(t => normSearch(t) === q);
                    let score = -1;
                    if (name.startsWith(q)) score = 0;
                    else if (name.includes(q)) score = 1;
                    else if (idText.includes(q)) score = 2;
                    else if (typeHit) score = 3;
                    if (score >= 0) scored.push({ option, score, taken: option.value !== pokemonSelect.value && takenKeys.includes(option.value) });
                });
                scored.sort((x, y) => x.score - y.score);
                return scored;
            };
            const renderSuggestions = () => {
                suggestBox.replaceChildren();
                const matches = currentMatches();
                if (!searchInput.value.trim()) { suggestBox.style.display = 'none'; return; }
                suggestBox.style.display = 'block';
                if (matches.length === 0) {
                    const none = document.createElement('div');
                    none.textContent = '見つかりません';
                    none.style.cssText = 'padding:6px;font-size:.75rem;color:#64748b;';
                    suggestBox.appendChild(none);
                    return;
                }
                matches.forEach(({ option, taken }) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.disabled = taken;
                    btn.textContent = option.label + (taken ? ' [選択済み]' : '');
                    btn.style.cssText = 'display:block;width:100%;text-align:left;padding:7px 6px;font-size:.78rem;border:0;border-bottom:1px solid #e2e8f0;background:' + (taken ? '#e5e7eb' : 'white') + ';color:' + (taken ? '#94a3b8' : '#111') + ';cursor:' + (taken ? 'not-allowed' : 'pointer') + ';';
                    btn.addEventListener('click', () => pickPokemon(option.value));
                    suggestBox.appendChild(btn);
                });
            };
            searchInput.addEventListener('input', renderSuggestions);
            searchInput.addEventListener('keydown', event => {
                if (event.key !== 'Enter') return;
                event.preventDefault();
                const first = currentMatches().find(m => !m.taken);
                if (first) pickPokemon(first.option.value);
            });
            const pokemonCell = document.createElement('div');
            pokemonCell.style.cssText = 'min-width:0;';
            pokemonCell.append(searchInput, suggestBox, pokemonSelect);
            // メガシンカが2種類あるポケモン＋メガストーンのときだけ、型の選択欄を出す
            const variantRow = document.createElement('div');
            variantRow.style.cssText = 'grid-column:1 / -1;display:none;font-size:.78rem;align-items:center;gap:6px;';
            const variantSelect = document.createElement('select');
            variantSelect.style.cssText = 'min-width:0;flex:1;padding:7px 5px;border:1px solid #94a3b8;border-radius:6px;background:white;color:#111;font-size:.8rem;';
            const variantLabel = document.createElement('span');
            variantLabel.textContent = 'メガシンカの型：';
            variantLabel.style.fontWeight = '700';
            variantRow.append(variantLabel, variantSelect);
            const updateVariantRow = () => {
                const pkv = pokemonBaseData[pokemonSelect.value];
                const vlist = pkv && getMegaVariantList(pkv.name);
                const show = !!vlist && itemSelect.value === 'メガストーン';
                variantRow.style.display = show ? 'flex' : 'none';
                if (!show) return;
                const prev = variantSelect.value || saved[i]?.megaVariant || vlist[0].key;
                variantSelect.replaceChildren();
                vlist.forEach(v => {
                    const o = document.createElement('option');
                    o.value = v.key;
                    o.textContent = `${v.label}（${v.styleLabel}）`;
                    variantSelect.appendChild(o);
                });
                variantSelect.value = vlist.some(v => v.key === prev) ? prev : vlist[0].key;
            };
            const updateSlotInfo = () => {
                updateVariantRow();
                infoBox.replaceChildren();
                const pk = pokemonBaseData[pokemonSelect.value];
                const it = items[itemSelect.value];
                if (!pk && !it) { infoBox.textContent = 'ポケモンと持ち物を選ぶと、タイプ・特性・能力がここに表示されます。'; return; }
                if (pk) {
                    const line1 = document.createElement('div');
                    const nm = document.createElement('strong'); nm.textContent = pk.name + ' ';
                    line1.appendChild(nm);
                    [].concat(pk.types).forEach(t => {
                        const b = document.createElement('span');
                        b.className = (typeColors[t] || 'bg-gray-200 text-black');
                        b.style.cssText = 'display:inline-block;padding:0 6px;margin-right:3px;border-radius:4px;font-size:.7rem;';
                        b.textContent = t; line1.appendChild(b);
                    });
                    if (typeof MEGA_DATA !== 'undefined' && MEGA_DATA[pk.name]) {
                        const m = document.createElement('span'); m.textContent = getMegaVariantList(pk.name) ? '★メガシンカ可（メガストーン／X・Yの2種類から型を選べます）' : '★メガシンカ可（メガストーン）';
                        m.style.cssText = 'color:#b45309;font-weight:700;'; line1.appendChild(m);
                    }
                    const line2 = document.createElement('div');
                    line2.textContent = '特性：' + pk.ability + '　HP' + pk.baseHp + ' 攻' + pk.baseAttack + ' 防' + pk.baseDefense + ' 特攻' + pk.baseSpAttack + ' 特防' + pk.baseSpDefense + ' 速' + pk.baseSpeed;
                    const line3 = document.createElement('div');
                    line3.textContent = '技：' + (pk.moves || []).map(mv => mv.name).join('・');
                    infoBox.append(line1, line2, line3);
                }
                if (it) {
                    const line4 = document.createElement('div');
                    line4.textContent = '持ち物：' + it.name + '　' + it.description;
                    infoBox.appendChild(line4);
                }
            };
            const updateSlotImages = () => {
                updateSlotInfo();
                pokemonImageBox.replaceChildren();
                itemImageBox.replaceChildren();
                const pokemon = pokemonBaseData[pokemonSelect.value];
                if (pokemon) {
                    const pokemonImage = createBattleAssetImage(getSpriteUrl({id:pokemon.id}), pokemon.name, 'w-full h-full object-contain');
                    if (pokemonImage) {
                        pokemonImageBox.appendChild(pokemonImage);
                        setPokemonSprite(pokemonImage, {id:pokemon.id}, false);
                    }
                }
                const itemName = itemSelect.value;
                if (itemName) {
                    const itemImage = createBattleAssetImage(getItemIconUrl(itemName), itemName, 'w-10 h-10 object-contain');
                    if (itemImage) itemImageBox.appendChild(itemImage);
                    else {
                        const fallback = document.createElement('span');
                        fallback.textContent = '🎒';
                        fallback.title = itemName;
                        fallback.style.fontSize = '1.35rem';
                        itemImageBox.appendChild(fallback);
                    }
                }
            };
            pokemonSelect.value = saved[i]?.pokemonKey || '';
            itemSelect.value = saved[i]?.itemName || '';
            pokemonSelect.addEventListener('change', () => { updateSlotImages(); refreshPartyDuplicates(); });
            itemSelect.addEventListener('change', () => { updateSlotImages(); refreshPartyDuplicates(); });
            row.append(label,pokemonImageBox,pokemonCell,itemImageBox,itemSelect,variantRow,infoBox);
            partyRegisterSlots.appendChild(row);
            partyRegisterSelects.push({pokemonSelect,itemSelect,variantSelect});
            updateSlotImages();
        }
        refreshPartyDuplicates();
        partyRegisterStatus.textContent = saved.length ? '保存済みのパーティーを読み込みました。' : 'この枠は未登録です。6匹と持ち物を選んで保存してください。';
    }

    function updateUseRegisteredPartyButton() {
        const parties = readSavedParties();
        const available = parties.map((party,index) => ({party,index})).filter(entry => entry.party);
        if (registeredPartySelect) {
            registeredPartySelect.innerHTML = '';
            available.forEach(({index}) => {
                const option = document.createElement('option');
                option.value = String(index);
                option.textContent = 'パーティー' + (index + 1);
                registeredPartySelect.appendChild(option);
            });
            registeredPartySelect.style.display = available.length ? '' : 'none';
            if (available.length && !available.some(entry => String(entry.index) === registeredPartySelect.value)) {
                registeredPartySelect.value = String(available[0].index);
            }
        }
        if (useRegisteredPartyButton) useRegisteredPartyButton.style.display = available.length ? '' : 'none';
    }

    partyRegisterOpenButton?.addEventListener('click', () => {
        editingPartyIndex = Number(partyRegisterNumber?.value || 0);
        renderPartyRegisterSlots();
        partyRegisterModal.style.display = 'flex';
    });
    partyRegisterNumber?.addEventListener('change', () => {
        editingPartyIndex = Math.max(0, Math.min(PARTY_SLOT_COUNT - 1, Number(partyRegisterNumber.value) || 0));
        renderPartyRegisterSlots();
    });
    partyRegisterCloseButton?.addEventListener('click', () => { partyRegisterModal.style.display = 'none'; });
    partyRegisterModal?.addEventListener('click', event => { if (event.target === partyRegisterModal) partyRegisterModal.style.display = 'none'; });
    partyRegisterSaveButton?.addEventListener('click', () => {
        const party = partyRegisterSelects.map(({pokemonSelect,itemSelect,variantSelect}) => {
            const slot = {pokemonKey:pokemonSelect.value,itemName:itemSelect.value};
            const pkv = pokemonBaseData[slot.pokemonKey];
            if (slot.itemName === 'メガストーン' && pkv && getMegaVariantList(pkv.name) && variantSelect.value) slot.megaVariant = variantSelect.value;
            return slot;
        });
        if (party.some(slot => !slot.pokemonKey || !slot.itemName)) { partyRegisterStatus.textContent = '6匹すべてのポケモンと持ち物を選んでください。'; return; }
        if (new Set(party.map(slot => slot.pokemonKey)).size !== 6) { partyRegisterStatus.textContent = '同じポケモンは重複して登録できません。'; return; }
        const ordinaryItems = party.map(slot => slot.itemName).filter(name => name !== 'メガストーン');
        if (new Set(ordinaryItems).size !== ordinaryItems.length) { partyRegisterStatus.textContent = '持ち物は重複できません（メガストーンを除く）。'; return; }
        const parties = readSavedParties();
        parties[editingPartyIndex] = party;
        if (!saveParties(parties)) { partyRegisterStatus.textContent = '保存できませんでした。ブラウザの保存領域を確認してください。'; return; }
        partyRegisterStatus.textContent = 'パーティー' + (editingPartyIndex + 1) + 'を保存しました。';
        updateUseRegisteredPartyButton();
    });
    useRegisteredPartyButton?.addEventListener('click', () => {
        const partyIndex = Number(registeredPartySelect?.value || 0);
        const party = readSavedParties()[partyIndex];
        if (!isValidSavedParty(party)) { updateUseRegisteredPartyButton(); return; }
        selectedPlayerKeys = party.map(slot => slot.pokemonKey);
        selectedPlayerItemNames = party.map(slot => slot.itemName);
        selectedPlayerMegaVariants = {};
        party.forEach(slot => { if (slot.itemName === 'メガストーン' && slot.megaVariant) selectedPlayerMegaVariants[slot.pokemonKey] = slot.megaVariant; });
        currentPlayerItemIndex = getPickCount();
        if (onlineMode) {
            onlineLocalItemsReady = true;
            onlineLocalPartySent = true;
            onlineSend({type:'party', keys:[...selectedPlayerKeys]});
            onlineShowWaiting('登録パーティーを送信しました。相手の選出を待っています…');
            onlineTryShowPreview();
        } else {
            showOpponentSelection();
        }
    });
    // 登録データの参照はポケモン・持ち物データの初期化後、選択画面を開くときに行う。



    startBattleButton.onclick = startBattleFromOpening;
    historyButton.onclick = showHistoryScreen;
    historyBackButton.onclick = showOpeningScreen;

    openingResetButton.onclick = () => {
        if (window.confirm("戦績・レート・対戦履歴（直近30戦）をすべてリセットしますか？")) {
            resetAllRecords();
            renderHistory();
            showOpeningScreen();
        }
    };


resetYesButton.onclick = () => {
    resetAllRecords();

    resetConfirmScreen.style.display = "none";
    screenOverlay.classList.remove("active");

    showOpeningScreen();
};
resetNoButton.onclick = () => {

    resetConfirmScreen.style.display = "none";

    screenOverlay.classList.remove("active");

};
    const moveTooltip = document.getElementById('move-tooltip');
    const selectionTooltip = document.getElementById('selection-tooltip');

    // ポケモン選択画面が閉じたら、表示中の詳細ツールチップも必ず消す。
    // （選択画面ごと remove されると mouseout が発火せず、対戦画面に残ってしまうため）
    function hideSelectionTooltips() {
        selectionTooltip.style.display = 'none';
        selectionTooltip.innerHTML = '';
        moveTooltip.style.display = 'none';
    }
    new MutationObserver(mutations => {
        for (const m of mutations) {
            for (const node of m.removedNodes) {
                if (node.nodeType === 1 && node.id === 'switch-selection-container') {
                    hideSelectionTooltips();
                    return;
                }
            }
        }
    }).observe(document.body, { childList: true });
    const turnCounter = document.getElementById('turn-counter');
    const weatherIndicator = document.getElementById('weather-indicator');
    const fieldIndicator = document.getElementById('field-indicator');
const battleMenu = document.getElementById("battle-menu");
const fightButton = document.getElementById("fight-button");
const pokemonButton = document.getElementById("pokemon-button");
const surrenderButton = document.getElementById("surrender-button");
const ratingDisplay = document.getElementById("rating-display");

// 名前の横にダイマックス状態と残りターンを表示する。
function updateBattleNameLabel(pokemon, nameEl, shownName = null) {
    if (!pokemon || !nameEl) return;
    nameEl.textContent = shownName || getShownName(pokemon);
    if (pokemon.teraActive || pokemon.stellarActive) {
        const badge = document.createElement('span');
        badge.className = 'status-badge tera-status-badge';
        badge.style.display = 'inline-block';
        badge.style.marginLeft = '5px';
        badge.style.padding = '2px 5px';
        badge.style.borderRadius = '4px';
        badge.style.backgroundColor = '#0e7490';
        badge.style.color = '#ffffff';
        badge.style.fontSize = '0.62rem';
        badge.style.fontWeight = 'bold';
        badge.style.lineHeight = '1.4';
        badge.style.whiteSpace = 'nowrap';
        badge.textContent = pokemon.teraType || '';
        nameEl.appendChild(badge);
    }
    if (pokemon.dynamaxActive) {
        const badge = document.createElement('span');
        badge.className = 'status-badge';
        badge.style.display = 'inline-block';
        badge.style.marginLeft = '5px';
        badge.style.backgroundColor = '#a21caf';
        badge.style.color = '#ffffff';
        badge.style.fontSize = '0.58rem';
        badge.style.whiteSpace = 'nowrap';
        badge.textContent = `ダイマックス ${pokemon.dynamaxTurns}`;
        nameEl.appendChild(badge);
    }
}


// 下のメニュー（テキスト欄）が高くなった分だけ、
// HP欄とポケモン画像のエリアも同じ量だけ上へ動かす。
const baseMenuHeight = 120;
function syncSmartphoneBattleSpacing() {
    const expandedBy = Math.max(0, menu.offsetHeight - baseMenuHeight);
    battleScreen.style.setProperty("--menu-expand-shift", `${expandedBy}px`);
    if (!document.body.classList.contains('smartphone-mode')) return;
    // #player-area はポケモン画像とHPカードを含むflexコンテナなので、
    // コンテナ自体の下端をメニュー上端のすぐ上に合わせる。カード高さは加算しない。
    const screenRect = battleScreen.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const desiredGap = 4;
    const bottomOffset = Math.max(0, screenRect.bottom - menuRect.top + desiredGap);
    battleScreen.style.setProperty('--smart-player-bottom', `${bottomOffset}px`);
}
const menuResizeObserver = new ResizeObserver(syncSmartphoneBattleSpacing);
menuResizeObserver.observe(menu);
if (typeof ResizeObserver !== 'undefined') {
    const battleResizeObserver = new ResizeObserver(syncSmartphoneBattleSpacing);
    battleResizeObserver.observe(battleScreen);
}
window.addEventListener('resize', syncSmartphoneBattleSpacing);
requestAnimationFrame(syncSmartphoneBattleSpacing);

function returnToBattleMenu() {
    // 技選択・Zワザ選択から通常のコマンド画面へ戻る
    moveTooltip.style.display = "none";
    moveTooltip.innerHTML = "";
    movesContainer.innerHTML = "";
    movesContainer.style.display = "none";
    battleMenu.style.display = "grid";
}

fightButton.onclick = () => {
    // 「戻る」で技ボタンを消しているため、
    // 「たたかう」を押すたびに技選択画面を作り直す。
    updateMoves();
    battleMenu.style.display = "none";
    movesContainer.style.display = "grid";
    requestAnimationFrame(syncSmartphoneBattleSpacing);
};

pokemonButton.onclick = () => {
    showSwitchSelection();
};

const surrenderConfirmModal = document.getElementById('surrender-confirm-modal');

// 対戦中に相手の6匹を表示する。場に出た（出ている）ポケモンの枠は明るく、まだ出ていない枠は暗く表示。
(function setupOpponentTeamViewer() {
    const openBtn = document.getElementById('opponent-team-button');
    const modal = document.getElementById('opponent-team-modal');
    const list = document.getElementById('opponent-team-list');
    const closeBtn = document.getElementById('opponent-team-close');
    if (!openBtn || !modal || !list || !closeBtn) return;

    function render() {
        list.innerHTML = '';
        const keys = (typeof onlineMode !== 'undefined' && onlineMode)
            ? (onlineRemotePartyKeys || [])
            : (opponentPartyKeys.length ? opponentPartyKeys : (Array.isArray(opponentTeam) ? opponentTeam.map(m => m && m.partyId) : []));
        const activeId = opponentPokemon ? (opponentPokemon.partyId || opponentPokemon.id) : null;
        const slots = [];
        for (let i = 0; i < 6; i++) slots.push(keys[i]);

        slots.forEach(keyOrId => {
            const data = keyOrId ? (customOriginalPokemonBaseData[keyOrId] || pokemonBaseData[keyOrId]
                || Object.values(pokemonBaseData).find(p => p.id === keyOrId)) : null;
            const id = data?.id;
            const appeared = !!id && opponentAppearedIds.has(id);
            const isActive = !!id && id === activeId;
            const member = (Array.isArray(opponentTeam) ? opponentTeam : []).find(m => m && (m.partyId || m.id) === id);
            const isFainted = !!member && member.currentHp <= 0;

            const cell = document.createElement('div');
            const bg = isActive ? '#fde68a' : (appeared ? '#ffffff' : '#4b5563');
            const fg = appeared ? '#171717' : '#d1d5db';
            cell.style.cssText = `display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border:3px solid ${isActive ? '#f59e0b' : '#171717'};background:${bg};color:${fg};` +
                (isActive ? 'box-shadow:0 0 10px 2px rgba(251,191,36,.9);' : '');
            const img = document.createElement('img');
            img.alt = '';
            img.style.cssText = 'width:56px;height:56px;object-fit:contain;image-rendering:pixelated;' +
                (!appeared ? 'filter:brightness(.35);' : (isFainted ? 'filter:grayscale(1);opacity:.6;' : ''));
            if (data) { try { img.src = getSpriteUrl({ id: data.id, _shinySoundPlayed: true }); } catch (e) {} }
            const name = document.createElement('div');
            name.style.cssText = 'font-size:11px;line-height:1.5;font-weight:900;text-align:center;';
            name.textContent = data ? data.name : '？';
            const state = document.createElement('div');
            state.style.cssText = 'font-size:9px;';
            state.textContent = !data ? '' : isFainted ? 'ひんし' : isActive ? 'たたかっている' : appeared ? 'ひかえ' : 'まだ でていない';
            cell.append(img, name, state);
            list.appendChild(cell);
        });
    }

    openBtn.addEventListener('click', () => { render(); modal.style.display = 'flex'; });
    closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
})();
const surrenderConfirmYesButton = document.getElementById('surrender-confirm-yes');
const surrenderConfirmNoButton = document.getElementById('surrender-confirm-no');

function executeSurrender() {
    if (onlineMode && onlineRole === 'guest') {
        if (onlineWaitingForRemote) return;

        onlineWaitingForRemote = true;
        onlineGuestActedTurn = currentTurn;
        disableMoves();
        onlineSend({ type: 'action', actionType: 'surrender' });
        messageText.textContent = 'あいての こうどうを まっています…';
        return;
    }

    isBattleInProgress = false;
    endGame(false);
}

surrenderButton.onclick = () => {
    // ゲーム画面内の確認ダイアログを表示し、ブラウザ標準ダイアログは使わない。
    if (onlineMode && onlineWaitingForRemote) return;
    surrenderConfirmModal.style.display = 'flex';
};

surrenderConfirmYesButton.onclick = () => {
    surrenderConfirmModal.style.display = 'none';
    executeSurrender();
};

surrenderConfirmNoButton.onclick = () => {
    surrenderConfirmModal.style.display = 'none';
};
 
    // --- Game Data ---
let playerPokemon;
let opponentPokemon;

let playerTeam = [];
let opponentTeam = [];
// 1試合の勝敗・レート・履歴を二重登録しないためのガード。
let battleEndProcessed = false;

let playerActiveIndex = 0;
let opponentActiveIndex = 0;

const TERA_TYPES = ['ノーマル','ほのお','みず','でんき','くさ','こおり','かくとう','どく','じめん','ひこう','エスパー','むし','いわ','ゴースト','ドラゴン','あく','はがね','フェアリー'];
const TERA_TYPES_WITH_STELLAR = [...TERA_TYPES, 'ステラ'];

let selectedPlayerKeys = [];
let selectedPlayerItemNames = [];
let selectedPlayerTeraTypes = [];

let selectedOpponentKeys = [];
let opponentPartyKeys = [];                 // 相手の6匹（CPU戦。見せ合い前の全員）
const opponentAppearedIds = new Set();      // 対戦中に場に出た相手ポケモンのID
let selectedOpponentItemNames = [];
let selectedOpponentTeraTypes = [];
let currentTeraSelectionIndex = 0;
let currentTeraSelectionSide = 'player';
let currentPlayerItemIndex = 0;
let currentOpponentItemIndex = 0;


// ==================== 対人戦 ====================
let onlineMode = false;
let onlineRole = null;
let onlinePeer = null;
let onlineConn = null;
let onlineRoomCodeValue = '';
let onlineLocalReady = false;
let onlineRemoteReady = false;
let onlineLocalItemsReady = false;
let onlineRemoteItemsReady = false;
let onlineTeraSelectionStarted = false;
let onlineRemoteTeamData = null;
let onlineLocalPartySent = false;      // 6匹の顔ぶれを送信済みか
let onlineRemotePartyKeys = null;      // 相手の6匹（見せ合い用。持ち物は送られない）
let onlinePreviewShown = false;
let onlineActionResolver = null;
let onlineQueuedActions = [];
let onlineWaitingForRemote = false;
let onlineBattleStarted = false;
let onlineBattleStartSent = false;
let onlineGuestActedTurn = 0;      // ゲストが行動を送信済みのターン（同じターンの二重入力防止）
let onlineGuestRampageTimer = null;

function onlineSend(message) {
    if (!onlineConn || !onlineConn.open || !message || typeof message !== 'object') return false;
    try {
        onlineConn.send(message);
        return true;
    } catch (error) {
        onlineLobbyStatus.textContent = '通信に失敗しました。接続状態を確認してください。';
        return false;
    }
}

function onlineSanitizePokemon(pokemon) {
    return JSON.parse(JSON.stringify(pokemon, (key, value) => {
        if (key === 'lastAttacker' || key === 'selectedMove') return undefined;
        return value;
    }));
}

function onlineMakeTeam(keys, itemNames, teraTypes = [], usePlayerCustomizations = true, megaVariants = {}) {
    return keys.map((key, index) => {
        let teamBaseData = usePlayerCustomizations ? (pokemonBaseData[key] || customOriginalPokemonBaseData[key]) : (customOriginalPokemonBaseData[key] || pokemonBaseData[key]);
        let variantKey = null;
        if (itemNames[index] === 'メガストーン' && getMegaVariantList(teamBaseData.name)) {
            variantKey = getMegaVariantByKey(teamBaseData.name, (megaVariants || {})[key]).key;
            teamBaseData = applyMegaVariantSet(teamBaseData, variantKey);
        }
        const pokemon = createPokemonInstance(teamBaseData);
        pokemon.megaVariant = variantKey;
        pokemon.item = { name: itemNames[index], used: false };
        pokemon.usedZMove = false;
        pokemon.pendingMega = false;
        pokemon.megaEvolved = false;
        pokemon.originalTypes = Array.isArray(pokemon.types) ? [...pokemon.types] : [pokemon.types].filter(Boolean);
        pokemon.teraType = (teraTypes[index] && TERA_TYPES_WITH_STELLAR.includes(teraTypes[index])) ? teraTypes[index] : (pokemon.originalTypes[0] || 'ノーマル');
        pokemon.teraActive = false;
        pokemon.teraUsed = false;
        pokemon.pendingTera = false;
        pokemon.dynamaxActive = false;
        pokemon.pendingDynamax = false;
        pokemon.dynamaxUsed = false;
        pokemon.dynamaxTurns = 0;
        pokemon.originalMaxHp = pokemon.maxHp;
        applyIllusion(pokemon);
        initZData(pokemon);
        return pokemon;
    });
}

function onlineTeamPayload() {
    return { keys: [...selectedPlayerKeys], items: [...selectedPlayerItemNames], megaVariants: { ...selectedPlayerMegaVariants }, teraTypes: [...selectedPlayerTeraTypes], teraRuleEnabled: !!teraRuleEnabled, dynamaxRuleEnabled: !!dynamaxRuleEnabled };
}

function onlineWaitForAction() {
    if (onlineQueuedActions.length) return Promise.resolve(onlineQueuedActions.shift());
    return new Promise(resolve => { onlineActionResolver = resolve; });
}

function onlineReceiveAction(action) {
    if (!action || action.type !== 'action') return;
    if (onlineActionResolver) {
        const resolve = onlineActionResolver;
        onlineActionResolver = null;
        resolve(action);
    } else if (onlineQueuedActions.length < 4) {
        // パケットが連続到着しても最後の入力で上書きせず、到着順を維持する。
        onlineQueuedActions.push(action);
    }
}

// ------------------------------------------------------------
// ホスト視点のメッセージを、ゲスト視点に変換する。
// ホスト側の「あいて の ○○」は、ゲストにとっては自分のポケモン。
// ポケモン名から「どちら側の話か」を判定し、ゲストの画面では
//   自分のポケモン  -> 名前だけ
//   相手のポケモン  -> 「あいて の 名前」
// になるように書き換える。
// ------------------------------------------------------------
function onlineNamesFor(pokemon) {
    const names = new Set();
    if (!pokemon) return [];
    if (pokemon.name) names.add(pokemon.name);
    if (pokemon.disguiseData && pokemon.disguiseData.name) names.add(pokemon.disguiseData.name);
    if (pokemon.megaEvolved && typeof MEGA_DATA !== 'undefined') {
        Object.keys(MEGA_DATA).forEach(base => {
            const data = MEGA_DATA[base];
            if (data?.form?.name === pokemon.name || data?.ashForm?.form?.name === pokemon.name) names.add(base);
            if ((getMegaVariantList(base) || []).some(v => v.form.name === pokemon.name)) names.add(base);
        });
    }
    return [...names];
}

function onlineTranslateMessageForGuest(text, hostMon, guestMon) {
    if (!text) return text;
    const hostNames = onlineNamesFor(hostMon);
    const guestNames = onlineNamesFor(guestMon);
    const entries = [];
    hostNames.forEach(n => entries.push({ name: n, side: guestNames.includes(n) ? 'both' : 'host' }));
    guestNames.forEach(n => { if (!hostNames.includes(n)) entries.push({ name: n, side: 'guest' }); });
    if (!entries.length) return text;
    entries.sort((a, b) => b.name.length - a.name.length);

    const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const namePattern = entries.map(e => escape(e.name)).join('|');
    const sideOf = (name, hasPrefix) => {
        const e = entries.find(x => x.name === name);
        if (!e) return null;
        if (e.side === 'both') return hasPrefix ? 'guest' : 'host';
        return e.side;
    };

    // 定型: 「(あいて は) ○○ を ひっこめた／くりだした！」
    const swapRe = new RegExp('^(あいて は )?(' + namePattern + ') を (ひっこめた|くりだした)！');
    const m = text.match(swapRe);
    if (m) {
        const side = sideOf(m[2], !!m[1]);
        const rest = text.slice(m[0].length);
        if (side === 'guest') return `${m[2]} を ${m[3]}！${rest}`;
        if (side === 'host') return `あいて は ${m[2]} を ${m[3]}！${rest}`;
    }

    // 一般: 名前の出現位置ごとに、前置きの「あいて の 」を付け外しする
    const re = new RegExp('((?:あいて\\s?の\\s?)?)(' + namePattern + ')', 'g');
    return text.replace(re, (all, prefix, name) => {
        const side = sideOf(name, !!prefix);
        if (side === 'guest') return name;              // ゲストから見て自分
        if (side === 'host') return `あいて の ${name}`;  // ゲストから見て相手
        return all;
    });
}

// 変換後の仕上げ：瀕死メッセージの語尾（自分は「…」、相手は「！」）と、交代待ちの文言をゲスト視点にそろえる
function onlineFinishGuestMessage(text) {
    if (!text) return text;
    let t = String(text);
    t = t.replace(/^オーナーが 次のポケモンを えらんでいます…$/, 'あいてが 次のポケモンを えらんでいます…');
    t = t.replace(/^(あいて の )?(.+) は たおれた(\.\.\.|！)$/, (all, prefix, name) =>
        prefix ? `${prefix}${name} は たおれた！` : `${name} は たおれた...`);
    return t;
}

function onlineSendState(phase = 'event', messageOverride = null, messageAlreadyGuestView = false) {
    if (onlineRole !== 'host' || !onlineConn || !playerTeam.length) return;
    const rawMessage = messageOverride !== null ? messageOverride : (messageText.textContent || '');
    // 行動したポケモンが参加側だと分かっているログは、名前が両者で同じ場合でも
    // 名前だけで陣営を推測せず、参加側視点の文面をそのまま送る。
    const guestViewMessage = messageAlreadyGuestView
        ? rawMessage
        : onlineTranslateMessageForGuest(rawMessage, playerPokemon, opponentPokemon);
    onlineSend({
        type: 'state',
        phase,
        playerTeam: playerTeam.map(onlineSanitizePokemon),
        opponentTeam: opponentTeam.map(onlineSanitizePokemon),
        playerActiveIndex,
        opponentActiveIndex,
        currentTurn,
        weather,
        field,
        message: onlineFinishGuestMessage(guestViewMessage)
    });
}

// 攻撃を受けたポケモンの画像だけを振動させる
function shakeSprite(el, damage = 0) {
    if (!el) return;
    const amount = Math.max(0, Number(damage) || 0);
    const soundKind = amount >= 30 ? 'hit-heavy' : amount >= 10 ? 'hit-medium' : 'hit-light';
    playRetroSound(soundKind);
    el.classList.remove('sprite-shake');
    void el.offsetWidth;
    el.classList.add('sprite-shake');
    setTimeout(() => el.classList.remove('sprite-shake'), 500);
}

// 攻撃を受けたときに端末を振動させる（対応端末のみ。非対応なら何もしない）
function vibrateOnHit() {
    try {
        if (navigator.vibrate) navigator.vibrate([80, 40, 120]);
    } catch (e) {}
}

// 被弾シェイク（ホストが sprite-shake を付けるのと同じタイミングで送る）
function onlineSendShake(defenderIsHostPlayer) {
    if (onlineRole !== 'host' || !onlineConn || !onlineConn.open) return;
    onlineSend({ type: 'animation', side: defenderIsHostPlayer ? 'player' : 'opponent' });
}

// 瀕死アニメーション（ホストが sprite-faint を付けるのと同じタイミングで送る）
function onlineSendFaint(isHostPlayer) {
    if (onlineRole !== 'host' || !onlineConn || !onlineConn.open) return;
    onlineSend({ type: 'faint', side: isHostPlayer ? 'player' : 'opponent' });
}

// ゲストに「次のポケモンを選んで」と明示的に依頼して、選択を待つ。
// （HP0かどうかの推測では判定しない）
async function onlineAskGuestToSwitch(reason) {
    onlineSendState('switch');
    onlineSend({ type: 'request-switch', reason });
    return await onlineWaitForAction();
}

// とんぼがえり系：ゲスト側の交代先を決める（オンラインならゲスト本人に選ばせる）
async function onlinePickOpponentPivotIndex() {
    if (difficulty === 'online' && onlineRole === 'host') {
        const remoteAction = await onlineAskGuestToSwitch('pivot');
        if (remoteAction && remoteAction.actionType === 'switch') {
            const idx = remoteAction.index;
            if (opponentTeam[idx] && idx !== opponentActiveIndex && opponentTeam[idx].currentHp > 0) return idx;
        }
        return -1;
    }
    return chooseBestOpponentSwitch();
}

function onlineSpriteSizeClass(pokemon) {
    return (pokemon.id === 'necrozma-ultra' || pokemon.id === 'eternatus-eternamax')
        ? 'h-28 sm:h-36 md:h-44'
        : 'h-24 sm:h-32 md:h-40';
}

// スプライトを更新する。ポケモンが変わったときだけ className を作り直し、
// 被弾シェイク・瀕死アニメのクラスを途中で消さない。
function onlineUpdateSprite(uiSide, pokemon, isBack) {
    const shown = pokemon.disguiseData || pokemon;
    const sprite = uiSide.sprite;
    setPokemonSprite(sprite, shown, isBack);
    updatePokemonFloatVisual(pokemon, sprite);

    const base = `mx-auto ${onlineSpriteSizeClass(pokemon)} object-contain transition-all duration-1000`;
    if (sprite.dataset.onlineBase !== base + '|' + pokemon.id + '|' + pokemon.name) {
        sprite.className = base;
        sprite.dataset.onlineBase = base + '|' + pokemon.id + '|' + pokemon.name;
    }
    // HPが残っているなら瀕死演出は解除。HP0のときは「faint」イベントに任せる。
    if (pokemon.currentHp > 0) sprite.classList.remove('sprite-faint');
}

function onlineApplyState(data) {
    // ゲスト視点では、ホストの opponent が自分、host の player が相手。
    playerTeam = data.opponentTeam || [];
    opponentTeam = data.playerTeam || [];
    playerActiveIndex = data.opponentActiveIndex ?? 0;
    opponentActiveIndex = data.playerActiveIndex ?? 0;
    playerPokemon = playerTeam[playerActiveIndex];
    opponentPokemon = opponentTeam[opponentActiveIndex];
    currentTurn = data.currentTurn || 1;
    weather = data.weather || {type:'none', turns:0};
    field = data.field || {type:'none', turns:0};

    const phase = data.phase || 'event';

    // 相手（ホスト側）のポケモンが瀕死の間は、参加側のコマンドを絶対に開かない。
    // ホストが次のポケモンを選択している途中に、古い input 状態が届いた場合でも
    // HP0の相手に対して「たたかう」などを選べてしまわないようにする。
    const opponentFainted = !!(opponentPokemon && opponentPokemon.currentHp <= 0);
    const playerFainted = !!(playerPokemon && playerPokemon.currentHp <= 0);

    onlineShowOnly('battle');

    // 毎回 initBattleUI() を呼ぶと、ネット対戦中の演出や入力状態まで
    // リセットされるため、オンラインの状態受信では直接表示だけ更新する。
    turnCounter.textContent = `ターン: ${currentTurn}`;
    updateWeatherIndicator();
    updateFieldIndicator();

    if (playerPokemon) {
        const ps = playerPokemon.disguiseData || playerPokemon;
        updateBattleNameLabel(playerPokemon, player.nameEl, ps.name);
        player.maxHpEl.textContent = playerPokemon.maxHp;
        onlineUpdateSprite(player, playerPokemon, true);
        updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
    }
    if (opponentPokemon) {
        const os = opponentPokemon.disguiseData || opponentPokemon;
        updateBattleNameLabel(opponentPokemon, opponent.nameEl, os.name);
        document.getElementById('opponent-max-hp').textContent = opponentPokemon.maxHp;
        onlineUpdateSprite(opponent, opponentPokemon, false);
        updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
    }

    updateHpBars();
    updateStatusMarkers();
    updateSubstituteMarkers();

    if (data.message) {
        // ホスト側の「〇〇は どうする？」をそのまま送ると、
        // ゲスト画面に「相手のポケモン名は どうする？」と表示される。
        // ゲストでは必ず自分のポケモン名に置き換える。
        if (/は どうする[？?]?$/.test(data.message.trim()) && playerPokemon) {
            messageText.textContent = `${getShownName(playerPokemon)} は どうする？`;
        } else {
            messageText.textContent = data.message;
            battleLogPush(data.message, { dedupe: true });
        }
    }

    // 強制交代の入力は「request-switch」イベントでのみ開く（HP0の推測はしない）。
    // 交代選択中は他の state が来ても入力状態を触らない。
    if (document.getElementById('switch-selection-container')) return;

    // オーナー側のポケモンが倒れている間は、参加側は完全に入力禁止。
    // 通信順の都合で phase='input' が一瞬届いても、ここで確実にブロックする。
    if (opponentFainted) {
        onlineWaitingForRemote = true;
        battleMenu.style.display = 'none';
        movesContainer.style.display = 'none';
        disableMoves();
        if (phase === 'input') {
            messageText.textContent = 'オーナーが 次のポケモンを えらんでいます…';
        }
        return;
    }

    // 自分のポケモンが瀕死の状態でも、通常の4択は表示しない。
    // request-switch が届いたときだけ強制交代画面を表示する。
    if (playerFainted) {
        onlineWaitingForRemote = true;
        battleMenu.style.display = 'none';
        movesContainer.style.display = 'none';
        disableMoves();
        return;
    }

    if (onlineGuestRampageTimer) { clearTimeout(onlineGuestRampageTimer); onlineGuestRampageTimer = null; }

    // 同じターンで既に行動を送っている場合、input が再送されても入力を再開しない。
    const alreadyActed = currentTurn <= onlineGuestActedTurn;

    if (phase === 'input' && !alreadyActed) {
        onlineWaitingForRemote = false;
        battleMenu.style.display = 'grid';
        movesContainer.style.display = 'none';
        updateMoves();
        enableMoves();

        // げきりん中は、ホストと同じく技を選ばず自動で継続する。
        if (playerPokemon && playerPokemon.isRampaging && playerPokemon.currentHp > 0) {
            const idx = playerPokemon.moves.findIndex(m => m.name === 'げきりん');
            if (idx >= 0) {
                battleMenu.style.display = 'none';
                movesContainer.style.display = 'none';
                disableMoves();
                const turnAtSchedule = currentTurn;
                onlineGuestRampageTimer = setTimeout(() => {
                    onlineGuestRampageTimer = null;
                    if (currentTurn !== turnAtSchedule || onlineGuestActedTurn >= turnAtSchedule) return;
                    onlineGuestSendMove(idx);
                }, 1500);
            }
        }
    } else if (phase === 'input' && alreadyActed) {
        // 行動送信済み：相手待ちのまま
        onlineWaitingForRemote = true;
        battleMenu.style.display = 'none';
        movesContainer.style.display = 'none';
        disableMoves();
    } else {
        // switch / event / result はすべて入力禁止。
        onlineWaitingForRemote = true;
        battleMenu.style.display = 'none';
        movesContainer.style.display = 'none';
        disableMoves();
    }
}

function onlineGuestSendMove(moveIndex, options = {}) {
    if (onlineRole !== 'guest' || onlineWaitingForRemote || !playerPokemon) return;

    const move = playerPokemon.moves[moveIndex];
    if (!move) return;
    if (isChoiceMoveLocked(playerPokemon, move)) {
        messageText.textContent = `${playerPokemon.name} は ${playerPokemon.choiceLockedMove} しか だせない！`;
        return;
    }
    if (hasChoiceItem(playerPokemon) && !playerPokemon.choiceLockedMove) {
        playerPokemon.choiceLockedMove = move.name;
    }

    // 1人用と同じ「メガシンカしてから技を出す」流れを
    // ホスト側でも再現できるよう、選択内容をそのまま送る。
    const useMega = !!playerPokemon.pendingMega;
    const useTera = !!playerPokemon.pendingTera;
    const useDynamax = !!playerPokemon.pendingDynamax;

    onlineWaitingForRemote = true;
    onlineGuestActedTurn = currentTurn;
    disableMoves();

    onlineSend({
        type: 'action',
        actionType: 'move',
        moveIndex,
        useMega,
        useTera,
        useDynamax,
        teraType: playerPokemon.teraType,
        useZMove: !!options.useZMove
    });

    messageText.textContent = 'あいての こうどうを まっています…';
}

function onlineGuestSendZMove(moveIndex) {
    if (onlineRole !== 'guest' || onlineWaitingForRemote || !playerPokemon) return;

    const move = playerPokemon.moves[moveIndex];
    if (!move || !canUseZMove(playerPokemon) || move.type !== getZCrystalType(playerPokemon)) return;
    if (isChoiceMoveLocked(playerPokemon, move)) {
        messageText.textContent = `${playerPokemon.name} は ${playerPokemon.choiceLockedMove} しか だせない！`;
        return;
    }
    if (hasChoiceItem(playerPokemon) && !playerPokemon.choiceLockedMove) {
        playerPokemon.choiceLockedMove = move.name;
    }

    onlineWaitingForRemote = true;
    onlineGuestActedTurn = currentTurn;
    disableMoves();

    onlineSend({
        type: 'action',
        actionType: 'move',
        moveIndex,
        useMega: !!playerPokemon.pendingMega,
        useTera: !!playerPokemon.pendingTera,
        teraType: playerPokemon.teraType,
        useZMove: true
    });

    messageText.textContent = 'あいての こうどうを まっています…';
}

function onlineGuestSendSwitch(index) {
    if (onlineRole !== 'guest') return;
    if (!playerTeam[index] || index === playerActiveIndex || playerTeam[index].currentHp <= 0) return;
    // 通常ターン中は相手の行動待ちなら送信不可。
    // ただし瀕死後の強制交代では、この端末が選択権を持つので送信可能。
    const forcedSwitch = !!document.getElementById('switch-selection-container');
    if (onlineWaitingForRemote && !forcedSwitch) return;
    // かげふみ：自発的な交代はできない
    if (!forcedSwitch && isTrappedByShadowTag(playerPokemon, opponentPokemon)) {
        showMessage(`${playerPokemon.name} は かげを ふまれていて\nにげられない！`);
        return;
    }

    onlineWaitingForRemote = true;
    // 強制交代（瀕死・とんぼがえり）は同じターン内の選択なので、行動済みにはしない。
    if (!forcedSwitch) onlineGuestActedTurn = currentTurn;
    disableMoves();
    onlineSend({type:'action', actionType:'switch', index});
    const container = document.getElementById('switch-selection-container');
    if (container) container.remove();
    messageText.textContent = 'あいての こうどうを まっています…';
}

function onlineShowOnly(screen) {
    // オンライン対戦中は「1つの画面」だけを表示する。
    openingScreen.classList.add('hidden');
    openingScreen.style.display = 'none';
    historyScreen.classList.add('hidden');
    historyScreen.style.display = 'none';
    gameContainer.style.display = 'block';

    selectionScreen.style.display = 'none';
    itemSelectionScreen.style.display = 'none';
    opponentSelectionScreen.style.display = 'none';
    opponentItemSelectionScreen.style.display = 'none';
    difficultySelectionScreen.style.display = 'none'; if (typeof teamPreviewScreen !== 'undefined' && teamPreviewScreen) teamPreviewScreen.style.display = 'none';
    const teraSelectionScreen = document.getElementById('tera-selection-screen');
    if (teraSelectionScreen) teraSelectionScreen.style.display = 'none';
    battleScreen.style.display = 'none';
    if (typeof onlineLobby !== 'undefined' && onlineLobby) {
        onlineLobby.style.display = 'none';
        onlineLobby.setAttribute('aria-hidden', 'true');
    }

    if (screen === 'selection') {
        selectionScreen.style.display = 'block';
    } else if (screen === 'items') {
        itemSelectionScreen.style.display = 'block';
    } else if (screen === 'preview') {
        if (teamPreviewScreen) teamPreviewScreen.style.display = 'block';
    } else if (screen === 'tera') {
        if (teraSelectionScreen) teraSelectionScreen.style.display = 'block';
    } else if (screen === 'battle') {
        battleScreen.style.display = 'block';
    }
}

function onlineShowWaiting(text) {
    onlineShowOnly('none');
    onlineLobby.style.display = 'flex';
    onlineLobby.setAttribute('aria-hidden', 'false');
    onlineLobbyStatus.textContent = text;
    onlineCreateArea.style.display = 'none';
    onlineJoinArea.style.display = 'none';
    onlineRoomCodeArea.style.display = 'none';
    onlineCancelButton.style.display = 'none';
}

function onlineFinishSetupUI() {
    onlineCreateArea.style.display = 'block';
    onlineJoinArea.style.display = 'block';
    onlineCancelButton.style.display = 'block';
}

function onlineCreateRoom() {
    if (typeof Peer === 'undefined') {
        onlineLobbyStatus.textContent = '対人戦ライブラリの読み込みに失敗しました。ページを再読み込みしてください。';
        return;
    }
    onlineRole = 'host';
    onlineMode = true;
    onlineLocalReady = false;
    onlineRemoteReady = false;
    onlineLocalItemsReady = false;
    onlineRemoteItemsReady = false;
    onlineTeraSelectionStarted = false;
    const code = String(Math.floor(100000 + Math.random() * 900000));
    onlineRoomCodeValue = code;
    onlinePeer = new Peer(code);
    onlineLobbyStatus.textContent = 'ルームを作成しています…';
    onlineRoomCodeArea.style.display = 'block';
    onlineRoomCode.textContent = code;
    onlineCreateButton.disabled = true;
    onlineJoinButton.disabled = true;

    onlinePeer.on('open', id => {
        onlineLobbyStatus.textContent = '相手の参加を待っています。';
    });
    onlinePeer.on('connection', conn => {
        if (onlineConn) { conn.close(); return; }
        setupOnlineConnection(conn, 'host');
    });
    onlinePeer.on('error', err => {
        const errorType = err && err.type ? err.type : 'unknown';
        // Peer IDの競合やサーバー接続失敗後、ボタンが disabled のままにならないようにする。
        try { if (onlinePeer) onlinePeer.destroy(); } catch (e) {}
        onlinePeer = null;
        onlineConn = null;
        onlineMode = false;
        onlineRole = null;
        onlineCreateButton.disabled = false;
        onlineJoinButton.disabled = false;
        onlineRoomCodeArea.style.display = 'none';
        onlineLobbyStatus.textContent = 'ルーム作成エラー：' + errorType + '。もう一度お試しください。';
    });
}

function onlineJoinRoom() {
    if (typeof Peer === 'undefined') {
        onlineLobbyStatus.textContent = '対人戦ライブラリの読み込みに失敗しました。ページを再読み込みしてください。';
        return;
    }
    const code = onlineRoomInput.value.trim();
    if (!/^[0-9]{6}$/.test(code)) {
        onlineLobbyStatus.textContent = 'ルームIDは6桁の数字で入力してください。';
        return;
    }
    onlineRole = 'guest';
    onlineMode = true;
    onlinePeer = new Peer();
    onlineLobbyStatus.textContent = 'ルームに接続しています…';
    onlineCreateButton.disabled = true;
    onlineJoinButton.disabled = true;
    onlinePeer.on('open', () => {
        const conn = onlinePeer.connect(code, {reliable:true, serialization:'json'});
        setupOnlineConnection(conn, 'guest');
    });
    onlinePeer.on('error', err => {
        const errorType = err && err.type ? err.type : 'unknown';
        try { if (onlineConn) onlineConn.close(); } catch (e) {}
        try { if (onlinePeer) onlinePeer.destroy(); } catch (e) {}
        onlineConn = null;
        onlinePeer = null;
        onlineMode = false;
        onlineRole = null;
        onlineCreateButton.disabled = false;
        onlineJoinButton.disabled = false;
        onlineLobbyStatus.textContent = 'ルーム参加エラー：' + errorType + '。IDを確認して再度お試しください。';
    });
}

function setupOnlineConnection(conn, role) {
    onlineConn = conn;
    onlineRole = role;
    let connectionOpened = false;
    // スマホでは接続待ちが長引くことがあるため、無反応のまま固まらず原因を表示する。
    const connectionTimeout = setTimeout(() => {
        if (connectionOpened || !onlineMode) return;
        onlineLobbyStatus.textContent = role === 'guest'
            ? '接続できませんでした。IDを確認し、相手がルームを開いたままか確認してください。両方のスマホでページを再読み込みして再試行してください。'
            : '相手の接続待ちがタイムアウトしました。相手側でIDを入力して参加し直してください。';
        onlineCreateButton.disabled = false;
        onlineJoinButton.disabled = false;
        try { conn.close(); } catch (e) {}
        if (onlineConn === conn) onlineConn = null;
    }, 20000);
    conn.on('open', () => {
        connectionOpened = true;
        clearTimeout(connectionTimeout);
        onlineLobbyStatus.textContent = role === 'host' ? '相手が接続しました。自分の6匹を選んでください。' : '接続しました。自分の6匹を選んでください。';

        // 接続成功後は、ルーム画面に留まらずポケモン選択へ進む
        onlineLocalPartySent = false;
        onlineRemotePartyKeys = null;
        onlinePreviewShown = false;
        onlineLocalReady = false;
        onlineRemoteReady = false;
        onlineLocalItemsReady = false;
        onlineRemoteItemsReady = false;
        onlineTeraSelectionStarted = false;
        onlineRemoteTeamData = null;
        selectedPlayerKeys = [];
        selectedPlayerItemNames = [];
        selectedOpponentKeys = [];
        selectedOpponentItemNames = [];
        currentPlayerItemIndex = 0;
        currentOpponentItemIndex = 0;
        selectedPlayerKey = undefined;
        selectedPlayerItemName = undefined;
        selectedOpponentKey = undefined;
        selectedOpponentItemName = undefined;

        // オンラインでも1人用と同じポケモン選択画面を生成する。
        // onlineShowOnly('selection') だけではカード一覧を生成しないため、
        // 「ランダムにえらぶ」だけが表示される状態になっていた。
        showPlayerSelection();
        if (role === 'guest') onlineSend({type:'hello'});
    });
    conn.on('data', data => handleOnlineData(data));
    conn.on('close', () => {
        clearTimeout(connectionTimeout);
        // 接続が切れたときは、Peer/DataConnection と対戦中フラグも必ず片付ける。
        // 画面だけ戻すと onlineMode が残り、次の対戦を正常に開始できないことがある。
        if (onlineMode) {
            onlineCleanup();
            alert('相手との接続が切れました。対人戦を終了しました。');
            showOpeningScreen();
        }
    });
    conn.on('error', err => {
        clearTimeout(connectionTimeout);
        // 接続エラー後に入力だけロックされた状態で残らないようにする。
        if (onlineMode) {
            const errorType = err && err.type ? err.type : 'unknown';
            onlineCleanup();
            alert('対戦相手との接続でエラーが発生しました（' + errorType + '）。両方のスマホでページを再読み込みし、ホストが新しいルームを作ってから参加してください。');
            showOpeningScreen();
        } else {
            onlineLobbyStatus.textContent = '対戦相手との接続でエラーが発生しました。';
        }
    });
}

function onlineTryStartHostBattle() {
    if (onlineRole !== 'host' || !onlineMode) return;
    if (!onlineConn || !onlineConn.open) return;
    if (!onlineLocalReady || !onlineRemoteReady) return;
    if (onlineBattleStarted || onlineBattleStartSent) return;
    if (selectedPlayerKeys.length !== 3 || selectedPlayerItemNames.length !== 3) return;
    if (!onlineRemoteTeamData || !Array.isArray(onlineRemoteTeamData.keys) || onlineRemoteTeamData.keys.length !== 3) return;

    onlineBattleStartSent = true;
    selectedOpponentKeys = [...onlineRemoteTeamData.keys];
    selectedOpponentItemNames = [...onlineRemoteTeamData.items];
    selectedOpponentMegaVariants = { ...(onlineRemoteTeamData.megaVariants || {}) };
    selectedOpponentTeraTypes = Array.isArray(onlineRemoteTeamData.teraTypes) ? [...onlineRemoteTeamData.teraTypes] : [];
    onlineShowWaiting('あなたと相手の両方の選出が完了しました。対戦を開始します…');
    onlineSend({type:'battle-start', team: onlineTeamPayload()});

    // 送信と開始を同じ箇所で管理し、選出順による取りこぼしを防ぐ。
    onlineBattleStarted = true;
    startGame('online');
}

function handleOnlineData(data) {
    // 通信相手から届く値は信用せず、画面・対戦状態を書き換える前に形を検証する。
    if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.type !== 'string') return;
    try {
        if (JSON.stringify(data).length > 262144) return;
    } catch (error) { return; }
    const validTeam = team =>
        !!team &&
        typeof team === 'object' &&
        Array.isArray(team.keys) &&
        team.keys.length === 3 &&
        team.keys.every(key =>
            typeof key === 'string' && key.length > 0 && key.length <= 120 &&
            (Object.prototype.hasOwnProperty.call(pokemonBaseData, key) ||
             Object.prototype.hasOwnProperty.call(customOriginalPokemonBaseData, key))) &&
        Array.isArray(team.items) &&
        team.items.length === 3 &&
        team.items.every(item => typeof item === 'string' && item.length <= 120) &&
        (team.teraTypes === undefined ||
            (Array.isArray(team.teraTypes) && team.teraTypes.length === 3 &&
             team.teraTypes.every(type => typeof type === 'string' && type.length <= 30)));
    if (data.type === 'party') {
        const validKey = key =>
            typeof key === 'string' && key.length > 0 && key.length <= 120 &&
            (Object.prototype.hasOwnProperty.call(pokemonBaseData, key) ||
             Object.prototype.hasOwnProperty.call(customOriginalPokemonBaseData, key));
        if (!Array.isArray(data.keys) || data.keys.length !== 6 || !data.keys.every(validKey)) return;
        onlineRemotePartyKeys = [...data.keys];
        onlineTryShowPreview();
        return;
    }
    if (data.type === 'team' || data.type === 'battle-start') {
        if (!validTeam(data.team)) return;
    } else if (data.type === 'action') {
        if (data.actionType === 'move') {
            if (!Number.isInteger(data.moveIndex) || data.moveIndex < 0 || data.moveIndex > 15) return;
            if (['useMega', 'useTera', 'useDynamax', 'useZMove'].some(key => data[key] !== undefined && typeof data[key] !== 'boolean')) return;
            if (data.teraType !== undefined && (typeof data.teraType !== 'string' || data.teraType.length > 30)) return;
        } else if (data.actionType === 'switch') {
            if (!Number.isInteger(data.index) || data.index < 0 || data.index > 2) return;
        } else if (data.actionType === 'surrender') {
            // 降参は行動選択待ちのホストへ送る正規の操作。
        } else return;
    } else if (data.type === 'state') {
        if (!Array.isArray(data.playerTeam) || !Array.isArray(data.opponentTeam) ||
            data.playerTeam.length !== 3 || data.opponentTeam.length !== 3) return;
    } else if (data.type === 'result') {
        if (typeof data.guestWon !== 'boolean') return;
    } else if (!['hello', 'items-ready', 'battle-ready', 'faint', 'request-switch', 'animation', 'leave', 'ping', 'pong'].includes(data.type)) {
        return;
    }
    if (data.type === 'hello') {
        onlineLobbyStatus.textContent = '相手が接続しました。自分の6匹を選んでください。';
        return;
    }
    if (data.type === 'items-ready') {
        onlineRemoteItemsReady = true;
        onlineTryBeginTeraSelection();
        return;
    }
    if (data.type === 'team') {
        onlineRemoteTeamData = data.team;
        onlineRemoteReady = true;

        if (onlineRole === 'host') {
            if (onlineLocalReady) {
                // 相手が先でも自分が先でも、共通の開始判定に通す。
                onlineTryStartHostBattle();
            } else if (
                selectedPlayerKeys.length < getPickCount() &&
                !onlineLocalPartySent &&
                !onlineLocalItemsReady &&
                !onlineTeraSelectionStarted &&
                !onlineLocalReady
            ) {
                // 相手の選出完了通知で画面を戻すのは、自分がまだポケモン選択中のときだけ。
                // 持ち物選択・テラスタイプ選択・選出完了後は、オンラインの進行状態を優先する。
                showPlayerSelection();
                selectionTitle.textContent = '相手の選出が完了しました。あなたの6匹を選んでください。';
            }
        }
        return;
    }
    if (data.type === 'battle-start' && onlineRole === 'guest') {
        selectedOpponentKeys = [...data.team.keys];
        selectedOpponentItemNames = [...data.team.items];
        selectedOpponentMegaVariants = { ...(data.team.megaVariants || {}) };
        selectedOpponentTeraTypes = Array.isArray(data.team.teraTypes) ? [...data.team.teraTypes] : [];
        // 対人戦のテラスタルルールはルーム作成者（ホスト）の設定を共通ルールとする。
        teraRuleEnabled = data.team.teraRuleEnabled !== false;
        dynamaxRuleEnabled = data.team.dynamaxRuleEnabled !== false;
        updateTeraRuleToggleButton();
        updateDynamaxRuleToggleButton();
        onlineStartGuestBattle(data.team);
        return;
    }
    if (data.type === 'battle-ready' && onlineRole === 'host') {
        // startGame() の開始処理完了後に、ホスト側から input 状態を送る。
        return;
    }
    if (data.type === 'action' && onlineRole === 'host') {
        onlineReceiveAction(data);
        return;
    }
    if (data.type === 'faint' && onlineRole === 'guest') {
        // ホスト視点の side を、ゲスト視点のスプライトに変換する。
        const target = data.side === 'player' ? opponent.sprite : player.sprite;
        if (target) {
            playRetroSound('faint');
            target.classList.add('sprite-faint');
        }
        return;
    }
    if (data.type === 'request-switch' && onlineRole === 'guest') {
        // ホストが「次のポケモンを選んで」と明示的に依頼したときだけ選択画面を出す。
        if (document.getElementById('switch-selection-container')) return;
        const hasSwitch = playerTeam.some((p, i) => i !== playerActiveIndex && p.currentHp > 0);
        if (!hasSwitch) return;
        onlineWaitingForRemote = false;
        battleMenu.style.display = 'none';
        movesContainer.style.display = 'none';
        disableMoves();
        showForcedSwitchSelection();
        return;
    }
    if (data.type === 'animation' && onlineRole === 'guest') {
        const shakeTarget = data.side === 'player' ? opponent.sprite : player.sprite;
        shakeSprite(shakeTarget);
        vibrateOnHit();
        return;
    }
    if (data.type === 'state' && onlineRole === 'guest') {
        onlineApplyState(data);
        return;
    }
    if (data.type === 'result' && onlineRole === 'guest') {
        // 結果パケットが重複しても、戦績・レート・履歴は一度だけ更新する。
        if (battleEndProcessed) return;
        battleEndProcessed = true;
        onlineWaitingForRemote = false;
        disableMoves();
        battleMenu.style.display = 'none';
        movesContainer.style.display = 'none';

        if (data.draw) {
            battleLogPush('ひきわけ！', { kind: 'result', finish: true });
            safeSessionStorage.removeItem('pokemonBattleInProgress');
            messageText.style.display = '';
            messageText.textContent = 'ひきわけ！';
            setTimeout(() => { onlineCleanup(); showOpeningScreen(); }, 1800);
            return;
        }
        const guestWon = !!data.guestWon;
        playRetroSound(guestWon ? 'victory' : 'defeat');
        safeSessionStorage.removeItem('pokemonBattleInProgress');
        if (data.recordResult !== false) {
            if (guestWon) {
                winStreak++; loseStreak=0; winCount++;
            } else {
                loseStreak++; winStreak=0; loseCount++;
            }
            if (Number.isFinite(Number(data.ratingDelta))) rating = Math.max(1, rating + Number(data.ratingDelta));
            updateRating();
            saveMatchHistory(guestWon ? 'win' : 'lose', playerTeam, opponentTeam);
        }
        messageText.textContent = guestWon ? 'しょうぶ に かった！' : 'めのまえが まっくら になった…';
        battleLogPush(messageText.textContent, { kind: 'result', finish: true });
        setTimeout(() => { onlineCleanup(); showOpeningScreen(); }, 1800);
    }
}

function onlineTryShowPreview() {
    if (!onlineMode || !onlineLocalPartySent || !onlineRemotePartyKeys || onlinePreviewShown) return;
    if (!onlineConn || !onlineConn.open) return;
    onlinePreviewShown = true;
    showTeamPreview('online');
}

function onlineTryBeginTeraSelection() {
    if (!onlineMode || !onlineLocalItemsReady || !onlineRemoteItemsReady || onlineTeraSelectionStarted) return;
    onlineTeraSelectionStarted = true;
    beginTeraSelection('player');
}

function onlineSubmitLocalTeam() {
    if (!onlineConn || !onlineConn.open) {
        alert('対戦相手との接続がまだできていません。');
        return;
    }
    if (selectedPlayerKeys.length !== 3 || selectedPlayerItemNames.length !== 3 || (teraRuleEnabled && selectedPlayerTeraTypes.length !== 3)) {
        alert('ポケモン3匹・持ち物3つ・テラスタイプ3つを選んでください。');
        return;
    }

    onlineLocalReady = true;
    onlineSend({type:'team', team: onlineTeamPayload()});

    if (onlineRole === 'host') {
        // オーナーは相手が先に完了していても、ここで共通の開始判定を行う。
        if (onlineRemoteReady) {
            onlineTryStartHostBattle();
        } else {
            onlineShowWaiting('あなたの選出が完了しました。相手の選出を待っています…');
        }
    } else {
        onlineShowWaiting('あなたの選出が完了しました。オーナーの選出を待っています…');
    }
}

function onlineStartGuestBattle(hostTeam) {
    playerTeam = onlineMakeTeam(selectedPlayerKeys, selectedPlayerItemNames, selectedPlayerTeraTypes, true, selectedPlayerMegaVariants);
    opponentTeam = onlineMakeTeam(hostTeam.keys, hostTeam.items, hostTeam.teraTypes || [], false, hostTeam.megaVariants || {});
        opponentAppearedIds.clear();
    playerActiveIndex=0; opponentActiveIndex=0;
    playerPokemon=playerTeam[0]; opponentPokemon=opponentTeam[0];
    difficulty='online';

    // 参加側も対戦開始時点の自分のレート情報を最新表示にする。
    updateRating();

    // ゲスト側もオープニング・選出・待機画面を完全に隠してバトルだけ表示。
    onlineShowOnly('battle');
    safeSessionStorage.setItem('pokemonBattleInProgress','true');
    initBattleUI();
    messageText.textContent='対戦相手の準備が完了しました。';
    battleMenu.style.display='none';
    movesContainer.style.display='none';
    onlineWaitingForRemote=true;
    // ホストへ「バトル画面の準備完了」を通知。ホストはstateを再送できる。
    onlineSend({type:'battle-ready'});
}

function onlineCleanup() {
    safeSessionStorage.removeItem('pokemonBattleInProgress');
    onlineMode=false; onlineRole=null; onlineLocalReady=false; onlineRemoteReady=false; onlineLocalItemsReady=false; onlineRemoteItemsReady=false; onlineLocalPartySent=false; onlineRemotePartyKeys=null; onlinePreviewShown=false; if (typeof stopTeamPreviewTimer === 'function') stopTeamPreviewTimer(); if (typeof teamPreviewScreen !== 'undefined' && teamPreviewScreen) teamPreviewScreen.style.display='none'; onlineTeraSelectionStarted=false; onlineRemoteTeamData=null; onlineBattleStarted=false; onlineBattleStartSent=false;
    // 接続終了時に行動待ちの Promise を解放し、次の対戦へ古い入力を持ち越さない。
    if (onlineActionResolver) { const resolve = onlineActionResolver; onlineActionResolver = null; resolve(null); }
    onlineQueuedActions = [];
    onlineWaitingForRemote=false; onlineGuestActedTurn=0;
    if (onlineGuestRampageTimer) { clearTimeout(onlineGuestRampageTimer); onlineGuestRampageTimer=null; }
    if (onlineConn) { try { onlineConn.close(); } catch(e){} }
    if (onlinePeer) { try { onlinePeer.destroy(); } catch(e){} }
    onlineConn=null; onlinePeer=null;
    onlineLobby.style.display='none';
    onlineCreateButton.disabled=false; onlineJoinButton.disabled=false;
    onlineRoomCodeArea.style.display='none';
    onlineRoomInput.value='';
    onlineCreateArea.style.display='block';
    onlineJoinArea.style.display='block';
    onlineCancelButton.style.display='block';
}

onlineBattleButton.onclick = () => {
    onlineCreateArea.style.display='block';
    onlineJoinArea.style.display='block';
    onlineCancelButton.style.display='block';
    onlineLobby.style.display='flex';
    onlineLobby.setAttribute('aria-hidden','false');
    onlineLobbyStatus.textContent='ルームを作るか、相手のコードで参加してください。';
};
onlineCreateButton.onclick = onlineCreateRoom;
onlineJoinButton.onclick = onlineJoinRoom;
onlineCancelButton.onclick = () => { onlineCleanup(); showOpeningScreen(); };

let selectedPlayerKey;
let selectedPlayerItemName;
let selectedOpponentKey;
let selectedOpponentItemName;
    let difficulty;
    let rating = Number(safeStorage.getItem("rating")) || 1;
    // レート変動設定は端末ごとに保存。未設定時は従来どおりON。
    let ratingEnabled = safeStorage.getItem("ratingEnabled") !== "false";
    const ratingToggleButton = document.getElementById('rating-toggle-button');
    function updateRatingToggleButton() {
        if (!ratingToggleButton) return;
        ratingToggleButton.textContent = `レート変動\n${ratingEnabled ? 'ON' : 'OFF'}`;
        ratingToggleButton.classList.toggle('btn-success', ratingEnabled);
        ratingToggleButton.classList.toggle('btn-neutral', !ratingEnabled);
        ratingToggleButton.setAttribute('aria-pressed', String(ratingEnabled));
    }
    if (ratingToggleButton) {
        ratingToggleButton.onclick = () => {
            ratingEnabled = !ratingEnabled;
            safeStorage.setItem('ratingEnabled', String(ratingEnabled));
            updateRatingToggleButton();
            updateOpeningStats();
        };
    }

    // テラスタルルールは端末ごとに保存。未設定時はON。オンラインではホストの設定を採用する。
    let teraRuleEnabled = safeStorage.getItem('teraRuleEnabled') !== 'false';
    const teraRuleToggleButton = document.getElementById('tera-rule-toggle-button');
    function updateTeraRuleToggleButton() {
        if (!teraRuleToggleButton) return;
        teraRuleToggleButton.textContent = `テラスタルルール\n${teraRuleEnabled ? 'ON' : 'OFF'}`;
        teraRuleToggleButton.classList.toggle('btn-success', teraRuleEnabled);
        teraRuleToggleButton.classList.toggle('btn-neutral', !teraRuleEnabled);
        teraRuleToggleButton.setAttribute('aria-pressed', String(teraRuleEnabled));
    }
    if (teraRuleToggleButton) {
        teraRuleToggleButton.onclick = () => {
            teraRuleEnabled = !teraRuleEnabled;
            safeStorage.setItem('teraRuleEnabled', String(teraRuleEnabled));
            updateTeraRuleToggleButton();
            updateOpeningStats();
        };
    }
    updateTeraRuleToggleButton();

    // ダイマックスルールも端末ごとに保存。未設定時はON。オンラインではホスト設定を採用。
    let dynamaxRuleEnabled = safeStorage.getItem('dynamaxRuleEnabled') !== 'false';
    const dynamaxRuleToggleButton = document.getElementById('dynamax-rule-toggle-button');
    function updateDynamaxRuleToggleButton() {
        if (!dynamaxRuleToggleButton) return;
        dynamaxRuleToggleButton.textContent = `ダイマックスルール\n${dynamaxRuleEnabled ? 'ON' : 'OFF'}`;
        dynamaxRuleToggleButton.classList.toggle('btn-success', dynamaxRuleEnabled);
        dynamaxRuleToggleButton.classList.toggle('btn-neutral', !dynamaxRuleEnabled);
        dynamaxRuleToggleButton.setAttribute('aria-pressed', String(dynamaxRuleEnabled));
    }
    if (dynamaxRuleToggleButton) {
        dynamaxRuleToggleButton.onclick = () => {
            dynamaxRuleEnabled = !dynamaxRuleEnabled;
            safeStorage.setItem('dynamaxRuleEnabled', String(dynamaxRuleEnabled));
            updateDynamaxRuleToggleButton();
            updateOpeningStats();
        };
    }
    updateDynamaxRuleToggleButton();

    let winCount = Number(safeStorage.getItem("wins")) || 0;
    let loseCount = Number(safeStorage.getItem("losses")) || 0;  
    let winStreak = Number(safeStorage.getItem("winStreak")) || 0;
    let loseStreak = Number(safeStorage.getItem("loseStreak")) || 0;
    let matchHistory = (() => {
        try {
            const saved = JSON.parse(safeStorage.getItem("matchHistory") || "[]");
            return Array.isArray(saved) ? saved.slice(-30) : [];
        } catch (e) {
            return [];
        }
    })();
    let gameId = 0;
    let currentTurn = 1;
let weather = { type: 'none', turns: 0 };
let field = { type: 'none', turns: 0 };

let playerStealthRock = false;
let opponentStealthRock = false;
let playerSpikes = 0;
let opponentSpikes = 0;
let playerWish = null;
let opponentWish = null;

let isBattleInProgress = false;
    let forcedSwitchPending = false;
    let opponentSwitchedLastTurn = false;

    const POKE_API_BASE_URL = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/";
    const backgroundImages = [ 'morii.png' ];
    const typeColors = {
        ノーマル: 'bg-gray-200 text-black', ほのお: 'bg-red-500 text-white', みず: 'bg-blue-500 text-white', でんき: 'bg-yellow-400 text-black', くさ: 'bg-green-500 text-white', こおり: 'bg-cyan-300 text-black', かくとう: 'bg-red-700 text-white', どく: 'bg-purple-600 text-white', じめん: 'bg-yellow-600 text-white', ひこう: 'bg-indigo-400 text-white', エスパー: 'bg-pink-500 text-white', むし: 'bg-lime-500 text-black', いわ: 'bg-yellow-700 text-white', ゴースト: 'bg-indigo-800 text-white', ドラゴン: 'bg-indigo-600 text-white', あく: 'bg-gray-800 text-white', はがね: 'bg-gray-500 text-white', フェアリー: 'bg-pink-300 text-black', 神: 'bg-gray-200 text-black',神s: 'bg-gray-200 text-black',
    };

    // PokeAPI公式スプライトリポジトリのタイプ・アイテム画像。
    const POKEAPI_SPRITE_ROOT = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/";
    const TYPE_API_IDS = {
        ノーマル: 1, かくとう: 2, ひこう: 3, どく: 4, じめん: 5, いわ: 6,
        むし: 7, ゴースト: 8, はがね: 9, ほのお: 10, みず: 11, くさ: 12,
        でんき: 13, エスパー: 14, こおり: 15, ドラゴン: 16, あく: 17, フェアリー: 18
    };
    const ITEM_SPRITE_SLUGS = {
        'きあいのタスキ': 'focus-sash',
        'こだわりハチマキ': 'choice-band',
        'こだわりメガネ': 'choice-specs',
        'ちからのハチマキ': 'muscle-band',
        'ものしりメガネ': 'wise-glasses',
        'こだわりスカーフ': 'choice-scarf',
        'ゴツゴツメット': 'rocky-helmet',
        'たいきゅうチョッキ': 'assault-vest',
        'しんかのきせき': 'eviolite',
        'オボンの実': 'sitrus-berry',
        'たべのこし': 'leftovers',
        'せんせいのツメ': 'quick-claw',
        'しろいハーブ': 'white-herb',
        'きあいのハチマキ': 'focus-band',
        'かえんだま': 'flame-orb',
        'どくどくだま': 'toxic-orb',
        'メガストーン': 'venusaurite',
        'ブーストエナジー': 'booster-energy',
        'たつじんのおび': 'expert-belt',
        'ひかりのねんど': 'light-clay',
        'いのちのたま': 'life-orb',
        'ふうせん': 'air-balloon',
        'じゃくてんほけん': 'weakness-policy',
        'ノーマルジュエル': 'normal-gem',
        'レッドカード': 'red-card',
        'だっしゅつパック': 'eject-pack',
        'あついいわ': 'heat-rock',
        'しめったいわ': 'damp-rock',
        'さらさらいわ': 'smooth-rock',
        'つめたいいわ': 'icy-rock',
        'ラムのみ': 'lum-berry',
        'くろいヘドロ': 'black-sludge',
        'おんみつマント': 'covert-cloak',
        'ホズのみ': 'chilan-berry',
        'オッカのみ': 'occa-berry',
        'イトケのみ': 'passho-berry',
        'ソクノのみ': 'wacan-berry',
        'リンドのみ': 'rindo-berry',
        'ヤチェのみ': 'yache-berry',
        'ヨプのみ': 'chople-berry',
        'ビアーのみ': 'kebia-berry',
        'シュカのみ': 'shuca-berry',
        'バコウのみ': 'coba-berry',
        'ウタンのみ': 'payapa-berry',
        'タンガのみ': 'tanga-berry',
        'ヨロギのみ': 'charti-berry',
        'カシブのみ': 'kasib-berry',
        'ハバンのみ': 'haban-berry',
        'ナモのみ': 'colbur-berry',
        'リリバのみ': 'babiri-berry',
        'ロゼルのみ': 'roseli-berry'
    };
    // ===== タイプ別Zクリスタル =====
    const Z_CRYSTAL_TYPES = {'ノーマルZ': 'ノーマル', 'ほのおZ': 'ほのお', 'みずZ': 'みず', 'でんきZ': 'でんき', 'くさZ': 'くさ', 'こおりZ': 'こおり', 'かくとうZ': 'かくとう', 'どくZ': 'どく', 'じめんZ': 'じめん', 'ひこうZ': 'ひこう', 'エスパーZ': 'エスパー', 'むしZ': 'むし', 'いわZ': 'いわ', 'ゴーストZ': 'ゴースト', 'ドラゴンZ': 'ドラゴン', 'あくZ': 'あく', 'はがねZ': 'はがね', 'フェアリーZ': 'フェアリー'};
    const Z_CRYSTAL_SLUGS = {'ノーマルZ': 'normalium-z', 'ほのおZ': 'firium-z', 'みずZ': 'waterium-z', 'でんきZ': 'electrium-z', 'くさZ': 'grassium-z', 'こおりZ': 'icium-z', 'かくとうZ': 'fightinium-z', 'どくZ': 'poisonium-z', 'じめんZ': 'groundium-z', 'ひこうZ': 'flyinium-z', 'エスパーZ': 'psychium-z', 'むしZ': 'buginium-z', 'いわZ': 'rockium-z', 'ゴーストZ': 'ghostium-z', 'ドラゴンZ': 'dragonium-z', 'あくZ': 'darkinium-z', 'はがねZ': 'steelium-z', 'フェアリーZ': 'fairium-z'};
    const Z_CRYSTAL_ITEM_ENTRIES = Object.fromEntries(Object.keys(Z_CRYSTAL_TYPES).map(n => [n, { name: n, description: `${Z_CRYSTAL_TYPES[n]}タイプのわざを Zワザにできる。` }]));
    function getZCrystalType(pokemon) { return Z_CRYSTAL_TYPES[pokemon?.item?.name] || null; }
    function getTypeIconUrl(type) {
        const id = TYPE_API_IDS[type];
        return id ? `${POKEAPI_SPRITE_ROOT}types/generation-viii/sword-shield/${id}.png` : null;
    }
    function getItemIconUrl(itemName) {
        // タイプ別Zクリスタルは専用アイコンを使用する。
        if (itemName === 'メガストーン') return 'mega-stone.png';
        if (Z_CRYSTAL_SLUGS[itemName]) return `${POKEAPI_SPRITE_ROOT}items/${Z_CRYSTAL_SLUGS[itemName]}--bag.png`;
        const slug = ITEM_SPRITE_SLUGS[itemName];
        return slug ? `${POKEAPI_SPRITE_ROOT}items/${slug}.png` : null;
    }
    function createBattleAssetImage(url, alt, className) {
        if (!url) return null;
        const img = document.createElement('img');
        img.src = url;
        img.alt = alt || '';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.className = className || '';
        img.onerror = () => { img.remove(); };
        return img;
    }

    window.GAME_STATE = {
    getPlayerTeam: () => playerTeam,
    getOpponentTeam: () => opponentTeam,

    getPlayerPokemon: () => playerPokemon,
    getOpponentPokemon: () => opponentPokemon,

    getPlayerActiveIndex: () => playerActiveIndex,
    getOpponentActiveIndex: () => opponentActiveIndex,

    getDifficulty: () => difficulty
};
    
    // こだわり系アイテムの技固定処理。交代時に choiceLockedMove を消去する。
    // ダイマックス中（および今ターンにダイマックスを発動する予約中）は、こだわり系の技固定を無効にする。
    // ※ こだわりハチマキ/メガネ/スカーフの威力・素早さ補正は item.name を直接見ているので、そちらは影響を受けない。
    function hasChoiceItem(pokemon) {
        if (pokemon && (pokemon.dynamaxActive || pokemon.pendingDynamax)) return false;
        return !!pokemon && ['こだわりハチマキ', 'こだわりメガネ', 'こだわりスカーフ'].includes(pokemon.item?.name);
    }

    function isChoiceMoveLocked(pokemon, move) {
        return hasChoiceItem(pokemon) && !!pokemon.choiceLockedMove && pokemon.choiceLockedMove !== move?.name;
    }

    const items = {
        'きあいのタスキ': { name: 'きあいのタスキ', description: 'HP満タンならHP1で耐える。'},
        'こだわりハチマキ': { name: 'こだわりハチマキ', description: '物理技の威力が1.5倍。交代するまで技が固定。'},
        'こだわりメガネ': { name: 'こだわりメガネ', description: '特殊技の威力が1.5倍。交代するまで技が固定。'},
        'ちからのハチマキ': { name: 'ちからのハチマキ', description: '物理技の威力が1.2倍。'},
        'ものしりメガネ': { name: 'ものしりメガネ', description: '特殊技の威力が1.2倍。'},
        'こだわりスカーフ': { name: 'こだわりスカーフ', description: '素早さが1.5倍。交代するまで技が固定。'},
        'ゴツゴツメット': { name: 'ゴツゴツメット', description: '直接触れたら最大HPの1/8のダメージ'},
        'たいきゅうチョッキ': { name: 'たいきゅうチョッキ', description: '特防が1.5倍。'},
        'しんかのきせき': { name: 'しんかのきせき', description: '進化できるポケモンの防御・特防が1.5倍。'},
        'オボンの実': { name: 'オボンの実', description: 'HPが半分でHPが1/4回復。'},
        'たべのこし': { name: 'たべのこし', description: '毎ターンHPを1/16回復。'},
        'せんせいのツメ': { name: 'せんせいのツメ', description: '20%で先制できる。'},
        'しろいハーブ': { name: 'しろいハーブ', description: '下がった能力が元に戻る。'},
        'きあいのハチマキ': { name: 'きあいのハチマキ', description: '10%でHP1耐える。'},
        'かえんだま': { name: 'かえんだま', description: '持たせると、やけど状態になる。'},
        'どくどくだま': { name: 'どくどくだま', description: 'ターン終了時にもうどく状態になる。'},
        ...Z_CRYSTAL_ITEM_ENTRIES,
        'ブーストエナジー': { name: 'ブーストエナジー', description: 'こだいかっせい・クォークチャージを発動。'},
        'メガストーン': { name: 'メガストーン', description: 'メガシンカできる。'},
        'たつじんのおび': { name: 'たつじんのおび', description: '効果ばつぐんの技の威力が1.2倍。'},
        'ひかりのねんど': { name: 'ひかりのねんど', description: 'リフレクター・ひかりのかべ・オーロラベールが8ターン続く。'},
        'いのちのたま': { name: 'いのちのたま', description: '技の威力が1.3倍。攻撃するとHPが1/10減る。'},
        'ふうせん': { name: 'ふうせん', description: 'じめん技を受けない。攻撃を受けると割れる。'},
        'じゃくてんほけん': { name: 'じゃくてんほけん', description: '弱点を突かれると、こうげき・とくこうが2段階上がる。(1回きり)'},
        'ノーマルジュエル': { name: 'ノーマルジュエル', description: 'ノーマル技の威力が1.3倍。1回使うと消える。'},
        'レッドカード': { name: 'レッドカード', description: '攻撃を受けると、相手を強制的に交代させる。(1回きり)'},
        'だっしゅつパック': { name: 'だっしゅつパック', description: '能力を下げられると、控えのポケモンと入れかわる。(1回きり)'},
        'あついいわ': { name: 'あついいわ', description: '持ち主が起こす「はれ」が8ターン続く。'},
        'しめったいわ': { name: 'しめったいわ', description: '持ち主が起こす「あめ」が8ターン続く。'},
        'さらさらいわ': { name: 'さらさらいわ', description: '持ち主が起こす「すなあらし」が8ターン続く。'},
        'つめたいいわ': { name: 'つめたいいわ', description: '持ち主が起こす「ゆき」が8ターン続く。'},
        'ラムのみ': { name: 'ラムのみ', description: '状態異常（こんらん含む）になると治る。(1回きり)'},
        'くろいヘドロ': { name: 'くろいヘドロ', description: 'どくタイプは毎ターンHPが1/16回復。それ以外は毎ターンHPが1/8減る。'},
        'おんみつマント': { name: 'おんみつマント', description: '相手の技の追加効果（状態異常・能力ダウン・ひるみなど）を受けない。'},
        'ホズのみ': { name: 'ホズのみ', description: 'ノーマルタイプの技のダメージを半減する。(1回きり)'},
        'オッカのみ': { name: 'オッカのみ', description: '効果ばつぐんのほのおタイプの技のダメージを半減する。(1回きり)'},
        'イトケのみ': { name: 'イトケのみ', description: '効果ばつぐんのみずタイプの技のダメージを半減する。(1回きり)'},
        'ソクノのみ': { name: 'ソクノのみ', description: '効果ばつぐんのでんきタイプの技のダメージを半減する。(1回きり)'},
        'リンドのみ': { name: 'リンドのみ', description: '効果ばつぐんのくさタイプの技のダメージを半減する。(1回きり)'},
        'ヤチェのみ': { name: 'ヤチェのみ', description: '効果ばつぐんのこおりタイプの技のダメージを半減する。(1回きり)'},
        'ヨプのみ': { name: 'ヨプのみ', description: '効果ばつぐんのかくとうタイプの技のダメージを半減する。(1回きり)'},
        'ビアーのみ': { name: 'ビアーのみ', description: '効果ばつぐんのどくタイプの技のダメージを半減する。(1回きり)'},
        'シュカのみ': { name: 'シュカのみ', description: '効果ばつぐんのじめんタイプの技のダメージを半減する。(1回きり)'},
        'バコウのみ': { name: 'バコウのみ', description: '効果ばつぐんのひこうタイプの技のダメージを半減する。(1回きり)'},
        'ウタンのみ': { name: 'ウタンのみ', description: '効果ばつぐんのエスパータイプの技のダメージを半減する。(1回きり)'},
        'タンガのみ': { name: 'タンガのみ', description: '効果ばつぐんのむしタイプの技のダメージを半減する。(1回きり)'},
        'ヨロギのみ': { name: 'ヨロギのみ', description: '効果ばつぐんのいわタイプの技のダメージを半減する。(1回きり)'},
        'カシブのみ': { name: 'カシブのみ', description: '効果ばつぐんのゴーストタイプの技のダメージを半減する。(1回きり)'},
        'ハバンのみ': { name: 'ハバンのみ', description: '効果ばつぐんのドラゴンタイプの技のダメージを半減する。(1回きり)'},
        'ナモのみ': { name: 'ナモのみ', description: '効果ばつぐんのあくタイプの技のダメージを半減する。(1回きり)'},
        'リリバのみ': { name: 'リリバのみ', description: '効果ばつぐんのはがねタイプの技のダメージを半減する。(1回きり)'},
        'ロゼルのみ': { name: 'ロゼルのみ', description: '効果ばつぐんのフェアリータイプの技のダメージを半減する。(1回きり)'},
        'なにも持たせない': { name: 'なにも持たせない', description: 'とくに効果なし。'},
    };
    
    // 半減きのみ：持ち主に効果ばつぐんのそのタイプの技のダメージを半減する（ホズのみはノーマル技全般）。
    const RESIST_BERRIES = {
        'ホズのみ': 'ノーマル',
        'オッカのみ': 'ほのお',
        'イトケのみ': 'みず',
        'ソクノのみ': 'でんき',
        'リンドのみ': 'くさ',
        'ヤチェのみ': 'こおり',
        'ヨプのみ': 'かくとう',
        'ビアーのみ': 'どく',
        'シュカのみ': 'じめん',
        'バコウのみ': 'ひこう',
        'ウタンのみ': 'エスパー',
        'タンガのみ': 'むし',
        'ヨロギのみ': 'いわ',
        'カシブのみ': 'ゴースト',
        'ハバンのみ': 'ドラゴン',
        'ナモのみ': 'あく',
        'リリバのみ': 'はがね',
        'ロゼルのみ': 'フェアリー',
    };
    // まもるを貫通する特性（ふかしのこぶし・つらぬくドリル）
    function ignoresProtectAbility(pokemon) { return pokemon?.ability === 'ふかしのこぶし' || pokemon?.ability === 'つらぬくドリル'; }
    let magicBounceActive = false;
    const MAGIC_BOUNCE_FIELD_MOVES = ['ステルスロック','まきびし','どくびし','ねばねばネット'];
    const PULSE_MOVES = ['みずのはどう','あくのはどう','りゅうのはどう','はどうだん','だいちのはどう','こんげんのはどう'];
    function resistBerryApplies(defender, attackTypes, typeMultiplier) {
        const it = defender && defender.item;
        if (!it || it.used) return false;
        const berryType = RESIST_BERRIES[it.name];
        if (!berryType || !Array.isArray(attackTypes) || !attackTypes.includes(berryType)) return false;
        return berryType === 'ノーマル' ? typeMultiplier > 0 : typeMultiplier > 1;
    }
    // 状態異常（こんらん含む）をラムのみで治す。攻撃後・ターン終了時に呼ぶ。
    async function applyLumBerry(pokemon) {
        if (!pokemon || pokemon.currentHp <= 0 || pokemon.item?.name !== 'ラムのみ' || pokemon.item.used) return false;
        const hasStatus = pokemon.status != null && pokemon.status !== 'none';
        const hasConfusion = !!pokemon.isConfused;
        if (!hasStatus && !hasConfusion) return false;
        pokemon.item.used = true;
        const label = hasStatus
            ? ({ burn:'やけど', paralyze:'まひ', freeze:'こおり', poison:'どく', toxic:'もうどく', sleep:'ねむり' }[pokemon.status] || '状態異常')
            : 'こんらん';
        if (hasStatus) { pokemon.status = null; pokemon.statusTurns = 0; pokemon.toxicCounter = 0; }
        if (hasConfusion) { pokemon.isConfused = false; pokemon.confusionTurns = 0; }
        await showMessage(`${pokemon.name} は ラムのみで ${label}が なおった！`);
        updateStatusMarkers();
        updateHpBars();
        return true;
    }

    // ===================== 検索機能（ポケモン・もちもの） =====================
    // ひらがな／カタカナ・全角／半角・大文字／小文字の違いを無視して比べる。
    const searchNorm = str => String(str == null ? '' : str).normalize('NFKC').toLowerCase()
        .replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60))
        .replace(/[・･\-_]/g, '');

    function isMegaCapablePokemon(p) {
        if (!p) return false;
        return !!((typeof MEGA_DATA !== 'undefined' && MEGA_DATA[p.name]) || (typeof MEGA_VARIANTS !== 'undefined' && MEGA_VARIANTS[p.name]));
    }
    const pokemonSearchIndexCache = {};
    function getPokemonSearchIndex(key, p) {
        let idx = pokemonSearchIndexCache[key];
        if (idx && idx.src === p) return idx;
        const megaNames = [];
        if (typeof MEGA_DATA !== 'undefined' && MEGA_DATA[p.name]?.form?.name) megaNames.push(searchNorm(MEGA_DATA[p.name].form.name));
        if (typeof MEGA_VARIANTS !== 'undefined' && MEGA_VARIANTS[p.name]) MEGA_VARIANTS[p.name].forEach(v => megaNames.push(searchNorm(v.label)));
        idx = pokemonSearchIndexCache[key] = {
            src: p,
            name: searchNorm(p.name),
            id: searchNorm(p.id || key),
            key: searchNorm(key),
            types: [].concat(p.types || []).map(searchNorm),
            ability: searchNorm(p.ability),
            moves: (Array.isArray(p.moves) ? p.moves : []).map(m => searchNorm(m && m.name)),
            megaNames
        };
        return idx;
    }
    // スペース区切りはすべて満たす(AND)。「特性:いかく」「技:じしん」「タイプ:ほのお」で項目を指定できる。
    function pokemonSearchMatchesImpl(query, key, pokemon) {
        const tokens = String(query || '').normalize('NFKC').split(/[\s,、]+/).filter(Boolean);
        if (!tokens.length) return true;
        if (!pokemon) return false;
        const idx = getPokemonSearchIndex(key, pokemon);
        return tokens.every(raw => {
            const m = raw.match(/^(特性|とくせい|ability|わざ|技|move|タイプ|type):(.*)$/i);
            if (m) {
                const q = searchNorm(m[2]);
                if (!q) return true;
                const kind = m[1].toLowerCase();
                if (kind === '特性' || kind === 'とくせい' || kind === 'ability') return idx.ability.includes(q);
                if (kind === '技' || kind === 'わざ' || kind === 'move') return idx.moves.some(x => x.includes(q));
                return idx.types.some(x => x.includes(q));
            }
            const q = searchNorm(raw);
            if (!q) return true;
            if (idx.name.includes(q) || idx.id.includes(q) || idx.key.includes(q)) return true;
            if (idx.types.some(t => t.includes(q))) return true;
            if (q.length >= 2 && (idx.ability.includes(q) || idx.megaNames.some(n => n.includes(q)))) return true;
            return false;
        });
    }

    const POKEMON_SORTS = {
        default: null,
        name: null,
        total: p => p.baseHp + p.baseAttack + p.baseDefense + p.baseSpAttack + p.baseSpDefense + p.baseSpeed,
        hp: p => p.baseHp, atk: p => p.baseAttack, def: p => p.baseDefense,
        spa: p => p.baseSpAttack, spd: p => p.baseSpDefense, spe: p => p.baseSpeed
    };
    const POKEMON_SORT_LABELS = [
        ['default','図鑑順（登録順）'],['name','名前順（あいうえお）'],['total','種族値合計が高い順'],
        ['hp','HPが高い順'],['atk','こうげきが高い順'],['def','ぼうぎょが高い順'],
        ['spa','とくこうが高い順'],['spd','とくぼうが高い順'],['spe','すばやさが高い順']
    ];
    // 検索のタイプ欄に出すのは公式の18タイプだけ（ボタンは他と同じ白）。
    const POKEMON_FILTER_TYPES = ['ノーマル','ほのお','みず','でんき','くさ','こおり','かくとう','どく','じめん','ひこう','エスパー','むし','いわ','ゴースト','ドラゴン','あく','はがね','フェアリー'];
    const pokemonFilterState = { player: null, opponent: null };
    function getPokemonFilterCtx(side) {
        const isPlayer = side === 'player';
        return {
            grid: isPlayer ? pokemonSelectionGrid : opponentPokemonSelectionGrid,
            input: isPlayer ? playerPokemonSearch : opponentPokemonSearch,
            keys: () => (isPlayer ? selectedPlayerKeys : selectedOpponentKeys) || []
        };
    }
    function makeSearchChip(label, extraClass) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pst-chip ' + (extraClass || '');
        b.textContent = label;
        b.setAttribute('aria-pressed', 'false');
        return b;
    }
    function ensurePokemonToolbar(side) {
        const ctx = getPokemonFilterCtx(side);
        if (!ctx.input || !ctx.grid) return null;
        let st = pokemonFilterState[side];
        if (st && st.root && st.root.isConnected) return st;
        st = pokemonFilterState[side] = { types: new Set(), mega: false, selectedOnly: false, sort: 'default', typeButtons: {} };
        const root = st.root = document.createElement('div');
        root.className = 'poke-search-toolbar';

        const typeRow = document.createElement('div');
        typeRow.className = 'pst-row';
        typeRow.setAttribute('role', 'group');
        typeRow.setAttribute('aria-label', 'タイプで絞り込み（選んだタイプをすべて持つポケモン）');
        POKEMON_FILTER_TYPES.forEach(t => {
            const b = makeSearchChip(t, '');
            b.addEventListener('click', () => {
                if (st.types.has(t)) st.types.delete(t); else st.types.add(t);
                syncPokemonToolbar(side); applyPokemonFilters(side);
            });
            st.typeButtons[t] = b;
            typeRow.appendChild(b);
        });

        const optRow = document.createElement('div');
        optRow.className = 'pst-row';
        st.megaBtn = makeSearchChip('メガ可', 'pst-toggle');
        st.megaBtn.addEventListener('click', () => { st.mega = !st.mega; syncPokemonToolbar(side); applyPokemonFilters(side); });
        st.selBtn = makeSearchChip('選出済みのみ', 'pst-toggle');
        st.selBtn.addEventListener('click', () => { st.selectedOnly = !st.selectedOnly; syncPokemonToolbar(side); applyPokemonFilters(side); });
        const sortLabel = document.createElement('label');
        sortLabel.className = 'pst-sort';
        sortLabel.append('並び順');
        st.sortSel = document.createElement('select');
        POKEMON_SORT_LABELS.forEach(([v, l]) => { const o = document.createElement('option'); o.value = v; o.textContent = l; st.sortSel.appendChild(o); });
        st.sortSel.addEventListener('change', () => { st.sort = st.sortSel.value; applyPokemonFilters(side); });
        sortLabel.appendChild(st.sortSel);
        const resetBtn = makeSearchChip('条件をリセット', 'pst-reset');
        resetBtn.addEventListener('click', () => { resetPokemonFilters(side); if (ctx.input) ctx.input.focus({ preventScroll: true }); });
        optRow.append(st.megaBtn, st.selBtn, sortLabel, resetBtn);

        st.countEl = document.createElement('p');
        st.countEl.className = 'pst-count';
        st.countEl.setAttribute('aria-live', 'polite');
        st.emptyEl = document.createElement('p');
        st.emptyEl.className = 'pst-empty';
        st.emptyEl.hidden = true;
        st.emptyEl.textContent = '条件に合うポケモンがいません。条件をゆるめてみてください。';

        root.append(typeRow, optRow, st.countEl, st.emptyEl);
        ctx.input.parentElement.insertAdjacentElement('afterend', root);
        ctx.input.addEventListener('input', () => applyPokemonFilters(side));
        return st;
    }
    function syncPokemonToolbar(side) {
        const st = pokemonFilterState[side];
        if (!st) return;
        Object.keys(st.typeButtons).forEach(t => st.typeButtons[t].setAttribute('aria-pressed', String(st.types.has(t))));
        st.megaBtn.setAttribute('aria-pressed', String(st.mega));
        st.selBtn.setAttribute('aria-pressed', String(st.selectedOnly));
        st.sortSel.value = st.sort;
    }
    function resetPokemonFilters(side) {
        const st = pokemonFilterState[side];
        const ctx = getPokemonFilterCtx(side);
        if (ctx.input) ctx.input.value = '';
        if (!st) return;
        st.types.clear(); st.mega = false; st.selectedOnly = false; st.sort = 'default';
        syncPokemonToolbar(side);
        applyPokemonFilters(side);
    }
    function applyPokemonFilters(side) {
        const st = pokemonFilterState[side];
        const ctx = getPokemonFilterCtx(side);
        if (!st || !ctx.grid) return;
        const query = ctx.input ? ctx.input.value : '';
        const selected = new Set(ctx.keys());
        const cards = Array.from(ctx.grid.querySelectorAll('[data-pokemon-key]'));
        const order = {};
        Object.keys(pokemonBaseData).forEach((k, i) => { order[k] = i; });
        let shown = 0;
        cards.forEach(card => {
            const key = card.dataset.pokemonKey;
            const p = pokemonBaseData[key];
            let ok = !!p;
            if (ok && query.trim()) ok = pokemonSearchMatchesImpl(query, key, p);
            if (ok && st.types.size) { const t = [].concat(p.types || []); ok = [...st.types].every(x => t.includes(x)); }
            if (ok && st.mega) ok = isMegaCapablePokemon(p);
            if (ok && st.selectedOnly) ok = selected.has(key);
            card.style.display = ok ? '' : 'none';
            if (ok) shown++;
        });
        const statFn = POKEMON_SORTS[st.sort];
        cards.sort((a, b) => {
            const ka = a.dataset.pokemonKey, kb = b.dataset.pokemonKey;
            const pa = pokemonBaseData[ka], pb = pokemonBaseData[kb];
            if (pa && pb) {
                if (st.sort === 'name') { const c = String(pa.name).localeCompare(String(pb.name), 'ja'); if (c) return c; }
                else if (statFn) { const d = statFn(pb) - statFn(pa); if (d) return d; }
            }
            return (order[ka] ?? 0) - (order[kb] ?? 0);
        }).forEach(c => ctx.grid.appendChild(c));
        const active = [];
        if (query.trim()) active.push('キーワード');
        if (st.types.size) active.push('タイプ：' + [...st.types].join('・'));
        if (st.mega) active.push('メガ可');
        if (st.selectedOnly) active.push('選出済み');
        st.countEl.textContent = `${shown}匹 / 全${cards.length}匹を表示` + (active.length ? `（${active.join('、')}）` : '');
        st.emptyEl.hidden = shown !== 0;
    }

    // ---------- もちもの検索 ----------
    const ITEM_CATEGORIES = [
        { id: 'attack',  label: '攻撃' },
        { id: 'speed',   label: '素早さ・先制' },
        { id: 'bulk',    label: '耐久・回復' },
        { id: 'berry',   label: 'きのみ' },
        { id: 'survive', label: '耐える・防ぐ' },
        { id: 'special', label: '特殊効果' },
        { id: 'mega',    label: 'メガ・Z' },
        { id: 'field',   label: '天候・場' },
        { id: 'other',   label: 'その他' }
    ];
    const ITEM_CATEGORY_MAP = {
        'こだわりハチマキ': ['attack'], 'こだわりメガネ': ['attack'], 'ちからのハチマキ': ['attack'], 'ものしりメガネ': ['attack'],
        'いのちのたま': ['attack'], 'たつじんのおび': ['attack'], 'ノーマルジュエル': ['attack'],
        'こだわりスカーフ': ['speed'], 'せんせいのツメ': ['speed'],
        'たいきゅうチョッキ': ['bulk'], 'しんかのきせき': ['bulk'], 'たべのこし': ['bulk'], 'くろいヘドロ': ['bulk'], 'ゴツゴツメット': ['bulk'],
        'オボンの実': ['berry', 'bulk'], 'ラムのみ': ['berry', 'special'],
        'きあいのタスキ': ['survive'], 'きあいのハチマキ': ['survive'], 'ふうせん': ['survive'], 'おんみつマント': ['survive'],
        'かえんだま': ['special'], 'どくどくだま': ['special'], 'しろいハーブ': ['special'], 'ブーストエナジー': ['special'],
        'じゃくてんほけん': ['special'], 'レッドカード': ['special'], 'だっしゅつパック': ['special'],
        'メガストーン': ['mega'], ...Object.fromEntries(Object.keys(Z_CRYSTAL_TYPES).map(n => [n, ['mega']])),
        'ひかりのねんど': ['field'], 'あついいわ': ['field'], 'しめったいわ': ['field'], 'さらさらいわ': ['field'], 'つめたいいわ': ['field'],
        'なにも持たせない': ['other']
    };
    function getItemCategories(name) {
        if (typeof RESIST_BERRIES !== 'undefined' && RESIST_BERRIES[name]) return ['berry', 'survive'];
        return ITEM_CATEGORY_MAP[name] || ['other'];
    }
    // ひらがな入力でも漢字の説明文に当たるよう、カテゴリごとの言い換えも検索対象にする。
    const ITEM_CATEGORY_SYNONYMS = {
        attack: 'こうげき 攻撃 いりょく 威力 ダメージ ぶっこう とっこう',
        speed: 'すばやさ 素早さ せんせい 先制 そくど はやい',
        bulk: 'たいきゅう 耐久 かいふく 回復 ぼうぎょ 防御 まもり',
        berry: 'きのみ 木の実 のみ 実',
        survive: 'たえる 耐える ふせぐ 防ぐ ひんし 瀕死 いっぱつ',
        special: 'とくしゅ 特殊 じょうたいいじょう 状態異常 のうりょく 能力',
        mega: 'めが めがしんか メガシンカ ぜっと z技 zわざ',
        field: 'てんこう 天候 はれ あめ すなあらし ゆき フィールド ひかりのかべ',
        other: 'そのた'
    };
    function itemSearchText(name) {
        const it = items[name] || {};
        const cats = getItemCategories(name).map(id => (ITEM_CATEGORIES.find(c => c.id === id) || {}).label || '')
            .concat(getItemCategories(name).map(id => ITEM_CATEGORY_SYNONYMS[id] || ''));
        const berryType = (typeof RESIST_BERRIES !== 'undefined' && RESIST_BERRIES[name]) || '';
        return searchNorm([name, it.description, cats.join(' '), berryType, berryType ? '半減きのみ' : ''].join(' '));
    }
    const itemFilterState = { player: null, opponent: null };
    function ensureItemToolbar(side) {
        const isPlayer = side === 'player';
        const grid = isPlayer ? itemSelectionGrid : opponentItemSelectionGrid;
        if (!grid) return null;
        let st = itemFilterState[side];
        if (st && st.root && st.root.isConnected) return st;
        st = itemFilterState[side] = { cat: 'all', catButtons: {} };
        const root = st.root = document.createElement('div');
        root.className = 'poke-search-toolbar';
        st.input = document.createElement('input');
        st.input.type = 'text';
        st.input.className = 'pst-input';
        st.input.autocomplete = 'off';
        st.input.placeholder = 'もちものを検索（例：こだわり / 半減 / ほのお / 回復 / ラム）';
        st.input.setAttribute('aria-label', 'もちものを検索');
        const inputRow = document.createElement('div');
        inputRow.className = 'pst-row';
        inputRow.appendChild(st.input);
        const catRow = document.createElement('div');
        catRow.className = 'pst-row';
        catRow.setAttribute('role', 'group');
        catRow.setAttribute('aria-label', 'もちもののカテゴリ');
        [{ id: 'all', label: 'すべて' }, ...ITEM_CATEGORIES].forEach(c => {
            const b = makeSearchChip(c.label, 'pst-toggle');
            b.addEventListener('click', () => { st.cat = c.id; syncItemToolbar(side); applyItemFilters(side); });
            st.catButtons[c.id] = b;
            catRow.appendChild(b);
        });
        const resetBtn = makeSearchChip('条件をリセット', 'pst-reset');
        resetBtn.addEventListener('click', () => { resetItemFilters(side); st.input.focus({ preventScroll: true }); });
        catRow.appendChild(resetBtn);
        st.countEl = document.createElement('p');
        st.countEl.className = 'pst-count';
        st.countEl.setAttribute('aria-live', 'polite');
        st.emptyEl = document.createElement('p');
        st.emptyEl.className = 'pst-empty';
        st.emptyEl.hidden = true;
        st.emptyEl.textContent = '条件に合うもちものがありません。';
        root.append(inputRow, catRow, st.countEl, st.emptyEl);
        grid.insertAdjacentElement('beforebegin', root);
        st.input.addEventListener('input', () => applyItemFilters(side));
        return st;
    }
    function syncItemToolbar(side) {
        const st = itemFilterState[side];
        if (!st) return;
        Object.keys(st.catButtons).forEach(id => st.catButtons[id].setAttribute('aria-pressed', String(st.cat === id)));
    }
    function resetItemFilters(side) {
        const st = itemFilterState[side];
        if (!st) return;
        st.input.value = '';
        st.cat = 'all';
        syncItemToolbar(side);
        applyItemFilters(side);
    }
    function applyItemFilters(side) {
        const st = itemFilterState[side];
        const grid = side === 'player' ? itemSelectionGrid : opponentItemSelectionGrid;
        if (!st || !grid) return;
        const tokens = String(st.input.value || '').normalize('NFKC').split(/[\s,、]+/).filter(Boolean).map(searchNorm).filter(Boolean);
        const cards = Array.from(grid.querySelectorAll('.item-card'));
        let shown = 0;
        cards.forEach(card => {
            const name = card.dataset.itemName;
            let ok = true;
            if (st.cat !== 'all') ok = getItemCategories(name).includes(st.cat);
            if (ok && tokens.length) { const text = itemSearchText(name); ok = tokens.every(t => text.includes(t)); }
            card.style.display = ok ? '' : 'none';
            if (ok) shown++;
        });
        const active = [];
        if (tokens.length) active.push('キーワード');
        if (st.cat !== 'all') active.push((ITEM_CATEGORIES.find(c => c.id === st.cat) || {}).label);
        st.countEl.textContent = `${shown}個 / 全${cards.length}個を表示` + (active.length ? `（${active.join('、')}）` : '');
        st.emptyEl.hidden = shown !== 0;
    }
    // =========================================================================

     const difficulties = {
        'easy': { name: 'イージー', description: 'ランダム' },
        'normal': { name: 'ノーマル', description: '意味なし' },
        'hard': { name: 'ハード', description: '強者' }
    };
    
    // Base stats and moves for all Pokémon
    const pokemonBaseData = {
       Venusaur: { name: "フシギバナ", id: "venusaur" , types: ["くさ","どく"],baseHp: 80, baseAttack: 82, baseDefense: 83, baseSpAttack: 100, baseSpDefense: 100, baseSpeed: 80, ability: "しんりょく",evs: { hp: 32, atk: 0, def: 2, spa: 24, spd: 6, spe: 3 },ai:"aggressive",nature: "ひかえめ",  moves:[{ name: "ギガドレイン", power: 75, pp: 16, type: "くさ", category: "special", accuracy: 100 }, { name: "ヘドロばくだん", power: 90, pp: 16, type: "どく", category: "special", accuracy: 100, secondary: { chance: 30, effect: 'status', status: 'poison' } },{ name: "だいちのちから", power: 90, pp: 16, type: "じめん", category: "special", accuracy: 100,secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }]},
        charizard: { name: "リザードン", id: "charizard", types: ["ほのお", "ひこう"], baseHp: 78, baseAttack: 84, baseDefense: 78, baseSpAttack: 109, baseSpDefense: 85, baseSpeed: 100, ability: "もうか",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive", nature: "いじっぱり",moves: [{ name: "フレアドライブ", power: 120, pp: 24, type: "ほのお", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "げきりん", power: 120, pp: 16, type: "ドラゴン", category: "physical", accuracy: 100, isContact: true }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },{ name: "りゅうのまい",pp: 32, type: "ドラゴン", category: "status", accuracy: 101 }] },
        Ninetales: { name: "キュウコン", id: "ninetales-alola" , types: ["こおり","フェアリー"],baseHp: 73, baseAttack: 67, baseDefense: 75, baseSpAttack: 81, baseSpDefense: 100, baseSpeed: 109, ability: "ゆきふらし",evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai:"defensive",nature: "ひかえめ", moves:[{ name: "ムーンフォース", power: 95, pp: 24, type: "フェアリー", category: "special", accuracy: 100,secondary: { chance: 30, effect: 'stat', stat: 'spAttack', stage: -1 }  },{ name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }},{ name: "オーロラベール", pp: 32, type: "こおり", category: "status", accuracy: 101 },{ name: "わるだくみ", type: "あく", pp: 32, category: "status", accuracy: 101 }]},
        slowbro: { name: "ガラルヤドラン", id: "slowbro-galar", types: ["どく","エスパー"], baseHp: 95, baseAttack: 100, baseDefense: 95, baseSpAttack: 100, baseSpDefense: 70, baseSpeed: 30, ability: "クイックドロウ", evs: { hp: 32, atk: 0, def: 2, spa: 32, spd: 0, spe: 0 },ai: "aggressive", nature: "ひかえめ", moves: [{ name: "シェルアームズ", power: 90, pp: 16, type: "どく", category: "special", accuracy: 100,secondary: { chance: 20, effect: 'status', status: 'poison' }  }, { name: "サイコキネシス", power: 90, pp: 16, type: "エスパー", category: "special", accuracy: 100,secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 }  }, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }}, {name: "かえんほうしゃ", power: 90, pp: 24, type: "ほのお", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'burn' }}] },
        gengar: { name: "ゲンガー", id: "gengar", types: ["ゴースト", "どく"], baseHp: 60, baseAttack: 65, baseDefense: 60, baseSpAttack: 130, baseSpDefense: 75, baseSpeed: 110, ability: "のろわれボディ",evs: { hp: 0, atk: 0, def: 2, spa: 32, spd: 0, spe: 32 },ai:"aggressive",nature: "ひかえめ", moves: [{ name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "ヘドロウェーブ", power: 95, pp: 16, type: "どく", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'poison' } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 },  { name: "きあいだま", power: 120, pp: 8, type: "かくとう", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }] },
        Kangaskhan: { name: "ガルーラ", id: "kangaskhan", types: ["ノーマル"], baseHp: 105, baseAttack: 95, baseDefense: 80, baseSpAttack: 40, baseSpDefense: 80, baseSpeed: 90, ability: "きもったま", evs: { hp: 27, atk: 32, def: 0, spa: 0, spd: 0, spe: 5 },ai: "aggressive",nature: "いじっぱり", moves: [{ name: "おんがえし", power: 102, pp: 32, type: "ノーマル", category: "physical", accuracy: 100, isContact: true }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },{name: "ほのおのパンチ", type: "ほのお", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true,secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true}] },
        Starmie: { name: "スターミー", id: "starmie", types: ["みず", "エスパー"],baseHp: 60, baseAttack: 75, baseDefense: 85, baseSpAttack: 100, baseSpDefense: 85, baseSpeed: 115,  ability: "アナライズ", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive", nature: "いじっぱり", moves: [{ name: "アクアブレイク", power: 85, pp: 16, type: "みず" , category: "physical", accuracy: 100, isContact: true, secondary: { chance: 20, effect: 'stat', stat: 'defense', stage: -1 } }, { name: "しねんのずつき", power: 80, pp: 24, type: "エスパー", category: "physical", accuracy: 90, isContact: true, secondary: { chance: 20, effect: 'flinch' } },  {name: "アイススピナー", type: "こおり", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true },  { name: "アクアジェット", power: 40, pp: 32, type: "みず", category: "physical", accuracy: 100, priority: 1, isContact: true }] },
        Gyarados: { name: "ギャラドス", id: "gyarados", types: ["みず", "ひこう"],baseHp: 95, baseAttack: 125, baseDefense: 79, baseSpAttack: 60, baseSpDefense: 100, baseSpeed: 81,  ability: "いかく",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "いじっぱり", moves: [{name: "たきのぼり", type: "みず", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 20, effect: 'flinch'}}, { name: "かみくだく", power: 80, pp: 24, type: "あく", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 20, effect: 'stat', stat: 'defense', stage: -1 } }, { name: "げきりん", power: 120, pp: 16, type: "ドラゴン", category: "physical", accuracy: 100, isContact: true },  { name: "りゅうのまい", type: "ドラゴン", pp: 32, category: "status", accuracy: 101 }] },
        snorlax: { name: "カビゴン", id: "snorlax", types: ["ノーマル"], baseHp: 160, baseAttack: 110, baseDefense: 65, baseSpAttack: 65, baseSpDefense: 110, baseSpeed: 30, ability: "あついしぼう", evs: { hp: 32, atk: 2, def: 0, spa: 0, spd: 32, spe: 0 },ai: "aggressive", nature: "わんぱく", moves: [{ name: "のしかかり", power: 85, pp: 24, type: "ノーマル", category: "physical", accuracy: 100, isContact: true ,secondary: { chance: 30, effect: 'status', status: 'paralyze' }}, { name: "じわれ", power: 0, pp: 8, type: "じめん", category: "physical", accuracy: 30 }, { name:"あくび", type:"ノーマル", category:"status", pp: 16, accuracy:101 },{ name:"のろい", type:"ゴースト", category:"status", pp: 16, accuracy:101 }] },
        zapdos: { name: "サンダー", id: "zapdos", types: ["でんき", "ひこう"], baseHp: 90, baseAttack: 90, baseDefense: 85, baseSpAttack: 125, baseSpDefense: 90, baseSpeed: 100, ability: "せいでんき", evs: { hp: 22, atk: 0, def: 0, spa: 24, spd: 19, spe: 0 }, ai: "aggressive",nature: "ひかえめ", moves: [{ name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "はねやすめ", type: "ひこう", pp: 8, category: "status", accuracy: 101 }, { name: "ねっぷう", power: 95, pp: 16, type: "ほのお", category: "special", accuracy: 90, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }] },
        dragonite: { name: "カイリュー", id: "dragonite", types: ["ドラゴン", "ひこう"], baseHp: 91, baseAttack: 134, baseDefense: 95, baseSpAttack: 100, baseSpDefense: 100, baseSpeed: 80, ability: "マルチスケイル",evs: { hp: 5, atk: 32, def: 2, spa: 0, spd: 13, spe: 15 },ai:"aggressive",nature: "いじっぱり", moves: [{ name: "げきりん", power: 120, pp: 16, type: "ドラゴン", category: "physical", accuracy: 100, isContact: true }, { name: "しんそく", power: 80, pp: 8, type: "ノーマル", category: "physical", accuracy: 100, priority: 2, isContact: true }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, {name: "アイススピナー", type: "こおり", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true }] },
        Umbreon: { name: "ブラッキー", id: "umbreon", types: ["あく"], baseHp: 95, baseAttack: 65, baseDefense: 110, baseSpAttack: 60, baseSpDefense: 130, baseSpeed: 65, ability: "シンクロ", evs: { hp: 31, atk: 0, def: 22, spa: 0, spd: 12, spe: 0 }, ai: "aggressive",nature: "ずぶとい", moves: [{ name: "あくのはどう", power: 80, pp: 24, type: "あく", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'flinch' } }, { name: "どくどく", type: "どく", pp: 16, category: "status", accuracy: 90 }, { name: "つきのひかり", type: "フェアリー", pp: 8, category: "status", accuracy: 101 }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }] },
        scizor: { name: "ハッサム", id: "scizor", types: ["むし", "はがね"], baseHp: 70, baseAttack: 130, baseDefense: 100, baseSpAttack: 55, baseSpDefense: 80, baseSpeed: 65, ability: "テクニシャン",evs: { hp: 32, atk: 32, def: 2, spa: 0, spd: 0, spe: 0 },ai:"aggressive", nature: "いじっぱり",moves: [{ name: "バレットパンチ", power: 40, pp: 48, type: "はがね", category: "physical", accuracy: 100, priority: 1, isContact: true }, { name: "とんぼがえり", power: 70, pp: 32, type: "むし", category: "physical", accuracy: 100, isContact: true }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Porygon2: { name: "ポリゴン2", id: "porygon2", types: ["ノーマル"], baseHp: 85, baseAttack: 80, baseDefense: 90, baseSpAttack: 105, baseSpDefense: 95, baseSpeed: 60, ability: "ダウンロード", evs: { hp: 31, atk: 0, def: 16, spa: 0, spd: 18, spe: 0 },ai:"defensive", nature: "のんき", moves: [{ name: "トライアタック", power: 80, pp: 16, type: "ノーマル", category: "special", accuracy: 100 ,secondary: {effect: "triAttack", chance: 20}},{ name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } },{name: "じこさいせい", type: "ノーマル", pp: 8, category: "status", accuracy: 100 },{ name: "でんじは", type: "でんき", pp: 32, category: "status", accuracy: 90 }] },
        Entei: { name: "エンテイ", id: "entei", types: ["ほのお"], baseHp: 115, baseAttack: 115, baseDefense: 85, baseSpAttack: 90, baseSpDefense: 75, baseSpeed: 100, ability: "せいしんりょく", evs: { hp: 13, atk: 32, def: 2, spa: 0, spd: 2, spe: 18 },ai:"aggressive", nature: "いじっぱり", moves: [{ name: "せいなるほのお", power: 100, pp: 8, type: "ほのお", category: "physical", accuracy: 95, secondary: { chance: 50, effect: 'status', status: 'burn' } },{name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'}}, { name: "くさわけ", power: 50, pp: 32, type: "くさ", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 100, effect: 'stat', stat: 'speed', stage: 1, self: true } }, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }] }, 
        Tyranitar: { name: "バンギラス", id: "tyranitar", types: ["いわ","あく"], baseHp: 100, baseAttack: 134, baseDefense: 110, baseSpAttack: 95, baseSpDefense: 100, baseSpeed: 61, ability: "すなおこし", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 0, spe: 2 },ai: "aggressive", nature: "わんぱく", moves: [{ name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80, critPriority:1 }, { name: "かみくだく", power: 80, pp: 24, type: "あく", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 20, effect: 'stat', stat: 'defense', stage: -1 } }, {name: "れいとうパンチ", type: "こおり", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true,secondary: { chance: 10, effect: 'status', status: 'freeze' } },{name: "ほのおのパンチ", type: "ほのお", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true,secondary: { chance: 10, effect: 'status', status: 'burn' } }] },
        Blaziken: { name: "バシャーモ", id: "blaziken", types: ["ほのお","かくとう"], baseHp: 80, baseAttack: 120, baseDefense: 70, baseSpAttack: 110, baseSpDefense: 70, baseSpeed: 80, ability: "かそく", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive", nature: "いじっぱり",moves: [{ name: "フレアドライブ", power: 120, pp: 24, type: "ほのお", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } },{ name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, {name:'かみなりパンチ',power:75,pp: 24,type:'でんき',category:'physical',accuracy:100,isContact:true,secondary:{chance:10,effect:'status',status:'paralyze'}},{ name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }] }, 
        Breloom: { name: "キノガッサ", id: "breloom", types: ["くさ", "かくとう"], baseHp: 60, baseAttack: 130, baseDefense: 80, baseSpAttack: 60, baseSpDefense: 60, baseSpeed: 70, ability: "テクニシャン", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive", nature: "いじっぱり", moves: [{ name: "タネばくだん", power: 80, pp: 24, type: "くさ", category: "physical", accuracy: 100 }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "マッハパンチ", power: 40, pp: 48, type: "かくとう", category: "physical", accuracy: 100, priority: 1, isContact: true }, { name: "キノコのほうし", type: "くさ", pp: 24, category: "status", accuracy: 100 }] },
        Mawile: { name: "クチート", id: "mawile", types: ["はがね", "フェアリー"], baseHp: 50, baseAttack: 85, baseDefense: 85, baseSpAttack: 55, baseSpDefense: 55, baseSpeed: 50, ability: "いかく",evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 },ai:"aggressive",nature: "いじっぱり", moves: [{ name: "じゃれつく", power: 90, pp: 16, type: "フェアリー" , category: "physical", accuracy: 90, isContact: true, secondary: { chance: 10, effect: 'stat', stat: 'attack', stage: -1 } },{name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'}}, { name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true},{ name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Sharpedo: { name: "サメハダー", id: "sharpedo", types: ["みず", "あく"], baseHp: 70, baseAttack: 120, baseDefense: 40, baseSpAttack: 95, baseSpDefense: 40, baseSpeed: 95, ability: "かそく",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "いじっぱり", moves: [{ name: "アクアブレイク", power: 85, pp: 16, type: "みず" , category: "physical", accuracy: 100, isContact: true, secondary: { chance: 20, effect: 'stat', stat: 'defense', stage: -1 } },{ name: "かみくだく", power: 80, pp: 24, type: "あく", category: "physical", accuracy: 100, isContact: true,isburb:true, secondary: { chance: 20, effect: 'stat', stat: 'defense', stage: -1 } }, { name: "こおりのキバ", power: 65, pp: 24, type: "こおり", category: "physical", accuracy: 95, isContact: true,isburb:true, secondary: [{ chance: 10, effect: 'flinch' }, { chance: 10, effect: 'status', status: 'freeze' }] },{ name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }] },
        Zangoose: { name: "ザングース", id: "zangoose", types: ["ノーマル"], baseHp: 73, baseAttack: 115, baseDefense: 60, baseSpAttack: 60, baseSpDefense: 60, baseSpeed: 90, ability: "どくぼうそう", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "からげんき", isContact: true, power: 70, pp: 32, type: "ノーマル", category: "physical", accuracy: 100 }, { name: "ねこだまし", power: 40, pp: 16, type: "ノーマル", category: "physical", accuracy: 100, priority: 3, isContact: true, secondary: { chance: 100, effect: 'flinch' } }, { name: "でんこうせっか", power: 40, pp: 48, type: "ノーマル", category: "physical", accuracy: 100, priority: 1, isContact: true }, { name: "ほのおのパンチ", type: "ほのお", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } }] },
        Glalie: { name: "オニゴーリ", id: "glalie", types: ["こおり"], baseHp: 80, baseAttack: 80, baseDefense: 80, baseSpAttack: 80, baseSpDefense: 80, baseSpeed: 80, ability: "ムラっけ",evs: { hp: 22, atk: 0, def: 0, spa: 11, spd: 0, spe: 32 },ai:"aggressive",nature: "ひかえめ", moves: [{ name: "フリーズドライ", power: 70, pp: 32, type: "こおり", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'freeze' }}, { name: "ぜったいれいど", type: "こおり", category: "special", power: 0, pp: 8, accuracy: 30 },{ name: "みがわり", pp: 16, type: "ノーマル", category: "status", accuracy: 101 }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }] }, 
        Salamence: { name: "ボーマンダ", id: "salamence", types: ["ドラゴン", "ひこう"], baseHp: 95, baseAttack: 135, baseDefense: 80, baseSpAttack: 110, baseSpDefense: 80, baseSpeed: 100, ability: "いかく",evs: { hp: 25, atk: 2, def: 2, spa: 0, spd: 22, spe: 16 },ai:"aggressive",nature: "ようき", moves: [{ name: "すてみタックル", power: 120, pp: 24, type: "ノーマル", category: "physical", accuracy: 100 , isContact: true }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name: "りゅうのまい", type: "ドラゴン", pp: 32, category: "status", accuracy: 101 }, { name: "はねやすめ", type: "ひこう", pp: 8, category: "status", accuracy: 101 }] },
        metagross: { name: "メタグロス", id: "metagross", types: ["はがね", "エスパー"], baseHp: 80, baseAttack: 135, baseDefense: 130, baseSpAttack: 95, baseSpDefense: 90, baseSpeed: 70, ability: "クリアボディ",evs: { hp: 4, atk: 30, def: 0, spa: 0, spd: 2, spe: 30 },ai:"aggressive",nature: "いじっぱり", moves: [{ name: "バレットパンチ", power: 40, pp: 48, type: "はがね", category: "physical", accuracy: 100, priority: 1, isContact: true },{ name: "しねんのずつき", power: 80, pp: 24, type: "エスパー", category: "physical", accuracy: 90, isContact: true, secondary: { chance: 20, effect: 'flinch' } }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },{name: "れいとうパンチ", type: "こおり", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'freeze' }}] },
        Latias: { name: "ラティアス", id: "latias", types: ["ドラゴン", "エスパー"], baseHp: 80, baseAttack: 80, baseDefense: 90, baseSpAttack: 110, baseSpDefense: 130, baseSpeed: 110, ability: "ふゆう",evs: { hp: 32, atk: 0, def: 2, spa: 0, spd: 0, spe: 32 },ai:"defensive", nature: "のんき", moves: [{ name: "ミストボール", power: 95, pp: 8, type: "エスパー", category: "special", accuracy: 100, secondary: { chance: 50, effect: 'stat', stat: 'spAttack', stage: -1 } },{ name: "はどうだん", power: 80, pp: 32, type: "かくとう", category: "special", accuracy: 101 },{ name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 }, { name: "じこさいせい", type: "ノーマル", pp: 8, category: "status", accuracy: 101 }] },
        Latios: { name: "ラティオス", id: "latios", types: ["ドラゴン", "エスパー"], baseHp: 80, baseAttack: 90, baseDefense: 80, baseSpAttack: 130, baseSpDefense: 110, baseSpeed: 110, ability: "ふゆう",evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },ai:"aggressive",nature: "ひかえめ", moves: [{ name: "りゅうせいぐん", power: 130, pp: 8, type: "ドラゴン", category: "special", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -2}]} },{ name: "ラスターパージ", power: 95, pp: 8, type: "エスパー", category: "special", accuracy: 100, secondary: { chance: 50, effect: 'stat', stat: 'spDefense', stage: -1 } },{ name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }},{ name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }] },
        Bastiodon: { name: "トリデプス", id: "bastiodon", types: ["いわ", "はがね"], baseHp: 60, baseAttack: 52, baseDefense: 168, baseSpAttack: 47, baseSpDefense: 138, baseSpeed: 30, ability: "がんじょう",evs: { hp: 32, atk: 0, def: 10, spa: 0, spd: 23, spe: 0 },ai:"aggressive", nature: "なまいき",moves: [{ name: "じわれ", power: 0, pp: 8, type: "じめん", category: "physical", accuracy: 30 },{name: "メタルバースト", type: "はがね", pp: 16, category: "physical", accuracy: 100}, { name: "ねむる", type: "エスパー", pp: 8, category: "status", accuracy: 101 }, { name: "ねごと", type: "ノーマル", pp: 16, category: "status", accuracy: 101 }] },
        garchomp: { name: "ガブリアス", id: "garchomp", types: ["ドラゴン", "じめん"], baseHp: 108, baseAttack: 130, baseDefense: 95, baseSpAttack: 80, baseSpDefense: 85, baseSpeed: 102, ability: "さめはだ",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "いじっぱり", moves: [ { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },{ name: "げきりん", power: 120, pp: 16, type: "ドラゴン", category: "physical", accuracy: 100, isContact: true },{ name: "ほのおのキバ", power: 65, pp: 24, type: "ほのお", category: "physical", accuracy: 95, isContact: true, secondary: [{ chance: 10, effect: 'flinch' }, { chance: 10, effect: 'status', status: 'burn' }] },{ name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Lucario: { name: "ルカリオ", id: "lucario", types: ["かくとう", "はがね"], baseHp: 70, baseAttack: 110, baseDefense: 70, baseSpAttack: 115, baseSpDefense: 70, baseSpeed: 90, ability: "せいしんりょく",evs: { hp: 0, atk: 0, def: 2, spa: 32, spd: 0, spe: 32 },ai:"aggressive",nature: "ひかえめ", moves: [{ name: "はどうだん", power: 80, pp: 32, type: "かくとう", category: "special", accuracy: 101 },{ name: "ラスターカノン", power: 80, pp: 16, type: "はがね", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } },  { name: "りゅうのはどう", power: 85, pp: 16, type: "ドラゴン", category: "special", accuracy: 100 },{ name: "しんくうは", power: 40, pp: 48, type: "かくとう", category: "special", accuracy: 100, priority: 1}] },
        Hippowdon: { name: "カバルドン", id: "hippowdon", types: ["じめん"], baseHp: 108, baseAttack: 112, baseDefense: 118, baseSpAttack: 68, baseSpDefense: 72, baseSpeed: 47, ability: "すなおこし",evs: { hp: 29, atk: 0, def: 18, spa: 0, spd: 18, spe: 0 },ai:"aggressive",nature: "わんぱく", moves: [ { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },{ name:"ステルスロック", type:"いわ", category:"status", pp: 32, accuracy:101},{ name:"なまける", type:"ノーマル", category:"status", pp: 8, accuracy:101},{ name:"あくび", type:"ノーマル", category:"status", pp: 16, accuracy:101},] },
        togekiss: { name: "トゲキッス", id: "togekiss", types: ["フェアリー", "ひこう"], baseHp: 85, baseAttack: 50, baseDefense: 95, baseSpAttack: 120, baseSpDefense: 115, baseSpeed: 80, ability: "てんのめぐみ",evs: { hp: 32, atk: 0, def: 0, spa: 2, spd: 0, spe: 32 },  ai: "aggressive",nature: "ひかえめ", moves: [{ name: "エアスラッシュ", power: 75, pp: 24, type: "ひこう", category: "special", accuracy: 95, secondary: { chance: 30, effect: 'flinch' } }, { name: "マジカルシャイン", power: 80, pp: 16, type: "フェアリー", category: "special", accuracy: 100 }, { name: "かえんほうしゃ", power: 90, pp: 24, type: "ほのお", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "でんじは", type: "でんき", pp: 32, category: "status", accuracy: 90 }] },
        Gliscor: { name: "グライオン", id: "gliscor", types: ["じめん", "ひこう"], baseHp: 75, baseAttack: 95, baseDefense: 125, baseSpAttack: 45, baseSpDefense: 75, baseSpeed: 95, ability: "ポイズンヒール", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "わんぱく", moves: [{ name: "どくどく", type: "どく", pp: 16, category: "status", accuracy: 90 }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }, { name: "みがわり", pp: 16, type: "ノーマル", category: "status", accuracy: 101 }] },
        Rotom: { name: "水ロトム", id: "rotom-wash", types: ["でんき", "みず"], baseHp: 50, baseAttack: 65, baseDefense: 107, baseSpAttack: 105, baseSpDefense: 107, baseSpeed: 86, ability: "ふゆう",evs: { hp: 32, atk: 0, def: 28, spa: 5, spd: 2, spe: 0 },ai:"aggressive",nature: "ずぶとい", moves: [{ name: "ハイドロポンプ", power: 110, pp: 8, type: "みず", category: "special", accuracy: 80 },{ name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 },{ name: "おにび", type: "ほのお", pp: 24, category: "status", accuracy: 85 }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }] },
        rotom2: { name: "ヒートロトム", id: "rotom-heat", types: ["でんき", "ほのお"], baseHp: 50, baseAttack: 65, baseDefense: 107, baseSpAttack: 105, baseSpDefense: 107, baseSpeed: 86, ability: "ふゆう",evs: { hp: 32, atk: 0, def: 16, spa: 17, spd: 0, spe: 0 },  ai: "aggressive",nature: "ひかえめ", moves: [{ name: "オーバーヒート", power: 130, pp: 8, type: "ほのお", category: "special", accuracy: 90, self: { stats: [{stat: 'spAttack', stage: -2}]} }, { name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }, { name: "おにび", type: "ほのお", pp: 24, category: "status", accuracy: 85 }, { name: "でんじは", type: "でんき", pp: 32, category: "status", accuracy: 90 }] },
        Heatran: { name: "ヒードラン", id: "heatran" , types: ["ほのお","はがね"],baseHp: 91, baseAttack: 90, baseDefense: 106, baseSpAttack: 130, baseSpDefense: 106, baseSpeed: 77, ability: "ほのおのからだ", evs: { hp: 27, atk: 0, def: 10, spa: 8, spd: 20, spe: 2 },ai:"aggressive", nature: "ずぶとい", moves:[{ name: "マグマストーム", power: 100, pp: 8, type: "ほのお", category: "special", accuracy: 75,isTrapMove: true},{ name: "パワージェム", power: 80, pp: 32, type: "いわ", category: "special", accuracy: 100 },{ name: "おにび", type: "ほのお", pp: 24, category: "status", accuracy: 85 }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }]},
        Cresselia: { name: "クレセリア", id: "cresselia" , types: ["エスパー"],baseHp: 120, baseAttack: 70, baseDefense: 110, baseSpAttack: 75, baseSpDefense: 120, baseSpeed: 85, ability: "ふゆう",evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai:"defensive",nature: "ずぶとい", moves:[{ name: "ムーンフォース", power: 95, pp: 24, type: "フェアリー", category: "special", accuracy: 100, secondary: { chance: 30, effect: 'stat', stat: 'spAttack', stage: -1 } },{ name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 },{ name: "つきのひかり", type: "フェアリー", pp: 8, category: "status", accuracy: 101 },{ name: "どくどく", type: "どく", pp: 16, category: "status", accuracy: 90 }]},
        zoroarkhisui: { name: "ゾロアーク", id: "zoroark-hisui", types: ["ノーマル","ゴースト"], baseHp: 55, baseAttack: 100, baseDefense: 60, baseSpAttack: 125, baseSpDefense: 60, baseSpeed: 110, ability: "イリュージョン", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },ai: "aggressive", nature: "おくびょう", moves: [{ name: "うらみつらみ", power: 75, pp: 16, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 100, effect: 'stat', stat: 'attack', stage: -1 } }, { name: "ハイパーボイス", power: 90, pp: 16, type: "ノーマル", category: "special", accuracy: 100},{ name: "きあいだま", power: 120, pp: 8, type: "かくとう", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "かげうち", power: 40, pp: 48, type: "ゴースト", category: "physical", accuracy: 100, priority: 1, isContact: true}] },
        Ferrothorn: { name: "ナットレイ", id: "ferrothorn" , types: ["くさ","はがね"],baseHp: 74, baseAttack: 94, baseDefense: 131, baseSpAttack: 54, baseSpDefense: 116, baseSpeed: 20, ability: "てつのトゲ",evs: { hp: 32, atk: 2, def: 31, spa: 0, spd: 0, spe: 0 },ai:"defensive", nature: "わんぱく",moves:[{ name: "ジャイロボール", power: 100, pp: 8, type: "はがね", category: "physical", accuracy: 100, isContact: true },{ name: "どくどく", type: "どく", pp: 16, category: "status", accuracy: 90 },  { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 },{ name: "やどりぎのタネ", type: "くさ", pp: 16, category: "status", accuracy: 90 }]},
        Hydreigon: { name: "サザンドラ", id: "hydreigon", types: ["あく", "ドラゴン"], baseHp: 92, baseAttack: 105, baseDefense: 90, baseSpAttack: 125, baseSpDefense: 90, baseSpeed: 98, ability: "ふゆう",evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },ai:"aggressive",nature: "ひかえめ", moves: [{ name: "りゅうせいぐん", power: 130, pp: 8, type: "ドラゴン", category: "special", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -2}]} },{ name: "あくのはどう", power: 80, pp: 24, type: "あく", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'flinch' } }, {name: "かえんほうしゃ", power: 90, pp: 24, type: "ほのお", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'burn' }}, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }] },
        Volcarona: { name: "ウルガモス", id: "volcarona", types: ["むし","ほのお"], baseHp: 85, baseAttack: 60, baseDefense: 65, baseSpAttack: 135, baseSpDefense: 105, baseSpeed: 100, ability: "ほのおのからだ", evs: { hp: 32, atk: 0, def: 16, spa: 0, spd: 0, spe: 17 },ai: "aggressive", nature: "おくびょう", moves: [ { name: "ほのおのまい", power: 80, pp: 16, type: "ほのお", category: "special", accuracy: 100,  secondary: { chance: 50, effect: 'stat', stat: 'spAttack', stage: 1, self: true }},{ name: "ギガドレイン", power: 75, pp: 16, type: "くさ", category: "special", accuracy: 100 }, { name: "ちょうのまい", type: "むし", pp: 32, category: "status", accuracy: 101 }, { name: "あさのひざし", type: "ノーマル", pp: 8, category: "status", accuracy: 101 }] },
        Terrakion: { name: "テラキオン", id: "terrakion", types: ["いわ", "かくとう"], baseHp: 91, baseAttack: 129, baseDefense: 90, baseSpAttack: 72, baseSpDefense: 90, baseSpeed: 108, ability: "せいぎのこころ", evs: { hp: 0, atk: 32, def: 2, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name: "ロックブラスト", power: 25, pp: 16, type: "いわ", category: "physical", accuracy: 90 }] },
        Landorus: { name: "化ランドロス", id: "landorus", types: ["じめん","ひこう"], baseHp: 89, baseAttack: 125, baseDefense: 90, baseSpAttack: 115, baseSpDefense: 80, baseSpeed: 101, ability: "ちからずく", evs: { hp: 13, atk: 0, def: 13, spa: 7, spd: 2, spe: 32 },ai: "aggressive", nature: "ひかえめ", moves: [{ name: "だいちのちから", power: 90, pp: 16, type: "じめん", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "サイコキネシス", power: 90, pp: 16, type: "エスパー", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "ヘドロウェーブ", power: 95, pp: 16, type: "どく", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'poison' } }, { name: "わるだくみ", type: "あく", pp: 32, category: "status", accuracy: 101 }] },
        landorus: { name: "霊ランドロス", id: "landorus-therian", types: ["じめん","ひこう"], baseHp: 89, baseAttack: 145, baseDefense: 90, baseSpAttack: 105, baseSpDefense: 80, baseSpeed: 91, ability: "いかく",evs: { hp: 0, atk: 32, def: 2, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "わんぱく", moves: [ { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },{ name:"ステルスロック", type:"いわ", category:"status", pp: 32, accuracy:101},{ name: "とんぼがえり", power: 70, pp: 32, type: "むし", category: "physical", accuracy: 100, isContact: true },{ name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Greninja: { name: "ゲッコウガ", id: "greninja", types: ["みず", "あく"], baseHp: 72, baseAttack: 95, baseDefense: 67, baseSpAttack: 103, baseSpDefense: 71, baseSpeed: 122, ability: "へんげんじざい",evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },ai:"aggressive", nature: "ひかえめ",moves: [{name: "みずしゅりけん", type: "みず", category: "special", power: 15, pp: 32, accuracy: 100, priority:1 },{ name: "あくのはどう", power: 80, pp: 24, type: "あく", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'flinch' } }, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }},  { name: "ヘドロウェーブ", power: 95, pp: 16, type: "どく", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'poison' } }] },
        aegislash: { name: "ギルガルド",id: "aegislash",types: ["はがね","ゴースト"],baseHp: 60,baseAttack: 50,baseDefense: 140,baseSpAttack: 50,baseSpDefense: 140,baseSpeed: 60,ability: "バトルスイッチ",nature: "れいせい",evs: { hp: 32, atk: 32, def: 2, spa: 0, spd: 0, spe: 0 },ai: "aggressive",moves: [{name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'}},{ name: "かげうち", power: 40, pp: 48, type: "ゴースト", category: "physical", accuracy: 100, priority: 1, isContact: true},{ name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} },{name:"キングシールド",type:"はがね",category:"status",pp: 16,accuracy:101,priority:4},]},
        Primarina: { name: "アシレーヌ", id: "primarina", types: ["みず", "フェアリー"], baseHp: 80, baseAttack: 74, baseDefense: 74, baseSpAttack: 126, baseSpDefense: 116, baseSpeed: 60, ability: "げきりゅう",evs: { hp: 32, atk: 0, def: 2, spa: 32, spd: 0, spe: 0 },ai:"aggressive", nature: "ひかえめ",moves: [{name: "うたかたのアリア", type: "みず", category: "special", power: 90, pp: 16, accuracy: 100, isSound:true },{ name: "ムーンフォース", power: 95, pp: 24, type: "フェアリー", category: "special", accuracy: 100, secondary: { chance: 30, effect: 'stat', stat: 'spAttack', stage: -1 } },{ name: "アクアジェット", power: 40, pp: 32, type: "みず", category: "physical", accuracy: 100, priority: 1, isContact: true },{ name: "クイックターン", power: 60, pp: 32, type: "みず", category: "physical", accuracy: 100, isContact: true },] },
        Golisopod: { name: "グソクムシャ", id: "golisopod", types: ["むし", "みず"], baseHp: 75, baseAttack: 125, baseDefense: 140, baseSpAttack: 60, baseSpDefense: 90, baseSpeed: 40, ability: "ききかいひ", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "であいがしら", power: 90, pp: 16, type: "むし", category: "physical", accuracy: 100, priority: 2, isContact: true }, { name: "きゅうけつ", power: 80, pp: 16, type: "むし", category: "physical", accuracy: 100, isContact: true }, { name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'} }, { name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true }] },
        mimikyu: { name: "ミミッキュ", id: "mimikyu" , types: ["ゴースト","フェアリー"],baseHp: 55, baseAttack: 90, baseDefense: 80, baseSpAttack: 50, baseSpDefense: 105, baseSpeed: 96, ability: "ばけのかわ",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "いじっぱり", moves:[{ name: "じゃれつく", power: 90, pp: 16, type: "フェアリー" , category: "physical", accuracy: 90, isContact: true, secondary: { chance: 10, effect: 'stat', stat: 'attack', stage: -1 } },{name: "シャドークロー", type: "ゴースト", category: "physical", power: 70, pp: 24, accuracy: 100, isContact: true, critPriority:1 },{ name: "かげうち", power: 40, pp: 48, type: "ゴースト", category: "physical", accuracy: 100, priority: 1, isContact: true},{ name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }]},
        TapuLele: { name: "カプ・テテフ", id: "tapulele" , types: ["エスパー","フェアリー"],baseHp: 70, baseAttack: 85, baseDefense: 75, baseSpAttack: 130, baseSpDefense: 115, baseSpeed: 95, ability: "サイコメイカー",evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai:"aggressive",nature: "ひかえめ", moves:[{ name: "サイコキネシス", power: 90, pp: 16, type: "エスパー", category: "special", accuracy: 100,secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 }  },{ name: "ムーンフォース", power: 95, pp: 24, type: "フェアリー", category: "special", accuracy: 100,secondary: { chance: 30, effect: 'stat', stat: 'spAttack', stage: -1 }  },{ name: "めざめるパワー炎", power: 60, pp: 24, type: "ほのお", category: "special", accuracy: 100 },{ name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 }]},
        Pheromosa: { name: "フェローチェ", id: "pheromosa", types: ["むし", "かくとう"], baseHp: 71, baseAttack: 137, baseDefense: 37, baseSpAttack: 137, baseSpDefense: 37, baseSpeed: 151, ability: "ビーストブースト",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive", nature: "いじっぱり",moves: [{ name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "とびかかる", isContact: true, power: 80, pp: 24, type: "むし", category: "physical", accuracy: 100,secondary: { chance: 100, effect: 'stat', stat: 'attack', stage: -1 } },{ name: "ギガインパクト", isContact: true, power: 150, pp: 8, type: "ノーマル", category: "physical", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'attack', stage: -3 }]} }, { name: "フェイント", power: 30, pp: 16, type: "ノーマル", category: "physical", accuracy: 100, priority: 2 }]}, 
        Celesteela: { name: "テッカグヤ",id: "celesteela",types: ["はがね","ひこう"],baseHp: 97,baseAttack: 101,baseDefense: 103,baseSpAttack: 107,baseSpDefense: 101,baseSpeed: 61,ability: "ビーストブースト",nature: "ようき",evs: { hp: 32, atk: 0, def: 0, spa: 0, spd: 2, spe: 32 },ai:"defensive",moves: [{ name: "ヘビーボンバー", power: 100, pp: 16, type: "はがね", category: "physical", accuracy: 100, isContact: true },{ name: "やどりぎのタネ",pp: 16, type: "くさ", category: "status", accuracy: 90 },{ name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 },{ name: "みがわり",pp: 16, type: "ノーマル", category: "status", accuracy: 101 }]},
        kartana: { name: "カミツルギ", id: "kartana" , types: ["くさ","はがね"],baseHp: 59, baseAttack: 181, baseDefense: 131, baseSpAttack: 59, baseSpDefense: 31, baseSpeed: 109, ability: "ビーストブースト",evs: { hp: 0, atk: 32, def: 2, spa: 0, spd: 0, spe: 32 },ai:"aggressive", nature: "いじっぱり",moves:[{ name: "ギガインパクト", isContact: true, power: 150, pp: 8, type: "ノーマル", category: "physical", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'attack', stage: -3 }]} },{ name: "スマートホーン", isContact: true, power: 70, pp: 16, type: "はがね", category: "physical", accuracy: 101 },{ name: "リーフブレード", isContact: true, power: 90, pp: 24, type: "くさ", category: "physical", accuracy: 100, critPriority:1 }, { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }]},
        Rillaboom: { name: "ゴリランダー", id: "rillaboom", types: ["くさ"], baseHp: 100, baseAttack: 125, baseDefense: 90, baseSpAttack: 60, baseSpDefense: 70, baseSpeed: 85, ability: "グラスメイカー", evs: { hp: 32, atk: 32, def: 2, spa: 0, spd: 0, spe: 0 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "グラススライダー", isContact: true, power: 55, pp: 32, type: "くさ", category: "physical", accuracy: 100 },  { name: "ウッドハンマー", power: 120, pp: 24, type: "くさ", category: "physical", accuracy: 100, isContact: true },{ name: "とんぼがえり", power: 70, pp: 32, type: "むし", category: "physical", accuracy: 100, isContact: true }, { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Cinderace: { name: "エースバーン", id: "cinderace", types: ["ほのお"], baseHp: 80, baseAttack: 116, baseDefense: 75, baseSpAttack: 65, baseSpDefense: 75, baseSpeed: 119, ability: "リベロ", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "かえんボール", power: 120, pp: 8, type: "ほのお", category: "physical", accuracy: 90, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "とびひざげり", power: 130, pp: 16, type: "かくとう", category: "physical", accuracy: 90, isContact: true }, { name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true }, { name: "とんぼがえり", power: 70, pp: 32, type: "むし", category: "physical", accuracy: 100, isContact: true }] },
        Corviknight: { name: "アーマーガア", id: "corviknight" , types: ["はがね","ひこう"],baseHp: 98, baseAttack: 87, baseDefense: 105, baseSpAttack: 53, baseSpDefense: 85, baseSpeed: 67, ability: "プレッシャー", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 },  ai: "aggressive",nature:"わんぱく",moves:[{ name: "ボディプレス", power: 80, pp: 16, type: "かくとう", category: "physical", accuracy: 100, isContact:true },{ name: "とんぼがえり", power: 70, pp: 32, type: "むし", category: "physical", accuracy: 100, isContact: true },{ name: "てっぺき", type: "はがね", pp: 24, category: "status", accuracy: 101 },{ name: "はねやすめ", type: "ひこう", pp: 8, category: "status", accuracy: 101 }]},
        Dragapult: { name: "ドラパルト", id: "dragapult", types: ["ドラゴン", "ゴースト"], baseHp: 88, baseAttack: 120, baseDefense: 75, baseSpAttack: 100, baseSpDefense: 75, baseSpeed: 142, ability: "クリアボディ", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai:"aggressive", nature: "いじっぱり",moves: [{ name: "ドラゴンアロー", power: 50, pp: 16, type: "ドラゴン", category: "physical", accuracy: 100  }, {name:'ゴーストダイブ',power:90,pp: 16,type:'ゴースト',category:'physical',accuracy:100,isContact:true}, { name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true}, { name: "りゅうのまい", type: "ドラゴン", pp: 32, category: "status", accuracy: 101 }] },
        Urshifu: { name: "水ウーラオス", id: "urshifu-rapidstrike", types: ["かくとう", "みず"], baseHp: 100, baseAttack: 130, baseDefense: 100, baseSpAttack: 63, baseSpDefense: 60, baseSpeed: 97, ability: "ふかしのこぶし",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "いじっぱり", moves: [{ name: "すいりゅうれんだ", isContact: true, power: 25, pp: 8, type: "みず", category: "physical", accuracy: 100,critPriority:3 }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} },{name: "アイススピナー", type: "こおり", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true }, { name: "アクアジェット", power: 40, pp: 32, type: "みず", category: "physical", accuracy: 100, priority: 1, isContact: true }] },
        Urshifu1: { name: "悪ウーラオス", id: "urshifu", types: ["かくとう", "あく"], baseHp: 100, baseAttack: 130, baseDefense: 100, baseSpAttack: 63, baseSpDefense: 60, baseSpeed: 97, ability: "ふかしのこぶし",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "いじっぱり", moves: [{ name: "あんこくきょうだ", isContact: true, power: 75, pp: 8, type: "あく", category: "physical", accuracy: 100,critPriority:3 }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} },{name: "れいとうパンチ", type: "こおり", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true,secondary: { chance: 10, effect: 'status', status: 'freeze' } }, { name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true}] },
        Glastrier: { name: "ブリザポス", id: "glastrier", types: ["こおり"], baseHp: 100, baseAttack: 145, baseDefense: 130, baseSpAttack: 65, baseSpDefense: 110, baseSpeed: 30, ability: "しろのいななき",evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 },ai:"aggressive",nature: "しんちょう", moves: [{name: "つららおとし", type: "こおり", category: "physical", power: 85, pp: 16, accuracy: 90,secondary: {chance: 30, effect: 'flinch'} },{ name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} },{ name: "ヘビーボンバー", power: 100, pp: 16, type: "はがね", category: "physical", accuracy: 100, isContact: true }, { name: "10まんばりき", power: 95, pp: 16, type: "じめん", category: "physical", accuracy: 95, isContact: true,}] },
        Ursaluna: { name: "ガチグマ", id: "ursaluna", types: ["じめん", "ノーマル"], baseHp: 130, baseAttack: 140, baseDefense: 105, baseSpAttack: 45, baseSpDefense: 80, baseSpeed: 50, ability: "こんじょう",evs: { hp: 18, atk: 32, def: 0, spa: 0, spd: 15, spe: 0 },ai:"aggressive", nature: "いじっぱり",moves: [ { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },{ name: "からげんき", isContact: true, power: 70, pp: 32, type: "ノーマル", category: "physical", accuracy: 100 },{ name: "じゃれつく", power: 90, pp: 16, type: "フェアリー" , category: "physical", accuracy: 90, isContact: true, secondary: { chance: 10, effect: 'stat', stat: 'attack', stage: -1 } },{ name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 } ] },
        UrsalunaBloodmoon: { name: "暁ガチグマ", id: "ursaluna-bloodmoon", types: ["じめん", "ノーマル"], baseHp: 113, baseAttack: 70, baseDefense: 120, baseSpAttack: 135, baseSpDefense: 65, baseSpeed: 52, ability: "しんがん", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 32, spe: 0 }, ai: "aggressive", nature: "ひかえめ", moves: [ { name: "ブラッドムーン", power: 140, pp: 8, type: "ノーマル", category: "special", accuracy: 100, isBloodMoon: true }, { name: "ハイパーボイス", power: 90, pp: 16, type: "ノーマル", category: "special", accuracy: 100, isSound: true },{ name: "だいちのちから", power: 90, pp: 16, type: "じめん", category: "special", accuracy: 100, secondary: { chance: 10, effect: "stat", stat: "spDefense", stage: -1 } }, { name: "しんくうは", power: 40, pp: 48, type: "かくとう", category: "special", accuracy: 100,priority:1}] },
        Basculegion: { name: "イダイトウ♂", id: "basculegion", types: ["みず", "ゴースト"],baseHp: 120, baseAttack: 112, baseDefense: 65, baseSpAttack: 80, baseSpDefense: 75, baseSpeed: 78,  ability: "てきおうりょく",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "ようき", moves: [{name: "ウェーブタックル", type: "みず", category: "physical", power: 120, pp: 16, accuracy: 100, isContact: true }, { name: "おはかまいり", power: 50, pp: 16, type: "ゴースト", category: "physical", accuracy: 100 }, { name: "アクアジェット", power: 40, pp: 32, type: "みず", category: "physical", accuracy: 100, priority: 1, isContact: true },  { name: "こうそくいどう", type: "エスパー", pp: 48, category: "status", accuracy: 101 }]},
        Meowscarada: { name: "マスカーニャ", id: "meowscarada", types: ["くさ", "あく"], baseHp: 76, baseAttack: 110, baseDefense: 70, baseSpAttack: 81, baseSpDefense: 70, baseSpeed: 123, ability: "へんげんじざい",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "いじっぱり", moves: [{ name: "トリックフラワー", power: 70, pp: 16, type: "くさ", category: "physical", accuracy: 101, critPriority:3 }, { name: "じゃれつく", power: 90, pp: 16, type: "フェアリー" , category: "physical", accuracy: 90, isContact: true, secondary: { chance: 10, effect: 'stat', stat: 'attack', stage: -1 } },{ name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true}, {name: "トリプルアクセル", type: "こおり", category: "physical", power: 40, pp: 16, accuracy: 90, isContact: true }] },
        Dondozo: { name: "ヘイラッシャ", id: "dondozo", types: ["みず"], baseHp: 150, baseAttack: 100, baseDefense: 115, baseSpAttack: 65, baseSpDefense: 65, baseSpeed: 35, ability: "てんねん", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "わんぱく", moves: [{ name: "じわれ", power: 0, pp: 8, type: "じめん", category: "physical", accuracy: 30 }, { name: "あくび", type: "ノーマル", category: "status", pp: 16, accuracy: 101 }, { name: "ウェーブタックル", type: "みず", category: "physical", power: 120, pp: 16, accuracy: 100, isContact: true }, { name: "ねむる", type: "エスパー", pp: 8, category: "status", accuracy: 101 }] },
        Kingambit: { name: "ドドゲザン", id: "kingambit" , types: ["あく","はがね"],baseHp: 100, baseAttack: 135, baseDefense: 120, baseSpAttack: 60, baseSpDefense: 85, baseSpeed: 50, ability: "そうだいしょう", evs: { hp: 32, atk: 32, def: 2, spa: 0, spd: 0, spe: 0 },  ai: "aggressive",nature:"いじっぱり",moves:[{ name: "ドゲザン", power: 85, pp: 16, type: "あく", category: "physical", accuracy: 101, isContact:true },{name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'}},{ name: "かわらわり", power: 75, pp: 24, type: "かくとう", category: "physical", accuracy: 100, isContact:true },{ name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true}]},
        FlutterMane: { name: "ハバタクカミ", id: "fluttermane", types: ["ゴースト", "フェアリー"], baseHp: 55, baseAttack: 55, baseDefense: 55, baseSpAttack: 135, baseSpDefense: 135, baseSpeed: 135, ability: "こだいかっせい",evs: { hp: 0, atk: 0, def: 2, spa: 32, spd: 0, spe: 32 },ai:"aggressive",nature: "ひかえめ", moves: [{ name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "ムーンフォース", power: 95, pp: 24, type: "フェアリー", category: "special", accuracy: 100, secondary: { chance: 30, effect: 'stat', stat: 'spAttack', stage: -1 } },  { name: "パワージェム", power: 80, pp: 32, type: "いわ", category: "special", accuracy: 100 }, { name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 }] },
        ChienPao: { name: "パオジアン", id: "chienpao", types: ["こおり","あく"], baseHp: 80, baseAttack: 120, baseDefense: 80, baseSpAttack: 90, baseSpDefense: 65, baseSpeed: 135, ability: "わざわいのつるぎ",evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },ai:"aggressive",nature: "いじっぱり", moves: [{name: "つららおとし", type: "こおり", category: "physical", power: 85, pp: 16, accuracy: 90,secondary: {chance: 30, effect: 'flinch'} },{ name: "かみくだく", power: 80, pp: 24, type: "あく", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 20, effect: 'stat', stat: 'defense', stage: -1 } }, { name: "せいなるつるぎ", power: 90, pp: 24, type: "かくとう", category: "physical", accuracy: 100, isContact: true },{ name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true}] },
        TingLu: { name: "ディンルー", id: "tinglu", types: ["あく", "じめん"], baseHp: 155, baseAttack: 110, baseDefense: 125, baseSpAttack: 55, baseSpDefense: 80, baseSpeed: 45, ability: "わざわいのうつわ", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "わんぱく", moves: [{ name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name: "カタストロフィ", power: 0, pp: 16, type: "あく", category: "special", accuracy: 90 }, { name: "ステルスロック", type: "いわ", category: "status", pp: 32, accuracy: 101 }, { name: "ふきとばし", pp: 32, type: "ノーマル", category: "status", accuracy: 101, priority: -6 }] },
        ChiYu: { name: "イーユイ", id: "chiyu", types: ["ほのお","あく"], baseHp: 55, baseAttack: 80, baseDefense: 80, baseSpAttack: 135, baseSpDefense: 120, baseSpeed: 100, ability: "わざわいのたま", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },ai: "aggressive", nature: "ひかえめ", moves: [ { name: "オーバーヒート", power: 130, pp: 8, type: "ほのお", category: "special", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -2}]} },{ name: "あくのはどう", power: 80, pp: 24, type: "あく", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'flinch' } }, { name: "サイコキネシス", power: 90, pp: 16, type: "エスパー", category: "special", accuracy: 100,secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 }  },{ name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }] },
        RoaringMoon: { name: "トドロクツキ", id: "roaringmoon", types: ["ドラゴン", "あく"], baseHp: 105, baseAttack: 139, baseDefense: 71, baseSpAttack: 55, baseSpDefense: 101, baseSpeed: 119, ability: "こだいかっせい", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai:"aggressive", nature: "いじっぱり",moves: [{ name: "げきりん", power: 120, pp: 16, type: "ドラゴン", category: "physical", accuracy: 100, isContact: true }, { name: "かみくだく", power: 80, pp: 24, type: "あく", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 20, effect: 'stat', stat: 'defense', stage: -1 } }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name: "りゅうのまい", type: "ドラゴン", pp: 32, category: "status", accuracy: 101 }] },
        Archaludon: { name: "ブリジュラス", id: "archaludon", types: ["はがね", "ドラゴン"], baseHp: 90, baseAttack: 105, baseDefense: 130, baseSpAttack: 125, baseSpDefense: 65, baseSpeed: 85, ability: "がんじょう",evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },ai:"aggressive",nature: "ひかえめ", moves: [{ name: "りゅうせいぐん", power: 130, pp: 8, type: "ドラゴン", category: "special", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -2}]} }, { name: "ラスターカノン", power: 80, pp: 16, type: "はがね", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "はどうだん", power: 80, pp: 32, type: "かくとう", category: "special", accuracy: 101}] },
        RagingBolt: { name: "タケルライコ", id: "ragingbolt", types: ["でんき", "ドラゴン"], baseHp: 125, baseAttack: 73, baseDefense: 91, baseSpAttack: 137, baseSpDefense: 89, baseSpeed: 75, ability: "こだいかっせい",evs: { hp: 29, atk: 0, def: 5, spa: 30, spd: 2, spe: 0 },ai:"aggressive",nature: "ひかえめ", moves: [{ name: "りゅうせいぐん", power: 130, pp: 8, type: "ドラゴン", category: "special", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -2}]} },{ name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }, { name: "じんらい", power: 70, pp: 8, type: "でんき", category: "special", accuracy: 100, priority: 1 }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }] },
        Staraptor: { name: "ムクホーク", id: "staraptor", types: ["ノーマル","ひこう"], baseHp: 85, baseAttack: 120, baseDefense: 70, baseSpAttack: 50, baseSpDefense: 60, baseSpeed: 100, ability: "いかく", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "ブレイブバード", power: 120, pp: 24, type: "ひこう", category: "physical", accuracy: 100, isContact: true }, { name: "とんぼがえり", power: 70, pp: 32, type: "むし", category: "physical", accuracy: 100, isContact: true }, { name: "はねやすめ", type: "ひこう", pp: 8, category: "status", accuracy: 101 }] },
        Kecleon: { name: "カクレオン", id: "kecleon", types: ["ノーマル"], baseHp: 60, baseAttack: 90, baseDefense: 70, baseSpAttack: 60, baseSpDefense: 120, baseSpeed: 40, ability: "へんげんじざい", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 0, spe: 2 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "であいがしら", power: 90, pp: 16, type: "むし", category: "physical", accuracy: 100, priority: 2, isContact: true }, { name: "ほのおのパンチ", type: "ほのお", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "パワーウィップ", power: 120, pp: 16, type: "くさ", category: "physical", accuracy: 85, isContact: true }, { name: "ドレインパンチ", power: 75, pp: 16, type: "かくとう", category: "physical", accuracy: 100, isContact: true }] },
        Gholdengo: { name: "サーフゴー", id: "gholdengo", types: ["はがね","ゴースト"], baseHp: 87, baseAttack: 60, baseDefense: 95, baseSpAttack: 133, baseSpDefense: 91, baseSpeed: 84, ability: "おうごんのからだ", evs: { hp: 0, atk: 0, def: 0, spa: 32, spd: 2, spe: 32 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "ゴールドラッシュ", power: 120, pp: 8, type: "はがね", category: "special", accuracy: 100, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -1}]} }, { name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "でんじは", type: "でんき", pp: 32, category: "status", accuracy: 90 }] },
        Meganium: { name: "メガニウム", id: "meganium", types: ["くさ"], baseHp: 80, baseAttack: 82, baseDefense: 100, baseSpAttack: 83, baseSpDefense: 100, baseSpeed: 80, ability: "しんりょく", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "defensive", nature: "ひかえめ", moves: [{ name: "ウェザーボール", power: 50, pp: 16, type: "ノーマル", category: "special", accuracy: 100 }, { name: "ソーラービーム", power: 120, pp: 16, type: "くさ", category: "special", accuracy: 100 }, { name: "マジカルシャイン", power: 80, pp: 16, type: "フェアリー", category: "special", accuracy: 100 }, { name: "こうごうせい", type: "くさ", pp: 8, category: "status", accuracy: 101 }] },
        FloetteEternal: { name: "フラエッテ(永遠)", id: "floette-eternal", types: ["フェアリー"], baseHp: 74, baseAttack: 65, baseDefense: 67, baseSpAttack: 125, baseSpDefense: 128, baseSpeed: 92, ability: "フラワーベール", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ムーンフォース", power: 95, pp: 24, type: "フェアリー", category: "special", accuracy: 100, secondary: { chance: 30, effect: 'stat', stat: 'spAttack', stage: -1 } }, { name: "ドレインキッス", power: 50, pp: 16, type: "フェアリー", category: "special", accuracy: 100, isContact: true }, { name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 }, { name: "こうごうせい", type: "くさ", pp: 8, category: "status", accuracy: 101 }] },
        Ditto: { name: "メタモン", id: "ditto", types: ["ノーマル"], baseHp: 48, baseAttack: 48, baseDefense: 48, baseSpAttack: 48, baseSpDefense: 48, baseSpeed: 48, ability: "かわりもの", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "なまいき", moves: [{ name: "へんしん", type: "ノーマル", pp: 16, category: "status", accuracy: 101 }] },

        Grimmsnarl: { name: "オーロンゲ", id: "grimmsnarl", types: ["あく", "フェアリー"], baseHp: 95, baseAttack: 120, baseDefense: 65, baseSpAttack: 95, baseSpDefense: 75, baseSpeed: 60, ability: "いたずらごころ", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "わんぱく", moves: [{ name: "ソウルクラッシュ", power: 75, pp: 24, type: "フェアリー", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 100, effect: 'stat', stat: 'spAttack', stage: -1 } }, { name: "でんじは", type: "でんき", pp: 32, category: "status", accuracy: 90 }, { name: "ひかりのかべ", pp: 48, type: "エスパー", category: "status", accuracy: 101 }, { name: "リフレクター", pp: 32, type: "エスパー", category: "status", accuracy: 101 }] },
        Swampert: { name: "ラグラージ", id: "swampert", types: ["みず","じめん"], baseHp: 100, baseAttack: 110, baseDefense: 90, baseSpAttack: 85, baseSpDefense: 90, baseSpeed: 60, ability: "げきりゅう", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "たきのぼり", type: "みず", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: { chance: 20, effect: 'flinch' } }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name: "れいとうパンチ", type: "こおり", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'freeze' } }, { name: "ステルスロック", type: "いわ", category: "status", pp: 32, accuracy: 101 }] },
        Pelipper: { name: "ペリッパー", id: "pelipper", types: ["みず","ひこう"], baseHp: 60, baseAttack: 50, baseDefense: 100, baseSpAttack: 95, baseSpDefense: 70, baseSpeed: 65, ability: "あめふらし", evs: { hp: 32, atk: 0, def: 2, spa: 32, spd: 0, spe: 0 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "ぼうふう", power: 110, pp: 16, type: "ひこう", category: "special", accuracy: 70, secondary: { chance: 30, effect: 'confuse' } }, { name: "ハイドロポンプ", power: 110, pp: 8, type: "みず", category: "special", accuracy: 80 }, { name: "とんぼがえり", power: 70, pp: 32, type: "むし", category: "physical", accuracy: 100, isContact: true }, { name: "はねやすめ", type: "ひこう", pp: 8, category: "status", accuracy: 101 }] },
        Torkoal: { name: "コータス", id: "torkoal", types: ["ほのお"], baseHp: 70, baseAttack: 85, baseDefense: 140, baseSpAttack: 85, baseSpDefense: 70, baseSpeed: 20, ability: "ひでり", evs: { hp: 32, atk: 0, def: 2, spa: 32, spd: 0, spe: 0 }, ai: "defensive", nature: "ひかえめ", moves: [{ name: "オーバーヒート", power: 130, pp: 8, type: "ほのお", category: "special", accuracy: 90, self: { stats: [{stat: 'spAttack', stage: -2}]} }, { name: "じわれ", power: 0, pp: 8, type: "じめん", category: "physical", accuracy: 30 }, { name: "ステルスロック", type: "いわ", category: "status", pp: 32, accuracy: 101 }, { name: "あくび", type: "ノーマル", category: "status", pp: 16, accuracy: 101 }] },
        Abomasnow: { name: "ユキノオー", id: "abomasnow", types: ["くさ","こおり"], baseHp: 90, baseAttack: 92, baseDefense: 75, baseSpAttack: 92, baseSpDefense: 85, baseSpeed: 60, ability: "ゆきふらし", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "ふぶき", power: 110, pp: 8, type: "こおり", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'status', status: 'freeze' } }, { name: "エナジーボール", power: 90, pp: 16, type: "くさ", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "オーロラベール", pp: 32, type: "こおり", category: "status", accuracy: 101 }, { name: "やどりぎのタネ", type: "くさ", pp: 16, category: "status", accuracy: 90 }] },
        Lilligant: { name: "ドレディア", id: "lilligant", types: ["くさ"], baseHp: 70, baseAttack: 60, baseDefense: 75, baseSpAttack: 110, baseSpDefense: 75, baseSpeed: 90, ability: "ようりょくそ", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ギガドレイン", power: 75, pp: 16, type: "くさ", category: "special", accuracy: 100 }, { name: "めざめるパワー炎", power: 60, pp: 24, type: "ほのお", category: "special", accuracy: 100 }, { name: "ねむりごな", pp: 24, type: "くさ", category: "status", accuracy: 75, apiTarget: 'selected-pokemon', apiAilment: 'sleep', apiEffectChance: 100 }, { name: "ちょうのまい", type: "むし", pp: 32, category: "status", accuracy: 101 }] },
        Raichu: { name: "ライチュウ", id: "raichu", types: ["でんき"], baseHp: 60, baseAttack: 90, baseDefense: 55, baseSpAttack: 90, baseSpDefense: 80, baseSpeed: 110, ability: "せいでんき", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "ボルテッカー", power: 120, pp: 24, type: "でんき", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "ワイルドボルト", power: 90, pp: 24, type: "でんき", category: "physical", accuracy: 100, isContact: true }, { name: "ねこだまし", power: 40, pp: 16, type: "ノーマル", category: "physical", accuracy: 100, priority: 3, isContact: true, secondary: { chance: 100, effect: 'flinch' } }, { name: "じゃれつく", power: 90, pp: 16, type: "フェアリー" , category: "physical", accuracy: 90, isContact: true, secondary: { chance: 10, effect: 'stat', stat: 'attack', stage: -1 } }] },
        IronBundle: { name: "テツノツツミ", id: "ironbundle", types: ["こおり", "みず"], baseHp: 56, baseAttack: 80, baseDefense: 114, baseSpAttack: 124, baseSpDefense: 60, baseSpeed: 136, ability: "クォークチャージ", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ハイドロポンプ", power: 110, pp: 8, type: "みず", category: "special", accuracy: 80 }, { name: "フリーズドライ", power: 70, pp: 32, type: "こおり", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'freeze' }}, { name: "クイックターン", power: 60, pp: 32, type: "みず", category: "physical", accuracy: 100, isContact: true }, { name: "ふぶき", power: 110, pp: 8, type: "こおり", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'status', status: 'freeze' } }] },
        IronMoth: { name: "テツノドクガ", id: "ironmoth", types: ["ほのお", "どく"], baseHp: 80, baseAttack: 70, baseDefense: 60, baseSpAttack: 140, baseSpDefense: 110, baseSpeed: 110, ability: "クォークチャージ", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ヘドロウェーブ", power: 95, pp: 16, type: "どく", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'poison' } }, { name: "オーバーヒート", power: 130, pp: 8, type: "ほのお", category: "special", accuracy: 90, self: { stats: [{stat: 'spAttack', stage: -2}]} }, { name: "エナジーボール", power: 90, pp: 16, type: "くさ", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }] },
        IronCrown: { name: "テツノカシラ", id: "ironcrown", types: ["はがね", "エスパー"], baseHp: 90, baseAttack: 72, baseDefense: 100, baseSpAttack: 122, baseSpDefense: 108, baseSpeed: 98, ability: "クォークチャージ", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "タキオンカッター", power: 50, pp: 16, type: "はがね", category: "special", accuracy: 101 }, { name: "サイコキネシス", power: 90, pp: 16, type: "エスパー", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }, { name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 }] },
        Indeedee: { name: "イエッサン♂", id: "indeedee", types: ["エスパー", "ノーマル"], baseHp: 60, baseAttack: 65, baseDefense: 55, baseSpAttack: 105, baseSpDefense: 95, baseSpeed: 95, ability: "サイコメイカー", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "ワイドフォース", power: 80, pp: 16, type: "エスパー", category: "special", accuracy: 100 }, { name: "ハイパーボイス", power: 90, pp: 16, type: "ノーマル", category: "special", accuracy: 100 }, { name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 }] },
        Sinistcha: { name: "ヤバソチャ", id: "sinistcha", types: ["くさ", "ゴースト"], baseHp: 71, baseAttack: 60, baseDefense: 106, baseSpAttack: 121, baseSpDefense: 80, baseSpeed: 70, ability: "おもてなし", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "シャカシャカほう", power: 80, pp: 24, type: "くさ", category: "special", accuracy: 90, secondary: { chance: 20, effect: 'status', status: 'burn' } }, { name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "エナジーボール", power: 90, pp: 16, type: "くさ", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 }] },
        Maushold: { name: "イッカネズミ", id: "maushold", types: ["ノーマル"], baseHp: 74, baseAttack: 75, baseDefense: 70, baseSpAttack: 65, baseSpDefense: 75, baseSpeed: 111, ability: "テクニシャン", evs: { hp: 0, atk: 32, def: 2, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "ネズミざん", power: 20, pp: 16, type: "ノーマル", category: "physical", accuracy: 90, isContact: true }, { name: "タネマシンガン", power: 25, pp: 48, type: "くさ", category: "physical", accuracy: 100 }, { name: "かみつく", power: 60, pp: 40, type: "あく", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 30, effect: 'flinch' } }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }] },
        Regieleki: { name: "レジエレキ", id: "regieleki", types: ["でんき"], baseHp: 80, baseAttack: 100, baseDefense: 50, baseSpAttack: 100, baseSpDefense: 50, baseSpeed: 200, ability: "トランジスタ", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }, { name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }, { name: "でんじは", type: "でんき", pp: 32, category: "status", accuracy: 90 }] },
        Skeledirge: { name: "ラウドボーン", id: "skeledirge", types: ["ほのお", "ゴースト"], baseHp: 104, baseAttack: 75, baseDefense: 100, baseSpAttack: 110, baseSpDefense: 75, baseSpeed: 66, ability: "てんねん", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "ずぶとい", moves: [{ name: "フレアソング", power: 80, pp: 16, type: "ほのお", category: "special", accuracy: 100, isSound: true, self: { stats: [{ stat: "spAttack", stage: 1 }] } }, { name: "たたりめ", power: 65, pp: 16, type: "ゴースト", category: "special", accuracy: 100 }, { name: "おにび", type: "ほのお", pp: 24, category: "status", accuracy: 85 }, { name: "なまける", type: "ノーマル", category: "status", pp: 8, accuracy: 101 }] },
        Sandaconda: { name: "サダイジャ", id: "sandaconda", types: ["じめん"], baseHp: 72, baseAttack: 107, baseDefense: 125, baseSpAttack: 65, baseSpDefense: 70, baseSpeed: 71, ability: "すなはき", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name: "がんせきふうじ", power: 60, pp: 24, type: "いわ", category: "physical", accuracy: 95, secondary: { chance: 100, effect: "stat", stat: "speed", stage: -1 } }, { name: "へびにらみ", pp: 48, type: "ノーマル", category: "status", accuracy: 100 }, { name: "がむしゃら", pp: 8, type: "ノーマル", category: "physical", accuracy: 100, isContact: true }] },
        Arboliva: { name: "オリーヴァ", id: "arboliva", types: ["くさ", "ノーマル"], baseHp: 78, baseAttack: 69, baseDefense: 90, baseSpAttack: 125, baseSpDefense: 109, baseSpeed: 39, ability: "こぼれダネ", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "defensive", nature: "ひかえめ", moves: [{ name: "エナジーボール", power: 90, pp: 16, type: "くさ", category: "special", accuracy: 100, secondary: { chance: 10, effect: "stat", stat: "spDefense", stage: -1 } }, { name: "だいちのちから", power: 90, pp: 16, type: "じめん", category: "special", accuracy: 100, secondary: { chance: 10, effect: "stat", stat: "spDefense", stage: -1 } }, { name: "マジカルシャイン", power: 80, pp: 16, type: "フェアリー", category: "special", accuracy: 100 }, { name: "ミラーコート", pp: 32, type: "エスパー", category: "special", accuracy: 100, priority: -5 }] },
        Sneasler: { name: "オオニューラ", id: "sneasler", types: ["かくとう", "どく"], baseHp: 80, baseAttack: 130, baseDefense: 60, baseSpAttack: 40, baseSpDefense: 80, baseSpeed: 120, ability: "かるわざ", evs: { hp: 2, atk: 31, def: 0, spa: 0, spd: 0, spe: 31 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "フェイタルクロー", power: 80, pp: 24, type: "どく", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 50, effect: "direClaw" } }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{ stat: "defense", stage: -1 }, { stat: "spDefense", stage: -1 }] } }, { name: "シャドークロー", type: "ゴースト", category: "physical", power: 70, pp: 24, accuracy: 100, isContact: true, critPriority: 1 }, { name: "ねこだまし", power: 40, pp: 16, type: "ノーマル", category: "physical", accuracy: 100, priority: 3, isContact: true, secondary: { chance: 100, effect: "flinch" } }] },
        SamurottHisui: { name: "ヒスイダイケンキ", id: "samurott-hisui", types: ["みず", "あく"], baseHp: 90, baseAttack: 108, baseDefense: 80, baseSpAttack: 100, baseSpDefense: 65, baseSpeed: 85, ability: "きれあじ", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "ひけん・ちえなみ", power: 65, pp: 24, type: "あく", category: "physical", accuracy: 90, isContact: true, isSlicing: true }, { name: "せいなるつるぎ", power: 90, pp: 24, type: "かくとう", category: "physical", accuracy: 100, isContact: true, isSlicing: true }, { name: "アクアカッター", power: 70, pp: 32, type: "みず", category: "physical", accuracy: 100, critPriority: 1, isSlicing: true }, { name: "アクアジェット", power: 40, pp: 32, type: "みず", category: "physical", accuracy: 100, priority: 1, isContact: true }] },
        Alomomola: { name: "ママンボウ", id: "alomomola", types: ["みず"], baseHp: 165, baseAttack: 75, baseDefense: 80, baseSpAttack: 40, baseSpDefense: 45, baseSpeed: 65, ability: "さいせいりょく", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "しんちょう", moves: [{ name: "アクアジェット", power: 40, pp: 32, type: "みず", category: "physical", accuracy: 100, priority: 1, isContact: true }, { name: "クイックターン", power: 60, pp: 32, type: "みず", category: "physical", accuracy: 100, isContact: true }, { name: "ねがいごと", pp: 16, type: "ノーマル", category: "status", accuracy: 101 }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }] },
        Sylveon: { name: "ニンフィア", id: "sylveon", types: ["フェアリー"], baseHp: 95, baseAttack: 65, baseDefense: 65, baseSpAttack: 110, baseSpDefense: 130, baseSpeed: 60, ability: "フェアリースキン", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "defensive", nature: "ひかえめ", moves: [{ name: "ハイパーボイス", power: 90, pp: 16, type: "ノーマル", category: "special", accuracy: 100}, { name: "マジカルシャイン", power: 80, pp: 16, type: "フェアリー", category: "special", accuracy: 100 }, { name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "ねがいごと", pp: 16, type: "ノーマル", category: "status", accuracy: 101 }] },
        Arcanine: { name: "ウインディ", id: "arcanine", types: ["ほのお"], baseHp: 90, baseAttack: 110, baseDefense: 80, baseSpAttack: 100, baseSpDefense: 80, baseSpeed: 95, ability: "いかく", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "フレアドライブ", power: 120, pp: 24, type: "ほのお", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "ワイルドボルト", power: 90, pp: 24, type: "でんき", category: "physical", accuracy: 100, isContact: true }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "しんそく", power: 80, pp: 8, type: "ノーマル", category: "physical", accuracy: 100, priority: 2, isContact: true }] },
        Incineroar: { name: "ガオガエン", id: "incineroar", types: ["ほのお", "あく"], baseHp: 95, baseAttack: 115, baseDefense: 90, baseSpAttack: 80, baseSpDefense: 90, baseSpeed: 60, ability: "いかく", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "いじっぱり", moves: [{ name: "フレアドライブ", power: 120, pp: 24, type: "ほのお", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "とんぼがえり", power: 70, pp: 32, type: "むし", category: "physical", accuracy: 100, isContact: true }, {name:'はたきおとす',power:65,pp: 32,type:'あく',category:'physical',accuracy:100,isContact:true}, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }] },
        Excadrill: { name: "ドリュウズ", id: "excadrill", types: ["じめん", "はがね"], baseHp: 110, baseAttack: 135, baseDefense: 60, baseSpAttack: 50, baseSpDefense: 65, baseSpeed: 88, ability: "すなかき", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, {name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'}}, {name:'いわなだれ',power:75,pp: 16,type:'いわ',category:'physical',accuracy:90,secondary:{chance:30,effect:'flinch'}}, { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Magnezone: { name: "ジバコイル", id: "magnezone", types: ["でんき", "はがね"], baseHp: 70, baseAttack: 70, baseDefense: 115, baseSpAttack: 130, baseSpDefense: 90, baseSpeed: 60, ability: "がんじょう", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }, { name: "ラスターカノン", power: 80, pp: 16, type: "はがね", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }] },
        Toxapex: { name: "ドヒドイデ", id: "toxapex", types: ["どく", "みず"], baseHp: 50, baseAttack: 63, baseDefense: 152, baseSpAttack: 53, baseSpDefense: 142, baseSpeed: 35, ability: "さいせいりょく", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "ずぶとい", moves: [{name:'ねっとう',power:80,pp: 24,type:'みず',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'burn'}}, { name: "どくどく", type: "どく", pp: 16, category: "status", accuracy: 90 }, {name: "じこさいせい", type: "ノーマル", pp: 8, category: "status", accuracy: 100 }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }] },
        Blissey: { name: "ハピナス", id: "blissey", types: ["ノーマル"], baseHp: 255, baseAttack: 10, baseDefense: 10, baseSpAttack: 75, baseSpDefense: 135, baseSpeed: 55, ability: "てんのめぐみ", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "ずぶとい", moves: [{name:'タマゴうみ',pp: 8,type:'ノーマル',category:'status',accuracy:101,apiTarget:'user',apiMetaCategory:'heal'}, {name: "ほのおのパンチ", type: "ほのお", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true,secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }}, { name: "でんじは", type: "でんき", pp: 32, category: "status", accuracy: 90 }] },
        Skarmory: { name: "エアームド", id: "skarmory", types: ["はがね", "ひこう"], baseHp: 65, baseAttack: 80, baseDefense: 140, baseSpAttack: 40, baseSpDefense: 70, baseSpeed: 70, ability: "がんじょう", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "わんぱく", moves: [{ name:"ステルスロック", type:"いわ", category:"status", pp: 32, accuracy:101}, { name: "ブレイブバード", power: 120, pp: 24, type: "ひこう", category: "physical", accuracy: 100, isContact: true }, { name: "はねやすめ", type: "ひこう", pp: 8, category: "status", accuracy: 101 }, {name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'}}] },
        Hariyama: { name: "ハリテヤマ", id: "hariyama", types: ["かくとう"], baseHp: 144, baseAttack: 120, baseDefense: 60, baseSpAttack: 40, baseSpDefense: 60, baseSpeed: 50, ability: "あついしぼう", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 }, ai: "aggressive", nature: "いじっぱり", moves: [{name:'ばかぢから',power:120,pp: 8,type:'かくとう',category:'physical',accuracy:100,isContact:true,secondary:[{chance:100,effect:'stat',stat:'attack',stage:-1,self:true},{chance:100,effect:'stat',stat:'defense',stage:-1,self:true}]}, { name: "ねこだまし", power: 40, pp: 16, type: "ノーマル", category: "physical", accuracy: 100, priority: 3, isContact: true, secondary: { chance: 100, effect: 'flinch' } }, {name: "ほのおのパンチ", type: "ほのお", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true,secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }] },
        Heracross: { name: "ヘラクロス", id: "heracross", types: ["むし", "かくとう"], baseHp: 80, baseAttack: 125, baseDefense: 75, baseSpAttack: 40, baseSpDefense: 95, baseSpeed: 85, ability: "こんじょう", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "メガホーン", power: 120, pp: 16, type: "むし", category: "physical", accuracy: 85, isContact: true }, { name: "ロックブラスト", power: 25, pp: 16, type: "いわ", category: "physical", accuracy: 90 }, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }] },
        Azumarill: { name: "マリルリ", id: "azumarill", types: ["みず", "フェアリー"], baseHp: 100, baseAttack: 50, baseDefense: 80, baseSpAttack: 60, baseSpDefense: 80, baseSpeed: 50, ability: "ちからもち", evs: { hp: 32, atk: 32, def: 2, spa: 0, spd: 0, spe: 0 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "アクアジェット", power: 40, pp: 32, type: "みず", category: "physical", accuracy: 100, priority: 1, isContact: true }, { name: "じゃれつく", power: 90, pp: 16, type: "フェアリー" , category: "physical", accuracy: 90, isContact: true, secondary: { chance: 10, effect: 'stat', stat: 'attack', stage: -1 } }, {name: "たきのぼり", type: "みず", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 20, effect: 'flinch'}}, {name:'ばかぢから',power:120,pp: 8,type:'かくとう',category:'physical',accuracy:100,isContact:true,secondary:[{chance:100,effect:'stat',stat:'attack',stage:-1,self:true},{chance:100,effect:'stat',stat:'defense',stage:-1,self:true}]}] },
        Krookodile: { name: "ワルビアル", id: "krookodile", types: ["じめん", "あく"], baseHp: 95, baseAttack: 117, baseDefense: 80, baseSpAttack: 65, baseSpDefense: 70, baseSpeed: 92, ability: "いかく", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name: "かみくだく", power: 80, pp: 24, type: "あく", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 20, effect: 'stat', stat: 'defense', stage: -1 } }, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }, { name:"ステルスロック", type:"いわ", category:"status", pp: 32, accuracy:101}] },
        ThundurusTherian: { name: "霊ボルトロス", id: "thundurus-therian", types: ["でんき", "ひこう"], baseHp: 79, baseAttack: 105, baseDefense: 70, baseSpAttack: 145, baseSpDefense: 80, baseSpeed: 101, ability: "ちくでん", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }, { name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }, { name: "きあいだま", power: 120, pp: 8, type: "かくとう", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }] },
        TornadusTherian: { name: "霊トルネロス", id: "tornadus-therian", types: ["ひこう"], baseHp: 79, baseAttack: 100, baseDefense: 80, baseSpAttack: 110, baseSpDefense: 90, baseSpeed: 121, ability: "さいせいりょく", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ぼうふう", power: 110, pp: 16, type: "ひこう", category: "special", accuracy: 70, secondary: { chance: 30, effect: 'confuse' } }, { name: "ねっぷう", power: 95, pp: 16, type: "ほのお", category: "special", accuracy: 90, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "きあいだま", power: 120, pp: 8, type: "かくとう", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, {name:'はたきおとす',power:65,pp: 32,type:'あく',category:'physical',accuracy:100,isContact:true}] },
        TapuKoko: { name: "カプ・コケコ", id: "tapu-koko", types: ["でんき", "フェアリー"], baseHp: 70, baseAttack: 115, baseDefense: 85, baseSpAttack: 95, baseSpDefense: 75, baseSpeed: 130, ability: "エレキメイカー", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }, { name: "マジカルシャイン", power: 80, pp: 16, type: "フェアリー", category: "special", accuracy: 100 }, { name: "ブレイブバード", power: 120, pp: 24, type: "ひこう", category: "physical", accuracy: 100, isContact: true }] },
        WalkingWake: { name: "ウネルミナモ", id: "walking-wake", types: ["みず", "ドラゴン"], baseHp: 99, baseAttack: 83, baseDefense: 91, baseSpAttack: 125, baseSpDefense: 83, baseSpeed: 109, ability: "こだいかっせい", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ハイドロポンプ", power: 110, pp: 8, type: "みず", category: "special", accuracy: 80 }, { name: "りゅうせいぐん", power: 130, pp: 8, type: "ドラゴン", category: "special", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -2}]} }, {name: "かえんほうしゃ", power: 90, pp: 24, type: "ほのお", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'burn' }}, { name: "クイックターン", power: 60, pp: 32, type: "みず", category: "physical", accuracy: 100, isContact: true }] },
        IronValiant: { name: "テツノブジン", id: "iron-valiant", types: ["フェアリー", "かくとう"], baseHp: 74, baseAttack: 130, baseDefense: 90, baseSpAttack: 120, baseSpDefense: 60, baseSpeed: 116, ability: "クォークチャージ", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "ソウルクラッシュ", power: 75, pp: 24, type: "フェアリー", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 100, effect: 'stat', stat: 'spAttack', stage: -1 } }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, {name:'はたきおとす',power:65,pp: 32,type:'あく',category:'physical',accuracy:100,isContact:true}, { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Jolteon: { name: "サンダース", id: "jolteon", types: ["でんき"], baseHp: 65, baseAttack: 65, baseDefense: 60, baseSpAttack: 110, baseSpDefense: 95, baseSpeed: 130, ability: "ちくでん", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }, { name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }] },
        Slowking: { name: "ヤドキング", id: "slowking", types: ["みず", "エスパー"], baseHp: 95, baseAttack: 75, baseDefense: 80, baseSpAttack: 100, baseSpDefense: 110, baseSpeed: 30, ability: "さいせいりょく", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "ずぶとい", moves: [{name:'ねっとう',power:80,pp: 24,type:'みず',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'burn'}}, { name: "サイコキネシス", power: 90, pp: 16, type: "エスパー", category: "special", accuracy: 100,secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 }  }, { name:"なまける", type:"ノーマル", category:"status", pp: 8, accuracy:101}, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }}] },
        Infernape: { name: "ゴウカザル", id: "infernape", types: ["ほのお", "かくとう"], baseHp: 76, baseAttack: 104, baseDefense: 71, baseSpAttack: 104, baseSpDefense: 71, baseSpeed: 108, ability: "もうか", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "フレアドライブ", power: 120, pp: 24, type: "ほのお", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "マッハパンチ", power: 40, pp: 48, type: "かくとう", category: "physical", accuracy: 100, priority: 1, isContact: true }, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }] },
        Empoleon: { name: "エンペルト", id: "empoleon", types: ["みず", "はがね"], baseHp: 84, baseAttack: 86, baseDefense: 88, baseSpAttack: 111, baseSpDefense: 101, baseSpeed: 60, ability: "げきりゅう", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "defensive", nature: "ひかえめ", moves: [{name:'ねっとう',power:80,pp: 24,type:'みず',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'burn'}}, { name: "ラスターカノン", power: 80, pp: 16, type: "はがね", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name:"ステルスロック", type:"いわ", category:"status", pp: 32, accuracy:101}, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }}] },
        Garganacl: { name: "キョジオーン", id: "garganacl", types: ["いわ"], baseHp: 100, baseAttack: 100, baseDefense: 130, baseSpAttack: 45, baseSpDefense: 90, baseSpeed: 35, ability: "きよめのしお", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "わんぱく", moves: [{ name: "しおづけ", power: 40, pp: 24, type: "いわ", category: "physical", accuracy: 100 }, { name: "じこさいせい", type: "ノーマル", pp: 8, category: "status", accuracy: 100 }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }, { name: "のろい", type: "ゴースト", category: "status", pp: 16, accuracy: 101 }] },
        TapuBulu: { name: "カプ・ブルル", id: "tapu-bulu", types: ["くさ", "フェアリー"], baseHp: 70, baseAttack: 130, baseDefense: 115, baseSpAttack: 85, baseSpDefense: 95, baseSpeed: 75, ability: "グラスメイカー", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "ウッドホーン", power: 75, pp: 16, type: "くさ", category: "physical", accuracy: 100, isContact: true }, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }, { name: "ウッドハンマー", power: 120, pp: 24, type: "くさ", category: "physical", accuracy: 100, isContact: true }, {name:'ばかぢから',power:120,pp: 8,type:'かくとう',category:'physical',accuracy:100,isContact:true,secondary:[{chance:100,effect:'stat',stat:'attack',stage:-1,self:true},{chance:100,effect:'stat',stat:'defense',stage:-1,self:true}]}] },
        TapuFini: { name: "カプ・レヒレ", id: "tapu-fini", types: ["みず", "フェアリー"], baseHp: 70, baseAttack: 75, baseDefense: 115, baseSpAttack: 95, baseSpDefense: 130, baseSpeed: 85, ability: "ミストメイカー", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "defensive", nature: "ひかえめ", moves: [{ name: "ムーンフォース", power: 95, pp: 24, type: "フェアリー", category: "special", accuracy: 100,secondary: { chance: 30, effect: 'stat', stat: 'spAttack', stage: -1 }  }, {name:'ねっとう',power:80,pp: 24,type:'みず',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'burn'}}, { name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "めいそう", type: "エスパー", pp: 32, category: "status", accuracy: 101 }] },
        Milotic: { name: "ミロカロス", id: "milotic", types: ["みず"], baseHp: 95, baseAttack: 60, baseDefense: 79, baseSpAttack: 100, baseSpDefense: 125, baseSpeed: 81, ability: "ふしぎなうろこ", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "ずぶとい", moves: [{name:'ねっとう',power:80,pp: 24,type:'みず',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'burn'}}, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }}, {name: "じこさいせい", type: "ノーマル", pp: 8, category: "status", accuracy: 100 }, { name: "どくどく", type: "どく", pp: 16, category: "status", accuracy: 90 }] },
        Sableye: { name: "ヤミラミ", id: "sableye", types: ["あく", "ゴースト"], baseHp: 50, baseAttack: 75, baseDefense: 75, baseSpAttack: 65, baseSpDefense: 65, baseSpeed: 50, ability: "いたずらごころ", evs: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "ずぶとい", moves: [{ name: "おにび", type: "ほのお", pp: 24, category: "status", accuracy: 85 }, {name:'はたきおとす',power:65,pp: 32,type:'あく',category:'physical',accuracy:100,isContact:true}, {name: "じこさいせい", type: "ノーマル", pp: 8, category: "status", accuracy: 100 }, {name:'イカサマ',power:95,pp: 24,type:'あく',category:'physical',accuracy:100,isContact:true}] },
        Whimsicott: { name: "エルフーン", id: "whimsicott", types: ["くさ", "フェアリー"], baseHp: 60, baseAttack: 67, baseDefense: 85, baseSpAttack: 77, baseSpDefense: 75, baseSpeed: 116, ability: "いたずらごころ", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ムーンフォース", power: 95, pp: 24, type: "フェアリー", category: "special", accuracy: 100,secondary: { chance: 30, effect: 'stat', stat: 'spAttack', stage: -1 }  }, { name: "エナジーボール", power: 90, pp: 16, type: "くさ", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "やどりぎのタネ", type: "くさ", pp: 16, category: "status", accuracy: 90 }, { name: "まもる", pp: 16, type: "ノーマル", category: "status", accuracy: 101, priority: 4 }] },
        Zeraora: { name: "ゼラオラ", id: "zeraora", types: ["でんき"], baseHp: 88, baseAttack: 112, baseDefense: 75, baseSpAttack: 102, baseSpDefense: 80, baseSpeed: 143, ability: "ちくでん", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "プラズマフィスト", power: 100, pp: 24, type: "でんき", category: "physical", accuracy: 100, isContact: true }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, {name:'はたきおとす',power:65,pp: 32,type:'あく',category:'physical',accuracy:100,isContact:true}, {name: "ほのおのパンチ", type: "ほのお", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true,secondary: { chance: 10, effect: 'status', status: 'burn' } }] },
        Blastoise: { name: "カメックス", id: "blastoise", types: ["みず"], baseHp: 79, baseAttack: 83, baseDefense: 100, baseSpAttack: 85, baseSpDefense: 105, baseSpeed: 78, ability: "げきりゅう", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "ハイドロポンプ", power: 110, pp: 8, type: "みず", category: "special", accuracy: 80 }, { name: "あくのはどう", power: 80, pp: 24, type: "あく", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'flinch' } }, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }}, { name: "はどうだん", power: 80, pp: 32, type: "かくとう", category: "special", accuracy: 101 }] },
        Aggron: { name: "ボスゴドラ", id: "aggron", types: ["はがね", "いわ"], baseHp: 70, baseAttack: 110, baseDefense: 180, baseSpAttack: 60, baseSpDefense: 60, baseSpeed: 50, ability: "がんじょう", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 }, ai: "defensive", nature: "いじっぱり", moves: [{name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'}}, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 }, { name:"ステルスロック", type:"いわ", category:"status", pp: 32, accuracy:101}] },
        Kingdra: { name: "キングドラ", id: "kingdra", types: ["みず", "ドラゴン"], baseHp: 75, baseAttack: 95, baseDefense: 95, baseSpAttack: 95, baseSpDefense: 95, baseSpeed: 85, ability: "すいすい", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "ハイドロポンプ", power: 110, pp: 8, type: "みず", category: "special", accuracy: 80 }, { name: "りゅうせいぐん", power: 130, pp: 8, type: "ドラゴン", category: "special", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -2}]} }, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }}, {name:'ねっとう',power:80,pp: 24,type:'みず',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'burn'}}] },
        PorygonZ: { name: "ポリゴンZ", id: "porygon-z", types: ["ノーマル"], baseHp: 85, baseAttack: 80, baseDefense: 70, baseSpAttack: 135, baseSpDefense: 75, baseSpeed: 90, ability: "てきおうりょく", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "おくびょう", moves: [{ name: "トライアタック", power: 80, pp: 16, type: "ノーマル", category: "special", accuracy: 100 ,secondary: {effect: "triAttack", chance: 20}}, { name: "シャドーボール", power: 80, pp: 24, type: "ゴースト", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }, { name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }] },
        Conkeldurr: { name: "ローブシン", id: "conkeldurr", types: ["かくとう"], baseHp: 105, baseAttack: 140, baseDefense: 95, baseSpAttack: 55, baseSpDefense: 65, baseSpeed: 45, ability: "こんじょう", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "ドレインパンチ", power: 75, pp: 16, type: "かくとう", category: "physical", accuracy: 100, isContact: true }, { name: "マッハパンチ", power: 40, pp: 48, type: "かくとう", category: "physical", accuracy: 100, priority: 1, isContact: true }, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }, {name:'ばかぢから',power:120,pp: 8,type:'かくとう',category:'physical',accuracy:100,isContact:true,secondary:[{chance:100,effect:'stat',stat:'attack',stage:-1,self:true},{chance:100,effect:'stat',stat:'defense',stage:-1,self:true}]}] },
        Decidueye: { name: "ジュナイパー", id: "decidueye", types: ["くさ", "ゴースト"], baseHp: 78, baseAttack: 107, baseDefense: 75, baseSpAttack: 100, baseSpDefense: 100, baseSpeed: 70, ability: "しんりょく", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "リーフブレード", isContact: true, power: 90, pp: 24, type: "くさ", category: "physical", accuracy: 100, critPriority:1 }, {name:'ゴーストダイブ',power:90,pp: 16,type:'ゴースト',category:'physical',accuracy:100,isContact:true}, { name: "ふいうち", power: 70, pp: 8, type: "あく", category: "physical", accuracy: 100, priority: 1, isContact: true}, {name:'はたきおとす',power:65,pp: 32,type:'あく',category:'physical',accuracy:100,isContact:true}] },
        Buzzwole: { name: "マッシブーン", id: "buzzwole", types: ["むし", "かくとう"], baseHp: 107, baseAttack: 139, baseDefense: 139, baseSpAttack: 53, baseSpDefense: 53, baseSpeed: 79, ability: "ビーストブースト", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "ドレインパンチ", power: 75, pp: 16, type: "かくとう", category: "physical", accuracy: 100, isContact: true }, { name: "きゅうけつ", power: 80, pp: 16, type: "むし", category: "physical", accuracy: 100, isContact: true }, {name:'ばかぢから',power:120,pp: 8,type:'かくとう',category:'physical',accuracy:100,isContact:true,secondary:[{chance:100,effect:'stat',stat:'attack',stage:-1,self:true},{chance:100,effect:'stat',stat:'defense',stage:-1,self:true}]}, {name: "れいとうパンチ", type: "こおり", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true,secondary: { chance: 10, effect: 'status', status: 'freeze' } }] },
        IronHands: { name: "テツノカイナ", id: "iron-hands", types: ["かくとう", "でんき"], baseHp: 154, baseAttack: 140, baseDefense: 108, baseSpAttack: 50, baseSpDefense: 68, baseSpeed: 50, ability: "クォークチャージ", evs: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "ドレインパンチ", power: 75, pp: 16, type: "かくとう", category: "physical", accuracy: 100, isContact: true }, { name: "ワイルドボルト", power: 90, pp: 24, type: "でんき", category: "physical", accuracy: 100, isContact: true }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "ねこだまし", power: 40, pp: 16, type: "ノーマル", category: "physical", accuracy: 100, priority: 3, isContact: true, secondary: { chance: 100, effect: 'flinch' } }] },
        Regice: { name: "レジアイス", id: "regice", types: ["こおり"], baseHp: 80, baseAttack: 50, baseDefense: 100, baseSpAttack: 100, baseSpDefense: 200, baseSpeed: 50, ability: "アイスボディ", evs: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "ふぶき", power: 110, pp: 8, type: "こおり", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'status', status: 'freeze' } }, { name: "10まんボルト", power: 90, pp: 24, type: "でんき", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "ラスターカノン", power: 80, pp: 16, type: "はがね", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "めざめるパワー地面", power: 60, pp: 24, type: "じめん", category: "special", accuracy: 100 }] },
        Cobalion: { name: "コバルオン", id: "cobalion", types: ["はがね", "かくとう"], baseHp: 91, baseAttack: 90, baseDefense: 129, baseSpAttack: 90, baseSpDefense: 72, baseSpeed: 108, ability: "せいぎのこころ", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "いじっぱり", moves: [{ name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, {name: "アイアンヘッド", type: "はがね", category: "physical", power: 80, pp: 24, accuracy: 100, isContact: true, secondary: {chance: 30, effect: 'flinch'}}, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }, { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Virizion: { name: "ビリジオン", id: "virizion", types: ["くさ", "かくとう"], baseHp: 91, baseAttack: 90, baseDefense: 72, baseSpAttack: 90, baseSpDefense: 129, baseSpeed: 108, ability: "せいぎのこころ", evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, ai: "aggressive", nature: "ようき", moves: [{ name: "リーフブレード", isContact: true, power: 90, pp: 24, type: "くさ", category: "physical", accuracy: 100, critPriority:1 }, { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} }, { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 }, { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }] },
        Nidoking: { name: "ニドキング", id: "nidoking", types: ["どく", "じめん"], baseHp: 81, baseAttack: 102, baseDefense: 77, baseSpAttack: 85, baseSpDefense: 75, baseSpeed: 85, ability: "ちからずく", evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, ai: "aggressive", nature: "ひかえめ", moves: [{ name: "ヘドロウェーブ", power: 95, pp: 16, type: "どく", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'poison' } }, { name: "だいちのちから", power: 90, pp: 16, type: "じめん", category: "special", accuracy: 100,secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, {name: "かえんほうしゃ", power: 90, pp: 24, type: "ほのお", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'burn' }}, { name: "れいとうビーム", power: 90, pp: 16, type: "こおり", category: "special", accuracy: 100 ,secondary: { chance: 10, effect: 'status', status: 'freeze' }}] },
    }; {
      // 全国図鑑番号順に並べ替える（同じ種族のフォームは元の順序を維持）
      const pokemonDexOrder = {
        "Venusaur": 3,
        "charizard": 6,
        "Ninetales": 38,
        "slowbro": 80,
        "gengar": 94,
        "Kangaskhan": 115,
        "Starmie": 121,
        "Gyarados": 130,
        "snorlax": 143,
        "zapdos": 145,
        "dragonite": 149,
        "Umbreon": 197,
        "scizor": 212,
        "Porygon2": 233,
        "Entei": 244,
        "Tyranitar": 248,
        "Blaziken": 257,
        "Breloom": 286,
        "Mawile": 303,
        "Sharpedo": 319,
        "Zangoose": 335,
        "Glalie": 362,
        "Salamence": 373,
        "metagross": 376,
        "Latias": 380,
        "Latios": 381,
        "Bastiodon": 411,
        "garchomp": 445,
        "Lucario": 448,
        "Hippowdon": 450,
        "togekiss": 468,
        "Gliscor": 472,
        "Rotom": 479,
        "rotom2": 479,
        "Heatran": 485,
        "Cresselia": 488,
        "zoroarkhisui": 571,
        "Ferrothorn": 598,
        "Hydreigon": 635,
        "Volcarona": 637,
        "Terrakion": 639,
        "Landorus": 645,
        "landorus": 645,
        "Greninja": 658,
        "aegislash": 681,
        "Primarina": 730,
        "Golisopod": 768,
        "mimikyu": 778,
        "TapuLele": 786,
        "Pheromosa": 795,
        "Celesteela": 797,
        "kartana": 798,
        "Rillaboom": 812,
        "Cinderace": 815,
        "Corviknight": 823,
        "Dragapult": 887,
        "Urshifu": 892,
        "Urshifu1": 892,
        "Glastrier": 896,
        "Ursaluna": 901,
        "UrsalunaBloodmoon": 901,
        "Basculegion": 902,
        "Meowscarada": 908,
        "Dondozo": 977,
        "Kingambit": 983,
        "FlutterMane": 987,
        "ChienPao": 1002,
        "TingLu": 1003,
        "ChiYu": 1004,
        "RoaringMoon": 1005,
        "Archaludon": 1018,
        "RagingBolt": 1021,
        "Staraptor": 398,
        "Kecleon": 352,
        "Gholdengo": 1000,
        "Meganium": 154,
        "FloetteEternal": 670,
        "Ditto": 132,
        "Grimmsnarl": 861,
        "Swampert": 260,
        "Pelipper": 279,
        "Torkoal": 324,
        "Abomasnow": 460,
        "Lilligant": 549,
        "Raichu": 26,
        "IronBundle": 991,
        "IronMoth": 994,
        "IronCrown": 1023,
        "Indeedee": 876,
        "Sinistcha": 1013,
        "Maushold": 925,
        "Regieleki": 894,
        "Skeledirge": 911,
        "Sandaconda": 844,
        "Arboliva": 930,
        "Sneasler": 903,
        "SamurottHisui": 503,
        "Alomomola": 594,
        "Sylveon": 700,
        "Arcanine": 59,
        "Incineroar": 727,
        "Excadrill": 530,
        "Magnezone": 462,
        "Toxapex": 748,
        "Blissey": 242,
        "Skarmory": 227,
        "Hariyama": 297,
        "Heracross": 214,
        "Azumarill": 184,
        "Krookodile": 553,
        "ThundurusTherian": 642,
        "TornadusTherian": 641,
        "TapuKoko": 785,
        "WalkingWake": 1009,
        "IronValiant": 1006,
        "Jolteon": 135,
        "Slowking": 199,
        "Infernape": 392,
        "Empoleon": 395,
        "Blastoise": 9,
        "Aggron": 306,
        "Kingdra": 230,
        "PorygonZ": 474,
        "Conkeldurr": 534,
        "Decidueye": 724,
        "Buzzwole": 794,
        "IronHands": 992,
        "Regice": 378,
        "Cobalion": 638,
        "Virizion": 640,
        "Nidoking": 34,
        "Garganacl": 934,
        "TapuBulu": 787,
        "TapuFini": 788,
        "Milotic": 350,
        "Sableye": 302,
        "Whimsicott": 547,
        "Zeraora": 807
};
      const sortedPokemonEntries = Object.entries(pokemonBaseData).sort(([keyA], [keyB]) =>
        pokemonDexOrder[keyA] - pokemonDexOrder[keyB]
      );
      for (const key of Object.keys(pokemonBaseData)) delete pokemonBaseData[key];
      for (const [key, data] of sortedPokemonEntries) pokemonBaseData[key] = data;
    }
    // ===== 能力ポイントカスタマイズ =====
    const customPokemonButton = document.getElementById('customize-pokemon-button');
    const customModal = document.getElementById('customize-modal');
    const customPokemonSelect = document.getElementById('custom-pokemon-select');
    const customStatsGrid = document.getElementById('custom-stats-grid');
    const customStatus = document.getElementById('customize-status');
    const customStatFields = [['hp','HP'],['atk','こうげき'],['def','ぼうぎょ'],['spa','とくこう'],['spd','とくぼう'],['spe','すばやさ']];
    // カスタマイズ適用前の基準データを保持し、相手側のチームにはプレイヤーの調整を混ぜない。
    const customOriginalPokemonBaseData = JSON.parse(JSON.stringify(pokemonBaseData));
    let customOverrides = {};
    // 能力ポイント制への移行：旧データ（能力ポイント・0〜252）は能力ポイントへ換算して読み込む。
    function legacyEvToStatPoint(v) { v = Number(v) || 0; return v <= 0 ? 0 : Math.min(32, Math.ceil(v / 8)); }
    function legacyEvsToStatPoints(saved) {
      const sp = {}; let total = 0;
      ['hp','atk','def','spa','spd','spe'].forEach(f => { sp[f] = legacyEvToStatPoint(saved[f]); total += sp[f]; });
      while (total > 66) { const k = Object.keys(sp).reduce((a, b) => sp[a] >= sp[b] ? a : b); sp[k]--; total--; }
      return sp;
    }
    // 技名の表記を公式表記にそろえたため、保存済みの旧表記も読み替える。
    const CUSTOM_MOVE_NAME_ALIASES = { 'きのこのほうし':'キノコのほうし', 'たねばくだん':'タネばくだん', 'やどりぎのたね':'やどりぎのタネ', 'ひけんちえなみ':'ひけん・ちえなみ', '\uFF11\uFF10まんボルト':'10まんボルト', '\uFF11\uFF10まんばりき':'10まんばりき' };
    function customRenameSavedMoves(moves) {
      return Array.isArray(moves) ? moves.map(m => (m && CUSTOM_MOVE_NAME_ALIASES[m.name]) ? { ...m, name: CUSTOM_MOVE_NAME_ALIASES[m.name] } : m) : moves;
    }
    try {
      const spRaw = safeStorage.getItem('pokemonSpOverrides');
      if (spRaw) {
        customOverrides = JSON.parse(spRaw) || {};
      } else {
        const legacy = JSON.parse(safeStorage.getItem('pokemonEvOverrides') || '{}') || {};
        Object.keys(legacy).forEach(key => {
          const v = legacy[key]; if (!v) return;
          customOverrides[key] = { ...v, ...legacyEvsToStatPoints(v) };
        });
      }
      Object.keys(customOverrides).forEach(key => { if (customOverrides[key]) customOverrides[key].moves = customRenameSavedMoves(customOverrides[key].moves); });
    } catch(e) {}
    function customApplyOverrides() {
      Object.keys(customOverrides).forEach(key => {
        const p=pokemonBaseData[key], saved=customOverrides[key]; if(!p||!saved)return;
        p.evs = p.evs || {hp:0,atk:0,def:0,spa:0,spd:0,spe:0};
        customStatFields.forEach(([field])=>{if(Number.isFinite(Number(saved[field])))p.evs[field]=Number(saved[field]);});
        if (typeof saved.nature === 'string' && Object.prototype.hasOwnProperty.call(natures, saved.nature)) p.nature = saved.nature;
        if (Array.isArray(saved.moves) && saved.moves.length === 4 && saved.moves.every(m=>m && typeof m.name==='string' && Number(m.pp)>0)) p.moves=saved.moves.map(customCloneMove);
      });
    }
    function customField(label,value,attrs) {
      const safe=String(value??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
      return `<label style="display:flex;flex-direction:column;gap:4px;font-size:.75rem;font-weight:bold;">${label}<input ${attrs} value="${safe}" style="width:100%;min-width:0;border:1px solid #777;border-radius:4px;padding:7px;box-sizing:border-box;font-weight:normal;"></label>`;
    }
    const customNatureSelect = document.getElementById('custom-nature-select');
    const customNatureEffect = document.getElementById('custom-nature-effect');
    const customMovesReference = document.getElementById('custom-moves-reference');
    const customMovesEditor = document.getElementById('custom-moves-editor');
    const customMovesSource = document.getElementById('custom-moves-source');
    const customApiRefreshButton = document.getElementById('custom-api-refresh-button');
    if (customApiRefreshButton) customApiRefreshButton.addEventListener('click', async () => {
      if (!window.confirm('保存済みのPokéAPI・使用率データを消去して、オンラインから再取得しますか？\n通信できない場合、保存済みデータは復元できません。')) return;
      customApiRefreshButton.disabled = true;
      customApiRefreshButton.textContent = 'データを消去しています…';
      try {
        pokeMemoryCache.clear();
        if ('indexedDB' in window) {
          const db = await pokeOpenCacheDb();
          await new Promise((resolve, reject) => {
            const tx = db.transaction(POKE_CACHE_STORE, 'readwrite');
            tx.objectStore(POKE_CACHE_STORE).clear();
            tx.oncomplete = resolve;
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error || new Error('IndexedDB clear aborted'));
          });
        }
        customLearnsetCache.clear();
        customMoveCache.clear();
        customUsageRows = null;
        customUsagePromise = null;
        const key = customPokemonSelect.value;
        const p = pokemonBaseData[key];
        if (key && p) await customRenderMoveEditor(key, p);
        customMovesSource.textContent = 'キャッシュを消去しました。オンラインで再取得します。';
      } catch (error) {
        customMovesSource.textContent = 'キャッシュの消去に失敗しました。ページを再読み込みして再試行してください。';
      } finally {
        customApiRefreshButton.disabled = false;
        customApiRefreshButton.textContent = '保存済みAPIデータを消去して再取得';
      }
    });
    let customMoveSelects = [];
    let customUsageRows = null;
    const customMoveCache = new Map();
    let customUsagePromise = null;
    const customLearnsetCache = new Map();
    // PokéAPI のスラッグはこのゲームの id と異なる場合があるため、別名テーブルと species 経由のフォールバックを用意
    const customPokeApiAlias = {
      'urshifu':'urshifu-single-strike','urshifu-rapidstrike':'urshifu-rapid-strike',
      'rillaboom':'rillaboom','cinderace':'cinderace','meowscarada':'meowscarada','kingambit':'kingambit',
      'roaringmoon':'roaring-moon','archaludon':'archaludon','ragingbolt':'raging-bolt',
      'landorus':'landorus-incarnate','thundurus':'thundurus-incarnate','tornadus':'tornadus-incarnate',
      'aegislash':'aegislash-shield','mimikyu':'mimikyu-disguised','basculegion':'basculegion-male',
      'fluttermane':'flutter-mane','chienpao':'chien-pao','chiyu':'chi-yu','tapulele':'tapu-lele',
      'tapukoko':'tapu-koko','tapubulu':'tapu-bulu','tapufini':'tapu-fini','tinglu':'ting-lu','wochien':'wo-chien',
      'greattusk':'great-tusk','irontreads':'iron-treads','ironbundle':'iron-bundle','ironvaliant':'iron-valiant',
      'ironhands':'iron-hands','ironmoth':'iron-moth','ironthorns':'iron-thorns','ironcrown':'iron-crown',
      'ironboulder':'iron-boulder','ironjugulis':'iron-jugulis','ironleaves':'iron-leaves','screamtail':'scream-tail',
      'brutebonnet':'brute-bonnet','sandyshocks':'sandy-shocks','slitherwing':'slither-wing',
      'walkingwake':'walking-wake','gougingfire':'gouging-fire'
    };
    function customPokeApiSlug(p,key){
      const raw=String(p?.id||key||'').toLowerCase().trim();
      return customPokeApiAlias[raw]||raw;
    }
    function customNormMoveSlug(v){return String(v||'').toLowerCase().trim().replace(/[_\s]+/g,'-');}
    function customSlugKey(v){return String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');}
    async function customLoadLearnset(p,key){
      const speciesId=customPokeApiSlug(p,key);
      if(!speciesId)return null;
      if(customLearnsetCache.has(speciesId))return customLearnsetCache.get(speciesId);
      const tryFetch=async(slug)=>{
        try { return await customFetchJson(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(slug)}/`); }
        catch(e) { return null; }
      };
      try{
        let data=await tryFetch(speciesId);
        if(!data){
          // species 経由で標準フォルムを探す（例: aegislash → aegislash-shield）
          const base=speciesId.split('-')[0];
          let sp=null;
          try { sp=await customFetchJson(`https://pokeapi.co/api/v2/pokemon-species/${encodeURIComponent(base)}/`); } catch(e) {}
          if(sp){
            const names=(sp.varieties||[]).map(v=>v.pokemon?.name).filter(Boolean);
            const hit=names.find(n=>customSlugKey(n)===customSlugKey(speciesId))||(sp.varieties||[]).find(v=>v.is_default)?.pokemon?.name;
            if(hit)data=await tryFetch(hit);
          }
        }
        if(!data){customLearnsetCache.set(speciesId,null);return null;}
        // このポケモンが（世代を問わず）覚えられる技の一覧
        const learned=new Set((data.moves||[]).map(entry=>customNormMoveSlug(entry.move?.name)));
        customLearnsetCache.set(speciesId,learned);return learned;
      }catch(e){customLearnsetCache.set(speciesId,null);return null;}
    }
    const customTypeNames = {normal:'ノーマル',fire:'ほのお',water:'みず',electric:'でんき',grass:'くさ',ice:'こおり',fighting:'かくとう',poison:'どく',ground:'じめん',flying:'ひこう',psychic:'エスパー',bug:'むし',rock:'いわ',ghost:'ゴースト',dragon:'ドラゴン',dark:'あく',steel:'はがね',fairy:'フェアリー'};
    function customCloneMove(move){return JSON.parse(JSON.stringify(move));}
    function customMoveId(name){return String(name||'').normalize('NFKC').toLowerCase().replace(/[\s_-]+/g,'').replace(/[^\p{L}\p{N}]/gu,'');}
    function customGetAllKnownMoves(){
      const map=new Map();
      Object.values(pokemonBaseData).forEach(p=>{(p.moves||[]).forEach(m=>{if(m&&m.name&&!map.has(m.name))map.set(m.name,customCloneMove(m));});});
      return map;
    }
    const customKnownMoveLibrary=customGetAllKnownMoves();
    // ============================================================
    // 使用率データ（ポケモンチャンピオンズ・シングル／GameWith掲載、集計日 8/31 シーズンM-5）
    //   キー = pokemonBaseData のキー。技は使用率の高い順（[技名, 使用率%]）。
    //   ここに追加するだけで、そのポケモンの技候補（現在の技と合わせて合計20技）になります（未登録のポケモンは従来のネット取得にフォールバック）。
    // ============================================================
    const CHAMPIONS_MOVE_USAGE = {
      garchomp: [['じしん',99.2],['ステルスロック',50.5],['スケイルショット',46.7],['つるぎのまい',31.6],['ドラゴンテール',30.2],['げきりん',30.1],['がんせきふうじ',29.2],['どくづき',16.0],['いわなだれ',13.8],['ほのおのキバ',10.7]]
    };
    // ゲーム内に無い技の定義（威力・命中・PP・タイプ・分類・追加効果はGameWith掲載のチャンピオンズ版データ）。
    // 使用率データに出てきた技がゲームに無い場合、ここから自動で追加されます。
    const CHAMPIONS_EXTRA_MOVES = {
      'スケイルショット':{name:'スケイルショット',power:25,pp: 32,type:'ドラゴン',category:'physical',accuracy:90},
      'ドラゴンテール':{name:'ドラゴンテール',power:60,pp: 16,type:'ドラゴン',category:'physical',accuracy:90,isContact:true},
      'がんせきふうじ':{name:'がんせきふうじ',power:60,pp: 24,type:'いわ',category:'physical',accuracy:95,secondary:{chance:100,effect:'stat',stat:'speed',stage:-1}},
      'いわなだれ':{name:'いわなだれ',power:75,pp: 16,type:'いわ',category:'physical',accuracy:90,secondary:{chance:30,effect:'flinch'}},
      'どくづき':{name:'どくづき',power:80,pp: 32,type:'どく',category:'physical',accuracy:100,isContact:true,secondary:{chance:30,effect:'status',status:'poison'}},
      'ストーンエッジ':{name:'ストーンエッジ',power:100,pp: 8,type:'いわ',category:'physical',accuracy:80,critPriority:1},
      'アイアンヘッド':{name:'アイアンヘッド',power:80,pp: 24,type:'はがね',category:'physical',accuracy:100,isContact:true,secondary:{chance:30,effect:'flinch'}},
      'ドラゴンクロー':{name:'ドラゴンクロー',power:80,pp: 24,type:'ドラゴン',category:'physical',accuracy:100,isContact:true},
      'かみくだく':{name:'かみくだく',power:80,pp: 24,type:'あく',category:'physical',accuracy:100,isContact:true,secondary:{chance:20,effect:'stat',stat:'defense',stage:-1}},
      'アクアブレイク':{name:'アクアブレイク',power:85,pp: 16,type:'みず',category:'physical',accuracy:100,isContact:true,secondary:{chance:20,effect:'stat',stat:'defense',stage:-1}},
      'パワージェム':{name:'パワージェム',power:80,pp: 32,type:'いわ',category:'special',accuracy:100},
      'りゅうせいぐん':{name:'りゅうせいぐん',power:130,pp: 8,type:'ドラゴン',category:'special',accuracy:90,secondary:{chance:100,effect:'stat',stat:'spAttack',stage:-2,self:true}},
      'かえんほうしゃ':{name:'かえんほうしゃ',power:90,pp: 24,type:'ほのお',category:'special',accuracy:100,secondary:{chance:10,effect:'status',status:'burn'}},
      'れいとうビーム':{name:'れいとうビーム',power: 90,pp: 16,type:'こおり',category:'special',accuracy: 100,secondary:{chance:10,effect:'status',status:'freeze'}},
      'ムーンフォース':{name:'ムーンフォース',power:95,pp: 24,type:'フェアリー',category:'special',accuracy:100,secondary:{chance:30,effect:'stat',stat:'spAttack',stage:-1}},
      'うたかたのアリア':{name:'うたかたのアリア',power:90,pp: 16,type:'みず',category:'special',accuracy:100},
      'ハイドロポンプ':{name:'ハイドロポンプ',power: 110,pp: 8,type:'みず',category:'special',accuracy: 80}
      ,'かみなり':{name:'かみなり',power:110,pp: 16,type:'でんき',category:'special',accuracy:70,secondary:{chance:30,effect:'status',status:'paralyze'}}
      ,'かみなりのキバ':{name:'かみなりのキバ',power:65,pp: 24,type:'でんき',category:'physical',accuracy:95,isContact:true,secondary:[{chance:10,effect:'status',status:'paralyze'},{chance:10,effect:'flinch'}]}
      ,'かみなりパンチ':{name:'かみなりパンチ',power:75,pp: 24,type:'でんき',category:'physical',accuracy:100,isContact:true,secondary:{chance:10,effect:'status',status:'paralyze'}}
      ,'こうごうせい':{name:'こうごうせい',pp: 8,type:'くさ',category:'status',accuracy:101,apiTarget:'user',apiMetaCategory:'heal'}
      ,'こおりのつぶて':{name:'こおりのつぶて',power:40,pp: 48,type:'こおり',category:'physical',accuracy:100,priority:1}
      ,'じだんだ':{name:'じだんだ',power:75,pp: 16,type:'じめん',category:'physical',accuracy:100,isContact:true}
      ,'だいもんじ':{name:'だいもんじ',power:110,pp: 8,type:'ほのお',category:'special',accuracy:85,secondary:{chance:10,effect:'status',status:'burn'}}
      ,'ねっとう':{name:'ねっとう',power:80,pp: 24,type:'みず',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'burn'}}
      ,'ねむりごな':{name:'ねむりごな',pp: 24,type:'くさ',category:'status',accuracy:75,apiTarget:'selected-pokemon',apiAilment:'sleep',apiEffectChance:100}
      ,'はたきおとす':{name:'はたきおとす',power:65,pp: 32,type:'あく',category:'physical',accuracy:100,isContact:true}
      ,'ばかぢから':{name:'ばかぢから',power:120,pp: 8,type:'かくとう',category:'physical',accuracy:100,isContact:true,secondary:[{chance:100,effect:'stat',stat:'attack',stage:-1,self:true},{chance:100,effect:'stat',stat:'defense',stage:-1,self:true}]}
      ,'ふぶき':{name:'ふぶき',power:110,pp: 8,type:'こおり',category:'special',accuracy:70,secondary:{chance:10,effect:'status',status:'freeze'}}
      ,'ほうでん':{name:'ほうでん',power:80,pp: 24,type:'でんき',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'paralyze'}}
      ,'むしのさざめき':{name:'むしのさざめき',power:90,pp: 16,type:'むし',category:'special',accuracy:100,secondary:{chance:10,effect:'stat',stat:'spDefense',stage:-1}}
      ,'アクロバット':{name:'アクロバット',power:55,pp: 24,type:'ひこう',category:'physical',accuracy:100,isContact:true}
      ,'イカサマ':{name:'イカサマ',power:95,pp: 24,type:'あく',category:'physical',accuracy:100,isContact:true}
      ,'エナジーボール':{name:'エナジーボール',power:90,pp: 16,type:'くさ',category:'special',accuracy:100,secondary:{chance:10,effect:'stat',stat:'spDefense',stage:-1}}
      ,'コメットパンチ':{name:'コメットパンチ',power:90,pp: 16,type:'はがね',category:'physical',accuracy:90,isContact:true,secondary:{chance:20,effect:'stat',stat:'attack',stage:1,self:true}}
      ,'ゴーストダイブ':{name:'ゴーストダイブ',power:90,pp: 16,type:'ゴースト',category:'physical',accuracy:100,isContact:true}
      ,'サイコノイズ':{name:'サイコノイズ',power:75,pp: 16,type:'エスパー',category:'special',accuracy:100}
      ,'シザークロス':{name:'シザークロス',power:80,pp: 24,type:'むし',category:'physical',accuracy:100,isContact:true}
      ,'ドラゴンダイブ':{name:'ドラゴンダイブ',power:100,pp: 16,type:'ドラゴン',category:'physical',accuracy:75,isContact:true,secondary:{chance:20,effect:'flinch'}}
      ,'ドリルくちばし':{name:'ドリルくちばし',power:80,pp: 32,type:'ひこう',category:'physical',accuracy:100,isContact:true}
      ,'パワーウィップ':{name:'パワーウィップ',power:120,pp: 16,type:'くさ',category:'physical',accuracy:85,isContact:true}
      ,'ブレイズキック':{name:'ブレイズキック',power:85,pp: 16,type:'ほのお',category:'physical',accuracy:90,isContact:true,critPriority:1,secondary:{chance:10,effect:'status',status:'burn'}}
      ,'マジカルフレイム':{name:'マジカルフレイム',power:75,pp: 16,type:'ほのお',category:'special',accuracy:100,secondary:{chance:100,effect:'stat',stat:'spAttack',stage:-1}}
      ,'つばめがえし':{name:'つばめがえし',power:60,pp: 32,type:'ひこう',category:'physical',accuracy:101,isContact:true}
      ,'でんこうせっか':{name:'でんこうせっか',power:40,pp: 48,type:'ノーマル',category:'physical',accuracy:100,priority:1,isContact:true}
      ,'アイアンテール':{name:'アイアンテール',power:100,pp: 24,type:'はがね',category:'physical',accuracy:75,isContact:true,secondary:{chance:30,effect:'stat',stat:'defense',stage:-1}}
      ,'アクアテール':{name:'アクアテール',power:90,pp: 16,type:'みず',category:'physical',accuracy:90,isContact:true}
      ,'エアカッター':{name:'エアカッター',power:60,pp: 40,type:'ひこう',category:'special',accuracy:95,critPriority:1}
      ,'グロウパンチ':{name:'グロウパンチ',power:50,pp: 32,type:'かくとう',category:'physical',accuracy:100,isContact:true,secondary:{chance:100,effect:'stat',stat:'attack',stage:1,self:true}}
      ,'サイコショック':{name:'サイコショック',power:80,pp: 16,type:'エスパー',category:'special',accuracy:100}
      ,'シグナルビーム':{name:'シグナルビーム',power:75,pp: 24,type:'むし',category:'special',accuracy:100,secondary:{chance:10,effect:'confuse'}}
      ,'シードボム':{name:'シードボム',power:80,pp: 24,type:'くさ',category:'physical',accuracy:100}
      ,'スカイアッパー':{name:'スカイアッパー',power:85,pp: 24,type:'かくとう',category:'physical',accuracy:90,isContact:true}
      ,'ナイトバースト':{name:'ナイトバースト',power:85,pp: 16,type:'あく',category:'special',accuracy:95,secondary:{chance:40,effect:'stat',stat:'spDefense',stage:-1}}
      ,'ドラムアタック':{name:'ドラムアタック',power:80,pp: 16,type:'くさ',category:'physical',accuracy:100,secondary:{chance:100,effect:'stat',stat:'speed',stage:-1}}
      ,'ドリルライナー':{name:'ドリルライナー',power:80,pp: 16,type:'じめん',category:'physical',accuracy:95,isContact:true,critPriority:1}
      ,'ブレイブバード':{name:'ブレイブバード',power:120,pp: 24,type:'ひこう',category:'physical',accuracy:100,isContact:true}
      ,'ベノムショック':{name:'ベノムショック',power:65,pp: 16,type:'どく',category:'special',accuracy:100}
      ,'ぼうふう':{name:'ぼうふう',power:110,pp: 16,type:'ひこう',category:'special',accuracy:70,secondary:{chance:30,effect:'confuse'}}
      ,'じならし':{name:'じならし',power:60,pp: 32,type:'じめん',category:'physical',accuracy:100,secondary:{chance:100,effect:'stat',stat:'speed',stage:-1}}
      ,'たたりめ':{name:'たたりめ',power:65,pp: 16,type:'ゴースト',category:'special',accuracy:100}
      ,'しおづけ':{name:'しおづけ',power:40,pp: 24,type:'いわ',category:'physical',accuracy:100}
      ,'ウッドホーン':{name:'ウッドホーン',power:75,pp: 16,type:'くさ',category:'physical',accuracy:100,isContact:true}
      ,'プラズマフィスト':{name:'プラズマフィスト',power:100,pp: 24,type:'でんき',category:'physical',accuracy:100,isContact:true}
      ,'フレアソング':{name:'フレアソング',power:80,pp: 16,type:'ほのお',category:'special',accuracy:100,isSound:true,self:{stats:[{stat:'spAttack',stage:1}]}}
      ,'がむしゃら':{name:'がむしゃら',pp: 8,type:'ノーマル',category:'physical',accuracy:100,isContact:true}
      ,'ミラーコート':{name:'ミラーコート',pp: 32,type:'エスパー',category:'special',accuracy:100,priority:-5}
      ,'フェイタルクロー':{name:'フェイタルクロー',power:80,pp: 24,type:'どく',category:'physical',accuracy:100,isContact:true,secondary:{chance:50,effect:'direClaw'}}
      ,'ひけん・ちえなみ':{name:'ひけん・ちえなみ',power:65,pp: 24,type:'あく',category:'physical',accuracy:90,isContact:true,isSlicing:true}
      ,'アクアカッター':{name:'アクアカッター',power:70,pp: 32,type:'みず',category:'physical',accuracy:100,critPriority:1,isSlicing:true}
      ,'ねがいごと':{name:'ねがいごと',pp: 16,type:'ノーマル',category:'status',accuracy:101}
      ,'つじぎり':{name:'つじぎり',power:70,pp: 24,type:'あく',category:'physical',accuracy:100,isContact:true,critPriority:1}
      ,'ヘドロこうげき':{name:'ヘドロこうげき',power:65,pp: 32,type:'どく',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'poison'}}
      ,'からてチョップ':{name:'からてチョップ',power:50,pp: 40,type:'かくとう',category:'physical',accuracy:100,isContact:true,critPriority:1}
      ,'ドレインパンチ':{name:'ドレインパンチ',power:75,pp: 16,type:'かくとう',category:'physical',accuracy:100,isContact:true}
      ,'ブラストバーン':{name:'ブラストバーン',power:150,pp: 8,type:'ほのお',category:'special',accuracy:90,self:{stats:[{effect:'stat',stat:'spAttack',stage:-3}]}}
      ,'でんげきは':{name:'でんげきは',power:60,pp: 32,type:'でんき',category:'special',accuracy:101}
      ,'ねっさのだいち':{name:'ねっさのだいち',power:70,pp: 16,type:'じめん',category:'special',accuracy:100,secondary:{chance:30,effect:'status',status:'burn'}}
      ,'バークアウト':{name:'バークアウト',power:55,pp: 24,type:'あく',category:'special',accuracy:95,secondary:{chance:100,effect:'stat',stat:'spAttack',stage:-1}}
      ,'シャドーパンチ':{name:'シャドーパンチ',power:60,pp: 32,type:'ゴースト',category:'physical',accuracy:101,isContact:true}
      ,'こごえるかぜ':{name:'こごえるかぜ',power:55,pp: 24,type:'こおり',category:'special',accuracy:95,secondary:{chance:100,effect:'stat',stat:'speed',stage:-1}}
      ,'みずのはどう':{name:'みずのはどう',power:60,pp: 32,type:'みず',category:'special',accuracy:100,secondary:{chance:20,effect:'confuse'}}
      ,'ドわすれ':{name:'ドわすれ',pp: 32,type:'エスパー',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'special-defense',change:2}]}
      ,'ボディパージ':{name:'ボディパージ',pp: 24,type:'はがね',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'speed',change:2}]}
      ,'エレキネット':{name:'エレキネット',power:55,pp: 24,type:'でんき',category:'special',accuracy:95,secondary:{chance:100,effect:'stat',stat:'speed',stage:-1}}
      ,'ドレインキッス':{name:'ドレインキッス',power:50,pp: 16,type:'フェアリー',category:'special',accuracy:100, isContact: true }
      ,'ビルドアップ':{name:'ビルドアップ',pp: 32,type:'かくとう',category:'status',accuracy:101}
      ,'コスモパワー':{name:'コスモパワー',pp: 32,type:'エスパー',category:'status',accuracy:101}
      ,'からをやぶる':{name:'からをやぶる',pp: 16,type:'ノーマル',category:'status',accuracy:101}
      ,'ほたるび':{name:'ほたるび',pp: 32,type:'むし',category:'status',accuracy:101}
      ,'きんぞくおん':{name:'きんぞくおん',pp: 64,type:'はがね',category:'status',accuracy:85}
      ,'フェザーダンス':{name:'フェザーダンス',pp: 24,type:'ひこう',category:'status',accuracy:100}
      ,'しょうりのまい':{name:'しょうりのまい',pp: 16,type:'かくとう',category:'status',accuracy:101}
      ,'コットンガード':{name:'コットンガード',pp: 16,type:'くさ',category:'status',accuracy:101}
      ,'さいみんじゅつ':{name:'さいみんじゅつ',pp: 32,type:'エスパー',category:'status',accuracy:60}
      ,'へびにらみ':{name:'へびにらみ',pp: 48,type:'ノーマル',category:'status',accuracy:100}
      ,'ロックカット':{name:'ロックカット',pp: 32,type:'いわ',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'speed',change:2}]}
      ,'かたくなる':{name:'かたくなる',pp: 48,type:'ノーマル',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'defense',change:1}]}
      ,'つめとぎ':{name:'つめとぎ',pp: 24,type:'あく',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'attack',change:1},{stat:'accuracy',change:1}]}
      ,'なきごえ':{name:'なきごえ',pp: 64,type:'ノーマル',category:'status',accuracy:100,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'attack',change:-1}]}
      ,'いやなおと':{name:'いやなおと',pp: 64,type:'ノーマル',category:'status',accuracy:85,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'defense',change:-2}]}
      ,'こわいかお':{name:'こわいかお',pp: 16,type:'ノーマル',category:'status',accuracy:100,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'speed',change:-2}]}
      ,'あまえる':{name:'あまえる',pp: 32,type:'フェアリー',category:'status',accuracy:100,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'attack',change:-2}]}
      ,'しびれごな':{name:'しびれごな',pp: 48,type:'くさ',category:'status',accuracy:75,apiTarget:'selected-pokemon',apiAilment:'paralysis',apiEffectChance:100}
      ,'タマゴうみ':{name:'タマゴうみ',pp: 8,type:'ノーマル',category:'status',accuracy:101,apiTarget:'user',apiMetaCategory:'heal'}
      ,'すなあつめ':{name:'すなあつめ',pp: 8,type:'じめん',category:'status',accuracy:101,apiTarget:'user',apiMetaCategory:'heal'}
      ,'ひやみず':{name:'ひやみず',power:50,pp: 32,type:'みず',category:'special',accuracy:100,secondary:{chance:100,effect:'stat',stat:'attack',stage:-1}}
      ,'ねっさのあらし':{name:'ねっさのあらし',power:100,pp: 16,type:'じめん',category:'special',accuracy:80,secondary:{chance:20,effect:'status',status:'burn'}}
      ,'にらみつける':{name:'にらみつける',pp: 48,type:'ノーマル',category:'status',accuracy:100,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'defense',change:-1}]}
      ,'うそなき':{name:'うそなき',pp: 32,type:'あく',category:'status',accuracy:100,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'special-defense',change:-2}]}
      ,'なかよくする':{name:'なかよくする',pp: 32,type:'フェアリー',category:'status',accuracy:101,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'attack',change:-1}]}
      ,'かげぶんしん':{name:'かげぶんしん',pp: 24,type:'ノーマル',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'evasion',change:1}]}
      ,'あやしいひかり':{name:'あやしいひかり',pp: 16,type:'ゴースト',category:'status',accuracy:100}
      ,'いばる':{name:'いばる',pp: 24,type:'ノーマル',category:'status',accuracy:85}
      ,'ひかりのかべ':{name:'ひかりのかべ',pp: 48,type:'エスパー',category:'status',accuracy:101}
      ,'リフレクター':{name:'リフレクター',pp: 32,type:'エスパー',category:'status',accuracy:101}
      ,'どくのこな':{name:'どくのこな',pp: 56,type:'どく',category:'status',accuracy:75,apiTarget:'selected-pokemon',apiAilment:'poison',apiEffectChance:100}
      ,'どくガス':{name:'どくガス',pp: 64,type:'どく',category:'status',accuracy:90,apiTarget:'selected-pokemon',apiAilment:'poison',apiEffectChance:100}
      ,'くさぶえ':{name:'くさぶえ',pp: 24,type:'くさ',category:'status',accuracy:55,apiTarget:'selected-pokemon',apiAilment:'sleep',apiEffectChance:100}
      ,'うたう':{name:'うたう',pp: 24,type:'ノーマル',category:'status',accuracy:55,apiTarget:'selected-pokemon',apiAilment:'sleep',apiEffectChance:100}
      ,'ダークホール':{name:'ダークホール',pp: 16,type:'あく',category:'status',accuracy:50,apiTarget:'selected-pokemon',apiAilment:'sleep',apiEffectChance:100}
      ,'とぐろをまく':{name:'とぐろをまく',pp: 32,type:'どく',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'attack',change:1},{stat:'defense',change:1},{stat:'accuracy',change:1}]}
      ,'ふるいたてる':{name:'ふるいたてる',pp: 48,type:'ノーマル',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'attack',change:1},{stat:'special-attack',change:1}]}
      ,'ギアチェンジ':{name:'ギアチェンジ',pp: 16,type:'はがね',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'attack',change:1},{stat:'speed',change:2}]}
      ,'ちいさくなる':{name:'ちいさくなる',pp: 16,type:'ノーマル',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'evasion',change:2}]}
      ,'まるくなる':{name:'まるくなる',pp: 64,type:'ノーマル',category:'status',accuracy:101,apiTarget:'user',apiStatChanges:[{stat:'defense',change:1}]}
      ,'あまいかおり':{name:'あまいかおり',pp: 32,type:'ノーマル',category:'status',accuracy:100,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'evasion',change:-2}]}
      ,'すなかけ':{name:'すなかけ',pp: 24,type:'じめん',category:'status',accuracy:100,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'accuracy',change:-1}]}
      ,'くすぐる':{name:'くすぐる',pp: 32,type:'ノーマル',category:'status',accuracy:100,apiTarget:'selected-pokemon',apiStatChanges:[{stat:'attack',change:-1},{stat:'defense',change:-1}]}
      ,'いあいぎり':{name:'いあいぎり', isContact: true,power:50,pp: 48,type:'ノーマル',category:'physical',accuracy:95}
      ,'くさのちかい':{name:'くさのちかい',power:80,pp: 16,type:'くさ',category:'special',accuracy:100}
      ,'げんしのちから':{name:'げんしのちから',power:60,pp: 8,type:'いわ',category:'special',accuracy:100}
      ,'こおりのいぶき':{name:'こおりのいぶき',power:60,pp: 16,type:'こおり',category:'special',accuracy:90,critPriority:1}
      ,'こなゆき':{name:'こなゆき',power:40,pp: 40,type:'こおり',category:'special',accuracy:100,secondary:{chance:10,effect:'status',status:'freeze'}}
      ,'じんつうりき':{name:'じんつうりき',power:80,pp: 32,type:'エスパー',category:'special',accuracy:100,secondary:{chance:10,effect:'flinch'}}
      ,'てっていこうせん':{name:'てっていこうせん',power:140,pp: 8,type:'はがね',category:'special',accuracy:95}
      ,'でんじほう':{name:'でんじほう',power:120,pp: 8,type:'でんき',category:'special',accuracy:50,secondary:{chance:100,effect:'status',status:'paralyze'}}
      ,'どろかけ':{name:'どろかけ',power:20,pp: 16,type:'じめん',category:'special',accuracy:100,secondary:{chance:100,effect:'stat',stat:'accuracy',stage:-1}}
      ,'なみのり':{name:'なみのり',power:90,pp: 24,type:'みず',category:'special',accuracy:100}
      ,'はいよるいちげき':{name:'はいよるいちげき', isContact: true,power:70,pp: 16,type:'むし',category:'physical',accuracy:90,secondary:{chance:100,effect:'stat',stat:'spAttack',stage:-1}}
      ,'はっぱカッター':{name:'はっぱカッター',power:55,pp: 40,type:'くさ',category:'physical',accuracy:95,critPriority:1}
      ,'ふみつけ':{name:'ふみつけ', isContact: true,power:65,pp: 32,type:'ノーマル',category:'physical',accuracy:100,secondary:{chance:30,effect:'flinch'}}
      ,'みずのちかい':{name:'みずのちかい',power:80,pp: 16,type:'みず',category:'special',accuracy:100}
      ,'みねうち':{name:'みねうち', isContact: true,power:40,pp: 64,type:'ノーマル',category:'physical',accuracy:100}
      ,'むしくい':{name:'むしくい', isContact: true,power:60,pp: 32,type:'むし',category:'physical',accuracy:100}
      ,'れんごく':{name:'れんごく',power:100,pp: 8,type:'ほのお',category:'special',accuracy:50,secondary:{chance:100,effect:'status',status:'burn'}}
      ,'アシストパワー':{name:'アシストパワー',power:20,pp: 16,type:'エスパー',category:'special',accuracy:100}
      ,'サイコカッター':{name:'サイコカッター',power:70,pp: 32,type:'エスパー',category:'physical',accuracy:100,critPriority:1}
      ,'スピードスター':{name:'スピードスター',power:60,pp: 32,type:'ノーマル',category:'special',accuracy:101}
      ,'マジカルリーフ':{name:'マジカルリーフ',power:60,pp: 32,type:'くさ',category:'special',accuracy:101}
      ,'マッドショット':{name:'マッドショット',power:55,pp: 24,type:'じめん',category:'special',accuracy:95,secondary:{chance:100,effect:'stat',stat:'speed',stage:-1}}
      ,'リーフストーム':{name:'リーフストーム',power:130,pp: 8,type:'くさ',category:'special',accuracy:90,secondary:{chance:100,effect:'stat',stat:'spAttack',stage:-2}}
      ,'ローキック':{name:'ローキック', isContact: true,power:65,pp: 32,type:'かくとう',category:'physical',accuracy:100,secondary:{chance:100,effect:'stat',stat:'speed',stage:-1}}
      ,'10まんボルト':{name:'10まんボルト',power:90,pp: 24,type:'でんき',category:'special',accuracy:100,secondary:{chance:10,effect:'status',status:'paralyze'}}
    };
    // 仮データ：使用率の実測値ではなく、一般的によく使われる定番技（ガブリアス以外）。GameWithなどの実データが手に入ったら CHAMPIONS_MOVE_USAGE に [技名,使用率] で追加すると置き換わります。
    const CHAMPIONS_PROVISIONAL_MOVES = {
 "Venusaur": "エナジーボール,ヘドロウェーブ,ベノムショック,リーフストーム,くさのちかい,マジカルリーフ,まもる,みがわり,ひかりのかべ,どくどく,どくのこな,あまいかおり,こうごうせい,やどりぎのタネ,ねむりごな,ねむる",
 "charizard": "かえんほうしゃ,エアスラッシュ,オーバーヒート,だいもんじ,ねっぷう,ブラストバーン,ぼうふう,エアカッター,まもる,みがわり,おにび,はねやすめ,ねむる,なきごえ,こわいかお,ねごと",
 "Ninetales": "ふぶき,マジカルシャイン,こごえるかぜ,フリーズドライ,ドレインキッス,あくのはどう,サイコショック,たたりめ,めいそう,まもる,みがわり,あやしいひかり,さいみんじゅつ,ねむる,あまえる,ねごと",
 "slowbro": "ヘドロばくだん,ヘドロウェーブ,シャドーボール,ハイドロポンプ,ふぶき,サイコショック,まもる,みがわり,ひかりのかべ,どくどく,でんじは,あくび,なまける,ねむる,てっぺき,ドわすれ",
 "gengar": "ヘドロばくだん,きあいだま,10まんボルト,サイコキネシス,エナジーボール,ベノムショック,わるだくみ,まもる,みがわり,どくどく,おにび,でんじは,あやしいひかり,さいみんじゅつ,ねむる,こわいかお",
 "Kangaskhan": "すてみタックル,れいとうパンチ,からげんき,ギガインパクト,かみなりパンチ,いわなだれ,のしかかり,げきりん,アイアンテール,かみくだく,かわらわり,ドレインパンチ,まもる,みがわり,ねむる,ねごと",
 "Starmie": "ハイドロポンプ,サイコキネシス,れいとうビーム,10まんボルト,ねっとう,サイコショック,まもる,みがわり,ひかりのかべ,リフレクター,でんじは,あやしいひかり,ちいさくなる,じこさいせい,ねむる,コスモパワー",
 "Gyarados": "じしん,こおりのキバ,ストーンエッジ,アクアテール,ギガインパクト,すてみタックル,パワーウィップ,アイアンテール,ドラゴンダイブ,まもる,みがわり,でんじは,いばる,ねむる,こわいかお,ねごと",
 "snorlax": "じしん,からげんき,れいとうパンチ,ほのおのパンチ,ギガインパクト,かみなりパンチ,ばかぢから,ヘビーボンバー,すてみタックル,まもる,みがわり,まるくなる,ねむる,いやなおと,あまえる,ねごと",
 "zapdos": "ボルトチェンジ,ほうでん,かみなり,ぼうふう,エアカッター,でんじほう,10まんボルト,げんしのちから,まもる,みがわり,ひかりのかべ,でんじは,はねやすめ,ねむる,きんぞくおん,ねごと",
 "dragonite": "ドラゴンクロー,ほのおのパンチ,かみなりパンチ,ドラゴンテール,ばかぢから,ストーンエッジ,ギガインパクト,りゅうのまい,まもる,みがわり,ひかりのかべ,でんじは,はねやすめ,ねむる,こわいかお,ねごと",
 "Umbreon": "シャドーボール,バークアウト,サイコキネシス,ハイパーボイス,スピードスター,どろかけ,アシストパワー,イカサマ,かみくだく,みがわり,ひかりのかべ,リフレクター,でんじは,あくび,あやしいひかり,いばる",
 "scizor": "アイアンヘッド,シザークロス,はたきおとす,ギガインパクト,つばめがえし,でんこうせっか,アクロバット,まもる,みがわり,ひかりのかべ,はねやすめ,ねむる,てっぺき,こわいかお,のろい,ねごと",
 "Porygon2": "れいとうビーム,サイコキネシス,シャドーボール,ふぶき,かみなり,ほうでん,サイコショック,こごえるかぜ,エレキネット,スピードスター,でんじほう,まもる,みがわり,まるくなる,ねむる,ねごと",
 "Entei": "フレアドライブ,しんそく,ほのおのキバ,ギガインパクト,すてみタックル,のしかかり,かみくだく,じだんだ,からげんき,まもる,みがわり,おにび,いばる,ねむる,こわいかお,ねごと",
 "Tyranitar": "じしん,いわなだれ,アイアンヘッド,かみなりパンチ,ばかぢから,はたきおとす,りゅうのまい,まもる,みがわり,ステルスロック,でんじは,いばる,ねむる,てっぺき,いやなおと,こわいかお",
 "Blaziken": "とんぼがえり,ブレイズキック,ストーンエッジ,かみなりパンチ,ばかぢから,ギガインパクト,つばめがえし,つるぎのまい,みがわり,おにび,すなかけ,ねむる,なきごえ,フェザーダンス,のろい,ねごと",
 "Breloom": "ストーンエッジ,かみなりパンチ,ドレインパンチ,かわらわり,ギガインパクト,のしかかり,しねんのずつき,つるぎのまい,まもる,みがわり,どくどく,どくのこな,やどりぎのタネ,しびれごな,ねむる,あまえる",
 "Mawile": "れいとうパンチ,かみなりパンチ,かみくだく,ギガインパクト,ストーンエッジ,からげんき,すてみタックル,まもる,みがわり,ステルスロック,いばる,あまいかおり,くすぐる,ねむる,てっぺき,ねごと",
 "Sharpedo": "アクアジェット,どくづき,ギガインパクト,たきのぼり,つじぎり,クイックターン,すてみタックル,インファイト,じしん,しねんのずつき,みがわり,いばる,ねむる,いやなおと,こわいかお,ねごと",
 "Glalie": "ふぶき,れいとうビーム,シャドーボール,こごえるかぜ,あくのはどう,たたりめ,みずのはどう,こおりのいぶき,ひやみず,こなゆき,つららおとし,アイススピナー,ひかりのかべ,ねむる,こわいかお,ねごと",
 "Salamence": "げきりん,ドラゴンクロー,かみくだく,ドラゴンテール,ストーンエッジ,ほのおのキバ,かみなりのキバ,ギガインパクト,つばめがえし,のしかかり,まもる,みがわり,ねむる,てっぺき,こわいかお,ねごと",
 "metagross": "コメットパンチ,アイアンヘッド,かみなりパンチ,ギガインパクト,ストーンエッジ,ジャイロボール,まもる,みがわり,ステルスロック,ひかりのかべ,リフレクター,いばる,ねむる,てっぺき,コスモパワー,こわいかお",
 "Latias": "りゅうせいぐん,サイコキネシス,れいとうビーム,10まんボルト,シャドーボール,りゅうのはどう,サイコショック,かみなり,まもる,みがわり,ひかりのかべ,リフレクター,でんじは,ねむる,あまえる,ねごと",
 "Latios": "サイコキネシス,はどうだん,シャドーボール,りゅうのはどう,サイコショック,かみなり,エナジーボール,めいそう,まもる,みがわり,ひかりのかべ,リフレクター,でんじは,じこさいせい,ねむる,ねごと",
 "Bastiodon": "ボディプレス,じしん,アイアンヘッド,ストーンエッジ,いわなだれ,のしかかり,アイアンテール,ヘビーボンバー,がんせきふうじ,まもる,みがわり,ステルスロック,リフレクター,いばる,てっぺき,いやなおと",
 "Lucario": "きあいだま,サイコキネシス,あくのはどう,シャドーボール,みずのはどう,てっていこうせん,スピードスター,つるぎのまい,まもる,みがわり,ねむる,てっぺき,いやなおと,こわいかお,きんぞくおん,ねごと",
 "Hippowdon": "ストーンエッジ,かみくだく,こおりのキバ,ほのおのキバ,かみなりのキバ,いわなだれ,アイアンヘッド,じならし,がんせきふうじ,ギガインパクト,まもる,みがわり,すなかけ,ねむる,のろい,ねごと",
 "togekiss": "だいもんじ,サイコキネシス,シャドーボール,ねっぷう,ムーンフォース,エアカッター,ドレインキッス,わるだくみ,めいそう,まもる,みがわり,ひかりのかべ,リフレクター,あくび,いばる,はねやすめ",
 "Rotom": "10まんボルト,シャドーボール,ほうでん,かみなり,たたりめ,でんげきは,エレキネット,わるだくみ,まもる,みがわり,ひかりのかべ,リフレクター,でんじは,あやしいひかり,ねむる,ねごと",
 "rotom2": "10まんボルト,シャドーボール,ほうでん,かみなり,たたりめ,でんげきは,エレキネット,ハイパーボイス,わるだくみ,まもる,みがわり,ひかりのかべ,リフレクター,あやしいひかり,ねむる,ねごと",
 "Heatran": "ラスターカノン,だいちのちから,オーバーヒート,だいもんじ,かえんほうしゃ,あくのはどう,ねっぷう,ねっさのだいち,りゅうのはどう,みがわり,ステルスロック,ねむる,てっぺき,こわいかお,きんぞくおん,ねごと",
 "Cresselia": "サイコキネシス,れいとうビーム,シャドーボール,サイコショック,エナジーボール,かみなり,10まんボルト,パワージェム,マジカルシャイン,まもる,みがわり,ひかりのかべ,リフレクター,でんじは,あやしいひかり,ねむる",
 "zoroarkhisui": "シャドーボール,かえんほうしゃ,ヘドロばくだん,あくのはどう,バークアウト,たたりめ,わるだくみ,めいそう,まもる,みがわり,おにび,あやしいひかり,ねむる,こわいかお,のろい,ねごと",
 "Ferrothorn": "パワーウィップ,ボディプレス,アイアンヘッド,ギガインパクト,ヘビーボンバー,タネばくだん,どくづき,からげんき,シャドークロー,つるぎのまい,みがわり,ステルスロック,でんじは,ねむる,てっぺき,かたくなる",
 "Hydreigon": "だいもんじ,ラスターカノン,りゅうのはどう,バークアウト,きあいだま,ハイドロポンプ,わるだくみ,まもる,みがわり,ステルスロック,リフレクター,でんじは,ねむる,いやなおと,こわいかお,ねごと",
 "Volcarona": "むしのさざめき,ねっぷう,だいもんじ,オーバーヒート,かえんほうしゃ,サイコキネシス,ぼうふう,エアスラッシュ,めいそう,まもる,みがわり,ひかりのかべ,おにび,ねむる,ドわすれ,いやなおと",
 "Landorus": "きあいだま,ヘドロばくだん,ねっさのだいち,ねっさのあらし,マッドショット,じんつうりき,どろかけ,じしん,じだんだ,つるぎのまい,まもる,みがわり,ステルスロック,ねむる,こわいかお,ねごと",
 "landorus": "ストーンエッジ,いわなだれ,じだんだ,ギガインパクト,がんせきふうじ,のしかかり,じならし,じわれ,げきりん,かみくだく,かわらわり,まもる,みがわり,ねむる,こわいかお,ねごと",
 "Greninja": "ハイドロポンプ,みずのはどう,ふぶき,こごえるかぜ,なみのり,みずのちかい,じんつうりき,スピードスター,マッドショット,ひやみず,つるぎのまい,まもる,みがわり,ねむる,なきごえ,ねごと",
 "aegislash": "せいなるつるぎ,シャドークロー,ギガインパクト,つじぎり,ジャイロボール,つばめがえし,ポルターガイスト,つるぎのまい,まもる,みがわり,リフレクター,ねむる,てっぺき,いやなおと,きんぞくおん,ねごと",
 "Primarina": "ハイパーボイス,れいとうビーム,サイコノイズ,ハイドロポンプ,エナジーボール,ふぶき,めいそう,まもる,みがわり,ひかりのかべ,リフレクター,うたう,ねむる,ドわすれ,なきごえ,あまえる",
 "mimikyu": "ゴーストダイブ,ウッドハンマー,ドレインパンチ,つじぎり,ギガインパクト,シザークロス,からげんき,まもる,みがわり,ひかりのかべ,おにび,でんじは,あやしいひかり,ねむる,いやなおと,あまえる",
 "TapuLele": "シャドーボール,きあいだま,エナジーボール,マジカルシャイン,サイコショック,10まんボルト,ドレインキッス,まもる,みがわり,ひかりのかべ,リフレクター,あまいかおり,くすぐる,ねむる,てっぺき,あまえる",
 "Pheromosa": "とびひざげり,どくづき,とんぼがえり,かわらわり,げきりん,イカサマ,ドリルライナー,からげんき,はいよるいちげき,ローキック,むしくい,ふみつけ,まもる,みがわり,ねむる,ねごと",
 "Celesteela": "アイアンヘッド,いわなだれ,ギガインパクト,アクロバット,ジャイロボール,スマートホーン,すてみタックル,ばかぢから,じしん,ストーンエッジ,ねむる,てっぺき,ボディパージ,かたくなる,きんぞくおん,ねごと",
 "kartana": "せいなるつるぎ,シザークロス,つばめがえし,つじぎり,かわらわり,はっぱカッター,サイコカッター,いあいぎり,みねうち,まもる,みがわり,こうごうせい,ねむる,てっぺき,いやなおと,ねごと",
 "Rillaboom": "はたきおとす,ドラムアタック,ギガインパクト,アクロバット,じしん,タネばくだん,くさわけ,すてみタックル,まもる,みがわり,やどりぎのタネ,ねむる,なきごえ,いやなおと,こわいかお,ねごと",
 "Cinderace": "アイアンヘッド,ギガインパクト,でんこうせっか,フレアドライブ,ほのおのパンチ,ほのおのキバ,すてみタックル,しねんのずつき,つるぎのまい,まもる,みがわり,おにび,すなかけ,ねむる,なきごえ,ねごと",
 "Corviknight": "アイアンヘッド,ドリルくちばし,ブレイブバード,つばめがえし,ギガインパクト,ヘビーボンバー,すてみタックル,のしかかり,まもる,みがわり,ひかりのかべ,リフレクター,いばる,すなかけ,ねむる,いやなおと",
 "Dragapult": "ゴーストダイブ,ドラゴンテール,とんぼがえり,げきりん,ドラゴンダイブ,ドラゴンクロー,ギガインパクト,まもる,みがわり,ひかりのかべ,リフレクター,おにび,でんじは,あやしいひかり,ねむる,のろい",
 "Urshifu": "とんぼがえり,ストーンエッジ,かわらわり,つばめがえし,アイアンヘッド,ギガインパクト,ドレインパンチ,かみなりパンチ,アクアブレイク,つるぎのまい,まもる,みがわり,ねむる,てっぺき,こわいかお,ねごと",
 "Urshifu1": "とんぼがえり,アイアンヘッド,かわらわり,ストーンエッジ,つばめがえし,ギガインパクト,ドレインパンチ,かみなりパンチ,ほのおのパンチ,つるぎのまい,まもる,みがわり,ねむる,てっぺき,こわいかお,ねごと",
 "Glastrier": "ギガインパクト,のしかかり,げきりん,すてみタックル,かみくだく,しねんのずつき,ボディプレス,じだんだ,つるぎのまい,まもる,みがわり,ねむる,てっぺき,こわいかお,のろい,ねごと",
 "Ursaluna": "インファイト,すてみタックル,ギガインパクト,ほのおのパンチ,れいとうパンチ,ストーンエッジ,かみなりパンチ,ドレインパンチ,つるぎのまい,みがわり,あまいかおり,ねむる,こわいかお,あまえる,のろい,ねごと",
 "UrsalunaBloodmoon": "きあいだま,バークアウト,ムーンフォース,スピードスター,マッドショット,めいそう,まもる,みがわり,つきのひかり,ねむる,かたくなる,こわいかお,あまえる,ねごと,にらみつける,うそなき",
 "Basculegion": "アクアブレイク,ギガインパクト,かみくだく,ゴーストダイブ,たきのぼり,クイックターン,げきりん,すてみタックル,しねんのずつき,からげんき,まもる,みがわり,あやしいひかり,ねむる,こわいかお,ねごと",
 "Meowscarada": "とんぼがえり,はたきおとす,グラススライダー,アクロバット,ギガインパクト,シャドークロー,つじぎり,イカサマ,タネばくだん,くさわけ,まもる,みがわり,やどりぎのタネ,ねむる,あまえる,ねごと",
 "Kingambit": "ギガインパクト,つじぎり,ストーンエッジ,つばめがえし,イカサマ,しねんのずつき,つるぎのまい,まもる,みがわり,ステルスロック,でんじは,ねむる,てっぺき,こわいかお,きんぞくおん,ねごと",
 "FlutterMane": "マジカルフレイム,エナジーボール,たたりめ,10まんボルト,サイコショック,ドレインキッス,マジカルシャイン,かみなり,ハイパーボイス,まもる,みがわり,でんじは,あやしいひかり,ねむる,あまえる,ねごと",
 "ChienPao": "こおりのつぶて,アイススピナー,ギガインパクト,つじぎり,かわらわり,こおりのキバ,からげんき,つばめがえし,アクロバット,つるぎのまい,まもる,みがわり,じこさいせい,ねむる,こわいかお,ねごと",
 "ChiYu": "だいもんじ,かえんほうしゃ,ねっぷう,バークアウト,たたりめ,れんごく,わるだくみ,まもる,みがわり,ひかりのかべ,リフレクター,おにび,あやしいひかり,いばる,ねむる,こわいかお",
 "RoaringMoon": "ドラゴンダイブ,アイアンヘッド,はたきおとす,ストーンエッジ,アクロバット,ギガインパクト,ドラゴンクロー,ほのおのキバ,かみなりのキバ,つばめがえし,まもる,みがわり,はねやすめ,ねむる,こわいかお,ねごと",
 "Archaludon": "かみなり,りゅうのはどう,あくのはどう,バークアウト,てっていこうせん,10まんボルト,まもる,みがわり,ステルスロック,ひかりのかべ,リフレクター,でんじは,ねむる,てっぺき,こわいかお,きんぞくおん",
 "RagingBolt": "10まんボルト,かみなり,ほうでん,でんげきは,りゅうのはどう,エレキネット,ハイパーボイス,バークアウト,でんじほう,めいそう,まもる,みがわり,でんじは,ねむる,こわいかお,ねごと",
  "TingLu": "じしん,カタストロフィ,ステルスロック,ふきとばし,いわなだれ,かみくだく,ストーンエッジ,アイアンヘッド,ばかぢから,まもる,みがわり,あくび,ねむる,ねごと,いやなおと,こわいかお",
  "Dondozo": "じわれ,あくび,ウェーブタックル,ねむる,アクアブレイク,たきのぼり,じしん,ばかぢから,ねっとう,まもる,みがわり,ねごと,てっぺき,のろい,いやなおと,こわいかお",
  "Terrakion": "もろはのずつき,インファイト,じしん,ロックブラスト,いわなだれ,ストーンエッジ,かみなりパンチ,ばかぢから,つるぎのまい,まもる,みがわり,ステルスロック,ねむる,こわいかお,ねごと,いやなおと",
  "Golisopod": "であいがしら,きゅうけつ,アイアンヘッド,ふいうち,アクアブレイク,アクアジェット,シザークロス,とんぼがえり,ビルドアップ,まもる,みがわり,ねむる,てっぺき,つるぎのまい,ねごと,いやなおと",
  "Gliscor": "どくどく,じしん,まもる,みがわり,アクロバット,つばめがえし,かみくだく,ストーンエッジ,つるぎのまい,ステルスロック,ねむる,ねごと,こわいかお,いばる,すなかけ,ほのおのキバ",
  "Zangoose": "からげんき,ねこだまし,でんこうせっか,ほのおのパンチ,つじぎり,かみくだく,インファイト,じしん,つるぎのまい,まもる,みがわり,どくどく,ねむる,ねごと,いやなおと,こわいかお"
};
    // ガブリアス：使用率データに加えて、候補が合計20技になるよう（覚える技のみ）定番技を追加
    CHAMPIONS_MOVE_USAGE.garchomp.push(...["アイアンヘッド", "ストーンエッジ", "ドラゴンクロー", "かみくだく", "まもる", "みがわり", "すなかけ", "ねむる", "こわいかお", "ねごと"].map(n=>[n,null]));
    Object.entries(CHAMPIONS_PROVISIONAL_MOVES).forEach(([k,v])=>{ if(!CHAMPIONS_MOVE_USAGE[k]) CHAMPIONS_MOVE_USAGE[k]=v.split(',').map(n=>[n,null]); });
    function customResolveChampionsMove(name){
      const lib=customKnownMoveLibrary.get(name);
      if(lib)return {move:customCloneMove(lib),added:false};
      const extra=CHAMPIONS_EXTRA_MOVES[name];
      if(extra)return {move:Object.assign(customCloneMove(extra),{customAdded:true}),added:true};
      return null;
    }
    function customParseUsageMoves(row){
      if(!row)return [];
      let raw=row.top_moves ?? row.moves ?? [];
      if(typeof raw==='string'){
        return raw.split('|').map((part,index)=>{const bits=part.split(':');return {id:bits[0],usage:parseFloat(bits[1])||0,rank:index+1};}).filter(x=>x.id);
      }
      if(raw && !Array.isArray(raw) && typeof raw==='object') raw=Object.entries(raw).map(([id,usage])=>({id,usage}));
      if(!Array.isArray(raw))return [];
      return raw.map((m,index)=>{
        if(typeof m==='string'){const bits=m.split(':');return {id:bits[0],rank:index+1,usage:parseFloat(bits[1])||0};}
        return {id:m.move_id||m.id||m.move||m.name||m.slug, name:m.move_name||m.name_en||m.name, rank:m.rank||index+1, usage:Number(m.usage_pct??m.usage??m.percent)||0};
      }).filter(m=>m.id);
    }
    async function customLoadUsageRows(){
      if(customUsageRows)return customUsageRows;
      if(customUsagePromise)return customUsagePromise;
      customUsagePromise=(async()=>{
        const urls=['https://poke.itlibra.com/opendata/usage-nationaldex.json','https://poke.itlibra.com/opendata/usage-nationaldexou.json'];
        for(const url of urls){
          try{
            const data=await customFetchJson(url);
            const rawRows=Array.isArray(data)?data:(data.pokemon??data.results??data.data??[]);
            const rows=Array.isArray(rawRows)?rawRows:(rawRows&&typeof rawRows==='object'?Object.values(rawRows):[]);
            if(rows.length){customUsageRows=rows;return rows;}
          }catch(e){}
        }
        customUsageRows=[];return customUsageRows;
      })();
      return customUsagePromise;
    }
    function customUsageForPokemon(key,p){
      if(!customUsageRows||!customUsageRows.length)return null;
      const cands=[...new Set([customPokeApiSlug(p,key),String(p?.id||'').toLowerCase(),String(key||'').toLowerCase()].map(customSlugKey).filter(Boolean))];
      const rowKeys=row=>[row.pokemon_id,row.id,row.slug,row.pokemon_slug,row.name_en,row.pokemon_name_en,row.pokemon_name,row.name].map(customSlugKey).filter(Boolean);
      // 1) 完全一致  2) 名前（日本語）一致  3) 基本名での前方一致（フォルム違い対策）
      let hit=customUsageRows.find(row=>rowKeys(row).some(k=>cands.includes(k)));
      if(hit)return hit;
      const jp=String(p?.name||'').trim();
      if(jp){hit=customUsageRows.find(row=>[row.pokemon_name,row.name,row.name_ja,row.pokemon_name_ja].some(n=>n&&String(n).trim()===jp));if(hit)return hit;}
      const base=customSlugKey(String(customPokeApiSlug(p,key)).split('-')[0]);
      return base?customUsageRows.find(row=>rowKeys(row).some(k=>k.startsWith(base)))||null:null;
    }
    async function customFetchMoveData(moveId){
      const id=customMoveId(moveId);
      if(customMoveCache.has(id))return customMoveCache.get(id);
      const known=[...customKnownMoveLibrary.values()].find(m=>customMoveId(m.name)===id);
      if(known){customMoveCache.set(id,customCloneMove(known));return customCloneMove(known);}
      try{
        const apiSlug=String(moveId||'').toLowerCase().trim().replace(/_/g,'-');
        const d=await customFetchJson(`https://pokeapi.co/api/v2/move/${encodeURIComponent(apiSlug)}/`);
        const ja=(d.names||[]).find(x=>x.language?.name==='ja')?.name;
        const localMove=ja?customKnownMoveLibrary.get(ja):null;
        if(localMove){customMoveCache.set(id,customCloneMove(localMove));customMoveCache.set(localMove.name,customCloneMove(localMove));return customCloneMove(localMove);}
        const type=customTypeNames[d.type?.name]||'ノーマル';
        const category=d.damage_class?.name==='physical'?'physical':d.damage_class?.name==='special'?'special':'status';
        const move={name:ja||d.name,power:d.power||0,pp:Math.floor((d.pp||1)*8/5),type,category,accuracy:d.accuracy==null?101:d.accuracy,priority:d.priority||0,customFetched:true,apiTarget:d.target?.name||'',apiStatChanges:(d.stat_changes||[]).map(x=>({stat:x.stat?.name,change:x.change})),apiMetaCategory:d.meta?.category?.name||'',apiAilment:d.meta?.ailment?.name||'',apiEffectChance:d.effect_chance??100,apiEffectText:(d.effect_entries||[]).find(x=>x.language?.name==='en')?.short_effect||''};
        if(d.meta?.ailment?.name && d.meta.ailment.name!=='none' && (d.effect_chance||0)>0){
          const ailmentMap={burn:'burn',paralysis:'paralyze',poison:'poison',freeze:'freeze',sleep:'sleep',confusion:'confuse',flinch:'flinch'};
          const effect=ailmentMap[d.meta.ailment.name];
          if(effect)move.secondary={chance:d.effect_chance,effect:effect==='flinch'?'flinch':(effect==='confuse'?'confuse':'status'),...(effect==='status'?{status:effect}:{})};
        }
        if(d.meta?.crit_rate)move.critPriority=d.meta.crit_rate;
        customMoveCache.set(id,customCloneMove(move));customMoveCache.set(move.name,customCloneMove(move));return move;
      }catch(e){return null;}
    }
    function customMoveOptionLabel(move,usageRank,usagePct){
      const kind=move.category==='physical'?'物理':move.category==='special'?'特殊':'変化';
      return `${usageRank?(usagePct?`使用率${usageRank}位(${usagePct}%)｜`:''):''}${move.name}（${move.type||'タイプ不明'}・${kind}・威力${move.category==='status'?'—':(move.power??'—')}・PP${move.pp??'—'}）`;
    }
    function customRenderMoveReference(p){
      const moves=Array.isArray(p.moves)?p.moves:[];
      if(!moves.length){customMovesReference.innerHTML='<p style="font-size:.8rem;color:#666;">技データがありません。</p>';return;}
      const esc=v=>String(v??'—').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      const th='padding:7px 8px;border:1px solid #cbd5e1;background:#e2e8f0;text-align:center;white-space:nowrap;';
      customMovesReference.innerHTML=moves.map(m=>{
        const type=Array.isArray(m.type)?m.type.join('／'):m.type;
        const category=m.category==='physical'?'物理':m.category==='special'?'特殊':'変化';
        const power=m.category==='status'||m.power==null?'—':m.power;
        const accuracy=Number(m.accuracy)>=101?'必中':(m.accuracy==null?'—':`${m.accuracy}%`);
        return `<div style="border:1px solid #aaa;border-radius:6px;padding:9px;background:#f8fafc;font-size:.78rem;line-height:1.55;"><div style="font-weight:900;font-size:.9rem;margin-bottom:3px;">${esc(m.name)}</div><div>${esc(type)}・${category}</div><div>威力：${esc(power)}　命中：${esc(accuracy)}　PP：${esc(m.pp??'—')}</div></div>`;
      }).join('');
    }
    async function customRenderMoveEditor(key,p){
      customMoveSelects=[];
      const current=Array.isArray(p.moves)?p.moves:[];
      const selectedMoves=current.slice(0,4).map(m=>m.name);
      while(selectedMoves.length<4)selectedMoves.push('');
      customMovesEditor.innerHTML='';
      // ---- 絞り込み入力欄（候補が増えたので名前・タイプで探せるようにする） ----
      let filterBox=document.getElementById('custom-move-filter');
      if(!filterBox){
        filterBox=document.createElement('input');
        filterBox.id='custom-move-filter';filterBox.type='search';
        filterBox.placeholder='技名・タイプ・物理/特殊/変化で絞り込み（例：ほのお、じしん、変化）';
        filterBox.style.cssText='width:100%;border:2px solid #333;border-radius:6px;padding:9px;margin-bottom:8px;font-size:.8rem;background:#fff;color:#111;';
        customMovesEditor.parentNode.insertBefore(filterBox,customMovesEditor);
      }
      filterBox.value='';
      for(let i=0;i<4;i++){
        const label=document.createElement('label');
        label.style.cssText='display:flex;flex-direction:column;gap:5px;font-size:.78rem;font-weight:800;border:1px solid #bbb;border-radius:7px;padding:9px;background:#f8fafc;';
        label.appendChild(document.createTextNode(`技${i+1}`));
        const select=document.createElement('select');
        select.dataset.moveSlot=String(i); select.style.cssText='width:100%;min-width:0;border:1px solid #777;border-radius:5px;padding:8px;background:#fff;color:#111;font-size:.76rem;';
        label.appendChild(select); customMovesEditor.appendChild(label); customMoveSelects.push(select);
      }
      const currentMap=new Map(current.map(m=>[m.name,customCloneMove(m)]));
      // ---- 候補の状態 ----
      const groups={current:new Map(),usage:new Map()};
      current.forEach(m=>groups.current.set(m.name,{move:customCloneMove(m),rank:0}));
      const findMove=name=>{for(const g of [groups.current,groups.usage]){if(g.has(name))return g.get(name).move;}return null;};
      const stale=()=>!document.getElementById('customize-modal') || customPokemonSelect.value!==key;
      const catOrder={physical:0,special:1,status:2};
      const kindOf=m=>m.category==='physical'?'物理':m.category==='special'?'特殊':'変化';
      const render=()=>{
        const q=customSlugKey(filterBox.value)?String(filterBox.value).trim().toLowerCase():'';
        const match=(m)=>!q||[m.name,Array.isArray(m.type)?m.type.join(''):m.type,kindOf(m)].some(t=>String(t||'').toLowerCase().includes(q));
        customMoveSelects.forEach((select,index)=>{
          const wanted=selectedMoves[index];
          select.innerHTML='';
          const used=new Set();
          const addGroup=(title,map,sorter)=>{
            let entries=[...map.entries()].filter(([name,{move}])=>!used.has(name)&&(name===wanted||match(move)));
            if(sorter)entries.sort(sorter);
            if(!entries.length)return;
            const og=document.createElement('optgroup');og.label=`${title}（${entries.length}）`;
            entries.forEach(([name,{move,rank,usage}])=>{
              used.add(name);
              const opt=document.createElement('option');opt.value=name;opt.textContent=customMoveOptionLabel(move,rank,usage);og.appendChild(opt);
            });
            select.appendChild(og);
          };
          addGroup('現在の技',groups.current);
          addGroup('おすすめ・使用率上位',groups.usage,(x,y)=>(x[1].rank||99)-(y[1].rank||99));
                    if(wanted){const o=[...select.options].find(o=>o.value===wanted);if(o)select.value=wanted;}
          if(!select.value&&select.options[0]){select.value=select.options[0].value;}
          selectedMoves[index]=select.value;
        });
        customRenderMoveReference({moves:selectedMoves.map(n=>findMove(n)||currentMap.get(n)||customMoveCache.get(n)).filter(Boolean)});
      };
      customMoveSelects.forEach((select,index)=>{
        select.onchange=()=>{
          selectedMoves[index]=select.value;
          const move=findMove(select.value);
          if(move)customMoveCache.set(move.name,customCloneMove(move));
          customRenderMoveReference({moves:selectedMoves.map(n=>findMove(n)||customMoveCache.get(n)).filter(Boolean)});
        };
      });
      filterBox.oninput=render;
      let renderTimer=null;
      const renderSoon=()=>{if(renderTimer)return;renderTimer=setTimeout(()=>{renderTimer=null;if(!stale())render();},250);};
      const countText=()=>`現在の技${groups.current.size}／おすすめ${groups.usage.size}`;
      render();
      customMovesSource.textContent='このポケモンが覚えられる技を確認しています…（取得したAPIデータはこの端末に保存され、次回以降はオフラインでも再利用されます）';
      // ① おすすめ（埋め込みの使用率／定番技）
      const embedded=CHAMPIONS_MOVE_USAGE[key];
      const added=[];
      if(embedded&&embedded.length){
        embedded.forEach(([name,pct],i)=>{
          const r=customResolveChampionsMove(name);
          if(!r)return;
          customMoveCache.set(r.move.name,customCloneMove(r.move));
          if(r.added)added.push(name);
          groups.usage.set(r.move.name,{move:r.move,rank:i+1,usage:pct});
        });
        render();
      }
      // おすすめ技が登録済みのポケモンは、通信せずここで完了
      if(groups.usage.size){
        customMovesSource.textContent=`候補：${countText()}。`+(added.length?` ゲームに無かった技を追加：${added.join('、')}`:'');
        return;
      }
      // 未登録のポケモンのみ、従来どおりネットから使用率上位の技を取得
      const [learnedSet,rows]=await Promise.all([customLoadLearnset(p,key),customLoadUsageRows()]);
      if(stale())return;
      const allUsage=customParseUsageMoves(customUsageForPokemon(key,p));
      if(!learnedSet||!allUsage.length){
        customMovesSource.textContent='おすすめ技のデータがないため、現在の技のみ表示しています。通信できる環境で再度開くと候補が増える場合があります。';
        return;
      }
      const picked=allUsage.filter(item=>learnedSet.has(customNormMoveSlug(item.id))).slice(0,14);
      const fetched=await Promise.all(picked.map(async item=>({item,move:await customFetchMoveData(item.id)})));
      if(stale())return;
      fetched.forEach(({item,move})=>{if(move&&groups.usage.size<10)groups.usage.set(move.name,{move,rank:groups.usage.size+1,usage:item.usage});});
      render();
      customMovesSource.textContent=`候補：${countText()}。`;
    }

    const customNatureStatLabels = {attack:'こうげき',defense:'ぼうぎょ',spAttack:'とくこう',spDefense:'とくぼう',speed:'すばやさ'};
    const customNatureStatAbbr = {attack:'Atk',defense:'Def',spAttack:'Spa',spDefense:'Spd',speed:'Spe'};
    function customNatureOptionLabel(natureName) {
      const n=natures[natureName];
      if(!n || (!n.up && !n.down)) return `${natureName} (補正なし)`;
      return `${natureName} (${customNatureStatAbbr[n.up]}↑, ${customNatureStatAbbr[n.down]}↓)`;
    }
    function customNatureDescription(natureName) {
      const n=natures[natureName]; if(!n || (!n.up && !n.down)) return '能力補正なし（上昇・下降する能力はありません）';
      return `上昇：${customNatureStatLabels[n.up]}（1.1倍）／下降：${customNatureStatLabels[n.down]}（0.9倍）`;
    }
    function customCalculateReferenceStats(base, evs, natureName) {
      // 個体値31固定・能力ポイント制（calculateStats と同じ式）
      const level = 50;
      const stat = {};
      const baseValue = (v) => Math.floor((2 * v + 31) * level / 100);
      const pt = (v) => Math.max(0, Math.min(32, Math.floor(Number(v) || 0)));
      stat.hp = baseValue(base.hp) + level + 10 + pt(evs.hp);
      stat.attack = baseValue(base.attack) + 5 + pt(evs.atk);
      stat.defense = baseValue(base.defense) + 5 + pt(evs.def);
      stat.spAttack = baseValue(base.spAttack) + 5 + pt(evs.spa);
      stat.spDefense = baseValue(base.spDefense) + 5 + pt(evs.spd);
      stat.speed = baseValue(base.speed) + 5 + pt(evs.spe);
      const nature = natures[natureName];
      if (nature) {
        if (nature.up) stat[nature.up] = Math.floor(stat[nature.up] * 1.1);
        if (nature.down) stat[nature.down] = Math.floor(stat[nature.down] * 0.9);
      }
      return stat;
    }
    function customRenderStatsReference() {
      const baseContainer = document.getElementById('custom-base-stats-reference');
      const container = document.getElementById('custom-stats-reference');
      const p = pokemonBaseData[customPokemonSelect.value];
      if (!container || !baseContainer || !p) return;
      const evs = {};
      customStatsGrid.querySelectorAll('[data-custom-ev]').forEach(el => { evs[el.dataset.customEv] = Number(el.value) || 0; });
      const natureName = customNatureSelect.value || p.nature || 'がんばりや';
      const base = { hp:Number(p.baseHp)||1, attack:Number(p.baseAttack)||1, defense:Number(p.baseDefense)||1, spAttack:Number(p.baseSpAttack)||1, spDefense:Number(p.baseSpDefense)||1, speed:Number(p.baseSpeed)||1 };
      const currentStats = customCalculateReferenceStats(base, evs, natureName);
      const mega = typeof MEGA_DATA !== 'undefined' ? MEGA_DATA[p.name] : null;
      let megaBase = null, megaStats = null;
      if (mega && mega.form) {
        megaBase = { hp:Number(mega.form.baseHp)||base.hp, attack:Number(mega.form.baseAttack)||base.attack, defense:Number(mega.form.baseDefense)||base.defense, spAttack:Number(mega.form.baseSpAttack)||base.spAttack, spDefense:Number(mega.form.baseSpDefense)||base.spDefense, speed:Number(mega.form.baseSpeed)||base.speed };
        megaStats = customCalculateReferenceStats(megaBase, evs, natureName);
      }
      const rows = [['HP','hp'],['こうげき','attack'],['ぼうぎょ','defense'],['とくこう','spAttack'],['とくぼう','spDefense'],['すばやさ','speed']];
      const esc = v => String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      const th = 'padding:7px 8px;border:1px solid #cbd5e1;background:#e2e8f0;text-align:center;white-space:nowrap;';
      const td = 'padding:7px 8px;border:1px solid #cbd5e1;text-align:center;white-space:nowrap;';
      baseContainer.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:.78rem;background:white;"><thead><tr><th style="${th}">能力</th><th style="${th}">種族値</th>${megaBase ? `<th style="${th}">メガ種族値</th>` : ''}</tr></thead><tbody>${rows.map(([label,key]) => `<tr><th style="${td}text-align:left;background:#f8fafc;">${label}</th><td style="${td}">${base[key]}</td>${megaBase ? `<td style="${td}">${megaBase[key]}</td>` : ''}</tr>`).join('')}</tbody></table>`;
      container.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:.78rem;background:white;"><thead><tr><th style="${th}">能力</th><th style="${th}">実数値</th>${megaStats ? `<th style="${th}">メガ実数値</th>` : ''}</tr></thead><tbody>${rows.map(([label,key]) => `<tr><th style="${td}text-align:left;background:#f8fafc;">${label}</th><td style="${td}font-weight:900;background:#eff6ff;">${currentStats[key]}</td>${megaStats ? `<td style="${td}font-weight:900;background:#f5f3ff;">${megaStats[key]}</td>` : ''}</tr>`).join('')}</tbody></table>${megaBase ? `<p style="font-size:.72rem;line-height:1.6;color:#5b21b6;margin-top:6px;">メガシンカ後（${esc(mega.form.name)}）も、現在入力中の能力ポイント・性格を使って計算しています。</p>` : ''}`;
    }
    function customRenderEditor() {
      const p=pokemonBaseData[customPokemonSelect.value]; if(!p)return;
      const pickerCurrent=document.getElementById('custom-pokemon-picker-current');
      if(pickerCurrent)pickerCurrent.textContent=p.name;
      const evs=p.evs || {hp:0,atk:0,def:0,spa:0,spd:0,spe:0};
      customStatsGrid.innerHTML=customStatFields.map(([f,l])=>customField(l,evs[f]||0,`data-custom-ev="${f}" type="number" min="0" max="32" step="1"`)).join('');
      customStatsGrid.querySelectorAll('[data-custom-ev]').forEach(el=>el.addEventListener('input',customUpdateTotal));
      customNatureSelect.innerHTML=Object.keys(natures).map(name=>`<option value="${name}">${customNatureOptionLabel(name)}</option>`).join('');
      customNatureSelect.value=Object.prototype.hasOwnProperty.call(natures,p.nature)?p.nature:'がんばりや';
      customNatureEffect.textContent=customNatureDescription(customNatureSelect.value);
      customNatureSelect.onchange=()=>{customNatureEffect.textContent=customNatureDescription(customNatureSelect.value);customRenderStatsReference();};
      customRenderMoveReference(p);
      customRenderMoveEditor(customPokemonSelect.value,p);
      customUpdateTotal();
      customStatus.textContent='';
    }
    function customUpdateTotal(){
      const total=Array.from(customStatsGrid.querySelectorAll('[data-custom-ev]')).reduce((sum,el)=>sum+(Number(el.value)||0),0);
      const totalEl=document.getElementById('custom-ev-total'); if(totalEl)totalEl.textContent=total;
      if(totalEl)totalEl.style.color=total>66?'#dc2626':'#111';
      customRenderStatsReference();
    }
    const customPokemonSearch = document.getElementById('custom-pokemon-search');
    const customPokemonSuggestions = document.getElementById('custom-pokemon-suggestions');
    const customPokemonPicker = document.getElementById('custom-pokemon-picker');
    const customPokemonPickerTrigger = document.getElementById('custom-pokemon-picker-trigger');
    // 検索の本体は「検索機能」ブロック（getPokemonSearchIndex 付近）にある。
    function pokemonSearchMatches(query, key, pokemon) {
      return pokemonSearchMatchesImpl(query, key, pokemon);
    }
    function renderCustomPokemonSuggestions(query) {
      const q=String(query||'').trim();
      const matches=Object.entries(pokemonBaseData).filter(([key,p])=>pokemonSearchMatches(q,key,p));
      customPokemonSuggestions.innerHTML='';
      if(!matches.length){
        customPokemonSuggestions.innerHTML='<div style="padding:10px;color:#666;font-size:.85rem;">候補が見つかりません。別の文字で検索してください。</div>';
        customPokemonSuggestions.style.display='block';return;
      }
      matches.forEach(([key,p])=>{
        const option=document.createElement('button');
        option.type='button'; option.setAttribute('role','option');
        option.setAttribute('aria-selected',String(key===customPokemonSelect.value));
        option.style.cssText='display:block;width:100%;text-align:left;padding:10px;border:0;border-bottom:1px solid #eee;background:'+(key===customPokemonSelect.value?'#dbeafe':'#fff')+';color:#111;cursor:pointer;min-height:42px;';
        option.textContent=p.name;
        option.onclick=()=>{
          customPokemonSelect.value=key;
          customPokemonSearch.value='';
          customPokemonPicker.style.display='none';
          customPokemonSuggestions.style.display='none';
          customPokemonPickerTrigger.setAttribute('aria-expanded','false');
          customRenderEditor();
        };
        customPokemonSuggestions.appendChild(option);
      });
      customPokemonSuggestions.style.display='block';
    }
    function openCustomPokemonPicker(){
      const isOpen=customPokemonPicker.style.display==='block';
      if(isOpen){
        customPokemonPicker.style.display='none';
        customPokemonPickerTrigger.setAttribute('aria-expanded','false');
        return;
      }
      customPokemonPicker.style.display='block';
      customPokemonPickerTrigger.setAttribute('aria-expanded','true');
      customPokemonSearch.value='';
      renderCustomPokemonSuggestions('');
      const currentOption=customPokemonSuggestions.querySelector('[aria-selected="true"]');
      if(currentOption)currentOption.scrollIntoView({block:'nearest'});
      customPokemonSearch.focus({preventScroll:true});
    }
    (customPokemonButton||{}).onclick=()=>{
      customPokemonSelect.innerHTML=Object.entries(pokemonBaseData).map(([k,p])=>`<option value="${k}">${p.name}</option>`).join('');
      customPokemonSearch.value=''; customPokemonPicker.style.display='none'; customPokemonSuggestions.style.display='none';
      customPokemonPickerTrigger.setAttribute('aria-expanded','false');
      customModal.style.display='block'; customRenderEditor();
    };
    customPokemonPickerTrigger.onclick=openCustomPokemonPicker;
    document.getElementById('custom-pokemon-picker-done').onclick=()=>{
      customPokemonPicker.style.display='none';
      customPokemonPickerTrigger.setAttribute('aria-expanded','false');
    };
    customPokemonSelect.onchange=()=>customRenderEditor();
    customPokemonSearch.addEventListener('input',()=>renderCustomPokemonSuggestions(customPokemonSearch.value));
    customPokemonSearch.addEventListener('keydown',e=>{
      if(e.key==='Escape'){
        customPokemonPicker.style.display='none';
        customPokemonPickerTrigger.setAttribute('aria-expanded','false');
      }
      if(e.key==='Enter'){
        const first=customPokemonSuggestions.querySelector('button');
        if(first){e.preventDefault();first.click();}
      }
    });
    document.getElementById('custom-close-button').onclick=()=>customModal.style.display='none';
    document.getElementById('custom-save-button').onclick=()=>{
      const key=customPokemonSelect.value,p=pokemonBaseData[key]; if(!p)return;
      const evs={}; let valid=true; let total=0;
      customStatsGrid.querySelectorAll('[data-custom-ev]').forEach(el=>{const n=Number(el.value);if(!Number.isInteger(n)||n<0||n>32)valid=false;evs[el.dataset.customEv]=n;total+=n;});
      if(total>66)valid=false;
      if(!valid){customStatus.textContent='入力を確認してください。各能力ポイントは0〜32の整数、合計は66以下にしてください。';return;}
      const nature=customNatureSelect.value;
      if(!Object.prototype.hasOwnProperty.call(natures,nature)){customStatus.textContent='性格を選択してください。';return;}
      const moveNames=customMoveSelects.map(el=>el.value);
      if(moveNames.length!==4 || moveNames.some(n=>!n)){customStatus.textContent='技を4つ選択してください。';return;}
      if(new Set(moveNames).size!==4){customStatus.textContent='同じ技を複数の枠に設定することはできません。4つとも別の技を選んでください。';return;}
      const chosenMoves=[];
      for(const name of moveNames){
        let move=customMoveCache.get(name);
        if(!move)move=customKnownMoveLibrary.get(name);
        if(!move){customStatus.textContent=`「${name}」の技データを取得できませんでした。通信後に候補を選び直してください。`;return;}
        chosenMoves.push(customCloneMove(move));
      }
      customOverrides[key]={...evs,nature,moves:chosenMoves};
      try{
        safeStorage.setItem('pokemonSpOverrides',JSON.stringify(customOverrides));
        p.evs={...evs};
        p.nature=nature;
        p.moves=chosenMoves.map(customCloneMove);
        customNatureEffect.textContent=customNatureDescription(nature);
        customRenderMoveReference(p);
        customStatus.textContent=`保存しました！（能力ポイント合計 ${total}/66、性格：${nature}、技4つ）次に開始する対戦から反映されます。`;
      }catch(e){customStatus.textContent='保存できませんでした。ブラウザの保存設定を確認してください。'}
    };
    document.getElementById('custom-reset-one-button').onclick=()=>{
      delete customOverrides[customPokemonSelect.value];
      try{safeStorage.setItem('pokemonSpOverrides',JSON.stringify(customOverrides));}catch(e){}
      customStatus.textContent='能力ポイント・性格・技を初期値に戻すため、ページを再読み込みします。';
      setTimeout(()=>location.reload(),500);
    };

    const typeChart = { ノーマル: { いわ: 0.5, ゴースト: 0, はがね: 0.5 }, ほのお: { ほのお: 0.5, みず: 0.5, くさ: 2, こおり: 2, むし: 2, いわ: 0.5, ドラゴン: 0.5, はがね: 2 }, みず: { ほのお: 2, みず: 0.5, くさ: 0.5, じめん: 2, いわ: 2, ドラゴン: 0.5 }, でんき: { みず: 2, でんき: 0.5, くさ: 0.5, じめん: 0, ひこう: 2, ドラゴン: 0.5 }, くさ: { ほのお: 0.5, みず: 2, くさ: 0.5, どく: 0.5, じめん: 2, ひこう: 0.5, むし: 0.5, いわ: 2, ドラゴン: 0.5, はがね: 0.5 }, こおり: { ほのお: 0.5, みず: 0.5, くさ: 2, こおり: 0.5, じめん: 2, ひこう: 2, ドラゴン: 2, はがね: 0.5 }, かくとう: { ノーマル: 2, こおり: 2, どく: 0.5, ひこう: 0.5, エスパー: 0.5, むし: 0.5, いわ: 2, ゴースト: 0, あく: 2, はがね: 2, フェアリー: 0.5 }, どく: { くさ: 2, どく: 0.5, じめん: 0.5, いわ: 0.5, ゴースト: 0.5, はがね: 0, フェアリー: 2 }, じめん: { ほのお: 2, でんき: 2, くさ: 0.5, どく: 2, ひこう: 0, むし: 0.5, いわ: 2, はがね: 2 }, ひこう: { でんき: 0.5, くさ: 2, かくとう: 2, むし: 2, いわ: 0.5, はがね: 0.5 }, エスパー: { かくとう: 2, どく: 2, エスパー: 0.5, あく: 0, はがね: 0.5 }, むし: { ほのお: 0.5, くさ: 2, かくとう: 0.5, どく: 0.5, ひこう: 0.5, エスパー: 2, ゴースト: 0.5, あく: 2, はがね: 0.5, フェアリー: 0.5 }, いわ: { ほのお: 2, こおり: 2, かくとう: 0.5, じめん: 0.5, ひこう: 2, むし: 2, はがね: 0.5 }, ゴースト: { ノーマル: 0, エスパー: 2, ゴースト: 2, あく: 0.5 }, ドラゴン: { ドラゴン: 2, はがね: 0.5, フェアリー: 0 }, あく: { かくとう: 0.5, エスパー: 2, ゴースト: 2, あく: 0.5, フェアリー: 0.5 }, はがね: { ほのお: 0.5, みず: 0.5, でんき: 0.5, こおり: 2, いわ: 2, はがね: 0.5, フェアリー: 2 }, フェアリー: { ほのお: 0.5, かくとう: 2, どく: 0.5, ドラゴン: 2, あく: 2, はがね: 0.5 }, 神: {ノーマル: 2, ほのお: 2, みず: 2, でんき: 2, くさ: 2, こおり: 2, かくとう: 2, どく: 2, じめん: 2, ひこう: 2, エスパー: 2, むし: 2, いわ: 2, ゴースト: 2, ドラゴン: 2, あく: 2, はがね: 2, フェアリー: 2, 神: 2 }, Z: {ノーマル: 0, ほのお: 0, みず: 0, でんき: 0, くさ: 0, こおり: 0, かくとう: 0, どく: 0, じめん: 0, ひこう: 0, エスパー: 0, むし: 0, いわ: 0, ゴースト: 0, ドラゴン: 0, あく: 0, はがね: 0, フェアリー: 0, 神: 0 }};

    const natures = {
    がんばりや: {up: null, down: null},
    さみしがり: {up: "attack", down: "defense"},
    いじっぱり: {up: "attack", down: "spAttack"},
    やんちゃ: {up: "attack", down: "spDefense"},
    ゆうかん: {up: "attack", down: "speed"},

    ずぶとい: {up: "defense", down: "attack"},
    わんぱく: {up: "defense", down: "spAttack"},
    のうてんき: {up: "defense", down: "spDefense"},
    のんき: {up: "defense", down: "speed"},

    ひかえめ: {up: "spAttack", down: "attack"},
    おっとり: {up: "spAttack", down: "defense"},
    うっかりや: {up: "spAttack", down: "spDefense"},
    れいせい: {up: "spAttack", down: "speed"},

    おだやか: {up: "spDefense", down: "attack"},
    おとなしい: {up: "spDefense", down: "defense"},
    しんちょう: {up: "spDefense", down: "spAttack"},
    なまいき: {up: "spDefense", down: "speed"},

    おくびょう: {up: "speed", down: "attack"},
    せっかち: {up: "speed", down: "defense"},
    ようき: {up: "speed", down: "spAttack"},
    むじゃき: {up: "speed", down: "spDefense"},

    すなお: {up: null, down: null},
    てれや: {up: null, down: null},
    きまぐれ: {up: null, down: null},
    まじめ: {up: null, down: null}
};

// 能力ポイント・性格の保存設定は性格一覧を定義した後に適用する。
    customApplyOverrides();

const MEGA_DATA = {
    "ボーマンダ": {
        stone: "メガストーン",
        form: {
            name: "メガボーマンダ",
            types: ["ドラゴン","ひこう"],
            ability: "スカイスキン",
            baseHp: 95,
            baseAttack: 145,
            baseDefense: 130,
            baseSpAttack: 120,
            baseSpDefense: 90,
            baseSpeed: 120,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/salamence-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/salamence-mega.gif"
        }
    },
    "バンギラス": {
        stone: "メガストーン",
        form: {
            name: "メガバンギラス",
            types: ["いわ","あく"],
            ability: "すなおこし",
            baseHp: 100,
            baseAttack: 164,
            baseDefense: 150,
            baseSpAttack: 95,
            baseSpDefense: 120,
            baseSpeed: 71,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/tyranitar-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/tyranitar-mega.gif"
        }
    },
    "ゲンガー": {
        stone: "メガストーン",
        form: {
            name: "メガゲンガー",
            types: ["ゴースト","どく"],
            ability: "かげふみ",
            baseHp: 60,
            baseAttack: 65,
            baseDefense: 80,
            baseSpAttack: 170,
            baseSpDefense: 95,
            baseSpeed: 130,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/gengar-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/gengar-mega.gif"
        }
    },
    "ルカリオ": {
        stone: "メガストーン",
        form: {
            name: "メガルカリオ",
            types: ["かくとう","はがね"],
            ability: "てきおうりょく",
            baseHp: 70,
            baseAttack: 145,
            baseDefense: 88,
            baseSpAttack: 140,
            baseSpDefense: 70,
            baseSpeed: 112,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/lucario-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/lucario-mega.gif"
        }
    },
    "ラティオス": {
        stone: "メガストーン",
        form: {
            name: "メガラティオス",
            types: ["ドラゴン","エスパー"],
            ability: "ふゆう",
            baseHp: 80,
            baseAttack: 130,
            baseDefense: 100,
            baseSpAttack: 160,
            baseSpDefense: 120,
            baseSpeed: 110,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/latios-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/latios-mega.gif"
        }
    },
    "ラティアス": {
        stone: "メガストーン",
        form: {
            name: "メガラティアス",
            types: ["ドラゴン","エスパー"],
            ability: "ふゆう",
            baseHp: 80,
            baseAttack: 100,
            baseDefense: 120,
            baseSpAttack: 140,
            baseSpDefense: 150,
            baseSpeed: 110,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/latias-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/latias-mega.gif"
        }
    },
    "ハッサム": {
        stone: "メガストーン",
        form: {
            name: "メガハッサム",
            types: ["むし","はがね"],
            ability: "テクニシャン",
            baseHp: 70,
            baseAttack: 150,
            baseDefense: 140,
            baseSpAttack: 65,
            baseSpDefense: 100,
            baseSpeed: 75,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/scizor-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/scizor-mega.gif"
        }
    },
    "バシャーモ": {
        stone: "メガストーン",
        form: {
            name: "メガバシャーモ",
            types: ["ほのお","かくとう"],
            ability: "かそく",
            baseHp: 80,
            baseAttack: 160,
            baseDefense: 80,
            baseSpAttack: 130,
            baseSpDefense: 80,
            baseSpeed: 100,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/blaziken-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/blaziken-mega.gif"
        }
    },
    "メタグロス": {
        stone: "メガストーン",
        form: {
            name: "メガメタグロス",
            types: ["はがね","エスパー"],
            ability: "かたいツメ",
            baseHp: 80,
            baseAttack: 145,
            baseDefense: 150,
            baseSpAttack: 105,
            baseSpDefense: 110,
            baseSpeed: 110,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/metagross-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/metagross-mega.gif"
        }
    },
    "ギャラドス": {
        stone: "メガストーン",
        form: {
            name: "メガギャラドス",
            types: ["みず","あく"],
            ability: "かたやぶり",
            baseHp: 95,
            baseAttack: 155,
            baseDefense: 109,
            baseSpAttack: 70,
            baseSpDefense: 130,
            baseSpeed: 81,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/gyarados-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/gyarados-mega.gif"
        }
    },
    "フシギバナ": {
        stone: "メガストーン",
        form: {
            name: "メガフシギバナ",
            types: ["くさ","どく"],
            ability: "あついしぼう",
            baseHp: 80,
            baseAttack: 100,
            baseDefense: 123,
            baseSpAttack: 122,
            baseSpDefense: 120,
            baseSpeed: 80,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/venusaur-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/venusaur-mega.gif"
        }
    },
    "スターミー": {
        stone: "メガストーン",
        form: {
            name: "メガスターミー",
            types: ["みず","エスパー"],
            ability: "ちからもち",
            baseHp: 60,
            baseAttack: 100,
            baseDefense: 105,
            baseSpAttack: 130,
            baseSpDefense: 105,
            baseSpeed: 120,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/starmie-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/starmie-mega.gif"
        }
    },
    "ゲッコウガ": {
        stone: "メガストーン",
        form: {
            name: "メガゲッコウガ",
            types: ["みず","あく"],
            ability: "へんげんじざい",
            baseHp: 72,
            baseAttack: 125,
            baseDefense: 77,
            baseSpAttack: 133,
            baseSpDefense: 81,
            baseSpeed: 142,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/greninja-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/greninja-mega.gif"
        },
        // 以前のサトシゲッコウガも「なにも持たせない」で引き続き選択可能。
        ashForm: {
            stone: "なにも持たせない",
            form: {
                name: "サトシゲッコウガ",
                types: ["みず","あく"],
                ability: "きずなへんげ",
                baseHp: 72,
                baseAttack: 145,
                baseDefense: 67,
                baseSpAttack: 153,
                baseSpDefense: 71,
                baseSpeed: 132,
                spriteFront: "https://play.pokemonshowdown.com/sprites/ani/greninja-ash.gif",
                spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/greninja-ash.gif"
            }
        }
    },
    "リザードン": {
        stone: "メガストーン",
        form: {
            name: "メガリザードンX",
            types: ["ほのお","ドラゴン"],
            ability: "かたいツメ",
            baseHp: 78,
            baseAttack: 130,
            baseDefense: 111,
            baseSpAttack: 130,
            baseSpDefense: 85,
            baseSpeed: 100,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/charizard-megax.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/charizard-megax.gif"
        }
    },
    "ガルーラ": {
        stone: "メガストーン",
        form: {
            name: "メガガルーラ",
            types: ["ノーマル"],
            ability: "おやこあい",
            baseHp: 105,
            baseAttack: 125,
            baseDefense: 100,
            baseSpAttack: 60,
            baseSpDefense: 100,
            baseSpeed: 100,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/kangaskhan-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/kangaskhan-mega.gif"
        }
    },
    "クチート": {
        stone: "メガストーン",
        form: {
            name: "メガクチート",
            types: ["はがね","フェアリー"],
            ability: "ちからもち",
            baseHp: 50,
            baseAttack: 105,
            baseDefense: 125,
            baseSpAttack: 55,
            baseSpDefense: 95,
            baseSpeed: 50,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/mawile-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/mawile-mega.gif"
        }
    },
    "サメハダー": {
        stone: "メガストーン",
        form: {
            name: "メガサメハダー",
            types: ["みず","あく"],
            ability: "がんじょうあご",
            baseHp: 70,
            baseAttack: 140,
            baseDefense: 70,
            baseSpAttack: 110,
            baseSpDefense: 65,
            baseSpeed: 105,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/sharpedo-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/sharpedo-mega.gif"
        }
    },
    "カイリュー": {
        stone: "メガストーン",
        form: {
            name: "メガカイリュー",
            types: ["ドラゴン","ひこう"],
            ability: "マルチスケイル",
            baseHp: 91,
            baseAttack: 124,
            baseDefense: 115,
            baseSpAttack: 145,
            baseSpDefense: 125,
            baseSpeed: 100,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/dragonite-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/dragonite-mega.gif"
        }
    },
    "オニゴーリ": {
        stone: "メガストーン",
        form: {
            name: "メガオニゴーリ",
            types: ["こおり"],
            ability: "フリーズスキン",
            baseHp: 80,
            baseAttack: 120,
            baseDefense: 80,
            baseSpAttack: 120,
            baseSpDefense: 80,
            baseSpeed: 100,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/glalie-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/glalie-mega.gif"
        }
    },
    "ガブリアス": {
        stone: "メガストーン",
        form: {
            name: "メガガブリアス",
            types: ["ドラゴン","じめん"],
            ability: "すなのちから",
            baseHp: 108,
            baseAttack: 170,
            baseDefense: 115,
            baseSpAttack: 120,
            baseSpDefense: 95,
            baseSpeed: 92,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/garchomp-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/garchomp-mega.gif"
        }
    },
    "ヒードラン": {
        stone: "メガストーン",
        form: {
            name: "メガヒードラン",
            types: ["ほのお","はがね"],
            ability: "もらいび",
            baseHp: 91,
            baseAttack: 120,
            baseDefense: 106,
            baseSpAttack: 175,
            baseSpDefense: 141,
            baseSpeed: 67,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/heatran-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/heatran-mega.gif"
        }
    },
    "グソクムシャ": {
        stone: "メガストーン",
        form: {
            name: "メガグソクムシャ",
            types: ["むし","はがね"],
            ability: "かたいツメ",
            baseHp: 75,
            baseAttack: 150,
            baseDefense: 175,
            baseSpAttack: 70,
            baseSpDefense: 120,
            baseSpeed: 40,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/golisopod-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/golisopod-mega.gif"
        }
    },
    "トレーニング": {
        stone: "メガストーン",
        form: {
            name: "ウルトラネクロズマ",
            types: ["エスパー","ドラゴン"],
            ability: "ブレインフォース",
            baseHp: 97,
            baseAttack: 167,
            baseDefense: 97,
            baseSpAttack: 167,
            baseSpDefense: 97,
            baseSpeed: 129,
            evs: { hp: 11, atk: 11, def: 11, spa: 11, spd: 11, spe: 11 },
            moves:[{name: "フォトンゲイザー", type: "エスパー", category: "special", power: 100, pp: 8, accuracy: 100},{name: "りゅうのはどう", type: "ドラゴン", category: "special", power: 85, pp: 16, accuracy: 100 }, { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },{ name: "メテオドライブ", power: 100, pp: 8, type: "はがね", category: "physical", accuracy: 100, isContact: true }],
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/necrozma-ultra.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/necrozma-ultra.gif"
        }
    },
    "ムクホーク": {
        stone: "メガストーン",
        form: {
            name: "メガムクホーク",
            types: ["かくとう","ひこう"],
            ability: "あまのじゃく",
            baseHp: 85,
            baseAttack: 140,
            baseDefense: 100,
            baseSpAttack: 60,
            baseSpDefense: 90,
            baseSpeed: 110,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/staraptor-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani/staraptor-mega.gif"
        }
    },
    "メガニウム": {
        stone: "メガストーン",
        form: {
            name: "メガメガニウム",
            types: ["くさ","フェアリー"],
            ability: "メガソーラー",
            baseHp: 80,
            baseAttack: 92,
            baseDefense: 115,
            baseSpAttack: 143,
            baseSpDefense: 115,
            baseSpeed: 80,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/meganium-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/meganium-mega.gif"
        }
    },
    "ラグラージ": {
        stone: "メガストーン",
        form: {
            name: "メガラグラージ",
            types: ["みず","じめん"],
            ability: "すいすい",
            baseHp: 100,
            baseAttack: 150,
            baseDefense: 110,
            baseSpAttack: 95,
            baseSpDefense: 110,
            baseSpeed: 70,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/swampert-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/swampert-mega.gif"
        }
    },
    "フラエッテ(永遠)": { stone: "メガストーン", form: { name: "メガフラエッテ", types: ["フェアリー"], ability: "フェアリーオーラ", baseHp: 74, baseAttack: 85, baseDefense: 87, baseSpAttack: 155, baseSpDefense: 148, baseSpeed: 102, spriteFront: "https://play.pokemonshowdown.com/sprites/ani/floette-mega.gif", spriteBack: "https://play.pokemonshowdown.com/sprites/gen5-back/floette-mega.png" } },
    "ライチュウ": {
        stone: "メガストーン",
        form: {
            name: "メガライチュウX", types: ["でんき"], ability: "エレキメイカー",
            baseHp: 60, baseAttack: 135, baseDefense: 95, baseSpAttack: 90, baseSpDefense: 95, baseSpeed: 110,
            spriteFront: "https://www.serebii.net/legendsz-a/pokemon/026-mx.png",
            spriteBack: "https://www.serebii.net/legendsz-a/pokemon/026-mx.png"
        }
    },
    "ヘラクロス": {
        stone: "メガストーン",
        form: {
            name: "メガヘラクロス",
            types: ["むし","かくとう"],
            ability: "スキルリンク",
            baseHp: 80,
            baseAttack: 185,
            baseDefense: 115,
            baseSpAttack: 40,
            baseSpDefense: 105,
            baseSpeed: 75,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/heracross-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/heracross-mega.gif"
        }
    },
    "ボスゴドラ": {
        stone: "メガストーン",
        form: {
            name: "メガボスゴドラ",
            types: ["はがね"],
            ability: "フィルター",
            baseHp: 70,
            baseAttack: 140,
            baseDefense: 230,
            baseSpAttack: 60,
            baseSpDefense: 80,
            baseSpeed: 50,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/aggron-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/aggron-mega.gif"
        }
    },
    "カメックス": {
        stone: "メガストーン",
        form: {
            name: "メガカメックス",
            types: ["みず"],
            ability: "メガランチャー",
            baseHp: 79,
            baseAttack: 103,
            baseDefense: 120,
            baseSpAttack: 135,
            baseSpDefense: 115,
            baseSpeed: 78,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/blastoise-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/blastoise-mega.gif"
        }
    },
    "ヤミラミ": {
        stone: "メガストーン",
        form: {
            name: "メガヤミラミ",
            types: ["あく","ゴースト"],
            ability: "マジックミラー",
            baseHp: 50,
            baseAttack: 85,
            baseDefense: 125,
            baseSpAttack: 85,
            baseSpDefense: 115,
            baseSpeed: 20,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/sableye-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/sableye-mega.gif"
        }
    },
    "ユキノオー": {
        stone: "メガストーン",
        form: {
            name: "メガユキノオー",
            types: ["くさ","こおり"],
            ability: "ゆきふらし",
            baseHp: 90,
            baseAttack: 132,
            baseDefense: 105,
            baseSpAttack: 132,
            baseSpDefense: 105,
            baseSpeed: 30,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/abomasnow-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/abomasnow-mega.gif"
        }
    },
    "ドリュウズ": {
        stone: "メガストーン",
        form: {
            name: "メガドリュウズ",
            types: ["じめん","はがね"],
            ability: "つらぬくドリル",
            baseHp: 110,
            baseAttack: 165,
            baseDefense: 100,
            baseSpAttack: 65,
            baseSpDefense: 65,
            baseSpeed: 103,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/excadrill-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/excadrill-mega.gif"
        }
    },
    "エアームド": {
        stone: "メガストーン",
        form: {
            name: "メガエアームド",
            types: ["はがね","ひこう"],
            ability: "すじがねいり",
            baseHp: 65,
            baseAttack: 140,
            baseDefense: 110,
            baseSpAttack: 40,
            baseSpDefense: 100,
            baseSpeed: 110,
            spriteFront: "https://play.pokemonshowdown.com/sprites/ani/skarmory-mega.gif",
            spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/skarmory-mega.gif"
        }
    },
};

// ===== メガシンカが2種類あるポケモンの「型」 =====
// メガストーンを選ぶとき、どちらのメガシンカ用の型（性格・能力ポイント・技）で戦うかを選べる。
// 他にも2種類メガのいるポケモンを追加するときは、ここに同じ形式で足す。
const MEGA_VARIANTS = {
    "リザードン": [
        {
            key: "X", label: "メガリザードンX", styleLabel: "物理型",
            form: {
                name: "メガリザードンX", types: ["ほのお","ドラゴン"], ability: "かたいツメ",
                baseHp: 78, baseAttack: 130, baseDefense: 111, baseSpAttack: 130, baseSpDefense: 85, baseSpeed: 100,
                spriteFront: "https://play.pokemonshowdown.com/sprites/ani/charizard-megax.gif",
                spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/charizard-megax.gif"
            },
            set: {
                nature: "いじっぱり", ai: "aggressive", attackIv: 31,
                evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },
                moves: [
                    { name: "フレアドライブ", power: 120, pp: 24, type: "ほのお", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } },
                    { name: "げきりん", power: 120, pp: 16, type: "ドラゴン", category: "physical", accuracy: 100, isContact: true },
                    { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },
                    { name: "りゅうのまい", pp: 32, type: "ドラゴン", category: "status", accuracy: 101 }
                ]
            }
        },
        {
            key: "Y", label: "メガリザードンY", styleLabel: "特殊型",
            form: {
                name: "メガリザードンY", types: ["ほのお","ひこう"], ability: "ひでり",
                baseHp: 78, baseAttack: 104, baseDefense: 78, baseSpAttack: 159, baseSpDefense: 115, baseSpeed: 100,
                spriteFront: "https://play.pokemonshowdown.com/sprites/ani/charizard-megay.gif",
                spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/charizard-megay.gif"
            },
            set: {
                nature: "ひかえめ", ai: "aggressive", attackIv: 0,
                evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },
                moves: [
                    { name: "かえんほうしゃ", power: 90, pp: 24, type: "ほのお", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'burn' } },
                    { name: "エアスラッシュ", power: 75, pp: 24, type: "ひこう", category: "special", accuracy: 95, secondary: { chance: 30, effect: 'flinch' } },
                    { name: "ソーラービーム", power: 120, pp: 16, type: "くさ", category: "special", accuracy: 100 },
                    { name: "きあいだま", power: 120, pp: 8, type: "かくとう", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }
                ]
            }
        }
    ],
    "ガブリアス": [
        {
            key: "N", label: "メガガブリアス", styleLabel: "物理型",
            form: MEGA_DATA["ガブリアス"].form,
            set: {
                nature: "いじっぱり", ai: "aggressive", attackIv: 31,
                evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },
                moves: [
                    { name: "じしん", power: 100, pp: 16, type: "じめん", category: "physical", accuracy: 100 },
                    { name: "げきりん", power: 120, pp: 16, type: "ドラゴン", category: "physical", accuracy: 100, isContact: true },
                    { name: "ほのおのキバ", power: 65, pp: 24, type: "ほのお", category: "physical", accuracy: 95, isContact: true, secondary: [{ chance: 10, effect: 'flinch' }, { chance: 10, effect: 'status', status: 'burn' }] },
                    { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }
                ]
            }
        },
        {
            key: "Z", label: "メガガブリアスZ", styleLabel: "特殊型",
            form: {
                name: "メガガブリアスZ", types: ["ドラゴン"], ability: "ふゆう",
                baseHp: 108, baseAttack: 130, baseDefense: 85, baseSpAttack: 141, baseSpDefense: 85, baseSpeed: 151,
                spriteFront: "https://play.pokemonshowdown.com/sprites/ani/garchomp-megaz.gif",
                spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/garchomp-megaz.gif"
            },
            set: {
                nature: "おくびょう", ai: "aggressive", attackIv: 0,
                evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },
                moves: [
                    { name: "りゅうせいぐん", power: 130, pp: 8, type: "ドラゴン", category: "special", accuracy: 90, self: { stats: [{effect: 'stat', stat: 'spAttack', stage: -2}]} },
                    { name: "だいちのちから", power: 90, pp: 16, type: "じめん", category: "special", accuracy: 100,secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } },
                    {name: "かえんほうしゃ", power: 90, pp: 24, type: "ほのお", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'status', status: 'burn' }},
                    { name: "あくのはどう", power: 80, pp: 24, type: "あく", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'flinch' } }
                ]
            }
        }
    ],
    "ルカリオ": [
        {
            key: "N", label: "メガルカリオ", styleLabel: "物理型",
            form: MEGA_DATA["ルカリオ"].form,
            set: {
                nature: "いじっぱり", ai: "aggressive", attackIv: 31,
                evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },
                moves: [
                    { name: "インファイト", power: 120, pp: 8, type: "かくとう", category: "physical", accuracy: 100, isContact: true, self: { stats: [{effect: 'stat', stat: 'spDefense', stage: -1}, {stat: 'defense', stage: -1}]} },
                    { name: "バレットパンチ", power: 40, pp: 48, type: "はがね", category: "physical", accuracy: 100, priority: 1, isContact: true },
                    { name: "ストーンエッジ", power: 100, pp: 8, type: "いわ", category: "physical", accuracy: 80 },
                    { name: "つるぎのまい", type: "ノーマル", pp: 32, category: "status", accuracy: 100 }
                ]
            }
        },
        {
            key: "Z", label: "メガルカリオZ", styleLabel: "特殊型",
            form: {
                name: "メガルカリオZ", types: ["かくとう","はがね"], ability: "はどうのぼうご",
                baseHp: 70, baseAttack: 100, baseDefense: 70, baseSpAttack: 164, baseSpDefense: 70, baseSpeed: 151,
                spriteFront: "https://play.pokemonshowdown.com/sprites/ani/lucario-megaz.gif",
                spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/lucario-megaz.gif"
            },
            set: {
                nature: "おくびょう", ai: "aggressive", attackIv: 0,
                evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },
                moves: [
                    { name: "はどうだん", power: 80, pp: 32, type: "かくとう", category: "special", accuracy: 101 },
                    { name: "ラスターカノン", power: 80, pp: 16, type: "はがね", category: "special", accuracy: 100, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } },
                    { name: "あくのはどう", power: 80, pp: 24, type: "あく", category: "special", accuracy: 100, secondary: { chance: 20, effect: 'flinch' } },
                    { name: "わるだくみ", type: "あく", pp: 32, category: "status", accuracy: 101 }
                ]
            }
        }
    ]
};
MEGA_VARIANTS["ライチュウ"] = [
    {
        key: "X", label: "メガライチュウX", styleLabel: "物理型",
        form: MEGA_DATA["ライチュウ"].form,
        set: {
            nature: "ようき", ai: "aggressive", attackIv: 31,
            evs: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 },
            moves: [{ name: "ボルテッカー", power: 120, pp: 24, type: "でんき", category: "physical", accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'paralyze' } }, { name: "ワイルドボルト", power: 90, pp: 24, type: "でんき", category: "physical", accuracy: 100, isContact: true }, { name: "ねこだまし", power: 40, pp: 16, type: "ノーマル", category: "physical", accuracy: 100, priority: 3, isContact: true, secondary: { chance: 100, effect: 'flinch' } }, { name: "ほのおのパンチ", type: "ほのお", category: "physical", power: 75, pp: 24, accuracy: 100, isContact: true, secondary: { chance: 10, effect: 'status', status: 'burn' } }]
        }
    },
    {
        key: "Y", label: "メガライチュウY", styleLabel: "特殊型",
        form: {
                name: "メガライチュウY", types: ["でんき"], ability: "ノーガード",
                baseHp: 60, baseAttack: 100, baseDefense: 55, baseSpAttack: 160, baseSpDefense: 80, baseSpeed: 130,
                spriteFront: "https://www.serebii.net/legendsz-a/pokemon/026-my.png",
                spriteBack: "https://www.serebii.net/legendsz-a/pokemon/026-my.png"
            },
        set: {
            nature: "おくびょう", ai: "aggressive", attackIv: 0,
            evs: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 },
            moves: [{ name: "でんじほう", power: 120, pp: 8, type: "でんき", category: "special", accuracy: 50, secondary: { chance: 100, effect: 'status', status: 'paralyze' } }, { name: "きあいだま", power: 120, pp: 8, type: "かくとう", category: "special", accuracy: 70, secondary: { chance: 10, effect: 'stat', stat: 'spDefense', stage: -1 } }, { name: "ボルトチェンジ", power: 70, pp: 32, type: "でんき", category: "special", accuracy: 100 }, { name: "めざめるパワー氷", power: 60, pp: 24, type: "こおり", category: "special", accuracy: 100 }]
        }
    }
];
// 選んだ型（ポケモンのキー → 'X' / 'Y'）。メガストーンを持たせたときだけ使われる。
var selectedPlayerMegaVariants = {};
var selectedOpponentMegaVariants = {};

function getMegaVariantList(name) {
    return (typeof MEGA_VARIANTS !== 'undefined' && MEGA_VARIANTS[name]) || null;
}
function getMegaVariantByKey(name, variantKey) {
    const list = getMegaVariantList(name);
    if (!list) return null;
    return list.find(v => v.key === variantKey) || list[0];
}
// 型（性格・能力ポイント・技など）を上書きしたポケモンデータを返す。
function applyMegaVariantSet(base, variantKey) {
    const v = base && getMegaVariantByKey(base.name, variantKey);
    if (!v) return base;
    return { ...base, ...v.set, evs: { ...v.set.evs }, moves: JSON.parse(JSON.stringify(v.set.moves)) };
}
function megaVariantText(name, variantKey) {
    const v = getMegaVariantByKey(name, variantKey);
    return v ? `${v.label}・${v.styleLabel}` : '';
}
// ツールチップ用：1匹分（または1つの型分）の中身
function buildSelectionTooltipPanel(p, heading) {
    let html = (heading ? `<p class="font-bold text-xs" style="color:#b45309;">${heading}</p>` : '') + `
    <p class="font-bold text-xs">${p.name}</p>
    <p class="text-xs">タイプ: ${p.types.join(' / ')}</p>
    <p class="text-xs">とくせい: ${p.ability}</p>
    <p class="text-xs">せいかく: ${p.nature}</p>
    <p class="mt-1 text-xs">種族値:</p>
    <p class="text-xs">H:${p.baseHp} A:${p.baseAttack} B:${p.baseDefense}</p>
    <p class="text-xs">C:${p.baseSpAttack} D:${p.baseSpDefense} S:${p.baseSpeed}</p>
    <p class="mt-1 font-bold text-xs">能力ポイント:</p>
    <p class="text-xs">H:${p.evs?.hp ?? 0} A:${p.evs?.atk ?? 0} B:${p.evs?.def ?? 0}</p>
    <p class="text-xs">C:${p.evs?.spa ?? 0} D:${p.evs?.spd ?? 0} S:${p.evs?.spe ?? 0}</p>
    <p class="mt-1 font-bold text-xs">おぼえるわざ:</p>`;
    (p.moves || []).forEach(move => { html += `<p class="text-xs">- ${move.name}</p>`; });
    return html;
}
// メガシンカ後の種族値ブロック
function buildMegaStatBlockHtml(f) {
    const total = f.baseHp + f.baseAttack + f.baseDefense + f.baseSpAttack + f.baseSpDefense + f.baseSpeed;
    return `<p class="mt-1 font-bold text-xs" style="color:#6d28d9;">▼${f.name}</p>
    <p class="text-xs">タイプ: ${f.types.join(' / ')}</p>
    <p class="text-xs">とくせい: ${f.ability}</p>
    <p class="text-xs">種族値:</p>
    <p class="text-xs">H:${f.baseHp} A:${f.baseAttack} B:${f.baseDefense}</p>
    <p class="text-xs">C:${f.baseSpAttack} D:${f.baseSpDefense} S:${f.baseSpeed}（合計${total}）</p>`;
}
// メガ進化できるポケモン（型が1種類のもの）のメガ後の種族値
function buildMegaInfoHtml(p) {
    const m = (typeof MEGA_DATA !== 'undefined') && MEGA_DATA[p.name];
    if (!m || getMegaVariantList(p.name)) return '';
    return [m.form, m.ashForm && m.ashForm.form].filter(Boolean).map(buildMegaStatBlockHtml).join('');
}
// ポケモン選択時のカーソルツールチップ。メガが2種類いるポケモンは型を2つ並べて表示する。
function buildSelectionTooltipHtml(p) {
    const list = getMegaVariantList(p.name);
    if (!list) return buildSelectionTooltipPanel(p) + buildMegaInfoHtml(p);
    return '<div style="display:flex;gap:10px;align-items:flex-start;">' + list.map((v, i) => {
        const vp = applyMegaVariantSet(p, v.key);
        const f = v.form;
        const megaInfo = buildMegaStatBlockHtml(f);
        return `<div style="min-width:150px;${i > 0 ? 'border-left:2px dashed #94a3b8;padding-left:10px;' : ''}">${buildSelectionTooltipPanel(vp, `【${v.label}用・${v.styleLabel}】`)}${megaInfo}</div>`;
    }).join('') + '</div>';
}
// メガストーンを選んだときの型選択ポップアップ
function openMegaVariantChooser(pokemonKey, onChoose) {
    const base = pokemonBaseData[pokemonKey];
    const list = base && getMegaVariantList(base.name);
    if (!list) { onChoose(null); return; }
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:5000;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:12px;overflow-y:auto;';
    const box = document.createElement('div');
    box.style.cssText = 'background:#fff;color:#111;border:4px solid #111;border-radius:8px;padding:14px;max-width:560px;width:100%;max-height:95vh;overflow-y:auto;';
    const title = document.createElement('p');
    title.style.cssText = 'font-weight:700;font-size:.95rem;margin-bottom:4px;';
    title.textContent = `${base.name}の メガシンカの型を えらんでくれ！`;
    const sub = document.createElement('p');
    sub.style.cssText = 'font-size:.75rem;color:#475569;margin-bottom:10px;';
    sub.textContent = '選んだ型の性格・能力ポイント・技で戦います。';
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';
    const close = () => overlay.remove();
    list.forEach(v => {
        const vp = applyMegaVariantSet(base, v.key);
        const f = v.form;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.style.cssText = 'flex:1 1 220px;text-align:left;background:#f8fafc;color:#111;border:3px solid #334155;border-radius:8px;padding:10px;cursor:pointer;font-size:.74rem;line-height:1.6;';
        const img = document.createElement('img');
        img.src = f.spriteFront; img.alt = f.name;
        img.style.cssText = 'display:block;margin:0 auto 6px;height:80px;object-fit:contain;image-rendering:pixelated;';
        img.onerror = () => {
            const alt = String(f.spriteFront).replace(/-megaz\.gif$/, '-mega.gif');
            if (alt !== img.src && alt !== f.spriteFront) { img.onerror = () => { img.style.display = 'none'; }; img.src = alt; }
            else img.style.display = 'none';
        };
        const head = document.createElement('div');
        head.style.cssText = 'font-weight:700;font-size:.85rem;text-align:center;';
        head.textContent = `${f.name}（${v.styleLabel}）`;
        const body = document.createElement('div');
        body.innerHTML =
            `タイプ: ${f.types.join(' / ')}<br>とくせい: ${f.ability}<br>せいかく: ${vp.nature}<br>` +
            `種族値: H${f.baseHp} A${f.baseAttack} B${f.baseDefense} C${f.baseSpAttack} D${f.baseSpDefense} S${f.baseSpeed}<br>` +
            `能力ポイント: H${vp.evs.hp} A${vp.evs.atk} B${vp.evs.def} C${vp.evs.spa} D${vp.evs.spd} S${vp.evs.spe}<br>` +
            `わざ: ${vp.moves.map(m => m.name).join('・')}`;
        btn.append(img, head, body);
        btn.onclick = () => { close(); onChoose(v.key); };
        row.appendChild(btn);
    });
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.textContent = 'やめる';
    cancel.style.cssText = 'margin-top:10px;padding:6px 14px;border:2px solid #334155;border-radius:6px;background:#e2e8f0;color:#111;cursor:pointer;';
    cancel.onclick = close;
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    box.append(title, sub, row, cancel);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
}

const AEGISLASH_FORM = {
    shield: {
        attack: 50,
        defense: 140,
        spAttack: 50,
        spDefense: 140,
        spriteFront: "https://play.pokemonshowdown.com/sprites/ani/aegislash.gif",
        spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/aegislash.gif"
    },

    blade: {
        attack: 140,
        defense: 50,
        spAttack: 140,
        spDefense: 50,
        spriteFront: "https://play.pokemonshowdown.com/sprites/ani/aegislash-blade.gif",
        spriteBack: "https://play.pokemonshowdown.com/sprites/ani-back/aegislash-blade.gif"
    }
};

// ===== 定数 =====
const Z_MOVE_NAMES = {
  ノーマル: "ｳﾙﾄﾗﾀﾞｯｼｭｱﾀｯｸ",
  くさ: "ﾌﾞﾙｰﾑｼｬｲﾝｴｸｽﾄﾗ",
  ほのお: "ﾀﾞｲﾅﾐｯｸﾌﾙﾌﾚｲﾑ",
  みず: "ｽｰﾊﾟｰｱｸｱﾄﾙﾈｰﾄﾞ",
  でんき: "ｽﾊﾟｰｷﾝｸﾞｷﾞｶﾞﾎﾞﾙﾄ",
  ひこう: "ﾌｧｲﾅﾙﾀﾞｲﾌﾞｸﾗｯｼｭ",
  かくとう: "全力無双激烈拳",
  じめん: "ﾗｲｼﾞﾝｸﾞﾗﾝﾄﾞｵｰﾊﾞｰ",
  むし: "絶対捕食回転斬",
  いわ: "ﾜｰﾙｽﾞｴﾝﾄﾞﾌｫｰﾙ",
  あく: "ﾌﾞﾗｯｸﾎｰﾙｲｸﾘﾌﾟｽ",
  こおり: "ﾚｲｼﾞﾝｸﾞｼﾞｵﾌﾘｰｽﾞ",
  どく: "ｱｼｯﾄﾞﾎﾟｲｽﾞﾝﾃﾞﾘｰﾄ",
  はがね: "超絶螺旋連撃",
  ゴースト: "無限暗夜への誘い",
  エスパー: "ﾏｷｼﾏﾑｻｲﾌﾞﾚｲｶｰ",
  ドラゴン: "ｱﾙﾃｨﾒｯﾄﾄﾞﾗｺﾞﾝﾊﾞｰﾝ",
  フェアリー: "ﾗﾌﾞﾘｰｽﾀｰｲﾝﾊﾟｸﾄ"
};

// ===== 威力計算 =====
function getZPower(basePower) {
  if (basePower <= 55) return 100;
  if (basePower <= 60) return 120;
  if (basePower <= 70) return 140;  
  if (basePower <= 80) return 160;
  if (basePower <= 90) return 175;
  if (basePower <= 100) return 180;
  if (basePower <= 110) return 185;
  if (basePower <= 120) return 190;
  if (basePower <= 130) return 195;
  return 200;
}

// ===== 初期化時に呼ぶ（重要）=====
function initZData(pokemon) {
  const firstMove = pokemon.moves[0];

  if (!firstMove) {
    pokemon.zMoveBase = null;
    return;
  }

  if (firstMove.category !== "physical" && firstMove.category !== "special" && firstMove.category !== "status") {
    pokemon.zMoveBase = null;
    return;
  }

  pokemon.zMoveBase = {
    type: firstMove.type,
    power: firstMove.power,
    category: firstMove.category
  };
}

// 天候ターン延長アイテム（あついいわ・しめったいわ・さらさらいわ・つめたいいわ）
function getWeatherRockTurns(pokemon, weatherType) {
    const rock = { sun: 'あついいわ', rain: 'しめったいわ', sandstorm: 'さらさらいわ', snow: 'つめたいいわ' }[weatherType];
    return (rock && pokemon?.item?.name === rock) ? 8 : 5;
}

// 天候で素早さが2倍になる特性（すいすい・ようりょくそ・すなかき・ゆきかき）
function getWeatherSpeedMultiplier(pokemon) {
    if (!pokemon || !weather) return 1;
    const table = { 'すいすい': 'rain', 'ようりょくそ': 'sun', 'すなかき': 'sandstorm', 'ゆきかき': 'snow' };
    return table[pokemon.ability] === weather.type ? 2 : 1;
}

// こだいかっせい：晴れ、またはブーストエナジー所持で発動。
function isAncientBoostActive(pokemon) {
    if (!pokemon || (pokemon.ability !== "こだいかっせい" && pokemon.ability !== "クォークチャージ")) return false;
    // こだいかっせい＝はれ、クォークチャージ＝エレキフィールドで発動（ブーストエナジーより優先）
    if (isParadoxFieldActive(pokemon)) return true;
    if (pokemon.ancientBoostActivated) return true;
    if (pokemon.item?.name === "ブーストエナジー" && !pokemon.boostEnergyConsumed) {
        pokemon.boostEnergyConsumed = true;
        pokemon.ancientBoostActivated = true;
        pokemon.pendingAncientBoostMessage = true;
        return true;
    }
    return false;
}

// ブーストエナジーによる発動メッセージを、技の演出前に表示する。
async function showAncientBoostActivationMessage(pokemon) {
    // 素早さ判定などでまだ発動していない場合も、ここで発動を確認する。
    isAncientBoostActive(pokemon);
    if (!pokemon?.pendingAncientBoostMessage) return;
    pokemon.pendingAncientBoostMessage = false;
    await showMessage(`${getShownName(pokemon)} の ${pokemon.ability}！`);
}

// こだいかっせい／クォークチャージの発動条件（天候・フィールド）
function isParadoxFieldActive(pokemon) {
    if (!pokemon) return false;
    if (pokemon.ability === "こだいかっせい") return weather?.type === "sun";
    if (pokemon.ability === "クォークチャージ") return field?.type === "electric";
    return false;
}
const PARADOX_STAT_LABELS = { attack: "こうげき", defense: "ぼうぎょ", spAttack: "とくこう", spDefense: "とくぼう", speed: "すばやさ" };
// はれ／エレキフィールドになった・終わったときに、発動メッセージを表示する。
async function syncParadoxFieldBoost(pokemon) {
    if (!pokemon || pokemon.currentHp <= 0) return;
    if (pokemon.ability !== "こだいかっせい" && pokemon.ability !== "クォークチャージ") return;
    const active = isParadoxFieldActive(pokemon);
    if (active && !pokemon.paradoxFieldNotified) {
        pokemon.paradoxFieldNotified = true;
        const stat = getAncientBoostStat(pokemon);
        await showMessage(`${getShownName(pokemon)} の ${pokemon.ability}！`);
        await showMessage(`${PARADOX_STAT_LABELS[stat] || "能力"}が上がった！`);
    } else if (!active && pokemon.paradoxFieldNotified) {
        pokemon.paradoxFieldNotified = false;
        if (!pokemon.ancientBoostActivated) {
            await showMessage(`${getShownName(pokemon)} の ${pokemon.ability}の こうかが なくなった！`);
        }
    }
}

// 最も高い実数値を判定。こだいかっせいは最高能力を1.3倍、すばやさなら1.5倍。
function getAncientBoostStat(pokemon) {
    if (!pokemon) return null;
    const stats = {
        attack: pokemon.attack,
        defense: pokemon.defense,
        spAttack: pokemon.spAttack,
        spDefense: pokemon.spDefense,
        speed: pokemon.speed
    };
    return Object.keys(stats).reduce((best, stat) =>
        stats[stat] > stats[best] ? stat : best, "attack");
}

// ===== 使用可能判定 =====
function canUseZMove(pokemon) {
    const crystalType = getZCrystalType(pokemon);
    return (
        !!pokemon &&
        !pokemon.usedZMove &&
        !!crystalType &&
        Array.isArray(pokemon.moves) &&
        pokemon.moves.some(m => m && m.type === crystalType && m.category !== undefined)
    );
}

function getMegaFormData(pokemon) {
    const mega = pokemon && MEGA_DATA[pokemon.name];
    if (!mega) return null;
    if (mega.ashForm && pokemon.item?.name === mega.ashForm.stone) return mega.ashForm.form;
    // メガシンカが2種類あるポケモンは、選んだ型のメガシンカになる
    if (getMegaVariantList(pokemon.name)) return getMegaVariantByKey(pokemon.name, pokemon.megaVariant).form;
    return mega.form || null;
}

// 1試合につき、各陣営1回だけメガシンカできる（同じ陣営の誰かが既にメガシンカ済みなら不可）
function teamHasAlreadyMegaEvolved(pokemon) {
    for (const team of [playerTeam, opponentTeam]) {
        if (Array.isArray(team) && team.includes(pokemon)) {
            return team.some(member => member && member !== pokemon && member.megaEvolved);
        }
    }
    return false;
}

function canMegaEvolve(pokemon) {
    if (pokemon.megaEvolved) return false;
    if (teamHasAlreadyMegaEvolved(pokemon)) return false;
    const mega = pokemon && MEGA_DATA[pokemon.name];
    const form = getMegaFormData(pokemon);
    if (!mega || !form) return false;
    const requiredStone = mega.ashForm && pokemon.item?.name === mega.ashForm.stone
        ? mega.ashForm.stone
        : mega.stone;
    return pokemon.item?.name === requiredStone;
}
    

function createZMove(move) {

    if (move.category === "status") {
        return {
            name: move.name,
            type: move.type,
            power: 0,
            accuracy: 999,
            category: "status",
            priority: move.priority || 0,   
            pp: 1,
            currentPp: 1,
            isZMove: true
        };
    }

    if (
        move.category !== "physical" &&
        move.category !== "special"
    ) return null;

    return {
        name: Z_MOVE_NAMES[move.type],
        type: move.type,
        power: getZPower(move.power),
        accuracy: 999,
        category: move.category,
        pp:1,
        currentPp:1,
        isZMove:true
    };
}

function useZMove(pokemon){

    if(
        pokemon.usedZMove ||
        !pokemon.selectedZMove ||
        pokemon.selectedZMove.type !== getZCrystalType(pokemon)
    ) return null;

    pokemon.usedZMove=true;

    return createZMove(
        pokemon.selectedZMove
    );
}
    // 現在表示中のポケモン画像の矩形に、波の表示レイヤーを正確に重ねる。
    function playStatStageWave(pokemon, direction) {
        const isPlayer = pokemon === playerPokemon;
        const isOpponent = pokemon === opponentPokemon;
        if (!isPlayer && !isOpponent) return;

        const sprite = document.getElementById(isPlayer ? 'player-sprite' : 'opponent-sprite');
        const stage = sprite?.closest('.pokemon-sprite-stage');
        if (!sprite || !stage || !sprite.getClientRects().length) return;

        const spriteRect = sprite.getBoundingClientRect();
        const stageRect = stage.getBoundingClientRect();
        if (spriteRect.width <= 0 || spriteRect.height <= 0) return;

        const wave = document.createElement('div');
        wave.className = 'stat-stage-wave ' + direction;
        wave.setAttribute('aria-hidden', 'true');
        Object.assign(wave.style, {
            left: (spriteRect.left - stageRect.left) + 'px',
            top: (spriteRect.top - stageRect.top) + 'px',
            width: spriteRect.width + 'px',
            height: spriteRect.height + 'px'
        });
        stage.appendChild(wave);
        wave.addEventListener('animationend', () => wave.remove(), { once: true });
        window.setTimeout(() => wave.remove(), 1100);
    }

    function attachStatStageVisuals(pokemon) {
        let stages = pokemon.statStages || {};
        const wrap = value => new Proxy(value, {
            set(target, key, value) {
                const before = Number(target[key] || 0);
                const after = Number(value || 0);
                target[key] = value;
                if (['attack','defense','spAttack','spDefense','speed','accuracy','evasion'].includes(String(key)) && after !== before) {
                    playStatStageWave(pokemon, after > before ? 'up' : 'down');
                }
                return true;
            }
        });
        let current = wrap(stages);
        Object.defineProperty(pokemon, 'statStages', {
            configurable: true,
            enumerable: true,
            get() { return current; },
            set(value) { current = wrap(value || {}); }
        });
        return pokemon;
    }

    // The rest of the script is restored here...
    function createPokemonInstance(pokemonData) {
        const instance = calculateStats(pokemonData);
        instance.partyId = pokemonData.id;
        // テラスタル用：元のタイプとテラスタイプを個体ごとに保持する。
        instance.originalTypes = Array.isArray(instance.types) ? [...instance.types] : [instance.types].filter(Boolean);
        instance.teraType = instance.originalTypes[0] || 'ノーマル';
        instance.teraActive = false;
        instance.teraUsed = false;
        instance.pendingTera = false;
        instance.dynamaxActive = false;
        instance.pendingDynamax = false;
        instance.dynamaxUsed = false;
        instance.dynamaxTurns = 0;
        instance.originalMaxHp = instance.maxHp;
        instance.currentHp = instance.maxHp;
        instance.statModifiers = { attack: 1 };
        instance.statStages = { attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0 };
        instance.status = null;
        instance.statusTurns = 0;
        instance.auroraVeil = 0;
        instance.yawnTurns = 0; instance.cursed = false;
        instance.isUsingSleepTalk = false;
        instance.lastDamageTaken = 0;
        instance.lastDamageCategory = null;
        instance.lastAttacker = null;
        instance.volatileStatus = {
    seeded: false,
    seedSource: null
};
        instance.item = null;
        instance.isFlinched = false;
        instance.usedZMove = false;
        instance.selectedZMove = null;
        instance.hasSubstitute = false;
        instance.substituteHp = 0;
        instance.stealthRock = false;
        instance.isShiny = Math.random() < 0.001;
        instance.isRampaging = false;
        instance.rampageTurns = 0;
        instance.isConfused = false;
        instance.confusionTurns = 0;
        instance.toxicCounter = 0;
        instance.lastDamageTaken = 0;
        instance.lastDamageCategory = null; // 'physical' or 'special'
        instance.moves = JSON.parse(JSON.stringify(pokemonData.moves)); // Deep copy moves
        instance.moves.forEach(m => m.currentPp = m.pp);
        instance.bloodMoonBlocked = false;
        attachStatStageVisuals(instance);
        return instance;
    }

    function getRank() {
    if (rating >= 2815) return "😎 最終1位";
    if (rating >= 2400) return "🏆 チャンピオン級";
    if (rating >= 1500) return "🟣 マスボ級";
    if (rating >= 1240) return "🟡 ハイボ級1";
    if (rating >= 1020) return "🟡 ハイボ級2";
    if (rating >= 870) return "🟡 ハイボ級3";
    if (rating >= 720) return "🟡 ハイボ級4";
    if (rating >= 610) return "🔵 スパボ級1";
    if (rating >= 500) return "🔵 スパボ級2";
    if (rating >= 430) return "🔵 スパボ級3";
    if (rating >= 360) return "🔵 スパボ級4";
    if (rating >= 300) return "🔴 モンボ級1";
    if (rating >= 250) return "🔴 モンボ級2";
    if (rating >= 200) return "🔴 モンボ級3";
    if (rating >= 150) return "🔴 モンボ級4";
    if (rating >= 100) return "⚪ ビギナー1";
    if (rating >= 50) return "⚪ ビギナー2";
    if (rating >= 20) return "⚪ ビギナー3";

    return "⚪ ビギナー4";
}

function handleRefreshLoss() {

    // 連敗管理
    loseStreak++;
    winStreak = 0;

    // 通常の敗北と同じレート計算
    const loss = Math.floor(Math.random() * 11) + 10;
    const streakPenalty = loseStreak * 2;

    if (ratingEnabled) {
        rating = Math.max(
            1,
            rating - loss - streakPenalty
        );
    }

    // 対戦中フラグを消す
    safeSessionStorage.removeItem('pokemonBattleInProgress');

    // レート変動OFFなら、リロードによる離脱も戦績・履歴に記録しない。
    if (ratingEnabled) {
        loseCount++;
        updateRating();
        saveMatchHistory('lose', playerTeam, opponentTeam);
    }
}

function updateRating() {

    ratingDisplay.innerHTML = `
        <div>レート：${rating}</div>
        <div>ランク：${getRank()}</div>
        <div>${winCount}勝　${loseCount}敗</div>
        <div>🔥${winStreak}連勝　💀${loseStreak}連敗</div>
    `;

    safeStorage.setItem("rating", rating);
    safeStorage.setItem("wins", winCount);
    safeStorage.setItem("losses", loseCount);
    safeStorage.setItem("winStreak", winStreak);
    safeStorage.setItem("loseStreak", loseStreak);
}

// 起動時にも保存されているレート情報と変動設定を表示する。
// 固定の「レート:1000」を表示したままにせず、ランク・勝敗・連勝/連敗まで反映する。
updateRating();
updateRatingToggleButton();

    function calculateStats(basePokemon) {
        const level = 50;
        const pokemon = { ...basePokemon };
        
        // ポケモンチャンピオンズ準拠：個体値は全て31固定、能力ポイントの代わりに能力ポイント（各0〜32・合計66）を使う。
        // 実数値 = 種族値から求めた基礎値 + 能力ポイント（1ポイント=実数値+1）。
        const defaultStatPoints = {
            hp: 1,
            atk: basePokemon.baseAttack >= basePokemon.baseSpAttack ? 32 : 0,
            def: 0,
            spa: basePokemon.baseSpAttack > basePokemon.baseAttack ? 32 : 0,
            spd: 0,
            spe: 32
        };
        const sp = {};
        const givenPoints = { ...defaultStatPoints, ...basePokemon.evs };
        for (const key of ['hp', 'atk', 'def', 'spa', 'spd', 'spe']) {
            sp[key] = Math.max(0, Math.min(32, Math.floor(Number(givenPoints[key]) || 0)));
        }
        const baseValue = (base) => Math.floor((2 * base + 31) * level / 100);
        pokemon.maxHp = baseValue(basePokemon.baseHp) + level + 10 + sp.hp;
        const calcOtherStat = (base, points) => baseValue(base) + 5 + points;
        pokemon.attack = calcOtherStat(basePokemon.baseAttack, sp.atk);
        pokemon.defense = calcOtherStat(basePokemon.baseDefense, sp.def);
        pokemon.spAttack = calcOtherStat(basePokemon.baseSpAttack, sp.spa);
        pokemon.spDefense = calcOtherStat(basePokemon.baseSpDefense, sp.spd);
        pokemon.speed = calcOtherStat(basePokemon.baseSpeed, sp.spe);
       const nature = natures[pokemon.nature];

if (nature) {
    if (nature.up) {
        pokemon[nature.up] = Math.floor(pokemon[nature.up] * 1.1);
    }
    if (nature.down) {
        pokemon[nature.down] = Math.floor(pokemon[nature.down] * 0.9);
    }
}
        return pokemon;
    }
    function updateStatDisplay(pokemon, element) {
    let text = '';

    const s = pokemon.statStages;

    if (s.attack > 0) text += `Atk+${s.attack} `;
    if (s.attack < 0) text += `Atk${s.attack} `;

    if (s.spAttack > 0) text += `SpA+${s.spAttack} `;
    if (s.spAttack < 0) text += `SpA${s.spAttack} `;

    if (s.defense > 0) text += `Def+${s.defense} `;
    if (s.defense < 0) text += `Def${s.defense} `;

    if (s.spDefense > 0) text += `SpD+${s.spDefense} `;
    if (s.spDefense < 0) text += `SpD${s.spDefense} `;

    if (s.speed > 0) text += `Spe+${s.speed} `;
    if (s.speed < 0) text += `Spe${s.speed} `;

    element.textContent = text.trim();
}
function getShownName(pokemon){
    if (!pokemon) return '';

    // イリュージョンが解除されるまでは、変身先の名前だけを表示。
    if (
        pokemon.ability === "イリュージョン" &&
        !pokemon.diszoroaBroken &&
        pokemon.disguiseData?.name
    ) {
        return pokemon.disguiseData.name;
    }

    return pokemon.name;
}
    // ============================================================
    // 選出数：CPU対戦は6匹→見せ合いで3匹、オンライン対戦は従来どおり3匹
    // ============================================================
    function getPickCount() { return 6; }  // 持ち寄る数。最終的に場へ出すのは3匹

    let pendingDifficultyLevel = 'normal';
    let tpSelected = [];
    let tpTimerId = null;
    const TP_TIME_LIMIT = 90;

    function stopTeamPreviewTimer() {
        if (tpTimerId) { clearInterval(tpTimerId); tpTimerId = null; }
    }

    function showTeamPreview(difficultyKey) {
        pendingDifficultyLevel = difficultyKey;
        tpSelected = [];
        if (onlineMode) {
            onlineShowOnly('preview');   // 待機画面などを隠して見せ合い画面だけ表示
        } else {
            [selectionScreen, itemSelectionScreen, opponentSelectionScreen, opponentItemSelectionScreen, difficultySelectionScreen].forEach(el => { if (el) el.style.display = 'none'; });
            const tera = document.getElementById('tera-selection-screen');
            if (tera) tera.style.display = 'none';
            battleScreen.style.display = 'none';
        }
        teamPreviewScreen.style.display = 'block';
        renderTeamPreview();

        stopTeamPreviewTimer();
        let remain = TP_TIME_LIMIT;
        const timerBox = document.getElementById('tp-timer');
        const timerText = document.getElementById('tp-timer-text');
        const draw = () => {
            const m = String(Math.floor(remain / 60)).padStart(2, '0');
            const s = String(remain % 60).padStart(2, '0');
            timerText.textContent = `${m}:${s}`;
            timerBox.classList.toggle('is-low', remain <= 10);
        };
        draw();
        tpTimerId = setInterval(() => {
            // 画面が閉じられていたら止める
            if (teamPreviewScreen.style.display === 'none' || gameContainer.style.display === 'none') { stopTeamPreviewTimer(); return; }
            remain--;
            draw();
            if (remain <= 0) {
                stopTeamPreviewTimer();
                // 時間切れ：足りない分は上から順に自動で選ぶ
                for (let i = 0; i < selectedPlayerKeys.length && tpSelected.length < 3; i++) {
                    if (!tpSelected.includes(i)) tpSelected.push(i);
                }
                confirmTeamPreview();
            }
        }, 1000);
    }

    function renderTeamPreview() {
        const makeCard = (key, idx, isPlayer) => {
            const p = pokemonBaseData[key] || customOriginalPokemonBaseData[key];
            const card = document.createElement(isPlayer ? 'button' : 'div');
            if (isPlayer) card.type = 'button';
            card.className = 'tp-card' + (isPlayer ? ' tp-clickable' : '');
            const img = document.createElement('img');
            img.alt = p ? p.name : '';
            if (p) setPokemonSprite(img, { id: p.id });
            const name = document.createElement('span');
            name.textContent = p ? p.name : key;
            const lv = document.createElement('span');
            lv.className = 'tp-lv';
            lv.textContent = 'Lv.50';
            const types = document.createElement('span');
            types.className = 'tp-types';
            types.textContent = p ? (p.types || []).join('/') : '';
            card.append(img, name, lv, types);

            // カーソルを合わせたらポケモンの詳細(ツールチップ)を表示（自分・相手どちらも）
            if (p) {
                const itemLabel = isPlayer
                    ? (selectedPlayerItemNames[idx] || 'なし')
                    : '？？？';   // 相手の持ち物は見せ合いでは分からない
                const tpPlace = (e) => {
                    let left = e.clientX + 20;
                    let top = e.clientY + 20;
                    if (left + selectionTooltip.offsetWidth > window.innerWidth) {
                        left = e.clientX - selectionTooltip.offsetWidth - 20;
                    }
                    if (top + selectionTooltip.offsetHeight > window.innerHeight) {
                        top = e.clientY - selectionTooltip.offsetHeight - 20;
                    }
                    selectionTooltip.style.left = `${Math.max(0, left)}px`;
                    selectionTooltip.style.top = `${Math.max(0, top)}px`;
                };
                const tpShow = (e) => {
                    // 相手のツールチップでは、技と能力ポイントは表示しない
                    selectionTooltip.innerHTML = isPlayer
                        ? getTooltipContent({ ...((itemLabel === 'メガストーン' && getMegaVariantList(p.name)) ? { ...applyMegaVariantSet(p, selectedPlayerMegaVariants[key]), megaVariant: selectedPlayerMegaVariants[key] } : p), item: { name: itemLabel } })
                        : `
        <p class="font-bold text-xs">${p.name}</p>
        <p class="text-xs">タイプ: ${(p.types || []).join(' / ')}</p>
        <p class="text-xs">とくせい: ${p.ability}</p>
        <p class="text-xs">せいかく: ${p.nature}</p>
        <p class="text-xs">もちもの: ${itemLabel}</p>
        <p class="mt-1 text-xs">H:${p.baseHp} A:${p.baseAttack} B:${p.baseDefense}</p>
        <p class="text-xs">C:${p.baseSpAttack} D:${p.baseSpDefense} S:${p.baseSpeed}</p>
    `;
                    selectionTooltip.style.display = 'block';
                    tpPlace(e);
                };
                card.addEventListener('mouseenter', tpShow);
                card.addEventListener('mousemove', (e) => {
                    if (selectionTooltip.style.display !== 'block') tpShow(e);
                    else tpPlace(e);
                });
                card.addEventListener('mouseleave', () => {
                    selectionTooltip.style.display = 'none';
                });
            }

            if (isPlayer) {
                const item = document.createElement('span');
                item.className = 'tp-item';
                item.textContent = selectedPlayerItemNames[idx] || '';
                card.appendChild(item);
                const order = tpSelected.indexOf(idx);
                if (order >= 0) {
                    card.classList.add('is-picked');
                    const badge = document.createElement('span');
                    badge.className = 'tp-badge';
                    badge.textContent = String(order + 1);
                    card.appendChild(badge);
                }
                card.setAttribute('aria-pressed', String(order >= 0));
                card.onclick = () => {
                    const pos = tpSelected.indexOf(idx);
                    if (pos >= 0) tpSelected.splice(pos, 1);
                    else if (tpSelected.length < 3) tpSelected.push(idx);
                    renderTeamPreview();
                };
            }
            return card;
        };

        const pList = document.getElementById('tp-player-list');
        const oList = document.getElementById('tp-opponent-list');
        pList.innerHTML = '';
        oList.innerHTML = '';
        selectedPlayerKeys.forEach((key, i) => pList.appendChild(makeCard(key, i, true)));
        (onlineMode ? (onlineRemotePartyKeys || []) : selectedOpponentKeys).forEach((key, i) => oList.appendChild(makeCard(key, i, false)));

        const orderEl = document.getElementById('tp-order');
        const marks = ['①', '②', '③'];
        orderEl.textContent = tpSelected.length
            ? '出す順番： ' + tpSelected.map((idx, n) => `${marks[n]} ${pokemonBaseData[selectedPlayerKeys[idx]]?.name || ''}`).join('　')
            : 'ポケモンを タップして 3匹 えらんでね（1匹目が さいしょに でるよ）';

        const confirmBtn = document.getElementById('tp-confirm-button');
        confirmBtn.disabled = tpSelected.length !== 3;
        confirmBtn.textContent = tpSelected.length === 3 ? 'この3匹で決定' : `あと ${3 - tpSelected.length}匹選んでね`;
        document.getElementById('tp-reset-button').onclick = () => { tpSelected = []; renderTeamPreview(); };
        confirmBtn.onclick = confirmTeamPreview;
    }

    // CPUが、相手(自分)の6匹を見ながら自分の6匹から3匹を選ぶ
    function cpuChooseTeamIndices(difficultyKey) {
        // V12: 相手6匹との相性から「負けにくい3匹」を選ぶ（失敗時は下の従来ロジック）
        if (difficultyKey !== 'easy' && window.AI_V12 && typeof window.AI_V12.chooseTeam === 'function') {
            try {
                const v12 = window.AI_V12.chooseTeam(selectedOpponentKeys, selectedPlayerKeys, selectedOpponentItemNames, difficultyKey);
                if (Array.isArray(v12) && v12.length === 3) return v12;
            } catch (e) { console.warn('[AI V12] team select failed', e); }
        }
        const cpuKeys = selectedOpponentKeys;
        const idxs = cpuKeys.map((_, i) => i);
        if (difficultyKey === 'easy') {
            for (let i = idxs.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [idxs[i], idxs[j]] = [idxs[j], idxs[i]];
            }
            return idxs.slice(0, 3);
        }
        const eff = (atkType, defTypes) => (defTypes || []).reduce((m, d) => m * (typeChart[atkType]?.[d] ?? 1), 1);
        const bestMove = (p, defTypes) => {
            let best = 0;
            (p.moves || []).forEach(mv => {
                if (!mv || !mv.power) return;
                const stab = (p.types || []).includes(mv.type) ? 1.5 : 1;
                const v = eff(mv.type, defTypes) * stab * Math.min(mv.power, 120) / 100;
                if (v > best) best = v;
            });
            return best;
        };
        const scored = idxs.map(i => {
            const me = pokemonBaseData[cpuKeys[i]];
            let s = 0;
            if (me) {
                selectedPlayerKeys.forEach(pk => {
                    const foe = pokemonBaseData[pk];
                    if (!foe) return;
                    s += bestMove(me, foe.types) - bestMove(foe, me.types) * 0.8;
                });
                const bst = me.baseHp + me.baseAttack + me.baseDefense + me.baseSpAttack + me.baseSpDefense + me.baseSpeed;
                s += bst / 400;
            }
            if (difficultyKey !== 'hard') s += Math.random() * 3; // ノーマルは少しブレる
            return { i, s };
        });
        scored.sort((a, b) => b.s - a.s);
        return scored.slice(0, 3).map(x => x.i);
    }

    function confirmTeamPreview() {
        if (typeof selectionTooltip !== 'undefined' && selectionTooltip) selectionTooltip.style.display = 'none';
        if (tpSelected.length !== 3) return;
        stopTeamPreviewTimer();
        const pIdx = [...tpSelected];

        if (onlineMode) {
            // 対人戦：自分の3匹だけを確定し、テラスタイプ選択→従来の team 送信へ進む
            const pkO = selectedPlayerKeys, piO = selectedPlayerItemNames;
            selectedPlayerKeys = pIdx.map(i => pkO[i]);
            selectedPlayerItemNames = pIdx.map(i => piO[i]);
            currentPlayerItemIndex = 3;
            teamPreviewScreen.style.display = 'none';
            onlineTeraSelectionStarted = true;
            beginTeraSelection('player');
            return;
        }

        const cIdx = cpuChooseTeamIndices(pendingDifficultyLevel);

        const pk = selectedPlayerKeys, pi = selectedPlayerItemNames;
        const ck = selectedOpponentKeys, ci = selectedOpponentItemNames;
        opponentPartyKeys = [...ck];
        selectedPlayerKeys = pIdx.map(i => pk[i]);
        selectedPlayerItemNames = pIdx.map(i => pi[i]);
        selectedOpponentKeys = cIdx.map(i => ck[i]);
        selectedOpponentItemNames = cIdx.map(i => ci[i]);
        currentPlayerItemIndex = 3;
        currentOpponentItemIndex = 3;

        // 相手のテラスタイプは、最終的に選ばれた3匹に対してCPUが決める
        // V12.1: 相手の3匹との1対1の勝敗が一番伸びるタイプを選ぶ（失敗時は従来のランダム）
        let v12TeraTypes = null;
        if (teraRuleEnabled && pendingDifficultyLevel !== 'easy' && window.AI_V12 && typeof window.AI_V12.chooseTeraTypes === 'function') {
            try {
                v12TeraTypes = window.AI_V12.chooseTeraTypes(selectedOpponentKeys, selectedOpponentItemNames, selectedPlayerKeys, selectedPlayerItemNames, pendingDifficultyLevel);
                if (!Array.isArray(v12TeraTypes) || v12TeraTypes.length !== selectedOpponentKeys.length || v12TeraTypes.some(t => !TERA_TYPES.includes(t))) v12TeraTypes = null;
            } catch (e) { console.warn('[AI V12] tera type select failed', e); v12TeraTypes = null; }
        }
        selectedOpponentTeraTypes = selectedOpponentKeys.map((key, i) =>
            teraRuleEnabled
                ? (v12TeraTypes ? v12TeraTypes[i] : pickOpponentTeraType(key))
                : ((pokemonBaseData[key]?.types || ['ノーマル'])[0])
        );

        teamPreviewScreen.style.display = 'none';
        // 自分のテラスタイプ選択（ルールOFFなら自動でスキップされ、そのままバトル開始）
        beginTeraSelection('player');
    }

    function showPlayerSelection() {
        // オンラインでも1人用と同じ手動3匹選出を使用する。
        // 「ランダムにえらぶ」は任意で残し、手動選択を基本にする。
        // 選出画面だけを表示（オープニングとの二重表示を防止）
        gameContainer.style.display = 'block';
        openingScreen.classList.add('hidden');
        openingScreen.style.display = 'none';
        historyScreen.classList.add('hidden');
        historyScreen.style.display = 'none';
        if (typeof onlineLobby !== 'undefined' && onlineLobby) onlineLobby.style.display = 'none';

        itemSelectionScreen.style.display = 'none';
        opponentSelectionScreen.style.display = 'none';
        opponentItemSelectionScreen.style.display = 'none';
        difficultySelectionScreen.style.display = 'none'; if (typeof teamPreviewScreen !== 'undefined' && teamPreviewScreen) teamPreviewScreen.style.display = 'none';
        battleScreen.style.display = 'none';
        screenOverlay.classList.remove('active');

        if(document.getElementById('mode-selection-screen')) document.getElementById('mode-selection-screen').style.display = 'none';
        selectionScreen.style.display = 'block';
        if (selectionTitle) selectionTitle.textContent = 'パーティの ポケモンを 6匹 えらんでくれ！（このあと 3匹に しぼります）';
        updateUseRegisteredPartyButton();

        pokemonSelectionGrid.innerHTML = '';
        ensurePokemonToolbar('player'); resetPokemonFilters('player');
        for (const key in pokemonBaseData) {
            const p = pokemonBaseData[key];
            const card = document.createElement('div');
            card.className = "nes-container bg-white p-2 text-center cursor-pointer pokemon-card";
            card.dataset.pokemonKey = key;
            card.onclick = () => handlePlayerPokemonSelect(key);      
            let imgSrc = getSpriteUrl({id: p.id});
            const imgSizeClass = p.id === 'eternatus-eternamax' ? 'h-24' : 'h-20';
            card.innerHTML = `<img src="${imgSrc}" alt="${p.name}" class="mx-auto ${imgSizeClass}"><p class="mt-2 text-xs sm:text-sm">${p.name}</p>`;
            const cardSprite = card.querySelector('img');
            if (cardSprite) setPokemonSprite(cardSprite, {id:p.id}, false);
            
            card.addEventListener('mouseover', (e) => {
               selectionTooltip.innerHTML = buildSelectionTooltipHtml(p);
                selectionTooltip.style.display = 'block';

                selectionTooltip.style.left = `${e.pageX + 20}px`;
                selectionTooltip.style.top = `${e.pageY + 20}px`;
            });
card.addEventListener('mousemove', (e) => {

    let left = e.clientX + 20;
    let top = e.clientY + 20;

    // 右にはみ出す場合は左側へ
    if (left + selectionTooltip.offsetWidth > window.innerWidth) {
        left = e.clientX - selectionTooltip.offsetWidth - 20;
    }

    // 下にはみ出す場合は上側へ
    if (top + selectionTooltip.offsetHeight > window.innerHeight) {
        top = e.clientY - selectionTooltip.offsetHeight - 20;
    }

    selectionTooltip.style.left = `${left}px`;
    selectionTooltip.style.top = `${top}px`;
});

                card.addEventListener('mouseout', () => {
                selectionTooltip.style.display = 'none';
            });

            pokemonSelectionGrid.appendChild(card);
        }
        updatePokemonSelectionPreview('player');
    }
    

function updatePokemonSelectionPreview(side) {
    const isPlayer = side === 'player';
    const keys = isPlayer ? selectedPlayerKeys : selectedOpponentKeys;
    const root = document.getElementById(isPlayer ? 'player-selection-preview' : 'opponent-selection-preview');
    const grid = isPlayer ? pokemonSelectionGrid : opponentPokemonSelectionGrid;
    if (!root || !grid) return;
    root.innerHTML = '';
    const heading = document.createElement('strong');
    heading.textContent = `選出 ${keys.length}/${getPickCount()}`;
    root.appendChild(heading);
    for (let i = 0; i < getPickCount(); i++) {
        const key = keys[i];
        const slot = document.createElement('div');
        slot.className = 'preview-slot';
        if (key && pokemonBaseData[key]) {
            const pokemon = pokemonBaseData[key];
            const img = document.createElement('img');
            setPokemonSprite(img, {id:pokemon.id});
            img.alt = '';
            const name = document.createElement('span');
            name.textContent = pokemon.name;
            slot.append(img,name);
        } else {
            slot.classList.add('preview-empty');
            slot.textContent = `${i+1}匹目：未選択`;
        }
        root.appendChild(slot);
    }
    if (typeof pokemonFilterState !== 'undefined' && pokemonFilterState[side]) applyPokemonFilters(side);
    grid.querySelectorAll('.pokemon-card').forEach(card => {
        const selected = keys.includes(card.dataset.pokemonKey);
        card.classList.toggle('is-selected', selected);
        card.classList.remove('ring-4', 'ring-red-500');
        card.setAttribute('aria-pressed', String(selected));
    });
    const confirmButton = isPlayer ? confirmPlayerSelectionButton : confirmOpponentSelectionButton;
    const randomButton = document.getElementById(isPlayer ? 'random-player-button' : 'random-opponent-button');
    const teamIsComplete = keys.length === getPickCount();

    // 3匹そろったら、下部には決定ボタンだけを表示する。
    if (randomButton) randomButton.classList.toggle('hidden', teamIsComplete);
    if (confirmButton) {
        confirmButton.disabled = !teamIsComplete;
        confirmButton.textContent = teamIsComplete ? `この${getPickCount()}匹で決定` : `あと ${getPickCount() - keys.length}匹選ぶと決定できます`;
    }
}

function handlePlayerPokemonSelect(key) {
    const selectedIndex = selectedPlayerKeys.indexOf(key);
    if (selectedIndex >= 0) {
        selectedPlayerKeys.splice(selectedIndex, 1);
        updatePokemonSelectionPreview('player');
        showMessage(`${pokemonBaseData[key]?.name || 'ポケモン'}の選択を解除しました`);
        return;
    }
    if (selectedPlayerKeys.length >= getPickCount()) return;

    selectedPlayerKeys.push(key);
    updatePokemonSelectionPreview('player');
    if (selectedPlayerKeys.length < getPickCount()) {
        showMessage(`あと ${getPickCount() - selectedPlayerKeys.length}体 えらんでください`);
    } else {
        showMessage(`${getPickCount()}匹選び終わりました。選択済みカードを押すと解除できます`);
    }
}

function selectRandomPlayerPokemon() {

    const playerKeys = Object.keys(pokemonBaseData);

    selectedPlayerKeys = [];

    // 3匹を重複なしでランダム選出
    while (selectedPlayerKeys.length < getPickCount()) {

        const key =
            playerKeys[
                Math.floor(
                    Math.random() * playerKeys.length
                )
            ];

        if (!selectedPlayerKeys.includes(key)) {
            selectedPlayerKeys.push(key);
        }
    }

    updatePokemonSelectionPreview('player');

    // 持ち物選択を最初から開始
    currentPlayerItemIndex = 0;
    selectedPlayerItemNames = [];

    showItemSelection();
}
    
    function updateItemSelectionPreview(side) {
    const isPlayer = side === 'player';
    const keys = isPlayer ? selectedPlayerKeys : selectedOpponentKeys;
    const names = isPlayer ? selectedPlayerItemNames : selectedOpponentItemNames;
    const root = document.getElementById(isPlayer ? 'player-item-selection-preview' : 'opponent-item-selection-preview');
    const grid = isPlayer ? itemSelectionGrid : opponentItemSelectionGrid;
    const confirmButton = isPlayer ? confirmPlayerItemsButton : confirmOpponentItemsButton;
    if (!root || !grid) return;

    root.innerHTML = '';
    const heading = document.createElement('strong');
    heading.textContent = `持ち物 ${names.length}/${getPickCount()}`;
    root.appendChild(heading);

    for (let i = 0; i < getPickCount(); i++) {
        const slot = document.createElement('div');
        slot.className = 'preview-slot';
        const pokemon = pokemonBaseData[keys[i]];
        if (pokemon) {
            const name = document.createElement('span');
            name.textContent = pokemon.name;
            const item = document.createElement('span');
            item.textContent = names[i] || '持ち物未選択';
            if (names[i] === 'メガストーン' && getMegaVariantList(pokemon.name)) {
                const vm = isPlayer ? selectedPlayerMegaVariants : selectedOpponentMegaVariants;
                item.textContent = 'メガストーン（' + megaVariantText(pokemon.name, vm[keys[i]]) + '）';
            }
            slot.append(name, item);
            if (names[i]) {
                slot.style.cursor = 'pointer';
                slot.title = 'タップで持ち物を外す';
                slot.onclick = () => {
                    names.splice(i, 1);
                    if (isPlayer) currentPlayerItemIndex = names.length; else currentOpponentItemIndex = names.length;
                    updateItemSelectionPreview(side);
                };
            }
        } else {
            slot.classList.add('preview-empty');
            slot.textContent = `${i + 1}匹目：未選択`;
        }
        root.appendChild(slot);
    }

    grid.querySelectorAll('.item-card').forEach(card => {
        const itemName = card.dataset.itemName;
        const selected = names.includes(itemName);
        const takenByOther = names.includes(itemName) && !selected;
        card.classList.toggle('is-selected', selected);
        const countLabel = card.querySelector('p');
        if (countLabel) {
            const n = names.filter(x => x === itemName).length;
            countLabel.textContent = itemName + (itemName === 'メガストーン' && n > 1 ? ` ×${n}` : '');
        }
        card.disabled = takenByOther;
        card.setAttribute('aria-pressed', String(selected));
    });
    if (confirmButton) {
        confirmButton.disabled = names.length !== getPickCount();
        confirmButton.textContent = names.length === getPickCount() ? `この${getPickCount()}匹の持ち物で決定` : `あと ${getPickCount() - names.length}個選ぶと決定できます`;
    }
}

function showItemSelection() {
    selectionScreen.style.display = 'none';
    itemSelectionScreen.style.display = 'block';
    itemSelectionGrid.innerHTML = '';

    const currentPokemonKey = selectedPlayerKeys[selectedPlayerItemNames.length];
    const currentPokemon = pokemonBaseData[currentPokemonKey];
    itemSelectionTitle.textContent = currentPokemon
        ? `${currentPokemon.name}たちの もちものを えらんでくれ！`
        : 'もちものを えらんでくれ！';

    for (const key in items) {
        const item = items[key];
        const card = document.createElement('button');
        card.type = 'button';
        card.dataset.itemName = item.name;
        card.className = "nes-container bg-white p-4 text-center cursor-pointer item-card w-48";
        card.onclick = () => handlePlayerItemSelect(item.name);
        const itemIcon = createBattleAssetImage(getItemIconUrl(item.name), item.name, 'w-12 h-12 object-contain mx-auto mb-2');
        if (itemIcon) card.appendChild(itemIcon);
        const itemNameLabel = document.createElement('p');
        itemNameLabel.className = 'text-sm font-bold';
        itemNameLabel.textContent = item.name;
        const itemDescription = document.createElement('p');
        itemDescription.className = 'mt-2 text-xs';
        itemDescription.textContent = item.description;
        card.append(itemNameLabel, itemDescription);
        itemSelectionGrid.appendChild(card);
    }
    ensureItemToolbar('player'); resetItemFilters('player');
    updateItemSelectionPreview('player');
}

function handlePlayerItemSelect(itemName) {
    // メガストーンだけは何回でも選べる（追加で選ぶ。枠がいっぱいのときに押すと1個外れる）。
    if (itemName === 'メガストーン') {
        if (selectedPlayerItemNames.length < getPickCount()) {
            // メガシンカが2種類あるポケモンは、ここで型（X/Yなど）を選ぶ
            const targetKey = selectedPlayerKeys[selectedPlayerItemNames.length];
            const targetBase = pokemonBaseData[targetKey];
            if (targetBase && getMegaVariantList(targetBase.name)) {
                openMegaVariantChooser(targetKey, variantKey => {
                    if (!variantKey) return;
                    if (selectedPlayerItemNames.length >= getPickCount()) return;
                    selectedPlayerMegaVariants[targetKey] = variantKey;
                    selectedPlayerItemNames.push(itemName);
                    currentPlayerItemIndex = selectedPlayerItemNames.length;
                    updateItemSelectionPreview('player');
                });
                return;
            }
            selectedPlayerItemNames.push(itemName);
        } else if (selectedPlayerItemNames.includes(itemName)) {
            selectedPlayerItemNames.splice(selectedPlayerItemNames.lastIndexOf(itemName), 1);
        }
        currentPlayerItemIndex = selectedPlayerItemNames.length;
        updateItemSelectionPreview('player');
        return;
    }
    const selectedIndex = selectedPlayerItemNames.indexOf(itemName);
    if (selectedIndex >= 0) {
        selectedPlayerItemNames.splice(selectedIndex, 1);
    } else {
        if (selectedPlayerItemNames.length >= getPickCount()) return;
        selectedPlayerItemNames.push(itemName);
    }
    currentPlayerItemIndex = selectedPlayerItemNames.length;
    updateItemSelectionPreview('player');
}
    
    function showOpponentSelection() {
        // 登録パーティーから直接進む場合も、自分の選出画面を確実に閉じる。
        selectionScreen.style.display = 'none';
        itemSelectionScreen.style.display = 'none';
        opponentSelectionScreen.style.display = 'block';

        opponentPokemonSelectionGrid.innerHTML = '';
        ensurePokemonToolbar('opponent'); resetPokemonFilters('opponent');
         for (const key in pokemonBaseData) {
            const p = pokemonBaseData[key];
            const card = document.createElement('div');
            card.className = "nes-container bg-white p-2 text-center cursor-pointer pokemon-card";
            card.dataset.pokemonKey = key;
            card.onclick = () => handleOpponentPokemonSelect(key);
            let imgSrc = getSpriteUrl({id: p.id});
            const imgSizeClass = p.id === 'eternatus-eternamax' ? 'h-24' : 'h-20';
            card.innerHTML = `<img src="${imgSrc}" alt="${p.name}" class="mx-auto ${imgSizeClass}"><p class="mt-2 text-xs sm:text-sm">${p.name}</p>`;
            const cardSprite = card.querySelector('img');
            if (cardSprite) setPokemonSprite(cardSprite, {id:p.id}, false);
            
            card.addEventListener('mouseover', (e) => {
                selectionTooltip.innerHTML = buildSelectionTooltipHtml(p);
                selectionTooltip.style.display = 'block';

                selectionTooltip.style.left = `${e.pageX + 20}px`;
                selectionTooltip.style.top = `${e.pageY + 20}px`;
            });
card.addEventListener('mousemove', (e) => {

    let left = e.clientX + 20;
    let top = e.clientY + 20;

    // 右にはみ出す場合は左側へ
    if (left + selectionTooltip.offsetWidth > window.innerWidth) {
        left = e.clientX - selectionTooltip.offsetWidth - 20;
    }

    // 下にはみ出す場合は上側へ
    if (top + selectionTooltip.offsetHeight > window.innerHeight) {
        top = e.clientY - selectionTooltip.offsetHeight - 20;
    }

    selectionTooltip.style.left = `${left}px`;
    selectionTooltip.style.top = `${top}px`;
});

                card.addEventListener('mouseout', () => {
                selectionTooltip.style.display = 'none';
            });
            
            opponentPokemonSelectionGrid.appendChild(card);
        }
        updatePokemonSelectionPreview('opponent');
        randomOpponentButton.onclick = selectRandomOpponentAndItem;
    }
    function handleOpponentPokemonSelect(key) {
    const selectedIndex = selectedOpponentKeys.indexOf(key);
    if (selectedIndex >= 0) {
        selectedOpponentKeys.splice(selectedIndex, 1);
        updatePokemonSelectionPreview('opponent');
        showMessage(`${pokemonBaseData[key]?.name || 'ポケモン'}の選択を解除しました`);
        return;
    }
    if (selectedOpponentKeys.length >= getPickCount()) return;

    selectedOpponentKeys.push(key);
    updatePokemonSelectionPreview('opponent');
    if (selectedOpponentKeys.length < getPickCount()) {
        showMessage(`あと ${getPickCount() - selectedOpponentKeys.length}体 えらんでください`);
    } else {
        showMessage(`${getPickCount()}匹選び終わりました。選択済みカードを押すと解除できます`);
    }
}
function selectRandomOpponentAndItem() {

    const opponentKeys =
        Object.keys(pokemonBaseData);

    selectedOpponentKeys = [];

    while (selectedOpponentKeys.length < getPickCount()) {

        const key =
            opponentKeys[
                Math.floor(
                    Math.random() *
                    opponentKeys.length
                )
            ];

        if (!selectedOpponentKeys.includes(key)) {
            selectedOpponentKeys.push(key);
        }
    }

    selectedOpponentItemNames = Array(getPickCount()).fill('random');

    // 6匹そろったら難易度選択へ。テラスタイプは見せ合いで3匹が決まった後に決める。
    showDifficultySelection();
}
    
    function showOpponentItemSelection() {
    opponentSelectionScreen.style.display = 'none';
    opponentItemSelectionScreen.style.display = 'block';
    opponentItemSelectionGrid.innerHTML = '';

    const currentPokemonKey = selectedOpponentKeys[selectedOpponentItemNames.length];
    const currentPokemon = pokemonBaseData[currentPokemonKey];
    opponentItemSelectionTitle.textContent = currentPokemon
        ? `${currentPokemon.name}たちの もちものを えらんでくれ！`
        : 'あいての もちものを えらんでくれ！';

    for (const key in items) {
        const item = items[key];
        const card = document.createElement('button');
        card.type = 'button';
        card.dataset.itemName = item.name;
        card.className = "nes-container bg-white p-4 text-center cursor-pointer item-card w-48";
        card.onclick = () => handleOpponentItemSelect(item.name);
        const itemIcon = createBattleAssetImage(getItemIconUrl(item.name), item.name, 'w-12 h-12 object-contain mx-auto mb-2');
        if (itemIcon) card.appendChild(itemIcon);
        const itemNameLabel = document.createElement('p');
        itemNameLabel.className = 'text-sm font-bold';
        itemNameLabel.textContent = item.name;
        const itemDescription = document.createElement('p');
        itemDescription.className = 'mt-2 text-xs';
        itemDescription.textContent = item.description;
        card.append(itemNameLabel, itemDescription);
        opponentItemSelectionGrid.appendChild(card);
    }
    ensureItemToolbar('opponent'); resetItemFilters('opponent');
    updateItemSelectionPreview('opponent');
}

function handleOpponentItemSelect(itemName) {
    // メガストーンだけは何回でも選べる（追加で選ぶ。枠がいっぱいのときに押すと1個外れる）。
    if (itemName === 'メガストーン') {
        if (selectedOpponentItemNames.length < getPickCount()) {
            // メガシンカが2種類あるポケモンは、ここで型（X/Yなど）を選ぶ
            const targetKey = selectedOpponentKeys[selectedOpponentItemNames.length];
            const targetBase = pokemonBaseData[targetKey];
            if (targetBase && getMegaVariantList(targetBase.name)) {
                openMegaVariantChooser(targetKey, variantKey => {
                    if (!variantKey) return;
                    if (selectedOpponentItemNames.length >= getPickCount()) return;
                    selectedOpponentMegaVariants[targetKey] = variantKey;
                    selectedOpponentItemNames.push(itemName);
                    currentOpponentItemIndex = selectedOpponentItemNames.length;
                    updateItemSelectionPreview('opponent');
                });
                return;
            }
            selectedOpponentItemNames.push(itemName);
        } else if (selectedOpponentItemNames.includes(itemName)) {
            selectedOpponentItemNames.splice(selectedOpponentItemNames.lastIndexOf(itemName), 1);
        }
        currentOpponentItemIndex = selectedOpponentItemNames.length;
        updateItemSelectionPreview('opponent');
        return;
    }
    const selectedIndex = selectedOpponentItemNames.indexOf(itemName);
    if (selectedIndex >= 0) {
        selectedOpponentItemNames.splice(selectedIndex, 1);
    } else {
        if (selectedOpponentItemNames.length >= getPickCount()) return;
        selectedOpponentItemNames.push(itemName);
    }
    currentOpponentItemIndex = selectedOpponentItemNames.length;
    updateItemSelectionPreview('opponent');
}
    
    // 相手のテラスタイプ候補：
    //  (a) 自分の技に含まれるタイプ
    //  (b) 元タイプの弱点(等倍超え)の攻撃をすべて「いまひとつ」か「効果なし」にできるタイプ
    // のどちらかからランダムに選ぶ。候補が空なら元の1つ目のタイプ。
    function pickOpponentTeraType(key) {
        const data = pokemonBaseData[key] || {};
        const origTypes = Array.isArray(data.types) ? data.types : [data.types].filter(Boolean);
        const candidates = new Set();

        // (a) 技のタイプ
        (data.moves || []).forEach(m => {
            if (m && TERA_TYPES.includes(m.type)) candidates.add(m.type);
        });

        // (b) 弱点を消せるタイプ
        const weakTypes = TERA_TYPES.filter(att => {
            let mult = 1;
            origTypes.forEach(def => { mult *= (typeChart[att]?.[def] ?? 1); });
            return mult > 1;
        });
        if (weakTypes.length > 0) {
            TERA_TYPES.forEach(t => {
                if (weakTypes.every(att => (typeChart[att]?.[t] ?? 1) < 1)) candidates.add(t);
            });
        }

        const list = [...candidates];
        if (list.length === 0) return origTypes[0] || 'ノーマル';
        return list[Math.floor(Math.random() * list.length)];
    }

    function beginTeraSelection(side) {
        currentTeraSelectionSide = side;
        currentTeraSelectionIndex = 0;
        const keys = side === 'player' ? selectedPlayerKeys : selectedOpponentKeys;
        const target = side === 'player' ? selectedPlayerTeraTypes : selectedOpponentTeraTypes;
        target.length = 0;
        // ルールOFF時は元タイプを割り当てて画面を飛ばす。オンラインでも両端末が同じ設定になる。
        if (!teraRuleEnabled) {
            target.push(...keys.map(key => { const p = pokemonBaseData[key]; return (p && p.types && p.types[0]) || 'ノーマル'; }));
            finishTeraSelection(side);
            return;
        }
        showTeraSelection();
    }

    function showTeraSelection() {
        const side = currentTeraSelectionSide;
        const keys = side === 'player' ? selectedPlayerKeys : selectedOpponentKeys;
        const target = side === 'player' ? selectedPlayerTeraTypes : selectedOpponentTeraTypes;
        const key = keys[currentTeraSelectionIndex];
        const base = pokemonBaseData[key];
        const screen = document.getElementById('tera-selection-screen');
        const title = document.getElementById('tera-selection-title');
        const progress = document.getElementById('tera-selection-progress');
        const grid = document.getElementById('tera-selection-grid');
        if (!screen || !title || !progress || !grid || !base) return;
        if (onlineMode) onlineShowOnly('tera');
        else {
            [selectionScreen, itemSelectionScreen, opponentSelectionScreen, opponentItemSelectionScreen, difficultySelectionScreen].forEach(el => { if (el) el.style.display = 'none'; });
            screen.style.display = 'block';
        }
        title.textContent = `${side === 'player' ? '自分' : '相手'}：${base.name}の テラスタイプを えらんでくれ！`;
        progress.textContent = `${currentTeraSelectionIndex + 1} / 3匹目`;
        grid.innerHTML = '';
        const originalType = (base.types && base.types[0]) || 'ノーマル';
        TERA_TYPES_WITH_STELLAR.forEach(type => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = `nes-container bg-white p-3 text-center cursor-pointer item-card w-28 ${type === originalType ? 'ring-2 ring-cyan-500' : ''}`;
            card.style.color = '#111';
            card.innerHTML = `<p class="font-bold">${type}</p>${type === originalType ? '<p class="text-xs mt-1">元タイプ</p>' : ''}`;
            card.onclick = () => {
                target.push(type);
                currentTeraSelectionIndex++;
                if (currentTeraSelectionIndex < 3) showTeraSelection();
                else finishTeraSelection(side);
            };
            grid.appendChild(card);
        });
    }

    function finishTeraSelection(side) {
        const screen = document.getElementById('tera-selection-screen');
        if (screen) screen.style.display = 'none';
        if (side === 'player') {
            if (onlineMode) { onlineSubmitLocalTeam(); return; }
            startGame(pendingDifficultyLevel);
            return;
        }
        startGame(pendingDifficultyLevel);
    }

    function showDifficultySelection() {
        opponentSelectionScreen.style.display = 'none';
        opponentItemSelectionScreen.style.display = 'none';
        difficultySelectionScreen.style.display = 'block';

        difficultySelectionGrid.innerHTML = '';
        for (const key in difficulties) {
            const diff = difficulties[key];
            const card = document.createElement('button');
            card.className = "nes-container bg-white p-4 text-center cursor-pointer difficulty-card w-48";
            card.onclick = () => showTeamPreview(key);
            card.innerHTML = `<p class="text-sm font-bold">${diff.name}</p><p class="mt-2 text-xs">${diff.description}</p>`;
            difficultySelectionGrid.appendChild(card);
        }
    }

    function resetStatDisplays() {
    document.getElementById('player-stat-display').textContent = '';
    document.getElementById('opponent-stat-display').textContent = '';
}
    
function startGame(difficultyLevel) {
    battleEndProcessed = false;
    battleLog.length = 0; battleLogFinished = false;
    if (!teraRuleEnabled) {
        selectedPlayerTeraTypes = selectedPlayerKeys.map(key => (pokemonBaseData[key]?.types || ['ノーマル'])[0]);
        selectedOpponentTeraTypes = selectedOpponentKeys.map(key => (pokemonBaseData[key]?.types || ['ノーマル'])[0]);
    }
    difficulty = difficultyLevel;

    // 新しい試合なのでステルスロックをリセット
    playerStealthRock = false;
    opponentStealthRock = false;
    playerSpikes = 0; opponentSpikes = 0; playerWish = null; opponentWish = null;

    // ========================================================
    // 3匹のチームを作成
    // ========================================================

    playerTeam = selectedPlayerKeys.map((key, index) => {

        let playerBaseData = pokemonBaseData[key];
        let playerVariantKey = null;
        if (selectedPlayerItemNames[index] === 'メガストーン' && getMegaVariantList(playerBaseData.name)) {
            playerVariantKey = getMegaVariantByKey(playerBaseData.name, selectedPlayerMegaVariants[key]).key;
            playerBaseData = applyMegaVariantSet(playerBaseData, playerVariantKey);
        }
        const pokemon = createPokemonInstance(playerBaseData);
        pokemon.megaVariant = playerVariantKey;

        pokemon.item = {
            name: selectedPlayerItemNames[index],
            used: false
        };

        pokemon.usedZMove = false;
        pokemon.pendingMega = false;
        pokemon.megaEvolved = false;
        if (selectedPlayerTeraTypes[index] && TERA_TYPES_WITH_STELLAR.includes(selectedPlayerTeraTypes[index])) pokemon.teraType = selectedPlayerTeraTypes[index];

        applyIllusion(pokemon);
        initZData(pokemon);

        return pokemon;
    });

    opponentTeam = selectedOpponentKeys.map((key, index) => {

        const itemName =
            selectedOpponentItemNames[index] === 'random'
                ? determineOpponentItem(
                    pokemonBaseData[key]
                )
                : selectedOpponentItemNames[index];

        let opponentBaseData = customOriginalPokemonBaseData[key] || pokemonBaseData[key];
        let opponentVariantKey = null;
        if (itemName === 'メガストーン' && getMegaVariantList(opponentBaseData.name)) {
            const vlist = getMegaVariantList(opponentBaseData.name);
            // 型を選んでいない（おまかせ）の場合はランダム
            opponentVariantKey = (selectedOpponentMegaVariants[key] && getMegaVariantByKey(opponentBaseData.name, selectedOpponentMegaVariants[key]).key)
                || vlist[Math.floor(Math.random() * vlist.length)].key;
            opponentBaseData = applyMegaVariantSet(opponentBaseData, opponentVariantKey);
        }
        const pokemon = createPokemonInstance(opponentBaseData);
        pokemon.megaVariant = opponentVariantKey;

        pokemon.item = {
            name: itemName,
            used: false
        };

        pokemon.usedZMove = false;
        pokemon.pendingMega = false;
        pokemon.megaEvolved = false;
        if (selectedOpponentTeraTypes[index] && TERA_TYPES_WITH_STELLAR.includes(selectedOpponentTeraTypes[index])) pokemon.teraType = selectedOpponentTeraTypes[index];

        applyIllusion(pokemon);
        initZData(pokemon);

        return pokemon;
    });
    opponentAppearedIds.clear();


    // ========================================================
    // 最初に場に出すポケモン
    // ========================================================

    playerActiveIndex = 0;
    opponentActiveIndex = 0;

    playerPokemon = playerTeam[playerActiveIndex];
    opponentPokemon = opponentTeam[opponentActiveIndex];


    // ========================================================
    // バトル画面
    // ========================================================

    // 対人戦ではバトル画面だけを表示。
    if (difficultyLevel === 'online') {
        onlineShowOnly('battle');
    }

    difficultySelectionScreen.style.display = 'none'; if (typeof teamPreviewScreen !== 'undefined' && teamPreviewScreen) teamPreviewScreen.style.display = 'none';
    battleScreen.style.display = 'block';
    safeSessionStorage.setItem(
    'pokemonBattleInProgress',
    'true'
);

    // ============================================================
// リロード対策：バトル開始済みとして記録
// ============================================================
safeSessionStorage.setItem(
    'pokemonBattleInProgress',
    'true'
);

    const bg =
        backgroundImages[
            Math.floor(
                Math.random() *
                backgroundImages.length
            )
        ];

    battleScreen.style.backgroundImage =
        `url('${bg}')`;


    // ========================================================
    // UI初期化
    // ========================================================

    resetStatDisplays();

    initBattleUI();

    updateSubstituteMarkers();

    const startupSequence = startBattleSequence();
    if (difficulty === 'online' && onlineRole === 'host') {
        startupSequence.then(() => {
            if (onlineMode && onlineConn && onlineConn.open) {
                onlineSendState('input');
            }
        });
    }

    updateRating();

    updateRatingDisplay();

    if (difficulty === "online" && onlineRole === "host") {
        onlineLobby.style.display = 'none';
    }
}

    function applyIllusion(pokemon) {

    if (pokemon.ability !== "イリュージョン")
        return;

    const candidates =
        Object.values(pokemonBaseData).filter(
            p =>
                p.name !== "ゾロアーク" &&
                p.name !== "ヒスイゾロアーク"
        );

    pokemon.disguiseData =
        candidates[
            Math.floor(
                Math.random() * candidates.length
            )
        ];
}
    
    function has4xWeakness(types) {
        for (const attackingType in typeChart) {
            let totalMultiplier = 1;
            types.forEach(defendingType => {
                totalMultiplier *= typeChart[attackingType]?.[defendingType] ?? 1;
            });
            if (totalMultiplier >= 4) {
                return true;
            }
        }
        return false;
    }

function determineOpponentItem(pokemon) {

    // ===== ポケモンごとの固定・候補 =====
    const pokemonItems = {
        "ラウドボーン": ["たべのこし","オボンの実","ゴツゴツメット"],
        "サダイジャ": ["きあいのタスキ","オボンの実","たべのこし"],
        "オリーヴァ": ["たべのこし","オボンの実","ものしりメガネ"],
        "オオニューラ": ["しろいハーブ","きあいのタスキ","オボンの実"],
        "ヒスイダイケンキ": ["きあいのタスキ","こだわりハチマキ","いのちのたま"],
        "ママンボウ": ["たべのこし","オボンの実","ゴツゴツメット"],
        "ニンフィア": ["たべのこし","オボンの実","こだわりメガネ"],
        "ウインディ": ["こだわりハチマキ","いのちのたま","オボンの実"],
        "ガオガエン": ["たべのこし","オボンの実","たいきゅうチョッキ"],
        "ドリュウズ": ["きあいのタスキ","いのちのたま","オボンの実"],
        "ジバコイル": ["こだわりメガネ","たべのこし","オボンの実"],
        "ドヒドイデ": ["たべのこし","オボンの実","ゴツゴツメット"],
        "ハピナス": ["たべのこし","オボンの実","ゴツゴツメット"],
        "エアームド": ["たべのこし","ゴツゴツメット","オボンの実"],
        "ハリテヤマ": ["きあいのタスキ","オボンの実","いのちのたま"],
        "ヘラクロス": ["かえんだま","いのちのたま","きあいのタスキ"],
        "マリルリ": ["オボンの実","たべのこし","いのちのたま"],
        "ワルビアル": ["オボンの実","いのちのたま","きあいのタスキ"],
        "霊ボルトロス": ["こだわりメガネ","いのちのたま","こだわりスカーフ"],
        "霊トルネロス": ["たべのこし","オボンの実","こだわりメガネ"],
        "カプ・コケコ": ["こだわりメガネ","いのちのたま","こだわりスカーフ"],
        "ウネルミナモ": ["ブーストエナジー","いのちのたま","こだわりメガネ"],
        "テツノブジン": ["ブーストエナジー","いのちのたま","きあいのタスキ"],
        "サンダース": ["こだわりメガネ","いのちのたま","オボンの実"],
        "ヤドキング": ["たべのこし","オボンの実","ゴツゴツメット"],
        "ゴウカザル": ["いのちのたま","きあいのタスキ","オボンの実"],
        "エンペルト": ["たべのこし","オボンの実","たいきゅうチョッキ"],
        "カメックス": ["いのちのたま","オボンの実","こだわりメガネ"],
        "ボスゴドラ": ["たべのこし","オボンの実","ゴツゴツメット"],
        "キングドラ": ["こだわりメガネ","いのちのたま","オボンの実"],
        "ポリゴンZ": ["こだわりメガネ","いのちのたま","こだわりスカーフ"],
        "ローブシン": ["かえんだま","いのちのたま","オボンの実"],
        "ジュナイパー": ["いのちのたま","こだわりハチマキ","きあいのタスキ"],
        "マッシブーン": ["たべのこし","オボンの実","いのちのたま"],
        "テツノカイナ": ["ブーストエナジー","オボンの実","いのちのたま"],
        "レジアイス": ["たべのこし","オボンの実","いのちのたま","たいきゅうチョッキ"],
        "コバルオン": ["きあいのタスキ","いのちのたま","オボンの実"],
        "ビリジオン": ["きあいのタスキ","いのちのたま","オボンの実"],
        "ニドキング": ["いのちのたま","こだわりメガネ","オボンの実"],
        "キョジオーン": ["たべのこし","オボンの実","ゴツゴツメット"],
        "カプ・ブルル": ["オボンの実","いのちのたま","きあいのタスキ"],
        "カプ・レヒレ": ["たべのこし","オボンの実","こだわりメガネ"],
        "ミロカロス": ["かえんだま","たべのこし","オボンの実"],
        "ヤミラミ": ["たべのこし","オボンの実","ゴツゴツメット"],
        "エルフーン": ["きあいのタスキ","オボンの実","たべのこし"],
        "ゼラオラ": ["いのちのたま","きあいのタスキ","こだわりスカーフ"],
        "ディンルー": [
            "たべのこし",
            "オボンの実",
            "ゴツゴツメット",
            "たいきゅうチョッキ",
        ],
        "ヘイラッシャ": [
            "たべのこし",
            "オボンの実",
            "ゴツゴツメット",
        ],
        "テラキオン": [
            "こだわりハチマキ",
            "こだわりスカーフ",
            "きあいのタスキ",
            "きあいのハチマキ",
        ],
        "グソクムシャ": [
            "メガストーン",
        ],
        "グライオン": [
            "どくどくだま",
        ],
        "ザングース": [
            "どくどくだま",
        ],
        "カビゴン": [
            "オボンの実",
            "たべのこし",
            "たべのこし",
            "ノーマルZ",
            "じめんZ",
            "たいきゅうチョッキ",
        ],
        "ガルーラ": [
            "メガストーン",
        ],
        "ポリゴン2": [
            "たべのこし",
            "こだわりメガネ",
            "ものしりメガネ",
            "ノーマルZ",
            "でんきZ",
            "たいきゅうチョッキ",
            "しんかのきせき",
        ],
        "ゾロアーク": [
            "きあいのタスキ",
            "こだわりメガネ",
            "ものしりメガネ",
            "せんせいのツメ",
            "ノーマルZ",
            "かくとうZ",
            "きあいのハチマキ",
        ],
        "ルカリオ": [
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "きあいのタスキ",
            "こだわりメガネ",
            "ものしりメガネ",
            "せんせいのツメ",
            "かくとうZ",
            "はがねZ",
            "きあいのハチマキ",
        ],
        "水ウーラオス": [
            "こだわりハチマキ",
            "ちからのハチマキ",
            "こだわりスカーフ",
            "かくとうZ",
            "こおりZ",
            "きあいのタスキ",
        ],
        "悪ウーラオス": [
            "こだわりハチマキ",
            "ちからのハチマキ",
            "こだわりスカーフ",
            "かくとうZ",
            "あくZ",
            "きあいのタスキ",
        ],
        "ガラルヤドラン": [
            "せんせいのツメ",
            "せんせいのツメ",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "どくZ",
            "きあいのハチマキ",
        ],
        "化ランドロス": [
            "こだわりメガネ",
            "ものしりメガネ",
            "きあいのタスキ",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "じめんZ",
            "どくZ",
            "きあいのハチマキ",
        ],
        "霊ランドロス": [
            "オボンの実",
            "きあいのタスキ",
            "たいきゅうチョッキ",
            "こだわりスカーフ",
            'たべのこし',
            "じめんZ",
            "きあいのハチマキ",
        ],
        "アーマーガア": [
            "オボンの実",
            "きあいのタスキ",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            'たべのこし',
            "かくとうZ",
            "きあいのハチマキ",
        ],
        "ガチグマ": [
            "かえんだま",
            "かえんだま",
            "かえんだま",
            "かえんだま",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "じめんZ",
            "きあいのハチマキ",
        ],
        "ガチグマ（アカツキ）": [
            "こだわりメガネ",
            "ものしりメガネ",
            "こだわりメガネ",
            "ものしりメガネ",
            "たいきゅうチョッキ",
            "きあいのタスキ",
            "たべのこし",
            "ゴーストZ",
        ],
        "ハッサム": [
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "きあいのタスキ",
            "せんせいのツメ",
            "かくとうZ",
            "きあいのハチマキ",
        ],
        "ウルガモス": [
            "オボンの実",
            "たべのこし",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "ほのおZ",
            "きあいのハチマキ",
        ],
        "グソクムシャ": [
            "オボンの実",
            "たべのこし",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "たいきゅうチョッキ",
            "むしZ",
            "はがねZ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "フェローチェ": [
            "きあいのタスキ",
            "きあいのハチマキ",
            "かくとうZ",
            "ノーマルZ",
            "こだわりハチマキ",
            "ちからのハチマキ",
        ],
        "バンギラス": [
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "いわZ",
            "あくZ",
            "きあいのハチマキ",
        ],
        "サメハダー": [
            "メガストーン",
        ],
        "暁ガチグマ": [
            "オボンの実",
            "こだわりメガネ",
            "ものしりメガネ",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "ゲンガー": [
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "きあいのタスキ",
            "こだわりメガネ",
            "ものしりメガネ",
            "どくZ",
            "ゴーストZ",
            "きあいのハチマキ",
        ],
        "ハバタクカミ": [
            "きあいのタスキ",
            "こだわりメガネ",
            "ものしりメガネ",
            "フェアリーZ",
            "ゴーストZ",
            "きあいのハチマキ",
        ],
        "イーユイ": [
            "きあいのタスキ",
            "こだわりメガネ",
            "ものしりメガネ",
            "ほのおZ",
            "あくZ",
            "きあいのハチマキ",
            "こだわりスカーフ",
        ],
        "カミツルギ": [
            "きあいのタスキ",
            "ノーマルZ",
            "くさZ",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "きあいのハチマキ",
        ],
        "パオジアン": [
            "きあいのタスキ",
            "こおりZ",
            "あくZ",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "きあいのハチマキ",
        ],
        "クチート": [
            "メガストーン",
        ],
        "メタグロス": [
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "エスパーZ",
            "じめんZ",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "ギルガルド": [
            "こだわりハチマキ",
            "ちからのハチマキ",
            "たべのこし",
            "はがねZ",
            "かくとうZ",
            "たいきゅうチョッキ",
        ],
        "メルメタル": [
            "こだわりハチマキ",
            "ちからのハチマキ",
            "たべのこし",
            "はがねZ",
            "はがねZ",
            "たいきゅうチョッキ",
        ],
        "ブリジュラス": [
            "こだわりメガネ",
            "ものしりメガネ",
            "しろいハーブ",
            "ドラゴンZ",
            "はがねZ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "リザードン": [
            "メガストーン",
        ],
        "エンテイ": [
            "こだわりハチマキ",
            "ちからのハチマキ",
            "たいきゅうチョッキ",
            "たいきゅうチョッキ",
            "ほのおZ",
            "いわZ",
            "こだわりスカーフ",
            "たべのこし",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "バシャーモ": [
            "きあいのタスキ",
            "メガストーン",
            "メガストーン",
            "ほのおZ",
            "かくとうZ",
        ],
        "ヒードラン": [
            "メガストーン",
            "こだわりメガネ",
            "ものしりメガネ",
            "たいきゅうチョッキ",
            "オボンの実",
            "ほのおZ",
            "たべのこし",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "テッカグヤ": [
            "こだわりメガネ",
            "ものしりメガネ",
            "たいきゅうチョッキ",
            "オボンの実",
            "たべのこし",
            "せんせいのツメ",
            "はがねZ",
            "きあいのハチマキ",
        ],
        "スターミー": [
            "メガストーン",
        ],
        "ギャラドス": [
            "きあいのタスキ",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "せんせいのツメ",
            "みずZ",
            "ドラゴンZ",
            "きあいのハチマキ",
        ],
        "スイクン": [
            "オボンの実",
            "たべのこし",
            "こだわりメガネ",
            "ものしりメガネ",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "みずZ",
            "きあいのハチマキ",
        ],
        "ゲッコウガ": [
            "メガストーン",
            "なにも持たせない",
            "きあいのタスキ",
            "こだわりメガネ",
            "ものしりメガネ",
            "あくZ",
            "どくZ",
            "こだわりスカーフ",
        ],
        "アシレーヌ": [
            "オボンの実",
            "たべのこし",
            "こだわりメガネ",
            "ものしりメガネ",
            "たいきゅうチョッキ",
            "フェアリーZ",
            "みずZ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "イダイトウ": [
            "きあいのタスキ",
            "こだわりスカーフ",
            "みずZ",
            "ゴーストZ",
            "こだわりハチマキ",
            "ちからのハチマキ",
        ],
        "デンジュモク": [
            "きあいのタスキ",
            "こだわりメガネ",
            "ものしりメガネ",
            "せんせいのツメ",
            "でんきZ",
            "ゴーストZ",
            "きあいのハチマキ",
        ],
        "タケルライコ": [
            "せんせいのツメ",
            "こだわりメガネ",
            "ものしりメガネ",
            "ドラゴンZ",
            "でんきZ",
            "たいきゅうチョッキ",
            "きあいのハチマキ",
        ],
        "フシギバナ": [
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "オボンの実",
            "どくZ",
            "たいきゅうチョッキ",
        ],
        "ナットレイ": [
            "オボンの実",
            "たべのこし",
            "ゴツゴツメット",
            "はがねZ",
            "たいきゅうチョッキ",
        ],
        "マスカーニャ": [
            "きあいのタスキ",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "せんせいのツメ",
            "くさZ",
            "あくZ",
            "きあいのハチマキ",
        ],
        "ブリザポス": [
            "せんせいのツメ",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "こおりZ",
            "かくとうZ",
            "たいきゅうチョッキ",
            "きあいのハチマキ",
        ],
        "デオキシス": [
            "きあいのタスキ",
            "きあいのハチマキ",
            "エスパーZ",
            "エスパーZ",
            "こだわりハチマキ",
            "ちからのハチマキ",
        ],
        "クレセリア": [
            "たべのこし",
            "たいきゅうチョッキ",
            "オボンの実",
            "フェアリーZ",
            "たべのこし",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "カプ・テテフ": [
            "きあいのタスキ",
            "フェアリーZ",
            "エスパーZ",
            "こだわりメガネ",
            "ものしりメガネ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "カイリュー": [
            "メガストーン",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "たいきゅうチョッキ",
            "せんせいのツメ",
            "ドラゴンZ",
            "じめんZ",
            "きあいのハチマキ",
        ],
        "ガブリアス": [
            "メガストーン",
            "きあいのタスキ",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "せんせいのツメ",
            "ドラゴンZ",
            "じめんZ",
            "きあいのハチマキ",
        ],
        "ボーマンダ": [
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "きあいのタスキ",
            "ノーマルZ",
            "じめんZ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "ラティアス": [
            "メガストーン",
            "メガストーン",
            "たいきゅうチョッキ",
            "たべのこし",
            "エスパーZ",
            "かくとうZ",
            "オボンの実",
        ], 
        "ラティオス": [
            "メガストーン",
            "メガストーン",
            "メガストーン",
            "きあいのタスキ",
            "ドラゴンZ",
            "エスパーZ",
            "こだわりメガネ",
            "ものしりメガネ",
        ],
        "ドラパルト": [
            "こだわりハチマキ",
            "ちからのハチマキ",
            "きあいのタスキ",
            "ゴーストZ",
            "ドラゴンZ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "トドロクツキ": [
            "こだわりハチマキ",
            "ちからのハチマキ",
            "きあいのタスキ",
            "ドラゴンZ",
            "あくZ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "サザンドラ": [
            "きあいのタスキ",
            "こだわりメガネ",
            "ものしりメガネ",
            "こだわりスカーフ",
            "ドラゴンZ",
            "あくZ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "ドドゲザン": [
            "きあいのタスキ",
            "せんせいのツメ",
            "こだわりハチマキ",
            "ちからのハチマキ",
            "あくZ",
            "はがねZ",
            "たいきゅうチョッキ",
            "きあいのハチマキ",
        ],
        "ミミッキュ": [
            "こだわりハチマキ",
            "ちからのハチマキ",
            "きあいのタスキ",
            "フェアリーZ",
            "ゴーストZ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "トレーニング": [
            "せんせいのツメ",
        ],
        "サンダー": [
            "こだわりメガネ",
            "ものしりメガネ",
            "たいきゅうチョッキ",,
            "でんきZ",
            "ほのおZ",
            "こだわりスカーフ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "キノガッサ": [
            "きあいのタスキ",
            "かくとうZ",
            "こだわりスカーフ",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "ブラッキー": [
            "たいきゅうチョッキ",
            "たいきゅうチョッキ",
            "たべのこし",
            "たべのこし",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
        "トゲキッス": [
            "たいきゅうチョッキ",
            "たいきゅうチョッキ",
            "たべのこし",
            "たべのこし",
            "せんせいのツメ",
            "きあいのハチマキ",
        ],
         "キュウコン": [
            "オボンの実",
            "たべのこし",
            "たべのこし",
            'きあいのハチマキ',
            'きあいのタスキ',
            'せんせいのツメ',
            "フェアリーZ",
            "たいきゅうチョッキ",
        ],
        "オニゴーリ": [
            "メガストーン",
            "たべのこし",
        ],
        "カバルドン": [
            "オボンの実",
            "たべのこし",
            "たべのこし",
            'せんせいのツメ',
            'きあいのハチマキ',
            "たいきゅうチョッキ",
        ],
        "水ロトム": [
            "オボンの実",
            "たべのこし",
            "こだわりスカーフ",
            'きあいのハチマキ',
            'せんせいのツメ',
            "みずZ",
            "たいきゅうチョッキ",
        ],
        "ヒートロトム": [
            "オボンの実",
            "たべのこし",
            "こだわりスカーフ",
            'きあいのハチマキ',
            'せんせいのツメ',
            "ほのおZ",
            "たいきゅうチョッキ",
        ],
                "ジャローダ": [
            "オボンの実",
            "たべのこし",
            "こだわりスカーフ",
            'きあいのハチマキ',
            'せんせいのツメ',
            "くさZ",
            "こだわりメガネ",
            "ものしりメガネ",
        ],
        "ゴリランダー": [
            "オボンの実",
            "きあいのタスキ",
            "こだわりハチマキ",
            "ちからのハチマキ",
            'きあいのハチマキ',
            'せんせいのツメ',
            "くさZ",
        ],
        "エースバーン": [
            "きあいのタスキ",
            "こだわりハチマキ",
            "ちからのハチマキ",
            'きあいのハチマキ',
            'せんせいのツメ',
            "ほのおZ",
        ],
        "アーマーガア": [
            "オボンの実",
            "たべのこし",
            "たべのこし",
            'きあいのハチマキ',
            'せんせいのツメ',
            "かくとうZ",
        ],
        "ペリッパー": ["しめったいわ","しめったいわ","オボンの実","たべのこし","きあいのタスキ","こだわりメガネ","ものしりメガネ"],
        "コータス": ["あついいわ","あついいわ","オボンの実","たべのこし","きあいのタスキ","ものしりメガネ"],
        "ユキノオー": ["つめたいいわ","つめたいいわ","ひかりのねんど","たべのこし","きあいのタスキ","こだわりメガネ"],
    };

    // 個別設定があるなら最優先
    if (pokemonItems[pokemon.name]) {
        const list = pokemonItems[pokemon.name];
        return list[Math.floor(Math.random() * list.length)];
    }

        // メガ可能ポケモン専用
    if (MEGA_DATA[pokemon.name]) {
        const items = [
            'きあいのタスキ',
            'こだわりスカーフ',
            'せんせいのツメ',
            'メガストーン'
        ];

        return items[
            Math.floor(Math.random() * items.length)
        ];
    }

    // 耐久値
    const durability =
        pokemon.baseHp +
        pokemon.baseDefense +
        pokemon.baseSpDefense;

    // 超耐久
    if (durability >= 300) {
        const items = [
            'オボンの実',
            'たべのこし',
            'たいきゅうチョッキ',
            'ゴツゴツメット',
            'せんせいのツメ',
            'たべのこし',
            'レッドカード',
            'だっしゅつパック',
            'ひかりのねんど',
            'ラムのみ',
            'おんみつマント',
            ...(pokemon.types?.includes('どく') ? ['くろいヘドロ'] : []),
            ...(pokemon.types?.includes('ノーマル') ? ['ノーマルジュエル'] : []),
        ];

        return items[
            Math.floor(Math.random() * items.length)
        ];
    }

    // 物理型
    if (pokemon.baseAttack > pokemon.baseSpAttack) {
        const items = [
            'きあいのタスキ',
            'こだわりハチマキ',
            'ちからのハチマキ',
            'こだわりスカーフ',
            'せんせいのツメ',
            'たいきゅうチョッキ',
            'きあいのハチマキ',
            'いのちのたま',
            'たつじんのおび',
            'じゃくてんほけん',
            'ラムのみ',
            'おんみつマント',
            ...(pokemon.types?.includes('ノーマル') ? ['ノーマルジュエル'] : []),
        ];

        return items[
            Math.floor(Math.random() * items.length)
        ];
    }

    // 特殊型
    if (pokemon.baseSpAttack > pokemon.baseAttack) {
        const items = [
            'きあいのタスキ',
            'こだわりメガネ',
            'ものしりメガネ',
            'こだわりスカーフ',
            'せんせいのツメ',
            'たいきゅうチョッキ',
            'きあいのハチマキ',
            'いのちのたま',
            'たつじんのおび',
            'じゃくてんほけん',
            'ラムのみ',
            'おんみつマント',
            ...(pokemon.types?.includes('ノーマル') ? ['ノーマルジュエル'] : []),
        ];

        return items[
            Math.floor(Math.random() * items.length)
        ];
    }

}
    
    async function startBattleSequence() {
        disableMoves();
        await handleAbilityEffectsOnEntry("both");
        await showMessage(
    `${getShownName(playerPokemon)} は どうする？`,
    500
);
        enableMoves();
    }
    // 技ボタンを作り直しても、メニュー/技欄の表示状態は変えない。
    // （updateMoves() は「たたかう」メニューを表示してしまうため、攻撃中に呼ぶと
    //   たたかう・ポケモン・にげるが出てしまう）
    function refreshMovesKeepMenu() {
        const menuDisplay = battleMenu.style.display;
        const movesDisplay = movesContainer.style.display;
        updateMoves();
        battleMenu.style.display = menuDisplay;
        movesContainer.style.display = movesDisplay;
    }

    async function teraEvolve(pokemon, isPlayer) {
        if (!teraRuleEnabled || !pokemon || pokemon.teraUsed || pokemon.teraActive) return false;
        const allowedTypes = TERA_TYPES_WITH_STELLAR;
        if (!allowedTypes.includes(pokemon.teraType)) {
            pokemon.teraType = (pokemon.originalTypes || pokemon.types || ['ノーマル'])[0] || 'ノーマル';
        }
        if (!Array.isArray(pokemon.originalTypes) || !pokemon.originalTypes.length) {
            pokemon.originalTypes = Array.isArray(pokemon.types) ? [...pokemon.types] : [pokemon.types].filter(Boolean);
        }
        const isStellar = pokemon.teraType === 'ステラ';
        // ステラ：タイプは変わらない（防御タイプは元のまま）。teraActiveは立てず、stellarActiveで管理する。
        if (isStellar) { pokemon.stellarActive = true; pokemon.stellarBoostedTypes = []; pokemon.stellarCurrentMove = null; }
        else pokemon.teraActive = true;
        pokemon.pendingTera = false;
        await playBattleTransformationEffect('tera', pokemon);
        // テラスタルは1試合に片側1回。チーム全員に使用済みフラグを同期する。
        const sideTeam = isPlayer ? playerTeam : opponentTeam;
        (Array.isArray(sideTeam) ? sideTeam : [pokemon]).forEach(member => {
            if (member) member.teraUsed = true;
        });
        pokemon.teraUsed = true;
        // 防御タイプはテラスタイプ単独になる。元タイプはSTAB計算用に保持する。
        if (!isStellar) pokemon.types = [pokemon.teraType];
        if (isPlayer) refreshMovesKeepMenu();
        updateHpBars();
        if (isStellar) await showMessage(`${getShownName(pokemon)} は テラスタルした！ ステラの かがやきを まとった！`);
        else await showMessage(`${getShownName(pokemon)} は テラスタルした！ ${pokemon.teraType}タイプに へんかした！`);
        return true;
    }

    async function megaEvolve(pokemon,isPlayer){

    if(!canMegaEvolve(pokemon)) return;

    const mega = getMegaFormData(pokemon);
    if (!mega) return;

    const oldName = pokemon.name;
    pokemon.name = mega.name;
    pokemon.types = mega.types;
    pokemon.ability = mega.ability;

    pokemon.baseAttack = mega.baseAttack;
    pokemon.baseDefense = mega.baseDefense;
    pokemon.baseSpAttack = mega.baseSpAttack;
    pokemon.baseSpDefense = mega.baseSpDefense;
    pokemon.baseSpeed = mega.baseSpeed;

    const newStats = calculateStats(pokemon);

    if (mega.moves) {
    pokemon.moves = mega.moves.map(move => ({
        ...move,
        currentPp: move.pp
    }));
}

    pokemon.attack = newStats.attack;
    pokemon.defense = newStats.defense;
    pokemon.spAttack = newStats.spAttack;
    pokemon.spDefense = newStats.spDefense;
    pokemon.speed = newStats.speed;

    pokemon.megaEvolved = true;
    await playBattleTransformationEffect('mega', pokemon);
    pokemon.megaSpriteFront = mega.spriteFront;
    pokemon.megaSpriteBack = mega.spriteBack;

    if (isPlayer) {
    refreshMovesKeepMenu();
}

    const sprite = isPlayer ? player.sprite : opponent.sprite;

    // メガシンカ専用URLは画像名の参照元として保持し、
    // 実際の表示は通常フォームと同じ第5世代ドット絵URLへ統一する。
    // ここで元URLを直接 sprite.src に入れると、メガだけアニメGIFになり雰囲気が変わる。
    setPokemonSprite(sprite, pokemon, isPlayer);
    updatePokemonFloatVisual(pokemon, sprite);

    await showMessage(`${oldName} は メガシンカした！`);
    if (pokemon.ability === "エレキメイカー") {
        field.type = 'electric';
        field.turns = 5;
        await showMessage('あしもとに 電気が かけめぐる！');
        if (typeof updateFieldIndicator === 'function') updateFieldIndicator();
        await syncParadoxFieldBoost(playerPokemon);
        await syncParadoxFieldBoost(opponentPokemon);
    }
    // メガシンカ後の特性で天候を変えるもの（メガリザードンYのひでり等）。
    // 場に出たときと同じく、天候と残りターンを設定してメッセージを表示する。
    const megaWeatherAbilities = {
        'ひでり': ['sun', 'ひざしが つよくなった！'],
        'あめふらし': ['rain', 'あめが ふりはじめた！'],
        'すなおこし': ['sandstorm', 'すなあらしが ふきはじめた！'],
        'ゆきふらし': ['snow', 'ゆきが ふりはじめた！']
    };
    const megaWeather = megaWeatherAbilities[pokemon.ability];
    if (megaWeather) {
        weather.type = megaWeather[0];
        weather.turns = getWeatherRockTurns(pokemon, megaWeather[0]);
        await showMessage(megaWeather[1]);
        if (typeof updateWeatherIndicator === 'function') updateWeatherIndicator();
        await syncParadoxFieldBoost(playerPokemon);
        await syncParadoxFieldBoost(opponentPokemon);
    }
    if (pokemon.ability === "ブレインフォース") {

    await showMessage(
        `${pokemon.name} は オーラをまとい のうりょくが あがった！`
    );

    pokemon.statStages.attack =
        Math.min(6, pokemon.statStages.attack + 2);

    pokemon.statStages.defense =
        Math.min(6, pokemon.statStages.defense + 2);

    pokemon.statStages.spAttack =
        Math.min(6, pokemon.statStages.spAttack + 2);

    pokemon.statStages.spDefense =
        Math.min(6, pokemon.statStages.spDefense + 2);

    pokemon.statStages.speed =
        Math.min(6, pokemon.statStages.speed + 2);

    updateStatDisplay(
        playerPokemon,
        document.getElementById('player-stat-display')
    );

    updateStatDisplay(
        opponentPokemon,
        document.getElementById('opponent-stat-display')
    );
}
}

    function initBattleUI() {
        currentTurn = 1;
        turnCounter.textContent = `ターン: ${currentTurn}`;
        weather.type = 'none';
        weather.turns = 0;
        updateWeatherIndicator();
        field.type = 'none';
        field.turns = 0;
        updateFieldIndicator();
const playerShown =
    playerPokemon.disguiseData || playerPokemon;

updateBattleNameLabel(playerPokemon, player.nameEl, playerShown.name);

player.maxHpEl.textContent =
    playerPokemon.maxHp;

setPokemonSprite(player.sprite, playerShown, true);
updatePokemonFloatVisual(playerPokemon, player.sprite);
const opponentShown =
    opponentPokemon.disguiseData || opponentPokemon;

updateBattleNameLabel(opponentPokemon, opponent.nameEl, opponentShown.name);

document.getElementById("opponent-max-hp").textContent =
    opponentPokemon.maxHp;

setPokemonSprite(opponent.sprite, opponentShown);
        updatePokemonFloatVisual(opponentPokemon, opponent.sprite);
        const playerSizeClasses = playerPokemon.id === 'necrozma-ultra' || playerPokemon.id === 'eternatus-eternamax' ? 'h-28 sm:h-36 md:h-44' : 'h-24 sm:h-32 md:h-40';
        player.sprite.className = `mx-auto ${playerSizeClasses} object-contain transition-all duration-1000`;

        const opponentSizeClasses = opponentPokemon.id === 'necrozma-ultra' || opponentPokemon.id === 'eternatus-eternamax' ? 'h-28 sm:h-36 md:h-44' : 'h-24 sm:h-32 md:h-40';
        opponent.sprite.className = `mx-auto ${opponentSizeClasses} object-contain transition-all duration-1000`;
        
        screenOverlay.classList.remove('active');
        gameOverScreen.style.display = 'none';
        player.sprite.classList.remove('sprite-faint');
        opponent.sprite.classList.remove('sprite-faint');

        updateHpBars();
        updateStatusMarkers();
        updateMoves();
        updateSubstituteMarkers();

        menu.style.display = 'grid';
        winScreen.style.display = 'none';

        setupTooltips();
    }
    
const DYNAMAX_MOVE_NAMES = {
    'ノーマル':'ダイアタック','ほのお':'ダイバーン','みず':'ダイストリーム','でんき':'ダイサンダー',
    'くさ':'ダイソウゲン','こおり':'ダイアイス','かくとう':'ダイナックル','どく':'ダイアシッド',
    'じめん':'ダイアース','ひこう':'ダイジェット','エスパー':'ダイサイコ','むし':'ダイワーム',
    'いわ':'ダイロック','ゴースト':'ダイホロウ','ドラゴン':'ダイドラグーン','あく':'ダイアーク',
    'はがね':'ダイスチル','フェアリー':'ダイフェアリー'
};

// おはかまいり：初期威力50 + 倒された味方の数 × 50
function getFaintedAlliesCount(pokemon) {
    let team = null;
    if (Array.isArray(playerTeam) && playerTeam.includes(pokemon)) team = playerTeam;
    else if (Array.isArray(opponentTeam) && opponentTeam.includes(pokemon)) team = opponentTeam;
    else if (pokemon === playerPokemon) team = playerTeam;
    else if (pokemon === opponentPokemon) team = opponentTeam;
    return Array.isArray(team)
        ? team.filter(m => m && m !== pokemon && m.currentHp <= 0).length
        : 0;
}
function getLastRespectsPower(pokemon) {
    return 50 + getFaintedAlliesCount(pokemon) * 50;
}

function getDynamaxMovePower(basePower, type) {
    // 剣盾準拠の通常ダイマックスわざ威力帯。
    // 元技の威力を基準にし、連続技は連続回数を合算せず1回分の威力で変換する。
    if (!Number.isFinite(Number(basePower)) || Number(basePower) <= 0) return 0;
    const power = Number(basePower);
    if (power <= 40) return 90;
    if (power <= 50) return 100;
    if (power <= 60) return 110;
    if (power <= 70) return 120;
    if (power <= 100) return 130;
    if (power <= 140) return 140;
    return 150;
}

const DYNAMAX_MOVE_EFFECTS = {
    'ノーマル': { label: '相手の素早さを1段階下げる' },
    'ほのお': { label: '晴れにする' },
    'みず': { label: '雨にする' },
    'でんき': { label: 'エレキフィールドにする' },
    'くさ': { label: 'グラスフィールドにする' },
    'こおり': { label: '雪にする' },
    'かくとう': { label: '味方全体の攻撃を1段階上げる' },
    'どく': { label: '味方全体の特攻を1段階上げる' },
    'じめん': { label: '味方全体の特防を1段階上げる' },
    'ひこう': { label: '味方全体の素早さを1段階上げる' },
    'エスパー': { label: 'サイコフィールドにする' },
    'むし': { label: '相手の特攻を1段階下げる' },
    'いわ': { label: '砂嵐にする' },
    'ゴースト': { label: '相手の防御を1段階下げる' },
    'ドラゴン': { label: '相手の攻撃を1段階下げる' },
    'あく': { label: '相手の特防を1段階下げる' },
    'はがね': { label: '味方全体の防御を1段階上げる' },
    'フェアリー': { label: 'ミストフィールドにする' }
};

function changeStageByMaxMove(pokemon, stat, amount) {
    if (!pokemon) return false;
    if (!pokemon.statStages) pokemon.statStages = {};
    const before = Number(pokemon.statStages[stat] || 0);
    const after = Math.max(-6, Math.min(6, before + amount));
    pokemon.statStages[stat] = after;
    return after !== before;
}

async function applyDynamaxMoveEffect(attacker, defender, move) {
    if (!move?.isDynamaxMove || move._maxEffectApplied) return;
    move._maxEffectApplied = true;
    const type = move.type;
    const team = attacker === playerPokemon ? playerTeam : opponentTeam;
    const enemyTeam = attacker === playerPokemon ? opponentTeam : playerTeam;
    const statNames = { attack: 'こうげき', defense: 'ぼうぎょ', spAttack: 'とくこう', spDefense: 'とくぼう', speed: 'すばやさ' };
    const raiseTeam = async (stat) => {
        const targets = [attacker].filter(p => p && p.currentHp > 0);
        let changed = false;
        targets.forEach(p => { if (changeStageByMaxMove(p, stat, 1)) changed = true; });
        await showMessage(changed ? `味方の ${statNames[stat]} が上がった！` : 'しかし これ以上 能力は上がらない！');
    };
    const lowerTarget = async (stat) => {
        if (!defender || defender.currentHp <= 0) return;
        const blocksDrop = ['クリアボディ', 'しろいけむり', 'メタルプロテクト'].includes(defender.ability)
            || (stat === 'attack' && defender.ability === 'かいりきバサミ')
            || (stat === 'defense' && defender.ability === 'はとむね');
        if (blocksDrop) {
            await showMessage(`${getShownName(defender)} の ${defender.ability} で 能力が下がらない！`);
            return;
        }
        const changed = changeStageByMaxMove(defender, stat, -1);
        await showMessage(changed ? `${getShownName(defender)} の ${statNames[stat]} が下がった！` : `${getShownName(defender)} の ${statNames[stat]} は これ以上下がらない！`);
    };
    switch (type) {
        case 'ノーマル': await lowerTarget('speed'); break;
        case 'ほのお': weather = { type: 'sun', turns: getWeatherRockTurns(attacker, 'sun') }; await showMessage('ひざしが つよくなった！'); break;
        case 'みず': weather = { type: 'rain', turns: getWeatherRockTurns(attacker, 'rain') }; await showMessage('あめが ふりはじめた！'); break;
        case 'でんき': field = { type: 'electric', turns: 5 }; await showMessage('あしもとに 電気が かけめぐる！'); break;
        case 'くさ': field = { type: 'grass', turns: 5 }; await showMessage('あしもとに くさが おいしげった！'); break;
        case 'こおり': weather = { type: 'snow', turns: getWeatherRockTurns(attacker, 'snow') }; await showMessage('ゆきが ふりはじめた！'); break;
        case 'かくとう': await raiseTeam('attack'); break;
        case 'どく': await raiseTeam('spAttack'); break;
        case 'じめん': await raiseTeam('spDefense'); break;
        case 'ひこう': await raiseTeam('speed'); break;
        case 'エスパー': field = { type: 'psyco', turns: 5 }; await showMessage('あしもとが ふしぎなかんじに なった！'); break;
        case 'むし': await lowerTarget('spAttack'); break;
        case 'いわ': weather = { type: 'sandstorm', turns: getWeatherRockTurns(attacker, 'sandstorm') }; await showMessage('すなあらしが ふきはじめた！'); break;
        case 'ゴースト': await lowerTarget('defense'); break;
        case 'ドラゴン': await lowerTarget('attack'); break;
        case 'あく': await lowerTarget('spDefense'); break;
        case 'はがね': await raiseTeam('defense'); break;
        case 'フェアリー': field = { type: 'misty', turns: 5 }; await showMessage('あしもとに きりが たちこめた！'); break;
    }
    if (typeof updateStatDisplay === 'function') {
        updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
        updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
    }
    if (typeof updateWeatherIndicator === 'function') updateWeatherIndicator();
    if (typeof updateFieldIndicator === 'function') updateFieldIndicator();
    await syncParadoxFieldBoost(playerPokemon);
    await syncParadoxFieldBoost(opponentPokemon);
}

// ダイマックスわざは元技の追加効果・特殊挙動を一切引き継がない。
// ({ ...move } で複製すると secondary 等が残り、元技の追加効果が出てしまうため、ここで除去する)
const DYNAMAX_STRIPPED_MOVE_PROPS = [
    'secondary',        // 追加効果（状態異常・能力変化・ひるみ・こんらん等）
    'self',             // 攻撃後の自分の能力変化
    'priority',         // 元技の優先度を引き継がない（通常のダイマックスわざは優先度0）
    'critPriority',     // 元技の急所ランクを引き継がない
    'isContact',        // ダイマックスわざは元技の接触判定を引き継がない
    'isDynamicType',    // ランダムタイプ変化＋状態異常
    'isBloodMoon',      // 連続使用不可
    'isSound',          // 音技（みがわり貫通）
    'isTrapMove',       // 拘束技
    'isburb',           // かみつき技判定
    'apiTarget', 'apiAilment', 'apiEffectChance', 'apiStatChanges', 'apiMetaCategory',
    '_maxEffectApplied'
];
function stripOriginalMoveEffects(move) {
    const copy = { ...move };
    DYNAMAX_STRIPPED_MOVE_PROPS.forEach(key => { delete copy[key]; });
    return copy;
}

function makeDynamaxMove(pokemon, move) {
    if (!dynamaxRuleEnabled || !pokemon?.dynamaxActive || !move) return move;
    // ダイマックス中の変化技は「ダイウォール」になる。既存の「まもる」処理を利用する。
    if (move.category === 'status' || !move.power || move.power <= 0) {
        return { ...stripOriginalMoveEffects(move), name: 'まもる', displayName: 'ダイウォール', isMaxGuard: true, originalMoveName: move.name, category: 'status', type: 'ノーマル', power: 0, accuracy: 100, priority: 4 };
    }
    let moveType = move.dynamicAppliedType || (Array.isArray(move.type) ? move.type[0] : move.type) || 'ノーマル';
    if (pokemon.ability === 'スカイスキン' && moveType === 'ノーマル') moveType = 'ひこう';
    if (pokemon.ability === 'フェアリースキン' && moveType === 'ノーマル') moveType = 'フェアリー';
    if (pokemon.ability === 'フリーズスキン' && moveType === 'ノーマル') moveType = 'こおり';
    const multiHitNames = ['スケイルショット','げきりゅうれんげきけん','みずしゅりけん','めったざし','ドラゴンアロー','ダブルパンツァー','すいりゅうれんだ','つららばり','ロックブラスト','タネマシンガン','ネズミざん','スイープビンタ','みだれづき','みだれひっかき','れんぞくパンチ','おうふくビンタ','タネマシンガン','ボーンラッシュ','ミサイルばり','とげキャノン','ダブルアタック','トリプルキック','トリプルアクセル'];
    // 連続技も元技のタイプに対応したダイマックスわざへ変換し、連続回数は適用しない。
    const originalMoveName = move.name;
    return { ...stripOriginalMoveEffects(move), name: DYNAMAX_MOVE_NAMES[moveType] || 'ダイアタック', displayName: DYNAMAX_MOVE_NAMES[moveType] || 'ダイアタック', power: getDynamaxMovePower(move.name === 'おはかまいり' ? getLastRespectsPower(pokemon) : move.power, moveType), accuracy: 101, type: moveType, isDynamaxMove: true, originalMoveName, dynamicAppliedType: undefined, isMultiHit: false, isMaxGuard: false };
}

async function activateDynamax(pokemon, isPlayer) {
    if (!dynamaxRuleEnabled || !pokemon || pokemon.dynamaxUsed || pokemon.dynamaxActive) return false;
    const sideTeam = isPlayer ? playerTeam : opponentTeam;
    if (Array.isArray(sideTeam)) sideTeam.forEach(member => { if (member) member.dynamaxUsed = true; });
    pokemon.dynamaxUsed = true;
    pokemon.pendingDynamax = false;
    pokemon.dynamaxActive = true;
    await playBattleTransformationEffect('dynamax', pokemon);
    pokemon.dynamaxTurns = 3;
    pokemon.originalMaxHp = pokemon.maxHp / 2 === pokemon.originalMaxHp ? pokemon.originalMaxHp : pokemon.maxHp;
    pokemon.maxHp = pokemon.originalMaxHp * 2;
    pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp * 2);
    if (isPlayer) {
        player.maxHpEl.textContent = pokemon.maxHp;
    } else {
        document.getElementById('opponent-max-hp').textContent = pokemon.maxHp;
    }
    updateHpBars();
    await showMessage(`${getShownName(pokemon)} は ダイマックスした！`);
    return true;
}

// ターン終了時にダイマックスの残りターンを減らす。
// 交代だけで終わるターンでも必ず呼ぶ（呼び忘れると4ターンになる）。
async function tickDynamaxTurns() {
    if (playerPokemon?.dynamaxActive && playerPokemon.currentHp > 0) {
        playerPokemon.dynamaxTurns--;
        if (playerPokemon.dynamaxTurns <= 0) await endDynamax(playerPokemon, true);
    }
    if (opponentPokemon?.dynamaxActive && opponentPokemon.currentHp > 0) {
        opponentPokemon.dynamaxTurns--;
        if (opponentPokemon.dynamaxTurns <= 0) await endDynamax(opponentPokemon, false);
    }
    updateWeatherIndicator();
    updateFieldIndicator();
}

async function endDynamax(pokemon, isPlayer) {
    if (!pokemon || !pokemon.dynamaxActive) return;
    pokemon.dynamaxActive = false;
    pokemon.dynamaxTurns = 0;
    pokemon.maxHp = pokemon.originalMaxHp || Math.floor(pokemon.maxHp / 2);
    pokemon.currentHp = pokemon.currentHp <= 0 ? 0 : Math.min(pokemon.maxHp, Math.ceil(pokemon.currentHp / 2));
    if (isPlayer) player.maxHpEl.textContent = pokemon.maxHp;
    else document.getElementById('opponent-max-hp').textContent = pokemon.maxHp;
    updateHpBars();
    await showMessage(`${getShownName(pokemon)} の ダイマックスが とけた！`);
}

function appendSpecialButton(btn) {
    // テラスタル／ダイマックス／メガシンカ／Zワザを、技ボタンの下の1行にまとめる
    let row = movesContainer.querySelector(':scope > .special-row');
    if (!row) {
        row = document.createElement('div');
        row.className = 'special-row';
        movesContainer.appendChild(row);
    }
    row.appendChild(btn);
}

function updateMoves() {
    // 技画面は常に2×2のレイアウトに戻す
    // （交代画面で3列に変更されたあとも、交代先の技を2×2で表示する）
    movesContainer.classList.remove("grid-cols-3");
    movesContainer.classList.add("grid-cols-2");

    movesContainer.innerHTML = "";
    moveTooltip.style.display = "none";
moveTooltip.innerHTML = "";

    // 最初は技を隠してメニューを表示
if (!playerPokemon.pendingMega && !playerPokemon.pendingTera && !playerPokemon.pendingDynamax) {
    battleMenu.style.display = "grid";
    movesContainer.style.display = "none";
}

    // 通常技
    playerPokemon.moves.forEach(move => {
        const button = document.createElement('button');
        const displayedMove = playerPokemon.dynamaxActive ? makeDynamaxMove(playerPokemon, move) : move;
        const moveLabel = document.createElement('span');
        moveLabel.textContent = displayedMove.displayName || displayedMove.name;
        button.textContent = '';

        const isDisabled =
    move.currentPp === 0 ||
    (playerPokemon.disabledMove && playerPokemon.disabledMove.turns > 0 && playerPokemon.disabledMove.name === move.name) ||
    (move.isBloodMoon && playerPokemon.bloodMoonBlocked) ||
    isChoiceMoveLocked(playerPokemon, move);

let displayType = Array.isArray(move.type)
    ? move.type[0]
    : move.type;
// スカイスキン
if (
    playerPokemon.ability === "スカイスキン" &&
    move.type === "ノーマル" &&
    move.category !== "status"
) {
    displayType = "ひこう";
}

// フェアリースキン
if (
    playerPokemon.ability === "フェアリースキン" &&
    move.type === "ノーマル" &&
    move.category !== "status"
) {
    displayType = "フェアリー";
}

if (
    playerPokemon.ability === "フリーズスキン" &&
    move.type === "ノーマル" &&
    move.category !== "status"
) {
    displayType = "こおり";
}

const typeIcon = createBattleAssetImage(getTypeIconUrl(displayType), `${displayType}タイプ`, 'move-type-icon w-8 h-4 object-contain shrink-0');
if (typeIcon) button.appendChild(typeIcon);
button.appendChild(moveLabel);

button.className =
    `border-2 border-gray-800 rounded p-1 inline-flex items-center justify-center gap-1
    ${typeColors[displayType] || 'bg-gray-200'}
    ${isDisabled ? 'opacity-50' : ''}`;

        button.disabled = isDisabled;
        let smartphoneFirstTapAt = 0;
        button.onclick = () => {
            // スマホモードでは誤操作防止のため、技ボタンを短時間内に2回タップして発動。
            if (document.body.classList.contains('smartphone-mode')) {
                const now = Date.now();
                if (!smartphoneFirstTapAt || now - smartphoneFirstTapAt > 650) {
                    smartphoneFirstTapAt = now;
                    messageText.textContent = 'もう一度タップして技を発動';
                    return;
                }
                smartphoneFirstTapAt = 0;
            }
            if (onlineMode && onlineRole === 'guest') {
                const moveIndex = playerPokemon.moves.findIndex(m => m === move);
                onlineGuestSendMove(moveIndex);
            } else {
                startBattleRound(move);
            }
        };

        button.onmouseover = (e) => {
    moveTooltip.innerHTML = playerPokemon.dynamaxActive
        ? `<strong>${displayedMove.displayName || displayedMove.name}</strong><br>元の技：${move.name}<br>威力：${displayedMove.power}<br>追加効果：${DYNAMAX_MOVE_EFFECTS[displayedMove.type]?.label || 'ダイマックスわざの効果'}`
        : getMoveTooltipContent(move);
    moveTooltip.style.display = 'block';

    moveTooltip.style.left = `${e.pageX + 15}px`;
    moveTooltip.style.top = `${e.pageY - 15}px`;
};

button.onmousemove = (e) => {
    moveTooltip.style.left = `${e.pageX + 15}px`;
    moveTooltip.style.top = `${e.pageY - 15}px`;
};

button.onmouseout = () => {
    moveTooltip.style.display = 'none';
};

        movesContainer.appendChild(button);
    });

// テラスタル：設定済みのテラスタイプを固定し、変更できないようにする。
if (
    teraRuleEnabled &&
    !playerPokemon.teraUsed &&
    !playerPokemon.teraActive
) {
    const teraBtn = document.createElement('button');
    const lockedTeraType =
        playerPokemon.teraType ||
        (playerPokemon.originalTypes || playerPokemon.types || ['ノーマル'])[0] ||
        'ノーマル';

    teraBtn.textContent = playerPokemon.pendingTera ? 'テラスタルを取りやめる' : `テラスタル（${lockedTeraType}）`;
    teraBtn.className =
        'btn-accent border-2 border-gray-800 rounded p-1';

    teraBtn.onclick = () => {
        if (isBattleInProgress || (onlineMode && onlineWaitingForRemote)) return;

        // もう一度押した場合は、技を選ぶ前のテラスタル予約を解除する。
        playerPokemon.pendingTera = !playerPokemon.pendingTera;
        updateMoves();
        if (playerPokemon.pendingTera) {
            battleMenu.style.display = 'none';
            movesContainer.style.display = 'grid';
            messageText.textContent =
                `${playerPokemon.name} は ${lockedTeraType}タイプに テラスタルする準備をした！ 技を選んでください。`;
        } else {
            battleMenu.style.display = 'grid';
            movesContainer.style.display = 'none';
            messageText.textContent = 'テラスタルを とりやめた！';
        }
    };

    appendSpecialButton(teraBtn);
}

    // ダイマックス：チームで1回、3ターン。技を選ぶときに発動を予約する。
    if (dynamaxRuleEnabled && !playerPokemon.dynamaxUsed && !playerPokemon.dynamaxActive) {
        const dynamaxBtn = document.createElement('button');
        dynamaxBtn.textContent = playerPokemon.pendingDynamax ? 'ダイマックスを取りやめる' : 'ダイマックス';
        dynamaxBtn.className = 'btn-accent border-2 border-gray-800 rounded p-1';
        dynamaxBtn.onclick = () => {
            if (isBattleInProgress || (onlineMode && onlineWaitingForRemote)) return;
            // もう一度押した場合は、技を選ぶ前のダイマックス予約を解除する。
            playerPokemon.pendingDynamax = !playerPokemon.pendingDynamax;
            updateMoves();
            if (playerPokemon.pendingDynamax) {
                battleMenu.style.display = 'none';
                movesContainer.style.display = 'grid';
                messageText.textContent = `${getShownName(playerPokemon)} は ダイマックスする準備をした！ 技を選んでください。`;
            } else {
                battleMenu.style.display = 'grid';
                movesContainer.style.display = 'none';
                messageText.textContent = 'ダイマックスを とりやめた！';
            }
        };
        appendSpecialButton(dynamaxBtn);
    }

    // メガ進化
    if (canMegaEvolve(playerPokemon)) {
        const megaBtn = document.createElement('button');

        megaBtn.textContent = "メガシンカ";
        megaBtn.className =
            "btn-accent border-2 border-gray-800 rounded p-1";

        megaBtn.textContent = playerPokemon.pendingMega ? 'メガシンカを取りやめる' : 'メガシンカ';
        megaBtn.onclick = () => {
            // もう一度押した場合は、技を選ぶ前のメガシンカ予約を解除する。
            playerPokemon.pendingMega = !playerPokemon.pendingMega;
            updateMoves();
            if (playerPokemon.pendingMega) {
                battleMenu.style.display = 'none';
                movesContainer.style.display = 'grid';
                const megaPrompt = "どの技で メガシンカする？";
                // 対人戦では自分の画面だけを更新し、相手側の技選択画面を閉じない。
                if (onlineMode && (onlineRole === 'host' || onlineRole === 'guest')) {
                    messageText.style.display = '';
                    messageText.textContent = megaPrompt;
                } else {
                    showMessage(megaPrompt);
                }
            } else {
                battleMenu.style.display = 'grid';
                movesContainer.style.display = 'none';
                messageText.textContent = 'メガシンカを とりやめた！';
            }
        };

        appendSpecialButton(megaBtn);
    }
    // ===== Zワザ =====
if (canUseZMove(playerPokemon)) {

    const zBtn = document.createElement("button");

    zBtn.textContent = "Ｚワザ";

    zBtn.className =
        "btn-accent border-2 border-gray-800 rounded p-1";

    zBtn.onclick = () => {

        battleMenu.style.display = "none";
        movesContainer.innerHTML = "";
        movesContainer.style.display = "grid";

        playerPokemon.moves.forEach(move => {

            if (
                move.category !== "physical" &&
                move.category !== "special" &&
                move.category !== "status"
            ) return;

            // タイプ別Zクリスタル：持っているZクリスタルと同じタイプの技だけZワザにできる
            if (move.type !== getZCrystalType(playerPokemon)) return;

            const btn = document.createElement("button");

            btn.className =
    "btn-accent border-2 border-gray-800 rounded p-1";
            btn.textContent = move.category === "status" ? `Z${move.name}` : Z_MOVE_NAMES[move.type];

            const zMove = createZMove(move);

            if (!zMove) return;

btn.onmouseover = (e) => {
    moveTooltip.innerHTML = getMoveTooltipContent(zMove);
    moveTooltip.style.display = "block";

    moveTooltip.style.left = `${e.pageX + 15}px`;
    moveTooltip.style.top = `${e.pageY - 15}px`;
};

btn.onmousemove = (e) => {
    moveTooltip.style.left = `${e.pageX + 15}px`;
    moveTooltip.style.top = `${e.pageY - 15}px`;
};

btn.onmouseout = () => {
    moveTooltip.style.display = "none";
};

            btn.onclick = () => {
                if (onlineMode && onlineRole === 'guest') {
                    onlineGuestSendZMove(
                        playerPokemon.moves.findIndex(m => m === move)
                    );
                } else {
                    playerPokemon.selectedZMove = move;
                    startBattleRound(useZMove(playerPokemon));
                }
            };

            movesContainer.appendChild(btn);
        });

        const zMoveBackButton = document.createElement("button");
        zMoveBackButton.id = "z-move-back-button";
        zMoveBackButton.textContent = "戻る";
        zMoveBackButton.className =
            "col-span-2 border-2 border-gray-800 rounded p-1 btn-neutral";
        zMoveBackButton.onclick = () => {
            returnToBattleMenu();
            updateMoves();
            battleMenu.style.display = "grid";
            movesContainer.style.display = "none";
        };
        movesContainer.appendChild(zMoveBackButton);
    };

    appendSpecialButton(zBtn);
}

    // 「たたかう」から入った技選択画面を閉じて、
    // 「たたかう・ポケモン・にげる」に戻るボタン。
    const moveBackButton = document.createElement("button");
    moveBackButton.id = "move-back-button";
    moveBackButton.textContent = "戻る";
    moveBackButton.className =
        "col-span-2 border-2 border-gray-800 rounded p-1 btn-neutral";
    moveBackButton.onclick = () => {
        if (playerPokemon.pendingTera) {
            playerPokemon.pendingTera = false;
            messageText.textContent = 'テラスタルを とりやめた！';
        }
        returnToBattleMenu();
    };
    movesContainer.appendChild(moveBackButton);
}

    
    // 静止PNGはGIF非対応フォーム・通信失敗時のフォールバックとして保持する。
    // 従来の静止PNG。GIF未対応フォーム・GIF読み込み失敗時のフォールバックに使う。
    function getPixelSpriteUrl(id, back = false, shiny = false) {
        const base = String(id || '').trim().toLowerCase();
        if (!base) return '';

        // 5匹ともShowdownの第5世代ドット絵（通常・色違い・背面）を使用する。
        if (base === 'garchomp-mega' && !back) {
            return `https://play.pokemonshowdown.com/sprites/gen6/garchomp-mega.png`;
        }
        if (base === 'dragonite-mega' && back) {
            return `https://play.pokemonshowdown.com/sprites/gen5/dragonite-mega.png`;
        }
        const folder = back
            ? (shiny ? 'gen5-back-shiny' : 'gen5-back')
            : (shiny ? 'gen5-shiny' : 'gen5');
        return `https://play.pokemonshowdown.com/sprites/${folder}/${encodeURIComponent(base)}.png`;
    }

    function getSpriteUrl(pokemon, back = false) {
        if (!pokemon) return '';
        // ギルガルドは特殊なフォーム画像を維持し、通常フォームと同様に画像切れを防ぐ。
        if (pokemon.id === 'aegislash') {
            const slug = pokemon.form === 'blade' ? 'aegislash-blade' : 'aegislash';
            const folder = back
                ? (pokemon.isShiny ? 'gen5-back-shiny' : 'gen5-back')
                : (pokemon.isShiny ? 'gen5-shiny' : 'gen5');
            return `https://play.pokemonshowdown.com/sprites/${folder}/${slug}.png`;
        }
        // 色違い個体が初めてバトル画面に表示される瞬間だけ、キラーン音を鳴らす。
        if (pokemon.isShiny && !pokemon._shinySoundPlayed) {
            pokemon._shinySoundPlayed = true;
            playRetroSound('shiny');
        }
        let specialUrl = null;
        if (pokemon.megaEvolved && pokemon.megaSpriteFront) {
            specialUrl = back ? pokemon.megaSpriteBack : pokemon.megaSpriteFront;
        } else if (pokemon.disguiseBroken && pokemon.bustedSpriteFront) {
            specialUrl = back ? pokemon.bustedSpriteBack : pokemon.bustedSpriteFront;
        }
        if (specialUrl) {
            // メガヒードランはShowdownの第5世代ドット絵が未提供のため、確認できるZAのゲームスプライトを使用。
            if (/serebii\.net\/legendsz-a\/pokemon\/026-m[xy]\.png/i.test(String(specialUrl))) {
                return String(specialUrl);
            }
            if (/golisopod-mega/i.test(String(specialUrl))) {
                return 'https://www.serebii.net/legendsz-a/pokemon/768-m.png';
            }
            if (/excadrill-mega/i.test(String(specialUrl))) {
                return 'https://www.serebii.net/legendsz-a/pokemon/530-m.png';
            }
            if (/skarmory-mega/i.test(String(specialUrl))) {
                return 'https://www.serebii.net/legendsz-a/pokemon/227-m.png';
            }
            if (/heatran-mega/i.test(String(specialUrl))) {
                return 'https://www.serebii.net/legendsz-a/pokemon/485-m.png';
            }
            if (/staraptor-mega/i.test(String(specialUrl))) {
                return 'https://www.serebii.net/legendsz-a/pokemon/398-m.png';
            }
            const match = String(specialUrl).match(/\/([^/?#]+)\.(?:gif|png|webp)(?:[?#].*)?$/i);
            if (match) {
                let slug = match[1].replace(/-shiny$/, '').toLowerCase();
                // Showdown のメガリザードンX/Yは mega-x / mega-y ではなく megax / megay のファイル名。
                slug = slug.replace(/-mega-x$/, '-megax').replace(/-mega-y$/, '-megay');
                // メガZ（ガブリアスZ・ルカリオZ）は専用のドット絵が見つからないため、通常メガの絵で代用する。
                slug = slug.replace(/-megaz$/, '-mega').replace(/-mega-z$/, '-mega');
                // ミミッキュのばれたすがたも静止ドット絵の同じ描画系に統一。
                return getPixelSpriteUrl(slug, back, !!pokemon.isShiny);
            }
        }
        return getPixelSpriteUrl(pokemon.id, back, !!pokemon.isShiny);
    }

    // PokeAPIの第5世代BWアニメーションGIF。従来のドット絵と同じテイスト。
    const gen5AnimatedSpriteCache = new Map();
    async function setPokemonSprite(img, pokemon, back = false) {
        if (!img || !pokemon) return;
        const id = String(pokemon.id || '').toLowerCase();
        const token = String((Number(img.dataset.spriteRequestToken) || 0) + 1);
        img.dataset.spriteRequestToken = token;
        // まず従来の第5世代風PNGを表示し、GIF取得後に同じ絵柄のアニメーションへ切り替える。
        img.src = getSpriteUrl(pokemon, back);
        // イエッサン♂はPokeAPIのBWアニメGIF対象外のため、Showdownの専用アニメGIFを使う。
        // 男性フォームのファイル名は indeedee.gif（女性フォームは indeedee-f.gif）。
        // 第9世代のポケモンはPokeAPIにBWアニメGIFが無いため、Showdownの第5世代風アニメGIF(gen5ani)を使う。
        // 無い場合はonerrorで第5世代の静止ドット絵に戻る。
        const showdownGen5AniIds = ['indeedee', 'maushold', 'sinistcha', 'grimmsnarl'];
        if (showdownGen5AniIds.includes(id) && !pokemon.megaEvolved) {
            const staticFallback = img.src;
            // 通常のShowdown GIFではなく、第5世代風ドット絵アニメーションを使用する。
            const aniFolder = back
                ? (pokemon.isShiny ? 'gen5ani-back-shiny' : 'gen5ani-back')
                : (pokemon.isShiny ? 'gen5ani-shiny' : 'gen5ani');
            img.onerror = () => {
                if (img.dataset.spriteRequestToken === token) {
                    img.onerror = null;
                    img.src = staticFallback;
                }
            };
            img.src = `https://play.pokemonshowdown.com/sprites/${aniFolder}/${id}.gif`;
            return;
        }
        // これら5匹も他のポケモンと同じ第5世代の静止ドット絵を維持する。
        // 学習データ取得処理と共通のPokeAPI別名表を使い、ゲーム内IDの表記揺れを統一する。
        let apiId = pokemon.pokeApiId || (typeof customPokeApiSlug === 'function' ? customPokeApiSlug(pokemon) : id);
        if (pokemon.megaEvolved && pokemon.megaSpriteFront) {
            const megaSlug = String(pokemon.megaSpriteFront).match(/\/([^/?#]+)\.(?:gif|png|webp)(?:[?#].*)?$/i)?.[1];
            if (megaSlug) apiId = megaSlug.toLowerCase()
                .replace(/-megax$/, '-mega-x')
                .replace(/-megay$/, '-mega-y')
                .replace(/-megaz$/, '-mega-z');
        } else if (pokemon.disguiseBroken && id === 'mimikyu') {
            apiId = 'mimikyu-busted';
        } else if (id === 'aegislash') {
            apiId = pokemon.form === 'blade' ? 'aegislash-blade' : 'aegislash-shield';
        }

        // フォーム専用データにGIFがない場合は通常フォームのGIFも確認する。
        const apiCandidates = [...new Set([
            apiId,
            id === 'urshifu-rapidstrike' ? 'urshifu-rapid-strike' : null,
            id === 'basculegion' ? 'basculegion' : null,
            id === 'aegislash' ? 'aegislash' : null,
            id === 'mimikyu' ? 'mimikyu' : null,
            pokemon.megaEvolved && /-mega-z$/.test(apiId) ? apiId.replace(/-mega-z$/, '-mega') : null,
            pokemon.megaEvolved ? id : null
        ].filter(Boolean))];
        let data = null;
        for (const candidate of apiCandidates) {
            let pending = gen5AnimatedSpriteCache.get(candidate);
            if (!pending) {
                pending = fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(candidate)}`)
                    .then(res => res.ok ? res.json() : null).catch(() => null);
                gen5AnimatedSpriteCache.set(candidate, pending);
            }
            const candidateData = await pending;
            if (img.dataset.spriteRequestToken !== token) return;
            const candidateAnimated = candidateData?.sprites?.versions?.['generation-v']?.['black-white']?.animated;
            const candidateGif = candidateAnimated && (back
                ? (pokemon.isShiny
                    ? (candidateAnimated.back_shiny || candidateAnimated.back_default)
                    : candidateAnimated.back_default)
                : (pokemon.isShiny
                    ? (candidateAnimated.front_shiny || candidateAnimated.front_default)
                    : candidateAnimated.front_default));
            // API側のsprites項目が未収録でも、全国図鑑番号からBW GIFの標準配置を直接参照する。
            // 存在しない場合は下のonerrorで従来PNGへ戻す。
            const directGif = candidateData?.id
                ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${back ? 'back/' : ''}${pokemon.isShiny ? 'shiny/' : ''}${candidateData.id}.gif`
                : null;
            if (candidateGif || directGif) {
                data = candidateData;
                data.__gen5AnimatedGif = candidateGif || directGif;
                break;
            }
        }
        if (!data || img.dataset.spriteRequestToken !== token) return;
        const animated = data.sprites?.versions?.['generation-v']?.['black-white']?.animated;
        const gif = data.__gen5AnimatedGif || (animated && (back
            ? (pokemon.isShiny ? (animated.back_shiny || animated.back_default) : animated.back_default)
            : (pokemon.isShiny ? (animated.front_shiny || animated.front_default) : animated.front_default)));
        if (gif && img.dataset.spriteRequestToken === token) {
            const staticFallback = getSpriteUrl(pokemon, back);
            img.onerror = () => {
                if (img.dataset.spriteRequestToken === token) {
                    img.onerror = null;
                    img.src = staticFallback;
                }
            };
            img.src = gif;
        }
    }

    // 浮遊する見た目のポケモンは、足元の地面を小さく薄くし、画像を上下に浮かせる。
    // 「ふゆう」持ちと、見た目として常時空中にいる代表的なポケモンを対象にする。
    const visuallyFloatingPokemon = new Set([
        'magnemite','magneton','magnezone','koffing','weezing','gastly','haunter','gengar',
        'misdreavus','unown','lunatone','solrock','baltoy','claydol','duskull','chimecho',
        'latias','latios','castform','drifloon','drifblim','uxie','mesprit','azelf',
        'cresselia','rotom','yamask','cofagrigus','elgyem','beheeyem','litwick','lampent',
        'chandelure','hydreigon','flabebe','floette','florges','sylveon','carbink',
        'klefki','phantump','trevenant','pumpkaboo','gourgeist','xerneas','yveltal',
        'hoopa','volcanion','magearna','necrozma','lunala','solgaleo','poipole',
        'naganadel','blacephalon','zeraora','eternatus','calyrex','enamorus',
        'flittle','espathra','tinkatink','tinkatuff','tinkaton','ceruledge','armarouge',
        'mimikyu-busted',
        // ヤバソチャ：第5世代風アニメGIFが無いため、静止ドット絵を上下にふわふわさせて動きを出す。
        'sinistcha'
    ]);
    function updatePokemonFloatVisual(pokemon, sprite) {
        if (!pokemon || !sprite) return;
        const stage = sprite.closest('.pokemon-sprite-stage');
        if (!stage) return;
        const id = String(pokemon.id || '').toLowerCase();
        const floats = pokemon.ability === 'ふゆう' || (pokemon.item?.name === 'ふうせん' && !pokemon.item.used) || visuallyFloatingPokemon.has(id);
        stage.classList.toggle('is-floating', floats);
    }

    function getMoveTooltipContent(move) {

let displayType = Array.isArray(move.type)
    ? move.type[0]
    : move.type;
    if (
        playerPokemon.ability === "スカイスキン" &&
        move.type === "ノーマル" &&
        move.category !== "status"
    ) {
        displayType = "ひこう";
    }

    if (
        playerPokemon.ability === "フェアリースキン" &&
        move.type === "ノーマル" &&
        move.category !== "status"
    ) {
        displayType = "フェアリー";
    }

    if (
        playerPokemon.ability === "フリーズスキン" &&
        move.type === "ノーマル" &&
        move.category !== "status"
    ) {
        displayType = "こおり";
    }

    let effectText = `威力: ${move.name === 'おはかまいり' ? getLastRespectsPower(playerPokemon) : (move.power || '--')} | 命中: ${move.accuracy > 100 ? '--' : move.accuracy} | PP: ${move.currentPp}/${move.pp}`;
        let effText = '';

        if (move.category === 'status') {
    effectText =
        generateStatusMoveDescription(move.name) +
        (move.isZMove ? '<br>ぼうぎょ とくぼう すばやさ が ランダムで 2段階 あがる' : '') +
        `<br>PP: ${move.currentPp}/${move.pp}`;
} else {

    effectText =
    `威力: ${move.name === 'おはかまいり' ? getLastRespectsPower(playerPokemon) : (move.power || '--')} | 命中: ${
        move.accuracy > 100 ? '--' : move.accuracy
    } | PP: ${move.currentPp}/${move.pp}` +
    `<br>${generateAttackMoveDescription(move.name)}`;

    if(move.secondary) {
        effectText += `<br>${move.secondary.chance}% の確率で ${generateEffectDescription(move.secondary)}`;
    }

const targetTypes =
    opponentPokemon.ability === "イリュージョン" &&
    opponentPokemon.disguiseData
        ? opponentPokemon.disguiseData.types
        : opponentPokemon.types;

let effectiveness =
    calculateTypeEffectiveness(displayType, targetTypes);

    if (
        effectiveness === 0 &&
        playerPokemon?.ability === "しんがん" &&
        targetTypes.includes("ゴースト") &&
        (displayType === "ノーマル" || displayType === "かくとう")
    ) {
        effectiveness = 1;
    }
    if (effectiveness > 1)
        effText = '<span style="color: green;">こうかは ばつぐんだ！</span>';
    else if (effectiveness < 1 && effectiveness > 0)
        effText = '<span style="color: red;">こうかは いまひとつだ</span>';
    else if (effectiveness === 0)
        effText = '<span style="color: gray;">こうかがないみたいだ</span>';
}
        
        return `
            <p class="font-bold text-xs">${move.name}</p>
            <p class="text-xs">タイプ: ${displayType}</p>
            <p class="mt-1 text-xs">${effectText}</p>
            <p class="mt-1 text-xs">${effText}</p>
        `;
    }

    function generateStatusMoveDescription(moveName) {
        switch(moveName) {
            case "ねむる": return "自分の HPを全回復し、2ターンねむる。状態異常も回復する。";
            case "ねごと": return "ねむっているとき、覚えている技をランダムで使う。";
            case "メタルバースト": return "このターンに最後に受けたダメージの1.5倍を相手に返す。";
            case '天の祈り': return '自分の HPを1/2回復する。';
            case 'つきのひかり': return '自分の HPを1/2回復する。';
            case 'あさのひざし': return '自分の HPを1/2回復する。';
            case 'はねやすめ': return '自分の HPを1/2回復する。';
            case 'じこさいせい': return '自分の HPを1/2回復する。';
            case 'まもる': return '相手の こうげきを1ターン守る。';
            case 'キングシールド': return '相手の こうげきを1ターン守る。<br> 直接 触れた 相手の こうげきを 2段階 さげる。';
            case 'りゅうのまい': return '自分の こうげきと すばやさを 1段階ずつ あげる。';
            case 'つるぎのまい': return '自分の こうげきを 2段階 あげる。';
            case 'さいみんじゅつ': return '相手を ねむり状態にする。';
            case 'ほたるび': return '自分の とくこうを 3段階と あげる。';
            case 'ビルドアップ': return '自分の こうげきと ぼうぎょを 1段階ずつ あげる。';
            case 'めいそう': return '自分の とくこうと とくぼうを 1段階ずつ あげる。';
            case 'わるだくみ': return '自分の とくこうを 2段階 あげる。';
            case 'こうそくいどう': return '自分の すばやさを 2段階と あげる。';
            case 'ちょうのまい': return '自分の とくこう とくぼう すばやさを 1段階ずつ あげる。';
            case 'しょうりのまい': return '自分の こうげき ぼうぎょ すばやさを 1段階ずつ あげる。';
            case 'のろい': return '自分の すばやさを 1段階 さげ,こうげき ぼうぎょを 1段階ずつ あげる。';
            case 'おにび': return '相手を やけど状態にする。';
            case 'ねむりごな': return '相手を ねむり状態にする。';
            case 'キノコのほうし': return '相手を ねむり状態にする。';
            case 'みがわり': return 'HPを けずって みがわりを だす。';
            case 'あくび': return '相手を ねむけさせる。';
            case 'でんじは': return '相手を まひ状態にする。';
            case 'へびにらみ': return '相手を まひ状態にする。';
            case 'てっぺき': return '自分の ぼうぎょを 2段階 あげる。';
            case 'コットンガード': return '自分の ぼうぎょを 3段階 あげる。';
            case 'きんぞくおん': return '相手の とくぼうを 2段階 さげる。';
            case 'フェザーダンス': return '相手の こうげきを 2段階 さげる';
            case 'どくどく': return '相手を もうどく状態にする。';
            case 'ふきとばし': return '相手を ひきずりだして 控えと 入れかえる。優先度-6';
            case 'コスモパワー': return '自分の ぼうぎょと とくぼうを 1段階 あげる。'
            case 'カウンター': return '物理技を 倍返しだ！！';
            case 'メタルバースト': return '攻撃技を 1.5倍返しだ！！';
            default: return 'へんかわざ';
        }
    }

    function generateAttackMoveDescription(moveName) {
    switch(moveName) {
        case 'ねこだまし': return '登場して最初の技のときだけ成功。先制で攻撃し、相手をひるませる。優先度+3 ';
        case 'カタストロフィ': return '相手の現在HPの半分のダメージを与える。';
        case 'もろはのずつき': return '与えたダメージの 1/2を 自分も うける。';
        case 'きゅうけつ': return '与えた ダメージの 半分の HPを 回復 できる。';
        case 'ロックブラスト': return '2〜5回 攻撃する。';
        case 'ネズミざん': return '最大10回 連続で攻撃する。1回ごとに命中判定をする。';
        case 'ソウルクラッシュ': return '相手の とくこうを 1段階 さげる。';
        case 'からげんき': return '自分が 状態異常のとき 与えるダメージが 2倍に なる。';
        case 'ふっとう': return 'ほのおタイプも含む。自分が やけど状態のとき 与えるダメージが 2倍に なる。';
        case 'おんがえし': return 'おんがえしを 指示してさせるという 不思議な技。';
        case 'ギガドレイン': return '与えた ダメージの 半分の HPを 回復 できる。';
        case 'シャカシャカほう': return '与えた ダメージの 半分の HPを 回復 できる。20%の確率で やけど状態にする。';
        case 'ワイドフォース': return 'サイコフィールドのとき、威力が1.5倍になる。';
        case 'インファイト': return '攻撃後に 自分の ぼうぎょ と とくぼうが 1段階 さがる。';
        case 'ぶちかまし': return '攻撃後に 自分の ぼうぎょ と とくぼうが 1段階 さがる。';
        case 'りゅうせいぐん': return '攻撃後に 自分の とくこうが 2段階 さがる。';
        case 'はかいこうせん': return '攻撃後に 自分の とくこうが 3段階 さがる。';
        case 'トライアタック': return '30%の確率で やけど まひ こおり 状態にする。';
        case 'フレアドライブ': return '与えた ダメージの 1/3を 自分も うける。';
        case 'ブレイブバード': return '与えた ダメージの 1/3を 自分も うける。';
        case 'ウェーブタックル': return '与えた ダメージの 1/3を 自分も うける。';
        case 'ウッドハンマー': return '与えた ダメージの 1/3を 自分も うける。';
        case 'ふいうち': return '先制で 攻撃する。優先度+1 ';
        case 'しんそく': return '先制で 攻撃する。優先度+2 ';
        case 'かげうち': return '先制で 攻撃する。優先度+1 ';
        case 'アクアジェット': return '先制で 攻撃する。優先度+1 ';
        case 'じんらい': return '先制で 攻撃する。優先度+1 ';
        case 'バレットパンチ': return '先制で 攻撃する。優先度+1 ';
        case 'こおりのつぶて': return '先制で 攻撃する。優先度+1 ';
        case 'であいがしら': return '登場して最初の技のときだけ成功。先制で 攻撃する。優先度+2 ';
        case 'シャドークロー': return '急所に 当たりやすい。急所率+1 ';
        case 'フレアソング': return '攻撃後に 自分の とくこうが 1段階 あがる。';
        case 'がむしゃら': return '相手の HPを 自分の HPと 同じになるまで 減らす。';
        case 'ミラーコート': return '後攻で、そのターンに受けた とくしゅ技の ダメージを 2倍にして 返す。優先度-5 ';
        case 'フェイタルクロー': return '50%の確率で どく まひ ねむりの いずれかにする。';
        case 'ひけん・ちえなみ': return '攻撃後に 相手の場に まきびしを まく。';
        case 'アクアカッター': return '急所に 当たりやすい。急所率+1 ';
        case 'ねがいごと': return '次のターンの終わりに 場のポケモンの HPを 最大HPの半分 回復する。';
        case 'げきりん': return '2〜3ターン 攻撃し、そのあと 混乱する。';
        case 'すいりゅうれんだ': return '必ず急所にあたり 3回攻撃する。';
        case 'あんこくきょうだ': return '必ず急所にあたる。';
        case 'トリックフラワー': return '必ず急所にあたる。';
        case 'トリプルアクセル': return '1~3回 攻撃する。';
        case 'ドラゴンアロー': return '2回 攻撃する。';
        case 'タキオンカッター': return '必ず当たり 2回 攻撃する。';
        case 'みずしゅりけん': return '2〜5回 攻撃する。';
        case 'おはかまいり': return 'こんな技 あってはいけない。';
        case 'ドゲザン': return '情けない技';
        case 'ミイラしばり': return 'ゴーストタイプも含む。バインドわざ';
        case 'ポイズンキラー': return 'いわタイプも含む。';
        case 'てんびんのさいだん': return 'エスパータイプも含む。相手のHP割合と自分のHP割合を比べて、<br> 自分のHP割合が低かったら威力が上がる。';
        case 'シャドーストライク': return 'かくとうタイプも含む。';
        case 'ソウルドレイン': return 'ゴーストタイプも含む。与えたダメージの3/4回復する。';
        case 'シャドースケイル': return 'ドラゴンタイプも含む。';
        case 'ポイズンボルト': return 'どくタイプも含む。';
        case 'でんじこう': return 'でんきタイプも含む。優先度+2';
        case 'めったざし': return 'かくとうタイプも含む。';
        case 'りゅうのキバ': return 'ほのおタイプも含む。';
        default: return 'こうげきわざ';
    }
}

    function generateEffectDescription(secondary) {
        switch(secondary.effect) {
            case 'status': return {burn: 'やけど', freeze: 'こおり', paralyze: 'まひ', poison: 'どく', toxic: 'もうどく',hypnosis: 'さいみん'}[secondary.status] + 'にする';
            case 'flinch': return '相手をひるませる';
            case 'stat':
                const statName = { attack: 'こうげき', defense: 'ぼうぎょ', spAttack: 'とくこう', spDefense: 'とくぼう', speed: 'すばやさ' }[secondary.stat];
                const target = secondary.self ? '自分' : '相手';
                const verb = secondary.stage < 0 ? 'さげる' : 'あげる';
                return `${target}の${statName}を${verb}`;
            default: return '';
        }
    }
    
function setupTooltips() {

    // ========================================
    // プレイヤー側
    // もちもの・技まで表示
    // ========================================
    const playerContainer = player.sprite.parentElement;

    playerContainer.onmouseover = () => {

        player.tooltip.innerHTML =
            getTooltipContent(playerPokemon);

        player.tooltip.classList.remove("hidden");
    };

    playerContainer.onmouseout = () => {
        player.tooltip.classList.add("hidden");
    };


    // ========================================
    // 相手側
    // もちもの・技は表示しない
    // ========================================
    const opponentContainer = opponent.sprite.parentElement;

    opponentContainer.onmouseover = () => {

        const pokemon = opponentPokemon;
        const shownPokemon =
            pokemon.disguiseData || pokemon;

        opponent.tooltip.innerHTML = `
            <p class="font-bold text-xs">
                ${shownPokemon.name}
            </p>

            <p class="text-xs">
                タイプ: ${shownPokemon.types.join(' / ')}
            </p>

            <p class="text-xs">
                とくせい: ${shownPokemon.ability}
            </p>

            <p class="mt-1 text-xs">
                H:${shownPokemon.baseHp}
                A:${shownPokemon.baseAttack}
                B:${shownPokemon.baseDefense}
            </p>

            <p class="text-xs">
                C:${shownPokemon.baseSpAttack}
                D:${shownPokemon.baseSpDefense}
                S:${shownPokemon.baseSpeed}
            </p>
        ` + (() => {
            // これまでに相手が使った技（残りPP/最大PP）
            const names = pokemon.revealedMoveNames || [];
            if (!names.length) return '';
            const rows = names.map(n => {
                const m = (pokemon.moves || []).find(x => x && x.name === n);
                return m ? `<p class="text-xs">${n} (${m.currentPp}/${m.pp})</p>` : '';
            }).join('');
            return `<p class="mt-1 text-xs font-bold">使った技</p>${rows}`;
        })();

        opponent.tooltip.classList.remove("hidden");
    };

    opponentContainer.onmouseout = () => {
        opponent.tooltip.classList.add("hidden");
    };
}

function getTooltipContent(pokemon) {

    const shownPokemon =
        pokemon.disguiseData || pokemon;

    const evs = shownPokemon.evs || {
        hp: 0,
        atk: 0,
        def: 0,
        spa: 0,
        spd: 0,
        spe: 0
    };

    let movesText = '';

    (shownPokemon.moves || []).forEach(move => {
        movesText += `<p class="text-xs">- ${move.name}</p>`;
    });

    return `
        <p class="font-bold text-xs">${shownPokemon.name}</p>
        <p class="text-xs">タイプ: ${shownPokemon.types.join(' / ')}</p>
        <p class="text-xs">とくせい: ${shownPokemon.ability}</p>
        <p class="text-xs">せいかく: ${shownPokemon.nature}</p>
        <p class="text-xs">もちもの: ${shownPokemon.item?.name || 'なし'}</p>

        <p class="mt-1 text-xs">種族値:</p>
        <p class="text-xs">
            H:${shownPokemon.baseHp}
            A:${shownPokemon.baseAttack}
            B:${shownPokemon.baseDefense}
        </p>

        <p class="text-xs">
            C:${shownPokemon.baseSpAttack}
            D:${shownPokemon.baseSpDefense}
            S:${shownPokemon.baseSpeed}
        </p>

        <p class="mt-1 font-bold text-xs">能力ポイント</p>
        <p class="text-xs">
            H:${evs.hp}
            A:${evs.atk}
            B:${evs.def}<br>
            C:${evs.spa}
            D:${evs.spd}
            S:${evs.spe}
        </p>

        <p class="mt-1 font-bold text-xs">おぼえるわざ</p>
        ${movesText}
        ${(() => { try { const m = MEGA_DATA[shownPokemon.name]; const itemName = shownPokemon.item?.name; if (!m || !(itemName === m.stone || (m.ashForm && itemName === m.ashForm.stone))) return ''; const mf = getMegaFormData(shownPokemon); if (!mf) return ''; return buildMegaStatBlockHtml(mf); } catch (e) { return ''; } })()}
    `;
}

function showUTurnSwitchSelection() {
    return new Promise((resolve) => {

        battleMenu.style.display = "none";
        movesContainer.style.display = "grid";

        movesContainer.classList.remove("grid-cols-2");
        movesContainer.classList.add("grid-cols-3");

        movesContainer.innerHTML = "";

        playerTeam.forEach((pokemon, index) => {

            // 今出ているポケモンは選べない
            if (index === playerActiveIndex) {
                return;
            }

            // 瀕死も選べない
            if (pokemon.currentHp <= 0) {
                return;
            }

            const button = document.createElement("button");

            button.className =
                "border-2 border-gray-800 rounded p-2 btn-secondary";

            const hpRate =
                pokemon.maxHp > 0
                    ? Math.floor(
                        pokemon.currentHp /
                        pokemon.maxHp *
                        100
                    )
                    : 0;

            button.innerHTML = `
                <div class="font-bold">
                    ${pokemon.name}
                </div>

                <div class="text-xs mt-1">
                    HP ${pokemon.currentHp} / ${pokemon.maxHp}
                </div>

                <div class="text-xs">
                    ${hpRate}%
                </div>
            `;

            button.onclick = async () => {

                button.disabled = true;

                await executeUTurnSwitch(index);

                resolve();
            };

            movesContainer.appendChild(button);
        });
    });
}


async function executeUTurnSwitch(newIndex) {

    const oldPokemon = playerPokemon;
    // もうどくのダメージ段階は交代でリセットする。
    if (oldPokemon.status === 'toxic') oldPokemon.toxicCounter = 1;
    applyRegeneratorOnSwitchOut(oldPokemon);
    // やどりぎは場にかかる効果。交代したポケモンからは解除する。
    oldPokemon.seeded = false;
    oldPokemon.seedSource = null;
    if (oldPokemon.dynamaxActive) await endDynamax(oldPokemon, true);
oldPokemon.choiceLockedMove = null;

await showMessage(
    `${getShownName(oldPokemon)} を ひっこめた！`
);

// 交代するとみがわりは消える
oldPokemon.hasSubstitute = false;
oldPokemon.substituteHp = 0;

playerActiveIndex = newIndex;

playerPokemon =
    playerTeam[playerActiveIndex];

    // 交代先のポケモンは、このターンまだ行動していない
    playerPokemon.hasMoved = false;
    playerPokemon.selectedMove = null;
    playerPokemon.yawnTurns = 0; playerPokemon.cursed = false;
    playerPokemon.isFlinched = false;

    // 交代したら「まもる」の連続使用判定をリセット
playerPokemon.protectUsed = false;
playerPokemon.isProtected = false;
playerPokemon.isKingShield = false;
playerPokemon.isMaxGuard = false;

    // 交代したポケモンの能力変化をリセット
playerPokemon.statStages = {
    attack: 0,
    defense: 0,
    spAttack: 0,
    spDefense: 0,
    speed: 0
};

    const playerShown =
        playerPokemon.disguiseData ||
        playerPokemon;

    updateBattleNameLabel(playerPokemon, player.nameEl, playerShown.name);

    player.maxHpEl.textContent =
        playerPokemon.maxHp;

    setPokemonSprite(player.sprite, playerShown, true);
    updatePokemonFloatVisual(playerPokemon, player.sprite);

    player.sprite.className =
        `mx-auto ${
            playerPokemon.id === 'necrozma-ultra' ||
            playerPokemon.id === 'eternatus-eternamax'
                ? 'h-28 sm:h-36 md:h-44'
                : 'h-24 sm:h-32 md:h-40'
        } object-contain transition-all duration-1000`;

    player.sprite.classList.remove(
        'sprite-faint'
    );

   await showMessage(
    `いけ！ ${playerPokemon.name}！`
);

if (await applyStealthRockOnEntry(playerPokemon)) {
    isBattleInProgress = false;
    return;
}

await handleAbilityEffectsOnEntry("player");
    updateHpBars();
    updateStatusMarkers();
    updateSubstituteMarkers();
    updateMoves();

    movesContainer.style.display = "none";
    movesContainer.innerHTML = "";
    movesContainer.classList.remove("grid-cols-3");
    movesContainer.classList.add("grid-cols-2");

}
    
function showSwitchSelection() {

    // かげふみ：相手が かげふみ なら交代できない
    if (isTrappedByShadowTag(playerPokemon, opponentPokemon)) {
        showMessage(`${playerPokemon.name} は かげを ふまれていて\nにげられない！`);
        return;
    }

    battleMenu.style.display = "none";
    movesContainer.style.display = "grid";

    // 交代画面は3枠表示にする
    movesContainer.classList.remove("grid-cols-2");
    movesContainer.classList.add("grid-cols-3");

    movesContainer.innerHTML = "";

    playerTeam.forEach((pokemon, index) => {

        // 今、場に出ているポケモンは表示せず、残り2枠を交代先にする
        if (index === playerActiveIndex) {
            return;
        }

        const button = document.createElement("button");

        button.className =
            "border-2 border-gray-800 rounded p-2 btn-secondary";

        // 現在場にいるポケモン
        if (index === playerActiveIndex) {
            button.disabled = true;
        }

        // 瀕死のポケモン
        if (pokemon.currentHp <= 0) {
            button.disabled = true;
        }

        const hpRate =
            pokemon.maxHp > 0
                ? Math.floor(
                    pokemon.currentHp /
                    pokemon.maxHp *
                    100
                )
                : 0;

        button.innerHTML = `
            <div class="font-bold">
                ${pokemon.name}
            </div>

            <div class="text-xs mt-1">
                HP ${pokemon.currentHp} / ${pokemon.maxHp}
            </div>

            <div class="text-xs">
                ${hpRate}%
            </div>
        `;

        button.onclick = () => {
            hideSelectionTooltips();
            if (onlineMode && onlineRole === 'guest') {
                onlineGuestSendSwitch(index);
            } else {
                executePlayerSwitch(index);
            }
        };

        // ポケモンにカーソルを合わせたときツールチップを表示
        button.addEventListener('mouseover', (e) => {
            let tooltipContent = `
                <p class="font-bold text-xs">${pokemon.name}</p>
                <p class="text-xs">タイプ: ${pokemon.types.join(' / ')}</p>
                <p class="text-xs">とくせい: ${pokemon.ability}</p>
                <p class="text-xs">せいかく: ${pokemon.nature}</p>

                <p class="mt-1 font-bold text-xs">種族値:</p>
                <p class="text-xs">
                    H:${pokemon.baseHp}
                    A:${pokemon.baseAttack}
                    B:${pokemon.baseDefense}
                </p>
                <p class="text-xs">
                    C:${pokemon.baseSpAttack}
                    D:${pokemon.baseSpDefense}
                    S:${pokemon.baseSpeed}
                </p>

                <p class="mt-1 font-bold text-xs">能力ポイント:</p>
                <p class="text-xs">
                    H:${pokemon.evs?.hp ?? 0}
                    A:${pokemon.evs?.atk ?? 0}
                    B:${pokemon.evs?.def ?? 0}
                </p>
                <p class="text-xs">
                    C:${pokemon.evs?.spa ?? 0}
                    D:${pokemon.evs?.spd ?? 0}
                    S:${pokemon.evs?.spe ?? 0}
                </p>

                <p class="mt-1 font-bold text-xs">おぼえるわざ:</p>
            `;

            pokemon.moves.forEach(move => {
                tooltipContent += `<p class="text-xs">- ${move.name}</p>`;
            });

            selectionTooltip.innerHTML = tooltipContent;
            selectionTooltip.style.display = 'block';

            let left = e.clientX + 20;
let top = e.clientY + 20;

            // 右にはみ出す場合は左側へ
            if (left + selectionTooltip.offsetWidth > window.innerWidth) {
left = e.clientX - selectionTooltip.offsetWidth - 20;
            }

            // 下にはみ出す場合は上側へ
            if (top + selectionTooltip.offsetHeight > window.innerHeight + window.scrollY) {
top = e.clientY - selectionTooltip.offsetHeight - 20;
            }

            selectionTooltip.style.left = `${left}px`;
            selectionTooltip.style.top = `${top}px`;
        });

        // カーソルを動かしたらツールチップも追従
        button.addEventListener('mousemove', (e) => {
            let left = e.clientX + 20;
let top = e.clientY + 20;

            // 右にはみ出す場合は左側へ
            if (left + selectionTooltip.offsetWidth > window.innerWidth) {
left = e.clientX - selectionTooltip.offsetWidth - 20;
            }

            // 下にはみ出す場合は上側へ
            if (top + selectionTooltip.offsetHeight > window.innerHeight + window.scrollY) {
top = e.clientY - selectionTooltip.offsetHeight - 20;
            }

            selectionTooltip.style.left = `${left}px`;
            selectionTooltip.style.top = `${top}px`;
        });

        // カーソルを外したらツールチップを消す
        button.addEventListener('mouseout', () => {
            selectionTooltip.style.display = 'none';
        });

        movesContainer.appendChild(button);
    });

    // 交代をやめてバトルメニューに戻るボタン
    const backButton = document.createElement("button");
    backButton.className =
        "border-2 border-gray-800 rounded p-2 btn-neutral";
    backButton.textContent = "もどる";

    backButton.onclick = () => {
        movesContainer.style.display = "none";
        movesContainer.innerHTML = "";
        movesContainer.classList.remove("grid-cols-3");
        movesContainer.classList.add("grid-cols-2");
        battleMenu.style.display = "grid";
        messageText.textContent = "どうする？";

        // 交代画面で消した技ボタンを、バトルメニューへ戻った後に復元する
        updateMoves();
    };

    movesContainer.appendChild(backButton);
}

async function executePlayerSwitch(newIndex) {

    if (
        newIndex === playerActiveIndex ||
        !playerTeam[newIndex] ||
        playerTeam[newIndex].currentHp <= 0
    ) {
        return;
    }

    if (isBattleInProgress) {
        return;
    }

    isBattleInProgress = true;

    disableMoves();

    movesContainer.style.display = "none";

    // 通常交代はターン中の行動なので、先に参加側の行動選択を待つ。
    // 交代演出や状態同期を先に送ると参加側の入力画面が閉じてしまうため、
    // 受信するまでは戦闘状態を変更せず、この画面で待機する。
    let onlineRemoteAction = null;
    if (difficulty === "online" && onlineRole === "host") {
        onlineRemoteAction = await onlineWaitForAction();
        if (!onlineRemoteAction) { isBattleInProgress = false; return; }
        if (onlineRemoteAction.actionType === 'surrender') {
            endGame(true);
            isBattleInProgress = false;
            return;
        }
    }

// ============================================================
// CPUの行動は、プレイヤーの交代先が分かる「前」に決める。
// （人間同士の対戦と同じく、相手は交代先を見てから技を選べない）
// ============================================================
let aiPlannedMove = null;
let aiPlannedSwitchIndex = -1;
if (difficulty !== "online") {
    if (difficulty !== "easy" && shouldOpponentSwitch()) {
        aiPlannedSwitchIndex = chooseBestOpponentSwitch();
    }
    // 交代が実行できなかった場合の保険として、技も先に決めておく。
    aiPlannedMove = getOpponentMove();
}

const oldPokemon = playerPokemon;
// もうどくのダメージ段階は交代でリセットする。
if (oldPokemon.status === 'toxic') oldPokemon.toxicCounter = 1;
    applyRegeneratorOnSwitchOut(oldPokemon);
// やどりぎは場にかかる効果。交代したポケモンからは解除する。
oldPokemon.seeded = false;
oldPokemon.seedSource = null;
if (oldPokemon.dynamaxActive) await endDynamax(oldPokemon, true);
// こだわり系アイテムの技固定は、交代した時点で解除する。
oldPokemon.choiceLockedMove = null;

await showMessage(
    `${getShownName(oldPokemon)} を ひっこめた！`
);

// 交代するとみがわりは消える
oldPokemon.hasSubstitute = false;
oldPokemon.substituteHp = 0;

playerActiveIndex = newIndex;

playerPokemon =
    playerTeam[playerActiveIndex];

// このターンに交代した事実を記録。ふいうち・じんらいは交代先に成功しない。
playerPokemon.hasSwitchedThisTurn = true;

// 交代直後に表示中の状態異常バッジを新しいポケモンの状態へ同期する。
// 旧ポケモンの毒・猛毒バッジが演出中や次の更新まで残るのを防ぐ。
updateStatusMarkers();

// 交代して出てきたポケモンは、このターンまだ行動していない
playerPokemon.hasMoved = false;
playerPokemon.selectedMove = null;
    playerPokemon.yawnTurns = 0; playerPokemon.cursed = false;

    // 交代したら「まもる」の連続使用判定をリセット
playerPokemon.protectUsed = false;
playerPokemon.isProtected = false;
playerPokemon.isKingShield = false;

// 交代したポケモンの能力変化をリセット
playerPokemon.statStages = {
    attack: 0,
    defense: 0,
    spAttack: 0,
    spDefense: 0,
    speed: 0
};

updateStatDisplay(
    playerPokemon,
    document.getElementById('player-stat-display')
);

    playerPokemon.isFlinched = false;

    const playerShown =
        playerPokemon.disguiseData ||
        playerPokemon;

    updateBattleNameLabel(playerPokemon, player.nameEl, playerShown.name);

    player.maxHpEl.textContent =
        playerPokemon.maxHp;

    setPokemonSprite(player.sprite, playerShown, true);
    updatePokemonFloatVisual(playerPokemon, player.sprite);

    player.sprite.className =
        `mx-auto ${
            playerPokemon.id === 'necrozma-ultra' ||
            playerPokemon.id === 'eternatus-eternamax'
                ? 'h-28 sm:h-36 md:h-44'
                : 'h-24 sm:h-32 md:h-40'
        } object-contain transition-all duration-1000`;

    player.sprite.classList.remove('sprite-faint');

    await showMessage(
        `いけ！ ${playerPokemon.name}！`
    );

    // 場に出たときの処理
    await handleAbilityEffectsOnEntry("player");

    updateHpBars();
    updateStatusMarkers();
    updateSubstituteMarkers();

    // 参加側の行動は交代処理の開始前に受信済み。
    // 交代後は、その行動を使って攻撃または相手側の交代を処理する。
    // ========================================================
    // 交代したターンは相手が攻撃
    // ========================================================

    let opponentMove = null;

    if (difficulty === "online" && onlineRole === "host") {
        if (onlineRemoteAction.actionType === 'move') {
            opponentMove = opponentPokemon.moves[onlineRemoteAction.moveIndex];
        } else if (onlineRemoteAction.actionType === 'switch') {
            await executeOpponentAISwitch(onlineRemoteAction.index);
        }
    } else {
        let opponentSwitchedNow = false;
        if (aiPlannedSwitchIndex !== -1) {
            // CPUも同じターンに交代する（ダブル交代）
            opponentSwitchedNow = await executeOpponentAISwitch(aiPlannedSwitchIndex);
        }
        opponentSwitchedLastTurn = opponentSwitchedNow;
        if (!opponentSwitchedNow) {
            // 交代前に決めた技を使う。場のポケモンが変わっていて使えない場合だけ選び直す。
            opponentMove = (aiPlannedMove && opponentPokemon.moves.includes(aiPlannedMove))
                ? aiPlannedMove
                : getOpponentMove();
        }
    }

    if (
        opponentMove &&
        opponentPokemon.currentHp > 0
    ) {

        // 交代されたターンでも、相手はメガシンカしてから攻撃する
        if (
            canMegaEvolve(opponentPokemon) &&
            !opponentPokemon.megaEvolved &&
            (difficulty !== "online" || (onlineRole === "host" && onlineRemoteAction?.useMega))
        ) {
            await megaEvolve(opponentPokemon, false);
            opponentPokemon.pendingMega = false;
        }

        opponentPokemon.selectedMove =
            opponentMove;

        if (
            opponentMove.name !== "わるあがき"
        ) {
            opponentMove.currentPp--;
            applyPressureExtraPp(opponentPokemon, playerPokemon, opponentMove);
        }

        await new Promise(
            resolve => setTimeout(resolve, 700)
        );

        let gameOver = false;
        if (opponentMove.name === "まもる" || opponentMove.name === "キングシールド") {
            // 相手(プレイヤー)が交代したターンのまもるは失敗扱い（成功判定にしない）
            await showMessage(`あいての ${opponentPokemon.name} の ${opponentMove.name}！`);
            await showMessage(`しかし うまく きまらなかった！`);
            opponentPokemon.isProtected = false;
            opponentPokemon.isKingShield = false;
            opponentPokemon.isMaxGuard = false;
            opponentPokemon.protectUsed = false;
        } else {
            gameOver =
                await handleAttack(
                    opponentPokemon,
                    playerPokemon,
                    opponentMove,
                    false
                );
        }

        if (gameOver) {
            isBattleInProgress = false;
            if (forcedSwitchPending) return;
            return;
        }
    }

    // ターン終了処理
    const gameOver =
        await handleEndOfTurnEffects();

    if (gameOver) {
        isBattleInProgress = false;
        return;
    }
    if (await cpuMaybeSurrender()) {
        isBattleInProgress = false;
        return;
    }

    // 交代だけで終わったターンも、ダイマックスの残りターンを減らす。
    await tickDynamaxTurns();

    currentTurn++;
    uTurnSwitched = false;

    turnCounter.textContent =
        `ターン: ${currentTurn}`;

    await showMessage(
        `${getShownName(playerPokemon)} は どうする？`,
        500
    );

    // 交代ターンの終了後、参加側に次ターンの入力権を明示的に戻す。
    // showMessage() が送る phase='event' のままだと参加側は入力禁止状態のままになる。
    if (difficulty === "online" && onlineRole === "host") {
        onlineSendState('input');
    }

    isBattleInProgress = false;

    updateHpBars();
    updateStatusMarkers();

    battleMenu.style.display = "grid";
    movesContainer.style.display = "none";

    // 交代画面で残っているポケモンボタンを技ボタンに戻す
    // 次のターンに「たたかう」を押したとき、交代画面が再表示されるのを防ぐ
    updateMoves();
    enableMoves();
}
// ============================================================
// AI：通常ターンの交代実行
// ============================================================
async function executeOpponentAISwitch(newIndex) {

    if (
        newIndex === -1 ||
        newIndex === opponentActiveIndex
    ) {
        return false;
    }

    const oldPokemon =
    opponentPokemon;
    // もうどくのダメージ段階は交代でリセットする。
    if (oldPokemon.status === 'toxic') oldPokemon.toxicCounter = 1;
    applyRegeneratorOnSwitchOut(oldPokemon);
    // やどりぎは場にかかる効果。交代したポケモンからは解除する。
    oldPokemon.seeded = false;
    oldPokemon.seedSource = null;
    if (oldPokemon.dynamaxActive) await endDynamax(oldPokemon, false);
    oldPokemon.choiceLockedMove = null;

await showMessage(
    `あいて は ${getShownName(oldPokemon)} を ひっこめた！`
);

// 交代するとみがわりは消える
oldPokemon.hasSubstitute = false;
oldPokemon.substituteHp = 0;

opponentActiveIndex =
    newIndex;

opponentPokemon =
    opponentTeam[opponentActiveIndex];

    // このターンに交代した事実を記録する。
    opponentPokemon.hasSwitchedThisTurn = true;

    // 交代直後に状態異常バッジを新しいポケモンの状態へ同期する。
    updateStatusMarkers();

    // 交代したポケモンの能力変化をリセット
    opponentPokemon.statStages = {
        attack: 0,
        defense: 0,
        spAttack: 0,
        spDefense: 0,
        speed: 0
    };

    // 交代前の相手ポケモンに表示されていた能力変動を、
    // 交代後のポケモンには引き継がない。
    updateStatDisplay(
        opponentPokemon,
        document.getElementById('opponent-stat-display')
    );

    opponentPokemon.hasMoved = false;
    playerPokemon.lastDamageTaken = 0;
playerPokemon.lastDamageCategory = null;
playerPokemon.lastAttacker = null;

opponentPokemon.lastDamageTaken = 0;
opponentPokemon.lastDamageCategory = null;
opponentPokemon.lastAttacker = null;
opponentPokemon.pendingMega = false;
opponentPokemon.protectUsed = false;
    opponentPokemon.yawnTurns = 0; opponentPokemon.cursed = false;

    const opponentShown =
        opponentPokemon.disguiseData ||
        opponentPokemon;

    updateBattleNameLabel(opponentPokemon, opponent.nameEl, opponentShown.name);

    document.getElementById(
        'opponent-max-hp'
    ).textContent =
        opponentPokemon.maxHp;

    setPokemonSprite(opponent.sprite, opponentShown);
    updatePokemonFloatVisual(opponentPokemon, opponent.sprite);

    opponent.sprite.className =
        `mx-auto ${
            opponentPokemon.id === 'necrozma-ultra' ||
            opponentPokemon.id === 'eternatus-eternamax'
                ? 'h-28 sm:h-36 md:h-44'
                : 'h-24 sm:h-32 md:h-40'
        } object-contain transition-all duration-1000`;

    opponent.sprite.classList.remove(
        'sprite-faint'
    );

    await showMessage(
    `あいて は ${getShownName(opponentPokemon)} を くりだした！`
);

if (await applyStealthRockOnEntry(opponentPokemon)) {
    return true;
}

await handleAbilityEffectsOnEntry(
    "opponent"
);

    // 場に出たときの特性などで能力変動が発生した場合は、
    // その「新しいポケモン」の能力変動だけを表示する。
    updateStatDisplay(
        opponentPokemon,
        document.getElementById('opponent-stat-display')
    );

    updateHpBars();
    updateStatusMarkers();
    updateSubstituteMarkers();

    return true;
}
    async function startBattleRound(playerMove) {
        if (!playerMove) return;
        if (isChoiceMoveLocked(playerPokemon, playerMove)) {
            await showMessage(`${playerPokemon.name} は こだわりアイテムの効果で ${playerPokemon.choiceLockedMove} しか だせない！`);
            updateMoves();
            return;
        }
        if (hasChoiceItem(playerPokemon) && !playerPokemon.choiceLockedMove) {
            playerPokemon.choiceLockedMove = playerMove.name;
        }
        // ブラッドムーンの連続使用禁止を解除
if (playerPokemon.bloodMoonBlocked) {
    playerPokemon.bloodMoonBlocked = false;
}

if (opponentPokemon.bloodMoonBlocked) {
    opponentPokemon.bloodMoonBlocked = false;
}
      battleMenu.style.display = "none";
movesContainer.style.display = "none";
      playerPokemon.hasMoved = false;
opponentPokemon.hasMoved = false;
      playerPokemon.hasSwitchedThisTurn = false;
      opponentPokemon.hasSwitchedThisTurn = false;
      if(isBattleInProgress) return;
        isBattleInProgress = true;
        disableMoves();
        playerPokemon.isFlinched = false;
        opponentPokemon.isFlinched = false;
        
        if (playerPokemon.isRampaging) {
            playerPokemon.rampageTurns--;
           playerMove = playerPokemon.moves.find(m => m.name === "げきりん");
        } else {
             playerMove.currentPp--;
             applyPressureExtraPp(playerPokemon, opponentPokemon, playerMove);
        }

playerPokemon.selectedMove = playerMove;

// ========================================================
// COM / 対人戦の相手行動
// ========================================================
let opponentSwitched = false;
let opponentMove = null;

if (difficulty === "online" && onlineRole === "host") {
    const remoteAction = await onlineWaitForAction();
    if (!remoteAction) { isBattleInProgress = false; return; }

    if (remoteAction.actionType === 'surrender') {
        // ゲストが降参した場合は、ホストの勝利として
        // 通常の endGame() を通す。
        endGame(true);
        isBattleInProgress = false;
        return;
    }

    if (remoteAction.actionType === 'switch' && isTrappedByShadowTag(opponentPokemon, playerPokemon)) {
        // かげふみで交代できない：交代は無効にして、技を使ったことにする
        await showMessage(`あいての ${opponentPokemon.name} は\nかげを ふまれていて にげられない！`);
        opponentMove = getOpponentMove();
    } else if (remoteAction.actionType === 'switch') {
        opponentSwitched = await executeOpponentAISwitch(remoteAction.index);
    } else if (remoteAction.actionType === 'move') {
        const remoteMove = opponentPokemon.moves[remoteAction.moveIndex];

        if (!remoteMove) {
            // 不正な技番号が来た場合は、試合を止めずに
            // 通常の技選択から復旧する。
            opponentMove = getOpponentMove();
        } else if (remoteAction.useZMove) {
            opponentPokemon.selectedZMove = remoteMove;
            opponentMove = useZMove(opponentPokemon);

            if (!opponentMove) {
                opponentMove = remoteMove;
            }
        } else {
            opponentMove = remoteMove;
        }

        // ダイマックス予約は、こだわり系の技固定の判定より先に反映する。
        if (dynamaxRuleEnabled && remoteAction.useDynamax && !opponentPokemon.dynamaxUsed && !opponentPokemon.dynamaxActive) {
            opponentPokemon.pendingDynamax = true;
        }

        if (hasChoiceItem(opponentPokemon)) {
            if (opponentPokemon.choiceLockedMove && opponentMove.name !== opponentPokemon.choiceLockedMove) {
                opponentMove = opponentPokemon.moves.find(m => m.name === opponentPokemon.choiceLockedMove) || opponentMove;
            } else if (!opponentPokemon.choiceLockedMove) {
                opponentPokemon.choiceLockedMove = opponentMove.name;
            }
        }

        // げきりん中は、ホスト側プレイヤーと同じく技を固定して回数を消費する。
        if (opponentPokemon.isRampaging && opponentPokemon.rampageTurns > 0) {
            const rampageMoveIndex = opponentPokemon.moves.findIndex(m => m.name === 'げきりん');
            if (rampageMoveIndex >= 0) {
                opponentPokemon.rampageTurns--;
                opponentMove = opponentPokemon.moves[rampageMoveIndex];
            }
        }

        // ゲストがメガシンカを選択していた場合だけ発動。
        // COMのように毎ターン自動発動させない。
        if (remoteAction.useMega && canMegaEvolve(opponentPokemon) && !opponentPokemon.megaEvolved) {
            opponentPokemon.pendingMega = true;
        }
        if (teraRuleEnabled && remoteAction.useTera && !opponentPokemon.teraUsed && !opponentPokemon.teraActive) {
            const validTeraTypes = TERA_TYPES_WITH_STELLAR;
            if (validTeraTypes.includes(remoteAction.teraType)) opponentPokemon.teraType = remoteAction.teraType;
            opponentPokemon.pendingTera = true;
        }
    }
} else if (
    difficulty !== "easy" &&
    shouldOpponentSwitch()
) {
    const nextIndex = chooseBestOpponentSwitch();
    opponentSwitched = await executeOpponentAISwitch(nextIndex);
}

// CPUのダイマックス判断は、こだわり系の技固定の判定より先に行う。
if (dynamaxRuleEnabled && difficulty !== "online" && !opponentSwitched && !opponentPokemon.dynamaxUsed && !opponentPokemon.dynamaxActive) {
    // V12.1: 盤面評価で「今使うのが一番得か」を判断する。判断できない時だけ従来の確率に戻す。
    let v12Dyna;
    if (difficulty !== 'easy' && window.AI_V12 && typeof window.AI_V12.shouldDynamax === 'function') {
        try { v12Dyna = window.AI_V12.shouldDynamax(); } catch (e) { console.warn('[AI V12] dynamax', e); }
    }
    if (typeof v12Dyna === 'boolean') {
        if (v12Dyna) opponentPokemon.pendingDynamax = true;
    } else {
        const aiDynamaxChance = difficulty === 'hard' ? 0.30 : difficulty === 'normal' ? 0.12 : 0;
        if (Math.random() < aiDynamaxChance) opponentPokemon.pendingDynamax = true;
    }
}

if (!opponentSwitched && !opponentMove) {
    opponentMove = getOpponentMove();
}

if (!opponentSwitched) {
    opponentPokemon.selectedMove = opponentMove;
    if (hasChoiceItem(opponentPokemon) && !opponentPokemon.choiceLockedMove && opponentMove) {
        opponentPokemon.choiceLockedMove = opponentMove.name;
    }
}
if (teraRuleEnabled && difficulty !== "online" && !opponentSwitched && !opponentPokemon.teraUsed && !opponentPokemon.teraActive) {
    // CPUも設定されたテラスタイプで発動する。攻撃強化だけでなく防御目的の発動も可能にする。
    // V12.1: 盤面評価で「今使うのが一番得か」を判断する。判断できない時だけ従来の確率に戻す。
    let v12Tera;
    if (difficulty !== 'easy' && window.AI_V12 && typeof window.AI_V12.shouldTera === 'function') {
        try { v12Tera = window.AI_V12.shouldTera(); } catch (e) { console.warn('[AI V12] tera', e); }
    }
    if (typeof v12Tera === 'boolean') {
        if (v12Tera) opponentPokemon.pendingTera = true;
    } else {
        const aiTeraChance = difficulty === 'hard' ? 0.35 : difficulty === 'normal' ? 0.15 : 0;
        if (Math.random() < aiTeraChance) opponentPokemon.pendingTera = true;
    }
}
if (
    difficulty !== "online" &&
    !opponentSwitched &&
    canMegaEvolve(opponentPokemon) &&
    !opponentPokemon.megaEvolved
) {
    opponentPokemon.pendingMega = true;
}
if (playerPokemon.pendingMega) {
    await megaEvolve(playerPokemon, true);
    playerPokemon.pendingMega = false;
}

if (opponentPokemon.pendingMega) {
    await megaEvolve(opponentPokemon, false);
    opponentPokemon.pendingMega = false;
}

if (playerPokemon.pendingDynamax) {
    await activateDynamax(playerPokemon, true);
}
if (opponentPokemon.pendingDynamax) {
    await activateDynamax(opponentPokemon, false);
}

if (playerPokemon.pendingTera) {
    await teraEvolve(playerPokemon, true);
}
if (opponentPokemon.pendingTera) {
    await teraEvolve(opponentPokemon, false);
}

if (
    !opponentSwitched &&
    opponentMove.name !== 'わるあがき'
) {
    opponentMove.currentPp--;
            applyPressureExtraPp(opponentPokemon, playerPokemon, opponentMove);
}

// ダイマックス中は通常技を対応するダイマックス技に変換する。
playerMove = makeDynamaxMove(playerPokemon, playerMove);
if (!opponentSwitched && opponentMove) opponentMove = makeDynamaxMove(opponentPokemon, opponentMove);

        let playerClaw = false;
let opponentClaw = false;

if (
    playerPokemon.item?.name === "せんせいのツメ" &&
    Math.random() < 0.2
) {
    playerClaw = true;
    await showMessage(
        `${playerPokemon.name} の せんせいのツメが はつどうした！`
    );
}

if (
    !opponentSwitched &&
    opponentPokemon.item?.name === "せんせいのツメ" &&
    Math.random() < 0.2
) {
    opponentClaw = true;
    await showMessage(
        `${opponentPokemon.name} の せんせいのツメが はつどうした！`
    );
}

let playerDlaw = false;
let opponentDlaw = false;

if (
    playerPokemon.ability === "クイックドロウ" &&
    Math.random() < 0.3
) {
    playerDlaw = true;
    await showMessage(
        `${playerPokemon.name} の クイックドロウが はつどうした！`
    );
}

if (
    opponentPokemon.ability === "クイックドロウ" &&
    Math.random() < 0.3
) {
    opponentDlaw = true;
    await showMessage(
        `${opponentPokemon.name} の クイックドロウが はつどうした！`
    );
}
        const getEffectiveMovePriority = (move, user) => {
    let priority = move?.priority || 0;
    if (user && user.ability === 'いたずらごころ' && move?.category === 'status') priority += 1;

    // グラスフィールド中のグラススライダー
    if (
        move?.name === 'グラススライダー' &&
        field.type === 'grass'
    ) {
        priority += 1;
    }

    return priority;
};

const playerMovePriority = getEffectiveMovePriority(playerMove, playerPokemon);
const opponentMovePriority = getEffectiveMovePriority(opponentMove, opponentPokemon);
        
        let playerGoesFirst;

if (playerClaw && !opponentClaw) {

    playerGoesFirst = true;

} else if (!playerClaw && opponentClaw) {

    playerGoesFirst = false;

} else if (playerMovePriority > opponentMovePriority) {

    playerGoesFirst = true;

} else if (opponentMovePriority > playerMovePriority) {

    playerGoesFirst = false;

} else if (playerDlaw && !opponentDlaw) {

    playerGoesFirst = true;

} else if (!playerDlaw && opponentDlaw) {

    playerGoesFirst = false;

} else if (playerMovePriority > opponentMovePriority) {

    playerGoesFirst = true;

} else if (opponentMovePriority > playerMovePriority) {

    playerGoesFirst = false;

} else {

    const pSpeed = getPokemonSpeed(playerPokemon);
    const oSpeed = getPokemonSpeed(opponentPokemon);

    if (pSpeed > oSpeed) playerGoesFirst = true;
    else if (pSpeed < oSpeed) playerGoesFirst = false;
    else playerGoesFirst = Math.random() < 0.5;
}

const playerPokemonAtStart = playerPokemon;
const opponentPokemonAtStart = opponentPokemon;
        
let gameOver;

if (opponentSwitched) {

    // ====================================================
    // 相手が交代した場合
    // ====================================================

    // ふいうちは「相手が攻撃技を使うとき」だけ成功する。
    // 相手が交代した場合は失敗する。
    if (playerMove.name === "ふいうち") {

        await showMessage(
            `${playerPokemon.name} の ふいうち！`
        );

        await new Promise(
            resolve => setTimeout(resolve, 500)
        );

        await showMessage(
            `しかし うまく きまらなかった！`
        );

        await new Promise(
            resolve => setTimeout(resolve, 700)
        );

    } else if (playerMove.name === "まもる" || playerMove.name === "キングシールド") {

        // 相手が交代したターンのまもるは失敗扱い（成功判定にしない）
        await showMessage(
            `${playerPokemon.name} の ${playerMove.name}！`
        );
        await showMessage(
            `しかし うまく きまらなかった！`
        );
        playerPokemon.isProtected = false;
        playerPokemon.isKingShield = false;
        playerPokemon.isMaxGuard = false;
        playerPokemon.protectUsed = false;

    } else {

        // ふいうち以外の技は、
        // 交代後に出てきたポケモンへ命中する
        gameOver =
            await handleAttack(
                playerPokemon,
                opponentPokemon,
                playerMove,
                true
            );

        if (gameOver) {
            isBattleInProgress = false;
            return;
        }
    }

} else {

    // ====================================================
    // 通常の攻撃処理
    // ====================================================

    const first = {
        pokemon:
            playerGoesFirst
                ? playerPokemon
                : opponentPokemon,
        move:
            playerGoesFirst
                ? playerMove
                : opponentMove
    };

    const second = {
        pokemon:
            playerGoesFirst
                ? opponentPokemon
                : playerPokemon,
        move:
            playerGoesFirst
                ? opponentMove
                : playerMove
    };

    gameOver =
        await handleAttack(
            first.pokemon,
            second.pokemon,
            first.move,
            true
        );

    if (gameOver) {
        isBattleInProgress = false;
        return;
    }

    // ダイマックス中はひるまない
    if (second.pokemon.dynamaxActive) second.pokemon.isFlinched = false;

    if (
        second.pokemon.currentHp > 0 &&
        (second.pokemon === playerPokemon || second.pokemon === opponentPokemon) &&
        !second.pokemon.isFlinched
    ) {
        await new Promise(
            resolve =>
                setTimeout(resolve, 1000)
        );

// ====================================================
// 2番目に行動するポケモンの攻撃対象を決定
// 交代技で相手が交代した場合は、
// 必ず「交代後のポケモン」を攻撃対象にする
// ====================================================

let secondDefender;

if (second.pokemon === playerPokemonAtStart) {
    // プレイヤーが2番目に攻撃
    // → 現在場にいる相手を攻撃
    secondDefender = opponentPokemon;
} else {
    // COMが2番目に攻撃
    // → 現在場にいるプレイヤーを攻撃
    secondDefender = playerPokemon;
}

gameOver =
    await handleAttack(
        second.pokemon,
        secondDefender,
        second.move,
        false
    );

        if (gameOver) {
            isBattleInProgress = false;
            return;
        }

    } else if (
        second.pokemon.isFlinched
    ) {

        await showMessage(
            ` ${second.pokemon.name} は ひるんで うごけない！`
        );
    }
}

        gameOver = await handleEndOfTurnEffects();
        if (gameOver) { isBattleInProgress = false; return; }
        if (await cpuMaybeSurrender()) { isBattleInProgress = false; return; }
        
        await tickDynamaxTurns();

        currentTurn++;

opponentSwitchedLastTurn = opponentSwitched;

uTurnSwitched = false;
turnCounter.textContent = `ターン: ${currentTurn}`;
        
        if (playerPokemon.isRampaging && playerPokemon.currentHp > 0) {
            await new Promise(resolve => setTimeout(resolve, 1500));
            isBattleInProgress = false;
            // げきりんの連続使用中は、null ではなく固定された技を渡して次のターンへ進む。
            // startBattleRound は null の入力を受けると即 return するため、null のままだと停止する。
            const rampageMove = playerPokemon.moves.find(m => m.name === "げきりん");
            if (rampageMove && playerPokemon.isRampaging && playerPokemon.currentHp > 0) {
                startBattleRound(rampageMove);
            } else {
                await showMessage(
                    `${getShownName(playerPokemon)} は どうする？`,
                    500
                );
                if (difficulty === "online" && onlineRole === "host") onlineSendState('input');
                enableMoves();
                updateMoves();
            }
        } else {
            await showMessage(
    `${getShownName(playerPokemon)} は どうする？`,
    500
);
            isBattleInProgress = false;
            if (difficulty === "online" && onlineRole === "host") onlineSendState('input');
            enableMoves();
            updateMoves();
        }
    }
    
// ============================================================
// ULTRA AI
// 1vs1・交代なし・多段階評価AI
// ============================================================


// ============================================================
// AI：技のタイプ取得
// ============================================================

function getAIMoveTypes(move, attacker) {
    if (!move) return [];

    // 実戦処理と同じく、技のタイプが動的に変化していればそちらを優先する。
    let types = move.dynamicAppliedType
        ? [move.dynamicAppliedType]
        : Array.isArray(move.type)
            ? [...move.type]
            : [move.type];

    // スカイスキン
    if (
        attacker?.ability === "スカイスキン" &&
        types.includes("ノーマル") &&
        move.category !== "status"
    ) {
        types = types.map(t =>
            t === "ノーマル" ? "ひこう" : t
        );
    }

    // フェアリースキン
    if (
        attacker?.ability === "フェアリースキン" &&
        types.includes("ノーマル") &&
        move.category !== "status"
    ) {
        types = types.map(t =>
            t === "ノーマル" ? "フェアリー" : t
        );
    }

    // フリーズスキン
    if (
        attacker?.ability === "フリーズスキン" &&
        types.includes("ノーマル") &&
        move.category !== "status"
    ) {
        types = types.map(t =>
            t === "ノーマル" ? "こおり" : t
        );
    }

    return [...new Set(types)];
}


function getAIMoveType(move, attacker) {
    return getAIMoveTypes(move, attacker)[0] ?? move?.type;
}


// ============================================================
// AI：タイプ相性
// 実戦側の多タイプ技の挙動に合わせて
// 「技側のタイプのうち最も有効なもの」を採用
// ============================================================

function getAITypeEffectiveness(move, attackerOrDefender, maybeDefender) {

    let attacker;
    let defender;

    // 旧形式
    if (maybeDefender === undefined) {
        attacker = opponentPokemon;
        defender = attackerOrDefender;
    } else {
        attacker = attackerOrDefender;
        defender = maybeDefender;
    }

    if (!move || !defender) return 1;

    const moveTypes =
        getAIMoveTypes(move, attacker);

    const defenderTypes = defender.teraActive
        ? [defender.teraType]
        : (Array.isArray(defender.types) ? defender.types : [defender.types]);

    let best = 0;

    for (const moveType of moveTypes) {

        // ふゆう
        if (
            moveType === "じめん" &&
            (defender.ability === "ふゆう" || (defender.item?.name === "ふうせん" && !defender.item.used))
        ) {
            continue;
        }

        // ちくでん
        if (
            moveType === "でんき" &&
            defender.ability === "ちくでん"
        ) {
            continue;
        }

        // コンデンサー
        if (
            moveType === "でんき" &&
            defender.ability === "コンデンサー"
        ) {
            continue;
        }

        // もらいび
        if (
            moveType === "ほのお" &&
            defender.ability === "もらいび"
        ) {
            continue;
        }

        let multiplier = 1;
        const ignoresGhostImmunity =
            (attacker?.ability === "きもったま" || attacker?.ability === "しんがん") &&
            (moveType === "ノーマル" || moveType === "かくとう");

        for (const defenderType of defenderTypes) {
            // ゴースト無効だけを無視し、複合タイプ側の耐性・弱点は維持する。
            // 例：ノーマル技＋きもったま vs ゴースト／いわ は 1 × 0.5 = 0.5。
            const typeMultiplier =
                move.name === "フリーズドライ" && moveType === "こおり" && defenderType === "みず"
                    ? 2
                    : ignoresGhostImmunity && defenderType === "ゴースト"
                        ? 1
                        : (typeChart[moveType]?.[defenderType] ?? 1);
            multiplier *= typeMultiplier;
        }

        best = Math.max(best, multiplier);
    }

    return best;
}


// ============================================================
// AI：実質ステータス
// ============================================================

function canUseEviolite(pokemon) {
    // 現在の対戦データ内で進化先が残っているポケモン。
    return !!pokemon && pokemon.id === 'porygon2';
}

function getAIEffectiveStat(pokemon, statName) {

    if (!pokemon) return 1;

    const stat =
        Number(pokemon[statName] ?? 1);

    const stage =
        Number(
            pokemon.statStages?.[statName] ?? 0
        );

    let effective = Math.max(1, stat * getStatModifier(stage));
    if ((statName === 'defense' || statName === 'spDefense') && pokemon.item?.name === 'しんかのきせき' && canUseEviolite(pokemon)) {
        effective *= 1.5;
    }
    if (statName === 'speed') {
        if (pokemon.status === 'paralyze') effective *= 0.5;
        effective *= getWeatherSpeedMultiplier(pokemon);
        if (pokemon.item?.name === 'こだわりスカーフ') effective *= 1.5;
        if (isAncientBoostActive(pokemon) && getAncientBoostStat(pokemon) === 'speed') effective *= 1.5;
    }
    return Math.max(1, effective);
}


// ============================================================
// AI：命中率
// ============================================================

function getAIAccuracy(move) {

    if (!move) return 0;

    if (
        move.accuracy === undefined ||
        move.accuracy === null ||
        move.accuracy >= 101
    ) {
        return 1;
    }

    return Math.max(
        0,
        Math.min(1, move.accuracy / 100)
    );
}


// ============================================================
// AI：技の期待ダメージ
// ============================================================

function getAIDamage(move, attacker, defender) {
    // CPUの候補技が未設定／不正な場合も、評価処理を例外で止めない。
    if (!move || !attacker || !defender) return 0;
    // サイコフィールドは地面にいる相手への先制技だけを防ぐ。
    if (field?.type === 'psyco' && isPokemonGrounded(defender) &&
        (move.priority ?? 0) > 0 && move.category !== 'status') return 0;

    if (move.isBloodMoon && attacker.bloodMoonBlocked) {
        return 0;
    }

    if (move.category === "status" || !move.power) {
        return 0;
    }

    const moveTypes =
        getAIMoveTypes(move, attacker);

    if (moveTypes.length === 0) {
        return 0;
    }

    const effectiveness =
        getAITypeEffectiveness(
            move,
            attacker,
            defender
        );

    if (effectiveness <= 0) {
        return 0;
    }

    let power =
        Number(move.power);
    if (move.name === "おはかまいり") power = getLastRespectsPower(attacker);

    // すいりゅうれんだ
    if (move.name === "すいりゅうれんだ") {
        power = 75;
    }

    // タキオンカッター（威力50 x 2回）
    if (move.name === "タキオンカッター") {
        power = 100;
    }

    // コンデンサー
    if (
        attacker.ability === "コンデンサー" &&
        move.power <= 100
    ) {
        power *= 1.5;
    }

    if (
        attacker.ability === "コンデンサー" &&
        (
            moveTypes.includes("でんき") ||
            moveTypes.includes("はがね")
        )
    ) {
        power *= 2;
    }

    // スカイスキン
    if (
        attacker.ability === "スカイスキン" &&
        moveTypes.includes("ひこう") &&
        move.type === "ノーマル"
    ) {
        power *= 1.2;
    }

    // フェアリースキン
    if (
        attacker.ability === "フェアリースキン" &&
        moveTypes.includes("フェアリー") &&
        move.type === "ノーマル"
    ) {
        power *= 1.2;
    }

    // フリーズスキン
    if (
        attacker.ability === "フリーズスキン" &&
        moveTypes.includes("こおり") &&
        move.type === "ノーマル"
    ) {
        power *= 1.2;
    }

    // こんじょう
    if (
        attacker.ability === "こんじょう" &&
        attacker.status &&
        attacker.status !== "none" &&
        move.category === "physical"
    ) {
        power *= 1.5;
    }
    else if (
        attacker.status === "burn" &&
        move.category === "physical" &&
        move.name !== "からげんき"
    ) {
        power *= 0.5;
    }

    // 天候
    if (
        typeof weather !== "undefined" &&
        weather
    ) {

        if (weather.type === "rain") {

            if (moveTypes.includes("みず")) {
                power *= 1.5;
            }

            if (moveTypes.includes("ほのお")) {
                power *= 0.5;
            }
        }

        if (weather.type === "sun") {

            if (moveTypes.includes("ほのお")) {
                power *= 1.5;
            }

            if (moveTypes.includes("みず")) {
                power *= 0.5;
            }
        }
    }

    // フィールド（第9世代準拠）
    if (field) {
        const attackerGrounded = isPokemonGrounded(attacker);
        const defenderGrounded = isPokemonGrounded(defender);
        if (field.type === 'psyco' && attackerGrounded && moveTypes.includes('エスパー')) power *= 1.3;
        if (field.type === 'grass' && attackerGrounded && moveTypes.includes('くさ')) power *= 1.3;
        if (field.type === 'electric' && attackerGrounded && moveTypes.includes('でんき')) power *= 1.3;
        if (attacker.ability === 'トランジスタ' && moveTypes.includes('でんき')) power *= 1.3;
        if (field.type === 'misty' && defenderGrounded && moveTypes.includes('ドラゴン')) power *= 0.5;
        if (field.type === 'grass' && defenderGrounded &&
            ['じしん', 'じならし', 'マグニチュード'].includes(move.name)) power *= 0.5;
    }

    let attackStat;
    let defenseStat;

    if (move.name === "ボディプレス") {

        attackStat =
            getAIEffectiveStat(
                attacker,
                "defense"
            );

    }
    else if (move.category === "special") {

        attackStat =
            getAIEffectiveStat(
                attacker,
                "spAttack"
            );

    }
    else {

        attackStat =
            getAIEffectiveStat(
                attacker,
                "attack"
            );
    }

    // ちからもち・はりきり：物理技のこうげきだけが対象
    if (move.category === "physical" && move.name !== "ボディプレス") {
        if (attacker.ability === "ちからもち") attackStat *= 2;
        if (attacker.ability === "はりきり") attackStat *= 1.5;
    }

    if (move.name === "ボディプレス") {

        defenseStat =
            getAIEffectiveStat(
                defender,
                "defense"
            );

    }
    else if (move.category === "special") {

        defenseStat =
            getAIEffectiveStat(
                defender,
                "spDefense"
            );

    }
    else {

        defenseStat =
            getAIEffectiveStat(
                defender,
                "defense"
            );
    }

    // 基本ダメージ
    let damage =
        Math.floor(
            Math.floor(
                Math.floor(
                    (
                        (2 * 50 / 5 + 2) *
                        power *
                        attackStat /
                        defenseStat
                    )
                ) / 50
            ) + 2
        );

    // 持ち物による火力補正（AIのダメージ予測にも反映）
    if (attacker.item?.name === "こだわりハチマキ" && move.category === "physical") damage *= 1.5;
    if (attacker.item?.name === "こだわりメガネ" && move.category === "special") damage *= 1.5;
    if (attacker.item?.name === "ちからのハチマキ" && move.category === "physical") damage *= 1.1;
    if (attacker.item?.name === "ものしりメガネ" && move.category === "special") damage *= 1.1;
    if (attacker.item?.name === "いのちのたま" && move.category !== "status") damage *= 1.3;
    if (attacker.item?.name === "ノーマルジュエル" && !attacker.item.used && move.category !== "status" && moveTypes.includes("ノーマル")) damage *= 1.3;

    // STAB
    const attackerTypes =
        Array.isArray(attacker.types)
            ? attacker.types
            : [attacker.types];

    if (
        moveTypes.some(
            type => attackerTypes.includes(type)
        )
    ) {

        damage *=
            attacker.ability === "てきおうりょく"
                ? 2
                : 1.5;
    }

    // マルチスケイル
    if (
        defender.ability === "マルチスケイル" &&
        defender.currentHp === defender.maxHp &&
        !defender.hasSubstitute
    ) {
        damage *= 0.5;
    }

    // はどうのぼうご：接触技のダメージ半減
    if (defender.ability === "はどうのぼうご" && move.isContact) {
        damage *= 0.5;
    }

    // あついしぼう
    if (
        defender.ability === "あついしぼう" &&
        (
            moveTypes.includes("ほのお") ||
            moveTypes.includes("こおり")
        )
    ) {
        damage *= 0.5;
    }

    damage *= effectiveness;

    // ブレインフォース
    if (
        attacker.ability === "ブレインフォース" &&
        effectiveness > 1
    ) {
        damage *= 1.25;
    }

    // オーロラベール
    if (
        defender.auroraVeil &&
        defender.auroraVeil > 0
    ) {
        damage *= 0.5;
    }

    // ひかりのかべ・リフレクター
    if (!(defender.auroraVeil > 0)) {
        if (move.category === 'physical' && defender.reflectTurns > 0) damage *= 0.5;
        if (move.category === 'special' && defender.lightScreenTurns > 0) damage *= 0.5;
    }

    // 平均乱数
    damage *= 0.925;

    return Math.max(
        1,
        Math.floor(damage)
    );
}


// ============================================================
// AI：命中率込み期待ダメージ
// ============================================================

function getAIExpectedDamage(
    move,
    attacker,
    defender
) {

    const damage =
        getAIDamage(
            move,
            attacker,
            defender
        );

    const accuracy =
        getAIAccuracy(move);

    return damage * accuracy;
}


// ============================================================
// AI：KO判定
// ============================================================

function isAIKO(
    move,
    attacker,
    defender
) {

    return (
        getAIDamage(
            move,
            attacker,
            defender
        ) >= defender.currentHp
    );
}


// ============================================================
// AI：何発で倒せるか
// ============================================================

function getAIHitsToKO(
    move,
    attacker,
    defender
) {

    const damage =
        getAIDamage(
            move,
            attacker,
            defender
        );

    if (damage <= 0) {
        return 999;
    }

    return Math.ceil(
        defender.currentHp / damage
    );
}


// ============================================================
// AI：先制判定
// ============================================================

function doesAIMoveGoFirst(
    move,
    attacker,
    defender
) {

    const priority =
        move?.priority ?? 0;

    const defenderBest =
        getAIBestAttack(
            defender,
            attacker
        );

    if (!defenderBest) {
        return priority > 0;
    }

    const defenderPriority =
        defenderBest.move?.priority ?? 0;

    if (priority !== defenderPriority) {
        return priority > defenderPriority;
    }

    return (
        getAIEffectiveStat(
            attacker,
            "speed"
        ) >=
        getAIEffectiveStat(
            defender,
            "speed"
        )
    );
}


// ============================================================
// AI：最強攻撃
// ============================================================

function getAIBestAttack(
    attacker,
    defender
) {

    if (!attacker?.moves) {
        return null;
    }

const usableMoves =
    attacker.moves.filter(
        move =>
            (move.currentPp ?? 0) > 0 &&
            move.category !== "status" &&
            move.power &&
            !(move.isBloodMoon && attacker.bloodMoonBlocked)
    );

    let best = null;

    for (const move of usableMoves) {

        const damage =
            getAIDamage(
                move,
                attacker,
                defender
            );

        const expected =
            getAIExpectedDamage(
                move,
                attacker,
                defender
            );

        if (
            !best ||
            expected > best.expected
        ) {
            best = {
                move,
                damage,
                expected
            };
        }
    }

    return best;
}


// ============================================================
// AI：状態異常評価
// ============================================================

function getAIStatusScore(
    move,
    attacker,
    defender
) {

    if (!move || !move.name) {
        return 0;
    }

    if (
        defender.status &&
        defender.status !== "none"
    ) {
        return -500;
    }

    // どくどく
    if (move.name === "どくどく") {

        if (
            defender.types?.includes("どく") ||
            defender.types?.includes("はがね")
        ) {
            return -1000;
        }

        return 180;
    }

    // でんじは
    if (move.name === "でんじは") {

        if (
            defender.types?.includes("でんき") ||
            defender.types?.includes("じめん")
        ) {
            return -1000;
        }

        // 相手が高速なら価値大
        const speed =
            getAIEffectiveStat(
                defender,
                "speed"
            );

        if (speed >= 100) {
            return 230;
        }

        return 150;
    }

    // 眠り
    if (
        move.name === "ねむりごな" ||
        move.name === "キノコのほうし"
    ) {

        if (
            defender.types?.includes("くさ")
        ) {
            return -1000;
        }

        return 260;
    }

    return 0;
}


// ============================================================
// AI：変化技
// ============================================================

function getAIStatusMoveScore(
    move,
    attacker,
    defender
) {

    if (!move) return -1000;

    const hpRate =
        attacker.currentHp /
        attacker.maxHp;

    let score = 0;

    // めいそう
    if (move.name === "めいそう") {

        if (
            attacker.statStages.spAttack >= 5 ||
            hpRate < 0.35
        ) {
            return -1000;
        }

        score += 100;

        if (
            defender.moves?.some(
                m =>
                    m.category === "special" &&
                    m.power
            )
        ) {
            score += 100;
        }
    }

    // てっぺき
    if (move.name === "てっぺき") {

        if (
            attacker.statStages.defense >= 5 ||
            hpRate < 0.35
        ) {
            return -1000;
        }

        score += 100;

        if (
            defender.moves?.some(
                m =>
                    m.category === "physical" &&
                    m.power
            )
        ) {
            score += 100;
        }
    }

    // つるぎのまい
    if (move.name === "つるぎのまい") {

        if (
            attacker.statStages.attack >= 5 ||
            hpRate < 0.35
        ) {
            return -1000;
        }

        score += 130;

        if (
            getAIBestAttack(
                attacker,
                defender
            )
        ) {
            score += 100;
        }
    }

    // わるだくみ
    if (move.name === "わるだくみ") {

        if (
            attacker.statStages.spAttack >= 5 ||
            hpRate < 0.35
        ) {
            return -1000;
        }

        score += 140;
    }

    // やどりぎ
    if (move.name === "やどりぎのタネ") {

        if (
            defender.seeded ||
            defender.hasSubstitute ||
            (defender.teraActive ? [defender.teraType] : [].concat(defender.types || [])).includes("くさ")
        ) {
            return -1000;
        }

        score += 180;
    }

    // みがわり
    if (move.name === "みがわり") {

        if (
            attacker.hasSubstitute ||
            hpRate <= 0.30
        ) {
            return -1000;
        }

        score += 90;

        if (
            defender.status &&
            defender.status !== "none"
        ) {
            score += 100;
        }
    }

// まもる
if (move.name === "まもる") {

    // 前のターンに成功したまもるの直後は使わない
    if (attacker.protectUsed) {
        return -1000;
    }

    const enemyBest =
        getAIBestAttack(
            defender,
            attacker
        );

    if (!enemyBest) {
        return 20;
    }

    if (
        enemyBest.damage >=
        attacker.currentHp
    ) {
        score += 450;
    }
    else if (
        hpRate <= 0.30
    ) {
        score += 180;
    }
    else {
        score += 20;
    }
}

    return score;
}


// ============================================================
// AI：反動技
// ============================================================

function getAIRecoilPenalty(
    move,
    attacker
) {

    const recoilMoves = [
        "フレアドライブ",
        "ワイルドボルト",
        "ブレイブバード",
        "もろはのずつき",
        "すてみタックル",
        "ボルテッカー",
        "ウェーブタックル",
        "ウッドハンマー"
    ];

    if (
        !recoilMoves.includes(move.name)
    ) {
        return 0;
    }

    const hpRate =
        attacker.currentHp /
        attacker.maxHp;

    if (hpRate <= 0.20) {
        return 500;
    }

    if (hpRate <= 0.35) {
        return 220;
    }

    return 40;
}


// ============================================================
// AI：攻撃技評価
// ============================================================

function evaluateAIAttack(
    move,
    attacker,
    defender
) {

    const damage =
        getAIDamage(
            move,
            attacker,
            defender
        );

    const expectedDamage =
        getAIExpectedDamage(
            move,
            attacker,
            defender
        );

    if (damage <= 0) {
        return -100000;
    }

    const hp =
        defender.currentHp;

    const myHpRate =
        attacker.currentHp /
        attacker.maxHp;

    const enemyHpRate =
        defender.currentHp /
        defender.maxHp;

    let score = 0;

    // 基本火力
    score += expectedDamage * 2.2;

    // 削ったHPそのもの
    score +=
        (damage / defender.maxHp) *
        1800;

    // 命中率
    score +=
        (getAIAccuracy(move) - 1) *
        500;

    // ========================================================
    // KO
    // ========================================================

    if (damage >= hp) {

        score += 15000;

        // 命中不安定KOは少しだけ下げる
        score +=
            getAIAccuracy(move) * 2500;
    }

    // 2発圏内
    const hits =
        getAIHitsToKO(
            move,
            attacker,
            defender
        );

    if (hits === 2) {
        score += 1200;
    }

    if (hits === 3) {
        score += 350;
    }

    // ========================================================
    // 相手の次の攻撃を考える
    // ========================================================

    const enemyBest =
        getAIBestAttack(
            defender,
            attacker
        );

    if (enemyBest) {

        const enemyDamage =
            enemyBest.damage;

        // 自分が次ターン倒される
        if (
            enemyDamage >=
            attacker.currentHp
        ) {

            // 今の攻撃で相手を倒せるなら問題なし
            if (damage >= hp) {
                score += 10000;
            }
            else {
                score -= 5000;
            }
        }

        // 相手の攻撃を耐えられる
        else {

            const remainingHp =
                attacker.currentHp -
                enemyDamage;

            score +=
                (remainingHp /
                attacker.maxHp) *
                700;
        }
    }

// ========================================================
// 先制技
// ========================================================

if ((move.priority ?? 0) > 0) {

    // 先制技は「先に動ける」だけでは高評価しない
    // 相手を倒せる場合のみ大きく評価
    if (damage >= hp) {
        score += 4000;
    }

    // 相手のHPがかなり少なく、
    // 先制技で倒せる可能性が高い場合のみ評価
    if (
        enemyHpRate <= 0.20 &&
        damage > 0
    ) {
        score += 500;
    }
}

    // ========================================================
    // STAB
    // ========================================================

    const attackerTypes =
        Array.isArray(attacker.types)
            ? attacker.types
            : [attacker.types];

    const moveTypes =
        getAIMoveTypes(
            move,
            attacker
        );

    if (
        moveTypes.some(
            t => attackerTypes.includes(t)
        )
    ) {
        score += 100;
    }

    // ========================================================
    // タイプ相性
    // 「効果抜群だから偉い」だけにはしない
    // KO・生存・期待ダメージを優先
    // ========================================================

    const effectiveness =
        getAITypeEffectiveness(
            move,
            attacker,
            defender
        );

    if (effectiveness === 4) {
        score += 180;
    }
    else if (effectiveness === 2) {
        score += 90;
    }
    else if (effectiveness === 0.5) {
        score -= 50;
    }
    else if (effectiveness === 0.25) {
        score -= 120;
    }

    // ========================================================
    // 反動
    // ========================================================

    score -=
        getAIRecoilPenalty(
            move,
            attacker
        );

    // ========================================================
    // HP差
    // ========================================================

    score +=
        (1 - enemyHpRate) *
        250;

    score +=
        myHpRate *
        120;

    return score;
}


// ============================================================
// AI：変化技込み総合評価
// ============================================================

function evaluateAIMove(
    move,
    attacker = opponentPokemon,
    defender = playerPokemon
) {

    if (!move) {
        return -Infinity;
    }

    if (
        move.currentPp !== undefined &&
        move.currentPp <= 0
    ) {
        return -Infinity;
    }

    if (
        move.category !== "status" &&
        move.power
    ) {

        return evaluateAIAttack(
            move,
            attacker,
            defender
        );
    }

    let score =
        getAIStatusMoveScore(
            move,
            attacker,
            defender
        );

    score +=
        getAIStatusScore(
            move,
            attacker,
            defender
        );

    return score;
}


// ============================================================
// AI：仮想的に相手のHPを削った場合の評価
// ============================================================

function getAIFutureScore(move) {

    const attacker =
        opponentPokemon;

    const defender =
        playerPokemon;

    let score =
        evaluateAIMove(
            move,
            attacker,
            defender
        );

    if (!Number.isFinite(score)) {
        return -Infinity;
    }

    // --------------------------------------------------------
    // 攻撃後の仮想HP
    // --------------------------------------------------------

    let predictedEnemyHp =
        defender.currentHp;

    if (
        move.category !== "status" &&
        move.power
    ) {

        predictedEnemyHp =
            Math.max(
                0,
                predictedEnemyHp -
                getAIDamage(
                    move,
                    attacker,
                    defender
                )
            );
    }

    // 即KO
    if (predictedEnemyHp <= 0) {
        return score + 30000;
    }

    // --------------------------------------------------------
    // 相手の次の最善手
    // --------------------------------------------------------

    const enemyBest =
        getAIBestAttack(
            defender,
            attacker
        );

    if (enemyBest) {

        const enemyDamage =
            enemyBest.damage;

        let predictedMyHp =
            Math.max(
                0,
                attacker.currentHp -
                enemyDamage
            );

        // 次ターン確定で死ぬ
        if (
            predictedMyHp <= 0
        ) {

            // 今の技で相手を倒せないなら大きく減点
            score -= 7000;

            // ただしこちらが先制して倒せる可能性
            if (
                (move.priority ?? 0) > 0 &&
                predictedEnemyHp <=
                defender.currentHp * 0.35
            ) {
                score += 3500;
            }
        }
        else {

            score +=
                (predictedMyHp /
                attacker.maxHp) *
                900;
        }
    }

    // --------------------------------------------------------
    // 相手の残HP
    // --------------------------------------------------------

    score +=
        (
            1 -
            predictedEnemyHp /
            defender.maxHp
        ) * 1200;

    // --------------------------------------------------------
    // 自分の残HP
    // --------------------------------------------------------

    score +=
        (
            attacker.currentHp /
            attacker.maxHp
        ) * 500;

    return score;
}


// ============================================================
// AI：読み合い用スコア
// 相手が最善手を選ぶことを想定
// ============================================================

function getAIMinimaxScore(move) {

    const currentScore =
        getAIFutureScore(move);

    if (
        !Number.isFinite(currentScore)
    ) {
        return -Infinity;
    }

    const predictedEnemyHp =
        (
            move.category !== "status" &&
            move.power
        )
            ? Math.max(
                0,
                playerPokemon.currentHp -
                getAIDamage(
                    move,
                    opponentPokemon,
                    playerPokemon
                )
            )
            : playerPokemon.currentHp;

    // KOなら最優先
    if (predictedEnemyHp <= 0) {
        return currentScore + 50000;
    }

    // 相手が次に使える最善技
    const enemyBestMoves =
        playerPokemon.moves.filter(
            m =>
                (m.currentPp ?? 0) > 0
        );

    let worstCase = 0;

    for (const enemyMove of enemyBestMoves) {

        let responseScore = 0;

        if (
            enemyMove.category !== "status" &&
            enemyMove.power
        ) {

            const damage =
                getAIDamage(
                    enemyMove,
                    playerPokemon,
                    opponentPokemon
                );

            const expected =
                getAIExpectedDamage(
                    enemyMove,
                    playerPokemon,
                    opponentPokemon
                );

            // 自分を倒せる反撃
            if (
                damage >=
                opponentPokemon.currentHp
            ) {
                responseScore -= 12000;
            }

            responseScore -=
                expected * 1.5;
        }
        else {

            responseScore +=
                getAIStatusScore(
                    enemyMove,
                    playerPokemon,
                    opponentPokemon
                ) * -0.5;
        }

        worstCase =
            Math.min(
                worstCase,
                responseScore
            );
    }

    return (
        currentScore +
        worstCase
    );
}


// ============================================================
// AI：性格補正
// ============================================================

function getAIPersonalityBonus(
    move,
    attacker,
    defender
) {

    const personality =
        attacker.ai;

    if (!personality) {
        return 0;
    }

    let bonus = 0;

    const damage =
        getAIDamage(
            move,
            attacker,
            defender
        );

    const hpRate =
        attacker.currentHp /
        attacker.maxHp;

    const enemyHpRate =
        defender.currentHp /
        defender.maxHp;

    if (
        personality === "aggressive"
    ) {

        if (move.power) {
            bonus += 100;
        }

        if (damage >= defender.currentHp) {
            bonus += 500;
        }
    }

    if (
        personality === "defensive"
    ) {

        if (
            move.category === "status"
        ) {
            bonus += 120;
        }

        if (hpRate < 0.40) {
            bonus +=
                move.name === "まもる"
                    ? 250
                    : 0;
        }
    }

    if (
        personality === "smart"
    ) {

        if (
            getAIAccuracy(move) >= 0.9
        ) {
            bonus += 50;
        }

        if (
            damage >= defender.currentHp
        ) {
            bonus += 250;
        }
    }

    if (
        personality === "setup"
    ) {

        if (
            move.category === "status"
        ) {
            bonus += 150;
        }
    }

    if (
        personality === "finisher"
    ) {

        if (
            enemyHpRate <= 0.35 &&
            move.power
        ) {
            bonus += 250;
        }
    }

    return bonus;
}


// ============================================================
// AI：最終選択
// ============================================================

function chooseBestAIMoveSecondVersion(
    usableMoves
) {

    if (!usableMoves || usableMoves.length === 0) {
        return null;
    }

    const scoredMoves =
        usableMoves.map(
            move => {

                let score =
                    getAIMinimaxScore(move);

                score +=
                    getAIPersonalityBonus(
                        move,
                        opponentPokemon,
                        playerPokemon
                    );

                return {
                    move,
                    score
                };
            }
        );

    scoredMoves.sort(
        (a, b) =>
            b.score - a.score
    );

    // ========================================================
    // HARD
    // ========================================================

    if (
        difficulty === "hard"
    ) {

        // 基本は完全最善手
        return scoredMoves[0].move;
    }

    // ========================================================
    // NORMAL
    // ========================================================

    if (
        difficulty === "normal" ||
        difficulty === "ノーマル"
    ) {

        const bestScore =
            scoredMoves[0].score;

        // かなり近い手だけ候補
        const candidates =
            scoredMoves.filter(
                item =>
                    item.score >=
                    bestScore * 0.82
            );

        return candidates[
            Math.floor(
                Math.random() *
                candidates.length
            )
        ].move;
    }

    // 念のため
    return scoredMoves[0].move;
}

// ============================================================
// AI：最強人間AI 設定
// ============================================================

const HUMAN_AI_CONFIG = {
    // どれくらい先まで考えるか
    lookAhead: 2,

    // 人間らしい読みの強さ
    predictionWeight: 1.0,

    // リスクをどれだけ嫌うか
    riskWeight: 1.0,

    // 同じ技を連打することへの軽いペナルティ
    repetitionPenalty: 80,

    // 明確な最善手にどれだけ固定するか
    bestMoveThreshold: 180,

    // 最善手以外を選ぶ可能性
    humanVariance: 0.04
};


// ============================================================
// AI：HP割合
// ============================================================

function getAIHpRate(pokemon) {

    if (!pokemon || !pokemon.maxHp) {
        return 0;
    }

    return Math.max(
        0,
        Math.min(
            1,
            pokemon.currentHp / pokemon.maxHp
        )
    );
}


// ============================================================
// AI：相手を倒せるか
// ============================================================

function canAIKO(move, attacker, defender) {

    if (!move || !attacker || !defender) {
        return false;
    }

    if (
        move.category === "status" ||
        !move.power
    ) {
        return false;
    }

    if (
        move.currentPp !== undefined &&
        move.currentPp <= 0
    ) {
        return false;
    }

    const damage =
        getAIDamage(
            move,
            attacker,
            defender
        );

    return damage >= defender.currentHp;
}


// ============================================================
// AI：相手の攻撃で自分が倒されるか
// ============================================================

function canAIDieToMove(move, attacker, defender) {

    if (!move || !attacker || !defender) {
        return false;
    }

    if (
        move.category === "status" ||
        !move.power
    ) {
        return false;
    }

    const damage =
        getAIDamage(
            move,
            attacker,
            defender
        );

    return damage >= defender.currentHp;
}


// ============================================================
// AI：確実に使える攻撃技
// ============================================================

function getAILegalMoves(attacker, defender) {

    if (!attacker || !attacker.moves) {
        return [];
    }

    return attacker.moves.filter(move => {

        if (!move) {
            return false;
        }

        if (
            move.currentPp !== undefined &&
            move.currentPp <= 0
        ) {
            return false;
        }

        return true;
    });
}


// ============================================================
// AI：無効技を除外
// ============================================================

function getAIEffectiveMoves(attacker, defender) {

    const moves =
        getAILegalMoves(
            attacker,
            defender
        );

    return moves.filter(move => {

        if (
            move.category === "status" ||
            !move.power
        ) {
            return true;
        }

        const effectiveness =
            getAITypeEffectiveness(
                move,
                attacker,
                defender
            );

        return effectiveness > 0;
    });
}


// ============================================================
// AI：確定KO技
// ============================================================

function getAIKOMoves(attacker, defender) {

    return getAIEffectiveMoves(
        attacker,
        defender
    ).filter(move =>
        canAIKO(
            move,
            attacker,
            defender
        )
    );
}


// ============================================================
// AI：最も危険な相手の技
// ============================================================

function getAIMostDangerousMove(
    attacker,
    defender
) {

    const moves =
        getAIEffectiveMoves(
            attacker,
            defender
        );

    let best = null;
    let bestScore = -Infinity;

    for (const move of moves) {

        if (
            move.category === "status" ||
            !move.power
        ) {
            continue;
        }

        const damage =
            getAIDamage(
                move,
                attacker,
                defender
            );

        const expected =
            getAIExpectedDamage(
                move,
                attacker,
                defender
            );

        let score =
            expected;

        if (
            damage >= defender.currentHp
        ) {
            score += 100000;
        }

        if (
            (move.priority ?? 0) > 0
        ) {
            score += 100;
        }

        if (score > bestScore) {

            bestScore = score;

            best = {
                move,
                damage,
                expected,
                score
            };
        }
    }

    return best;
}


// ============================================================
// AI：この行動後に生存できるか
// ============================================================

function evaluateAISurvivalAfterMove(
    move,
    attacker,
    defender
) {

    if (!attacker || !defender) {
        return -Infinity;
    }

    let predictedHp =
        attacker.currentHp;

    if (
        move.category !== "status" &&
        move.power
    ) {

        const damage =
            getAIDamage(
                move,
                attacker,
                defender
            );

        predictedHp =
            Math.max(
                0,
                predictedHp
            );
    }

    const enemyBest =
        getAIMostDangerousMove(
            defender,
            attacker
        );

    if (!enemyBest) {
        return 500;
    }

    const incoming =
        enemyBest.damage;

    const remainingHp =
        Math.max(
            0,
            predictedHp - incoming
        );

    if (remainingHp <= 0) {
        return -5000;
    }

    return (
        remainingHp /
        attacker.maxHp
    ) * 1000;
}

// ============================================================
// AI：相手の交代を予測
// ============================================================

function predictOpponentSwitchChance(
    attacker,
    defender
) {

    if (!attacker || !defender) {
        return 0;
    }

    let chance = 0;

    const hpRate =
        getAIHpRate(defender);

    // HPがかなり低い
    if (hpRate <= 0.25) {
        chance += 0.35;
    }

    // こちらがタイプ有利
    const dangerousMove =
        getAIMostDangerousMove(
            attacker,
            defender
        );

    if (dangerousMove) {

        if (
            dangerousMove.damage >=
            defender.currentHp
        ) {
            chance += 0.35;
        }
        else if (
            dangerousMove.damage >=
            defender.maxHp * 0.5
        ) {
            chance += 0.15;
        }
    }

    return Math.min(
        0.90,
        chance
    );
}


// ============================================================
// AI：交代読み
// ============================================================

function getAISwitchReadScore(
    move,
    attacker,
    defender
) {

    const switchChance =
        predictOpponentSwitchChance(
            attacker,
            defender
        );

    if (switchChance <= 0) {
        return 0;
    }

    const effectiveness =
        getAITypeEffectiveness(
            move,
            attacker,
            defender
        );

    // 通常攻撃
    let score = 0;

    // 交代されても刺さりそうな技
    if (effectiveness >= 2) {
        score +=
            switchChance * 500;
    }

    // 無効になる技は読みとして危険
    if (effectiveness === 0) {
        score -=
            switchChance * 700;
    }

    return score;
}

// ============================================================
// AI：人間らしい最終選択
// ============================================================

function chooseHumanLikeAIMove(
    scoredMoves
) {

    if (
        !scoredMoves ||
        scoredMoves.length === 0
    ) {
        return null;
    }

    scoredMoves.sort(
        (a, b) =>
            b.score - a.score
    );

    const best =
        scoredMoves[0];

    // 明確な最善手なら迷わない
    if (
        scoredMoves.length === 1 ||
        best.score -
        scoredMoves[1].score >=
        HUMAN_AI_CONFIG.bestMoveThreshold
    ) {
        return best.move;
    }

    // それ以外は人間らしく少し揺らす
    if (
        Math.random() <
        HUMAN_AI_CONFIG.humanVariance
    ) {

        const candidates =
            scoredMoves.slice(
                0,
                Math.min(
                    3,
                    scoredMoves.length
                )
            );

        const index =
            Math.floor(
                Math.random() *
                candidates.length
            );

        return candidates[index].move;
    }

    return best.move;
}

// ============================================================
// AI：実際に使う技
// ============================================================

// のろわれボディで封じられた技をCPUが選ばないようにする
function getOpponentMove() {
    const picked = getOpponentMoveCore();
    const atk = opponentPokemon;
    const dm = atk?.disabledMove;
    if (!picked || !dm || dm.turns <= 0 || picked.name !== dm.name) return picked;
    const target = atk.moves.find(m => m.name === dm.name);
    let alt = null;
    if (target) {
        const savedPp = target.currentPp;
        target.currentPp = 0;
        try { alt = getOpponentMoveCore(); } catch (e) { alt = null; } finally { target.currentPp = savedPp; }
    }
    if (alt && alt.name !== dm.name) return alt;
    return atk.moves.find(m => m.name !== dm.name && m.currentPp > 0) || picked;
}

function getOpponentMoveCore() {

    const attacker =
        opponentPokemon;

    const defender =
        playerPokemon;

    if (!attacker || !defender) {
        return null;
    }

    if (hasChoiceItem(attacker) && attacker.choiceLockedMove) {
        const lockedMove = attacker.moves.find(m => m.name === attacker.choiceLockedMove && m.currentPp > 0);
        if (lockedMove) return lockedMove;
    }

    // V12: 「負けない手」を選ぶAI。null が返った場合・無効な場合は、下の従来ロジックへ進む。
    if (difficulty !== "easy" && difficulty !== "online" && window.AI_V12 && !attacker.isRampaging) {
        try {
            const v12Move = window.AI_V12.getMove();
            if (v12Move) {
                if (v12Move.category !== "status" && canUseZMove(attacker) && v12Move.type === getZCrystalType(attacker)) {
                    attacker.selectedZMove = v12Move;
                    const v12ZMove = useZMove(attacker);
                    if (v12ZMove) return v12ZMove;
                }
                return v12Move;
            }
        } catch (e) { console.warn('[AI V12] move', e); }
    }

    const moves =
        getAIEffectiveMoves(
            attacker,
            defender
        );

    if (!moves.length) {
        return null;
    }

    // ========================================================
    // ① 確定KO
    // ========================================================

    const koMoves =
        getAIKOMoves(
            attacker,
            defender
        );

    if (koMoves.length > 0) {

        // 複数のKO技がある場合だけ評価
        if (koMoves.length === 1) {
            return koMoves[0];
        }
    }

    // ========================================================
    // ② 全候補を評価
    // ========================================================

    const scoredMoves =
        moves.map(move => {

            let score =
                evaluateAIMove(
                    move,
                    attacker,
                    defender
                );

            // 未来評価
            const future =
                getAIFutureScore(
                    move
                );

            if (Number.isFinite(future)) {
                score += future;
            }

            // 生存評価
            score +=
                evaluateAISurvivalAfterMove(
                    move,
                    attacker,
                    defender
                );

            // 交代読み
            score +=
                getAISwitchReadScore(
                    move,
                    attacker,
                    defender
                );

            // 性格
            score +=
                getAIPersonalityBonus(
                    move,
                    attacker,
                    defender
                );

            return {
                move,
                score
            };
        });

    // ========================================================
    // ③ 最終決定
    // ========================================================

    const chosenMove = chooseHumanLikeAIMove(scoredMoves);

    // 相手AIもZクリスタルを持っていれば、1試合に1回Zワザを使用する。
    // Zワザ化できる攻撃技を選んだ場合に、通常の技選択をZワザへ置き換える。
    if (
        chosenMove &&
        chosenMove.category !== "status" &&
        canUseZMove(attacker) &&
        chosenMove.type === getZCrystalType(attacker)
    ) {
        attacker.selectedZMove = chosenMove;
        const zMove = useZMove(attacker);
        if (zMove) return zMove;
    }

    return chosenMove;
}
    function calculateSelfConfusionDamage(attacker) {
        const level = 50;
        const movePower = 40;
        const attackStat = attacker.attack * getStatModifier(attacker.statStages.attack);
        const defenseStat = attacker.defense * getStatModifier(attacker.statStages.defense);
        
        let damage = Math.floor(Math.floor(Math.floor(2 * level / 5 + 2) * movePower * attackStat / defenseStat) / 50) + 2;
        damage = Math.floor(damage * (Math.random() * (1.0 - 0.85) + 0.85));
        return Math.max(1, damage);
    }

// はたきおとすの効果を、実際に相手本体へダメージが通った後に適用する。
// 技オブジェクトの表示名・変換後の名前の違いにも対応する。
async function applyKnockOffEffect(attacker, defender, move, damage, hitSubstitute = false) {
    // 通常技・変換後の技・英語IDのいずれで渡されても判定できるようにする。
    const moveNames = [
        move?.name, move?.originalMoveName, move?.displayName,
        move?.id, move?.nameEn, move?.englishName
    ].filter(value => typeof value === 'string').map(value => value.trim().toLowerCase());
    const isKnockOff = moveNames.some(name =>
        name === 'はたきおとす' || name === 'knock off' || name === 'knockoff' || name === 'knock_off'
    );
    const itemName = typeof defender?.item === 'string' ? defender.item : defender?.item?.name;
    if (!isKnockOff || damage <= 0 || hitSubstitute || !itemName) return false;
    if (itemName === 'メガストーン' || Z_CRYSTAL_TYPES[itemName]) return false;

    // 持ち物の削除とメッセージ表示を同じ場所で実行する。
    defender.item = null;
    await showMessage(`${itemName} を はたきおとした！`);
    return true;
}

    async function applyDamageWithSurvival(attacker, defender, damage, move, defenderUI) {
        const hpBeforeHit = defender.currentHp;
        const hitSubstitute = defender.hasSubstitute && !move.isSound;
        const isProtectedSpecialMove = !!(move?.isDynamaxMove || move?.isZMove);
        const blockedByProtect = defender.isProtected && (defender.isMaxGuard || !isProtectedSpecialMove) && (defender.isMaxGuard || !ignoresProtectAbility(attacker));
        let actualDamage = damage;
        let survivalMessage = '';

        if (!hitSubstitute && !blockedByProtect && hpBeforeHit > 0 && damage >= hpBeforeHit) {
            const ignoreSash = attacker.item?.name === 'げいげきスコープ';
            if (
                defender.item?.name === 'きあいのタスキ' &&
                !defender.item.used &&
                hpBeforeHit === defender.maxHp &&
                !ignoreSash
            ) {
                actualDamage = hpBeforeHit - 1;
                defender.item.used = true;
                survivalMessage = `${defender.name} は きあいのタスキで もちこたえた！`;
            } else if (defender.ability === 'がんじょう' && hpBeforeHit === defender.maxHp) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name} は がんじょうで もちこたえた！`;
            } else if (defender.ability === 'きずなへんげ' && hpBeforeHit === defender.maxHp) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name} は きずなのちからで もちこたえた！`;
            } else if (defender.ability === 'かれないはな' && hpBeforeHit === defender.maxHp) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name} は まだかれない！`;
            } else if (defender.ability === 'トレーニング' && hpBeforeHit === defender.maxHp) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name}モードです`;
            } else if (defender.item?.name === 'きあいのハチマキ' && Math.random() < 0.1) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name} は きあいのハチマキで もちこたえた！`;
            }
        }

        const result = await applyDamage(attacker, defender, actualDamage, move, defenderUI);
        if (move?.isDynamaxMove && actualDamage > 0 && result && result.hit !== false) {
            await applyDynamaxMoveEffect(attacker, defender, move);
        }
        if (survivalMessage && result && result.hit !== false) {
            await showMessage(survivalMessage);
            updateHpBars();
        }
        return { ...(result || {}), damage: actualDamage, survivalMessage };
    }

    // ききかいひ：ダメージでHPが半分以下になったら手持ちに戻る
    async function applyEmergencyExit(defender, hpBefore) {
        if (!defender || defender.ability !== 'ききかいひ') return;
        if (defender.currentHp <= 0) return;
        if (!(hpBefore > defender.maxHp / 2 && defender.currentHp <= defender.maxHp / 2)) return;

        if (defender === playerPokemon) {
            if (!playerTeam.some((p, idx) => idx !== playerActiveIndex && p.currentHp > 0)) return;
            await showMessage(`${defender.name} の ききかいひ！`);
            uTurnSwitched = true;
            await showUTurnSwitchSelection();
        } else if (defender === opponentPokemon) {
            if (!opponentTeam.some((p, idx) => idx !== opponentActiveIndex && p.currentHp > 0)) return;
            await showMessage(`あいての ${defender.name} の ききかいひ！`);
            const nextIndex = await onlinePickOpponentPivotIndex();
            if (nextIndex !== -1) {
                uTurnSwitched = true;
                await executeOpponentAISwitch(nextIndex);
            }
        }
    }

    // ---- 持ち物(攻撃後の効果)：いのちのたま・ノーマルジュエル・ふうせん・じゃくてんほけん・レッドカード・だっしゅつパック ----
    let itemHookDepth = 0;
    // ============================================================
    // 特性ヘルパー（フラワーベール／かげふみ／プレッシャー／のろわれボディ／シンクロ）
    // ============================================================
    // フラワーベール：くさタイプは相手の技・特性で能力を下げられない
    function isFlowerVeilProtected(pokemon) {
        if (!pokemon || pokemon.ability !== 'フラワーベール') return false;
        const types = Array.isArray(pokemon.types) ? pokemon.types : [pokemon.types];
        return types.includes('くさ');
    }

    // かげふみ：ゴーストタイプ・かげふみ持ち・きれいなぬけがら持ちは影響を受けない
    function isTrappedByShadowTag(pokemon, foe) {
        if (!pokemon || !foe || foe.currentHp <= 0) return false;
        if (foe.ability !== 'かげふみ' || pokemon.ability === 'かげふみ') return false;
        const types = pokemon.teraActive ? [pokemon.teraType] : (Array.isArray(pokemon.types) ? pokemon.types : [pokemon.types]);
        if (types.includes('ゴースト')) return false;
        if (pokemon.item?.name === 'きれいなぬけがら') return false;
        return true;
    }

    // プレッシャー：相手を対象にする技を受けると、使った側のPPが追加で1減る
    const PRESSURE_TARGETED_STATUS_MOVES = ['おにび','どくどく','でんじは','しびれごな','ねむりごな','キノコのほうし','やどりぎのタネ','へびにらみ','あやしいひかり','いばる','さいみんじゅつ','くさぶえ','うたう','あくび','どくガス','なきごえ','にらみつける','こわいかお','いやなおと','すなかけ','どろかけ','フェザーダンス','きんぞくおん'];
    function applyPressureExtraPp(user, target, move) {
        if (!user || !target || !move || user === target) return;
        if (target.ability !== 'プレッシャー' || target.currentHp <= 0) return;
        if (move.name === 'わるあがき') return;
        if (move.category === 'status' && !PRESSURE_TARGETED_STATUS_MOVES.includes(move.name)) return;
        if (typeof move.currentPp === 'number' && move.currentPp > 0) move.currentPp--;
    }

    // のろわれボディで封じられた技は出せない
    async function blockIfMoveDisabled(attacker, move) {
        if (!attacker || !move || !attacker.disabledMove) return false;
        const dm = attacker.disabledMove;
        if (dm.turns <= 0) { attacker.disabledMove = null; return false; }
        dm.turns--;
        if (dm.name === move.name) {
            if (dm.turns <= 0) attacker.disabledMove = null;
            await showMessage(`${attacker.name} の ${move.name} は\nふうじられていて だせない！`);
            return true;
        }
        if (dm.turns <= 0) {
            attacker.disabledMove = null;
            await showMessage(`${attacker.name} の かなしばりが とけた！`);
        }
        return false;
    }

    // 技を受けた後の特性処理：のろわれボディ／シンクロ
    async function applyPostAttackAbilityHooks(attacker, defender, move, hpBefore, before) {
        if (!attacker || !defender || !move) return;

        // のろわれボディ：ダメージを受けたとき30%で、その技を4ターン使えなくする
        if (defender.ability === 'のろわれボディ' && move.category !== 'status' &&
            defender.currentHp > 0 && defender.currentHp < hpBefore &&
            attacker.currentHp > 0 && !attacker.disabledMove &&
            move.name !== 'わるあがき' && Math.random() < 0.3) {
            attacker.disabledMove = { name: move.name, turns: 4 };
            await showMessage(`${defender.name} の のろわれボディ！`);
            await showMessage(`${attacker.name} の ${move.name} は\nふうじこめられた！`);
            if (attacker === playerPokemon && typeof updateMoves === 'function') updateMoves();
        }

        // シンクロ：やけど・どく・もうどく・まひになったとき、相手にも同じ状態異常を移す
        const syncStatuses = ['burn', 'poison', 'toxic', 'paralyze'];
        const syncLabel = { burn: 'やけど', poison: 'どく', toxic: 'もうどく', paralyze: 'まひ' };
        const trySync = async (holder, other, prevStatus) => {
            if (holder.ability !== 'シンクロ' || holder.currentHp <= 0 || other.currentHp <= 0) return;
            if (prevStatus !== null || !syncStatuses.includes(holder.status)) return;
            const st = holder.status;
            if (!canInflictSecondaryStatus(other, st)) return;
            other.status = st;
            if (st === 'toxic') other.toxicCounter = 1;
            await showMessage(`${holder.name} の シンクロ！`);
            await showMessage(`${other.name} は ${syncLabel[st]}に なった！`);
            updateStatusMarkers();
        };
        if (before) {
            await trySync(defender, attacker, before.d);
            await trySync(attacker, defender, before.a);
        }
    }

    async function handleAttack(attacker, defender, move, isFirstAttacker) {
        if (itemHookDepth > 0) return await handleAttackCore(attacker, defender, move, isFirstAttacker);
        if (await blockIfMoveDisabled(attacker, move)) return false;
        if (attacker) attacker.stellarCurrentMove = null;
        // 使った技を記録（相手ポケモンのホバー表示用）
        if (attacker && move) {
            const realName = move.originalMoveName || move.name;
            if (realName && realName !== 'わるあがき' && Array.isArray(attacker.moves) && attacker.moves.some(m => m && m.name === realName)) {
                attacker.revealedMoveNames = attacker.revealedMoveNames || [];
                if (!attacker.revealedMoveNames.includes(realName)) attacker.revealedMoveNames.push(realName);
            }
        }
        itemHookDepth++;
        const hpBefore = defender ? defender.currentHp : 0;
        const abilityStatusBefore = { a: attacker ? (attacker.status ?? null) : null, d: defender ? (defender.status ?? null) : null };
        const stagesBefore = defender && defender.statStages ? { ...defender.statStages } : null;
        // オーバーヒート等、技を使った側自身の能力ダウンも記録する。
        const attackerStagesBefore = attacker && attacker.statStages ? { ...attacker.statStages } : null;
        let result;
        try {
            result = await handleAttackCore(attacker, defender, move, isFirstAttacker);
        } finally {
            itemHookDepth--;
        }
        await applyPostAttackAbilityHooks(attacker, defender, move, hpBefore, abilityStatusBefore);
        if (result) return result;
        return await applyAfterAttackItems(attacker, defender, move, hpBefore, stagesBefore, attackerStagesBefore);
    }

    function getItemMoveTypes(move) {
        if (move.dynamicAppliedType) return [move.dynamicAppliedType];
        return Array.isArray(move.type) ? [...move.type] : [move.type];
    }

    function isMoveSuperEffectiveOn(move, defender) {
        const defTypes = defender.teraActive
            ? [defender.teraType]
            : (Array.isArray(defender.types) ? defender.types : [defender.types].filter(Boolean));
        const mult = getItemMoveTypes(move).reduce((m, atkType) =>
            m * defTypes.reduce((d, defType) => d * (typeChart[atkType]?.[defType] ?? 1), 1), 1);
        return mult > 1;
    }

    function refreshStatDisplays() {
        updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
        updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
    }

    async function applyAfterAttackItems(attacker, defender, move, hpBefore, stagesBefore, attackerStagesBefore) {
        if (!attacker || !defender || !move) return false;
        const isActive = p => p === playerPokemon || p === opponentPokemon;
        const isDamaging = move.category !== 'status';
        const dealt = Math.max(0, hpBefore - defender.currentHp);

        // 半減きのみ：ダメージ計算で半減した分を、ここで消費する
        if (isDamaging && dealt > 0 && defender.item && !defender.item.used && RESIST_BERRIES[defender.item.name]) {
            const berryName = defender.item.name;
            const berryType = RESIST_BERRIES[berryName];
            const moveTypes = getItemMoveTypes(move);
            const triggered = berryType === 'ノーマル'
                ? moveTypes.includes('ノーマル')
                : (moveTypes.includes(berryType) && isMoveSuperEffectiveOn(move, defender));
            if (triggered) {
                defender.item.used = true;
                await showMessage(`${defender.name} は ${berryName}を たべて ${berryType}タイプの ダメージを よわめた！`);
            }
        }

        // ラムのみ：技で状態異常になったらすぐ治す（攻撃側・防御側どちらも）
        await applyLumBerry(defender);
        await applyLumBerry(attacker);

        // ノーマルジュエル：威力アップに使って消費
        if (isDamaging && dealt > 0 && attacker.item?.name === 'ノーマルジュエル' && !attacker.item.used &&
            attacker.ability !== 'スカイスキン' && getItemMoveTypes(move).includes('ノーマル')) {
            attacker.item.used = true;
            await showMessage(`${attacker.name} の ノーマルジュエルが ノーマルタイプの 威力を 高めた！`);
        }

        // いのちのたま：反動
        if (isDamaging && dealt > 0 && attacker.item?.name === 'いのちのたま' && attacker.currentHp > 0 &&
            attacker.ability !== 'マジックガード' && !(attacker.ability === 'ちからずく' && move.secondary) && isActive(attacker)) {
            const recoil = Math.max(1, Math.floor(attacker.maxHp / 10));
            attacker.currentHp = Math.max(0, attacker.currentHp - recoil);
            await showMessage(`${attacker.name} は いのちが けずられた！`);
            updateHpBars();
            if (attacker.currentHp > 0 && await checkAndUseItem(attacker)) updateHpBars();
            if (attacker.currentHp <= 0) {
                if (await checkFainted(attacker, attacker === playerPokemon)) return true;
                return false;
            }
        }

        if (!isDamaging || dealt <= 0) {
            // 技を使った側自身の能力ダウン（オーバーヒート等）を先に判定する。
            if (await checkEjectPack(attacker, attacker, attackerStagesBefore)) return true;
            // 相手の能力を下げる変化技も従来どおり判定する。
            return await checkEjectPack(attacker, defender, stagesBefore);
        }

        // ふうせん：攻撃を受けて割れる
        if (defender.item?.name === 'ふうせん' && !defender.item.used && defender.currentHp > 0) {
            defender.item.used = true;
            await showMessage(`${defender.name} の ふうせんが われた！`);
            const spr = defender === playerPokemon ? player.sprite : opponent.sprite;
            if (spr) updatePokemonFloatVisual(defender, spr);
        }

        // じゃくてんほけん：弱点を突かれて耐えたら こうげき・とくこう +2
        if (defender.item?.name === 'じゃくてんほけん' && !defender.item.used && defender.currentHp > 0 &&
            defender.ability !== 'ふしぎなまもり' && isMoveSuperEffectiveOn(move, defender)) {
            defender.item.used = true;
            await showMessage(`${defender.name} の じゃくてんほけん！`);
            defender.statStages.attack = Math.min(6, (defender.statStages.attack || 0) + 2);
            defender.statStages.spAttack = Math.min(6, (defender.statStages.spAttack || 0) + 2);
            refreshStatDisplays();
            await showMessage(`${defender.name} の こうげきと とくこうが ぐーんと あがった！`);
        }

        // レッドカード：攻撃してきた相手を強制交代
        if (defender.item?.name === 'レッドカード' && !defender.item.used && defender.currentHp > 0 &&
            attacker.currentHp > 0 && isActive(attacker)) {
            const atkIsPlayer = attacker === playerPokemon;
            const team = atkIsPlayer ? playerTeam : opponentTeam;
            const activeIdx = atkIsPlayer ? playerActiveIndex : opponentActiveIndex;
            const candidates = team.map((p, idx) => ({ p, idx })).filter(({ p, idx }) => idx !== activeIdx && p.currentHp > 0);
            if (candidates.length > 0) {
                defender.item.used = true;
                await showMessage(`${defender.name} は レッドカードを ${attacker.name} に つきつけた！`);
                if (attacker.dynamaxActive) {
                    await showMessage('しかし ダイマックスしていて ひきずりだせなかった！');
                } else {
                    const pick = candidates[Math.floor(Math.random() * candidates.length)];
                    await showMessage(`${attacker.name} は ひきずりだされた！`);
                    if (atkIsPlayer) await executeUTurnSwitch(pick.idx);
                    else await executeOpponentAISwitch(pick.idx);
                }
            }
        }

        // だっしゅつパック：技を使った側自身の能力ダウンも判定する（オーバーヒート等）。
        if (await checkEjectPack(attacker, attacker, attackerStagesBefore)) return true;
        // 相手側の能力ダウンも判定する。
        return await checkEjectPack(attacker, defender, stagesBefore);
    }

    async function checkEjectPack(attacker, defender, stagesBefore) {
        if (!defender || !stagesBefore) return false;
        if (defender.item?.name !== 'だっしゅつパック' || defender.item.used || defender.currentHp <= 0) return false;
        if (defender !== playerPokemon && defender !== opponentPokemon) return false;
        let lowered = false;
        for (const k in stagesBefore) {
            if ((defender.statStages[k] || 0) < (stagesBefore[k] || 0)) { lowered = true; break; }
        }
        if (!lowered) return false;
        if (defender === playerPokemon) {
            if (!playerTeam.some((p, idx) => idx !== playerActiveIndex && p.currentHp > 0)) return false;
            defender.item.used = true;
            await showMessage(`${defender.name} は だっしゅつパックで ひっこんだ！`);
            uTurnSwitched = true;
            await showUTurnSwitchSelection();
        } else {
            if (!opponentTeam.some((p, idx) => idx !== opponentActiveIndex && p.currentHp > 0)) return false;
            defender.item.used = true;
            await showMessage(`あいての ${defender.name} は だっしゅつパックで ひっこんだ！`);
            const nextIndex = await onlinePickOpponentPivotIndex();
            if (nextIndex !== -1) {
                uTurnSwitched = true;
                await executeOpponentAISwitch(nextIndex);
            }
        }
        return false;
    }

    async function handleAttackCore(attacker, defender, move, isFirstAttacker) {
        if (move?.isZMove && !move._zVisualPlayed) {
            move._zVisualPlayed = true;
            await playBattleTransformationEffect('zmove', attacker);
        }
        const isPlayerAttacking = attacker === playerPokemon;
        const defenderUI = isPlayerAttacking ? opponent : player;
        // 登場して最初の技かどうか（ねこだまし・であいがしら用）
        const isFirstMoveSinceEntry = attacker.firstMovePending !== false;
        attacker.firstMovePending = false;

        const hpBeforeDamage = defender.currentHp;
        const accuracyCheckedMultiHitMoves = [
            'スケイルショット', 'げきりゅうれんげきけん', 'みずしゅりけん',
            'めったざし', 'ドラゴンアロー', 'ダブルパンツァー', 'すいりゅうれんだ'
        ];
        if (accuracyCheckedMultiHitMoves.includes(move.name)) {
            const accuracy = getActualAccuracy(attacker, defender, move);
            const hits = attacker.ability === 'ノーガード' || defender.ability === 'ノーガード' ||
                accuracy > 100 || Math.random() * 100 < accuracy;
            if (!hits) {
                await showMessage('しかし こうげきは はずれた！');
                return false;
            }
        }
if (move.isDynamicType) {

    const typePool = [
        "ノーマル","どく","でんき","こおり",
    ];

    // ランダムにタイプを決める
    const chosenType = typePool[Math.floor(Math.random() * typePool.length)];
    move.dynamicAppliedType = chosenType;
   
    await showMessage(` 技のタイプが ${chosenType} に変化した！`);

    // ⭐ 追加効果メッセージが必要なのでここに用意
    let effectMessage = "";

    const __prevStatusForSalt = defender.status;
    const __prevStatusTurnsForSalt = defender.statusTurns;
    switch(chosenType) {

        case "ノーマル":
            defender.status = "sleep";
            defender.statusTurns = Math.floor(Math.random()*2) + 2;
            effectMessage = `${defender.name} は ねむってしまった！`;
            break;

        case "どく":
            defender.status = "toxic";
            effectMessage = `${defender.name} は もうどくに かかってしまった！`;
            break;

        case "でんき":
            defender.status = "paralyze";
            effectMessage = `${defender.name} は まひ してしまった！`;
            break;

        case "こおり":
            defender.status = "freeze";
            effectMessage = `${defender.name} は こおりついた！`;
            break;
 
    }

    // きよめのしお：状態異常は付かない
    if (defender.ability === 'きよめのしお') {
        defender.status = __prevStatusForSalt;
        defender.statusTurns = __prevStatusTurnsForSalt;
        effectMessage = "";
    }
    // 🎤←ここでメッセージを表示
    if(effectMessage !== "") {
        await showMessage(effectMessage);
    }

    updateStatusMarkers();
}

    if (move.isBloodMoon) {
    attacker.bloodMoonBlocked = true;
}
    
       if (
    move.name !== "まもる" &&
    move.name !== "キングシールド"
) {
    attacker.protectUsed = false;
}

        if (attacker.pendingMega) {
    await megaEvolve(attacker, attacker === playerPokemon);
    attacker.pendingMega = false;
}

        if (attacker.isConfused) {
            attacker.confusionTurns--;
            await showMessage(`${getShownName(attacker)} は こんらんしている！`);
            if (attacker.confusionTurns <= 0) {
                attacker.isConfused = false;
                await showMessage(`${attacker.name} は こんらんが とけた！`);
            } else {
                if (Math.random() < 0.33) {
                    await showMessage(`わけもわからず じぶんを こうげきした！`);
                    const selfDamage = calculateSelfConfusionDamage(attacker);
                    attacker.currentHp = Math.max(0, attacker.currentHp - selfDamage);
                    updateHpBars();
                    await new Promise(resolve => setTimeout(resolve, 1200));
                    if (attacker.currentHp <= 0) {
                        const faintedSprite = isPlayerAttacking ? player.sprite : opponent.sprite;
                        playRetroSound('faint');
                        faintedSprite.classList.add('sprite-faint');
                        onlineSendFaint(isPlayerAttacking);
                        await new Promise(resolve => setTimeout(resolve, 1000));
                        await showMessage(`${isPlayerAttacking ? "" : "あいて の "}${attacker.name} は たおれた${isPlayerAttacking ? "..." : "！"}`);
                        endGame(!isPlayerAttacking);
                        return true;
                    }
                    return false; // Action ends
                }
            }
        }
if (move.name === 'スケイルショット') {
    let hits;
    
    if (attacker.ability === 'スキルリンク') {
        hits = 5;
    } else {
        const rand = Math.random();
        if (rand < 0.35) hits = 2;
        else if (rand < 0.70) hits = 3;
        else if (rand < 0.85) hits = 4;
        else hits = 5;
    }

    await showMessage(`${attacker.name} の スケイルショット！`);
    
    let totalHits = 0;

for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;

    const { damage } = calculateDamage(move, attacker, defender);

    const result = await applyDamageWithSurvival(attacker, defender, damage, move, defenderUI);

if (!result) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {
    if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    break;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.2) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

attacker.statStages.speed = Math.min(
    6,
    attacker.statStages.speed + 1
);
attacker.statStages.defense = Math.max(
    -6,
    attacker.statStages.defense - 1
);

await showMessage(
    `${attacker.name} の すばやさが あがった！`
);
await showMessage(
    `${attacker.name} の ぼうぎょが さがった！`
);

updateStatDisplay(
    playerPokemon,
    document.getElementById('player-stat-display')
);

updateStatDisplay(
    opponentPokemon,
    document.getElementById('opponent-stat-display')
);
if (defender.currentHp <= 0) {
    if (await checkFainted(defender, isPlayerDefender, attacker)) return true;
    return false;
}
    return false;
}
if (move.name === 'げきりゅうれんげきけん') {
    let hits;
    
    // スキルリンク
    if (attacker.ability === 'スキルリンク') {
        hits = 3;
    } else {
        hits = 3;
    }

    await showMessage(`${attacker.name} の げきりゅうれんげきけん！`);
    
    let totalHits = 0;

for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;

    const { damage } = calculateDamage(move, attacker, defender);

    const hpBeforeMulti = defender.currentHp;
    const result = await applyDamageWithSurvival(attacker, defender, damage, move, defenderUI);

if (!result) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {

    // ========================================================
    // 反動技は、相手を倒した場合でも反動を受ける
    // ========================================================
    const recoilMoves = [
        "フレアドライブ",
        "ワイルドボルト",
        "ブレイブバード",
        "もろはのずつき",
        "すてみタックル",
        "ボルテッカー",
        "ウェーブタックル",
        "ウッドハンマー"
    ];

    if (
        recoilMoves.includes(move.name) &&
        attacker.ability !== "マジックガード"
    ) {
        // 相手が使った場合は、実際に減ったHP(実数値)の1/3
        const recoilBaseMulti =
            attacker === opponentPokemon
                ? Math.max(0, hpBeforeMulti - defender.currentHp)
                : damage;
        const recoilDamage =
            Math.floor(recoilBaseMulti / 3);

        if (recoilDamage > 0) {

            await showMessage(
                `${attacker.name} は はんどうで ダメージを うけた！`
            );

            attacker.currentHp =
                Math.max(
                    0,
                    attacker.currentHp - recoilDamage
                );

            updateHpBars();

            if (
                await checkAndUseItem(attacker)
            ) {
                await new Promise(
                    resolve =>
                        setTimeout(resolve, 1000)
                );
            }

            if (
                attacker.currentHp <= 0
            ) {
                // 相打ち：倒された側(defender)の瀕死処理を先に行わないと
                // ゲームが止まるため、attackerより先に処理する。
                if (defender.currentHp <= 0) {
                    if (
                        await checkFainted(
                            defender,
                            defender === playerPokemon,
                            attacker
                        )
                    ) {
                        return true;
                    }
                }

                await checkFainted(
                    attacker,
                    attacker === playerPokemon
                );

                return true;
            }
        }
    }

    if (
        await checkFainted(
            defender,
            defender === playerPokemon,
            attacker
        )
    ) {
        return true;
    }

    return false;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.2) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}
attacker.statStages.speed = Math.min(
    6,
    attacker.statStages.speed + 1
);

await showMessage(
    `${attacker.name} の すばやさが あがった！`
);

updateStatDisplay(
    playerPokemon,
    document.getElementById('player-stat-display')
);

updateStatDisplay(
    opponentPokemon,
    document.getElementById('opponent-stat-display')
);
    return false;
}
if (move.name === 'トリプルアクセル') {

    let hits;

    // トリプルアクセルは3回まで。スキルリンクで回数は変化しない。
    hits = 3;
    await showMessage(`${attacker.name} の トリプルアクセル！`);

    // ⭐ へんげんじざい
    if (
        attacker.ability === "へんげんじざい" &&
        !attacker.teraActive &&
        move.type &&
        (
            attacker.types.length !== 1 ||
            attacker.types[0] !== move.type
        )
    ) {
        attacker.types = [move.type];

        await showMessage(
            `${attacker.name} の へんげんじざい！\n${move.type}タイプに なった！`
        );
    }

    
    let totalHits = 0;

    for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;
    if (
        attacker.ability !== 'ノーガード' &&
        defender.ability !== 'ノーガード' &&
        Math.random() * 100 >= getActualAccuracy(attacker, defender, move)
    ) break;

    const hitMove = { ...move, power: 20 * (i + 1) };
    const { damage, effectivenessMessage } = calculateDamage(hitMove, attacker, defender);
    if (i === 0 && effectivenessMessage) await showMessage(effectivenessMessage);

    const result = await applyDamageWithSurvival(attacker, defender, damage, hitMove, defenderUI);

if (!result || result.hit === false) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {
    if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    return false;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.2) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    if (totalHits === 0) await showMessage('しかし こうげきは はずれた！');
    else await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}

    return false;
}
if (move.name === 'みずしゅりけん') {

    let hits;

    if (attacker.ability === 'スキルリンク') {
        hits = 5;
    } else {
        const rand = Math.random();
        if (rand < 0.35) hits = 2;
        else if (rand < 0.70) hits = 3;
        else if (rand < 0.85) hits = 4;
        else hits = 5;
    }
        await showMessage(`${attacker.name} の みずしゅりけん！`);


    // ⭐ へんげんじざい
    if (
        attacker.ability === "へんげんじざい" &&
        !attacker.teraActive &&
        move.type &&
        (
            attacker.types.length !== 1 ||
            attacker.types[0] !== move.type
        )
    ) {
        attacker.types = [move.type];

        await showMessage(
            `${attacker.name} の へんげんじざい！\n${move.type}タイプに なった！`
        );
    }


    let totalHits = 0;

for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;

    const { damage } = calculateDamage(move, attacker, defender);

    const result = await applyDamageWithSurvival(attacker, defender, damage, move, defenderUI);

if (!result) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {
    if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    return false;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.1) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}
    return false;
}
if (move.name === 'めったざし') {
    let hits;

    // スキルリンク
    if (attacker.ability === 'スキルリンク') {
        hits = 10;
    } else {
        const rand = Math.random();
        if (rand < 0.2) hits = 6;
        else if (rand < 0.4) hits = 7;
        else if (rand < 0.6) hits = 8;
        else if (rand < 0.8) hits = 9;
        else hits = 10;
    }

    await showMessage(`${attacker.name} の めったざし！`);

    let totalHits = 0;

for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;

    const { damage } = calculateDamage(move, attacker, defender);

    const result = await applyDamageWithSurvival(attacker, defender, damage, move, defenderUI);

if (!result) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {
    if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    return false;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.2) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}
if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}
attacker.statStages.attack = Math.min(
    6,
    attacker.statStages.attack + 1
);

await showMessage(
    `${attacker.name} の こうげきが あがった！`
);

updateStatDisplay(
    playerPokemon,
    document.getElementById('player-stat-display')
);

updateStatDisplay(
    opponentPokemon,
    document.getElementById('opponent-stat-display')
);

    return false;
}
if (move.name === 'ドラゴンアロー') {
    let hits;

    // スキルリンク
    if (attacker.ability === 'スキルリンク') {
        hits = 2;
    } else {
        const rand = Math.random();
        hits = 2;
    }

    await showMessage(`${attacker.name} の ドラゴンアロー！`);

    let totalHits = 0;

for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;

    const { damage } = calculateDamage(move, attacker, defender);

    const result = await applyDamageWithSurvival(attacker, defender, damage, move, defenderUI);

if (!result) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {
    if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    return false;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.2) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}

    return false;
}
if (move.name === 'タキオンカッター') {
    let hits;

    // スキルリンク
    if (attacker.ability === 'スキルリンク') {
        hits = 2;
    } else {
        const rand = Math.random();
        hits = 2;
    }

    await showMessage(`${attacker.name} の タキオンカッター！`);

    let totalHits = 0;

for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;

    const { damage } = calculateDamage(move, attacker, defender);

    const result = await applyDamageWithSurvival(attacker, defender, damage, move, defenderUI);

if (!result) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {
    if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    return false;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.2) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}

    return false;
}
if (move.name === 'ダブルパンツァー') {
    let hits;

    // スキルリンク
    if (attacker.ability === 'スキルリンク') {
        hits = 2;
    } else {
        const rand = Math.random();
        hits = 2;
    }

    await showMessage(`${attacker.name} の ダブルパンツァー！`);

    let totalHits = 0;

for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;

    const { damage } = calculateDamage(move, attacker, defender);

    const result = await applyDamageWithSurvival(attacker, defender, damage, move, defenderUI);

if (!result) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {
    if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    return false;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;
    
    if (Math.random() < 0.3) {
    defender.isFlinched = true;
}

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.2) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}

    return false;
}
if (move.name === 'すいりゅうれんだ') {

    let hits;

    // スキルリンク
    if (attacker.ability === 'スキルリンク') {
        hits = 3;
    } else {
        const rand = Math.random();
       hits = 3;
    }

    await showMessage(`${attacker.name} の すいりゅうれんだ！`);

    let totalHits = 0;

for (let i = 0; i < hits; i++) {
    if (defender.currentHp <= 0) break;

    const { damage } = calculateDamage(move, attacker, defender);

    const result = await applyDamageWithSurvival(attacker, defender, damage, move, defenderUI);

if (!result) break; // まもる用
totalHits++;
if (attacker.currentHp <= 0) {
    // applyDamageWithSurvival/applyDamage already handles fainting caused by contact effects.
    if (!result.fainted && await checkFainted(attacker, attacker === playerPokemon)) return true;
    return true;
}

if (defender.currentHp <= 0) {
    if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    return false;
}

    defender.lastDamageTaken = damage;
    defender.lastDamageCategory = move.category;

    // 🔥 おうじゃのしるし
    if (
        attacker.item?.name === 'おうじゃのしるし' &&
        move.category !== 'status'
    ) {
        if (Math.random() < 0.2) {
            defender.isFlinched = true;
        }
    }

    const isLastHit = i === hits - 1;
    const delay = isLastHit ? 1 : 1000;
    await new Promise(r => setTimeout(r, delay));
}

    await showMessage(`${totalHits}かい あたった！`);

    const isPlayerDefender = defender === playerPokemon;

if (defender.currentHp <= 0) {
    const isPlayerDefender = defender === playerPokemon;
    if (await checkFainted(defender, isPlayerDefender)) return true;
    return false;
}

    return false;
}

if (attacker.status === 'sleep' && !attacker.isUsingSleepTalk) {

    // まだ眠っているターン
    if (attacker.statusTurns > 1) {

        attacker.statusTurns--;

        // ねごとなら、このまま下の「ねごと」処理へ進む
        if (move.name !== "ねごと") {
            await showMessage(
                `${getShownName(attacker)} は ぐうぐう ねむっている！`
            );
            return false;
        }

    } else {

        // 起きるターン
        attacker.statusTurns = 0;
        attacker.status = null;

        await showMessage(
            `${getShownName(attacker)} は めをさました！`
        );

        updateStatusMarkers();

        // 起きたターンにねごとは使えない
        if (move.name === "ねごと") {
            await showMessage(
                "しかし うまくきまらなかった！"
            );
            return false;
        }
    }
}
        if (attacker.status === 'freeze') {
            if (Math.random() < 0.2) {
                attacker.status = null;
                await showMessage(`${getShownName(attacker)} の こおりが とけた！`);
                updateStatusMarkers();
            } else {
                await showMessage(`${getShownName(attacker)} は こおってしまって うごけない！`);
                return false;
            }
        }

        await showAncientBoostActivationMessage(attacker);
        const moveMessage = `${getShownName(attacker)} の ${move.displayName || move.name}！`;
        const isRemoteAttacker = difficulty === 'online' && onlineRole === 'host' && attacker === opponentPokemon;
        await showMessage(
            isRemoteAttacker ? `あいて の ${moveMessage}` : moveMessage,
            1500,
            false,
            isRemoteAttacker ? moveMessage : null
        );
// ねごと
if (move.name === "ねごと") {

    if (attacker.status !== "sleep") {
        await showMessage(
            "しかし うまくきまらなかった！"
        );
        return false;
    }

    const sleepTalkCandidates = attacker.moves.filter(
        m =>
            m.name !== "ねごと" &&
            m.name !== "わるあがき" &&
            (m.currentPp ?? 0) > 0
    );

    if (sleepTalkCandidates.length === 0) {
        await showMessage(
            "しかし うまくきまらなかった！"
        );
        return false;
    }

    const selectedMove =
        sleepTalkCandidates[
            Math.floor(
                Math.random() * sleepTalkCandidates.length
            )
        ];

    await showMessage(
        `${attacker.name} は ねごとで ${selectedMove.name} を くりだした！`
    );

    attacker.isUsingSleepTalk = true;

    const result = await handleAttack(
        attacker,
        defender,
        selectedMove,
        isFirstAttacker
    );

    attacker.isUsingSleepTalk = false;

    // ここでは絶対に起こさない
    return result;
}
// ねむる
if (move.name === "ねむる") {

    // ねごとで「ねむる」が選ばれた場合は、
    // ねむるの効果を発動させない
    if (attacker.isUsingSleepTalk) {
        await showMessage(
            "しかし うまくきまらなかった！"
        );
        return false;
    }

    // きよめのしお：状態異常にならないので、ねむるは失敗する
    if (attacker.ability === 'きよめのしお') {
        await showMessage('しかし うまくきまらなかった！');
        return false;
    }
    attacker.currentHp = attacker.maxHp;
    attacker.status = "sleep";
    attacker.statusTurns = 3;

    await showMessage(
        `${attacker.name} は ねむって たいりょくを かいふくした！`
    );

    updateHpBars();
    updateStatusMarkers();

    return false;
}
if (move.name === "がむしゃら" || move.name === "ミラーコート") {
    let fixedDamage = 0;
    if (move.name === "がむしゃら") {
        if (defender.types.includes('ゴースト')) {
            await showMessage(`${defender.name} には こうかが ないようだ…`);
            return false;
        }
        fixedDamage = defender.currentHp - attacker.currentHp;
    } else {
        if (defender.types.includes('あく')) {
            await showMessage(`${defender.name} には こうかが ないようだ…`);
            return false;
        }
        if (attacker.lastDamageCategory === 'special' && attacker.lastDamageTaken > 0) {
            fixedDamage = attacker.lastDamageTaken * 2;
        }
    }
    if (fixedDamage <= 0) {
        await showMessage("しかし うまくきまらなかった！");
        return false;
    }
    fixedDamage = Math.min(fixedDamage, defender.currentHp);
    defender.currentHp = Math.max(0, defender.currentHp - fixedDamage);
    updateHpBars();
    await showMessage(`${defender.name} に ${fixedDamage} の ダメージ！`);
    if (defender.currentHp <= 0) {
        if (await checkFainted(defender, defender === playerPokemon, attacker)) return true;
    }
    return false;
}
if (move.name === "メタルバースト") {

    /*
     * 今のターンに受けた最後のダメージを
     * 1.5倍して返す。
     *
     * 多段技の場合は applyDamage() が
     * 最後の1発で lastDamageTaken を上書きするため、
     * 最終ヒット分だけが対象になる。
     */

    if (
        attacker.lastDamageTaken <= 0 ||
        attacker.lastAttacker === null
    ) {
        await showMessage(
            "しかし うまくきまらなかった！"
        );

        return false;
    }

    const metalBurstDamage =
        Math.floor(
            attacker.lastDamageTaken * 1.5
        );

    if (metalBurstDamage <= 0) {
        await showMessage(
            "しかし うまくきまらなかった！"
        );

        return false;
    }

    await showMessage(
        `${attacker.name} の メタルバースト！`
    );

    /*
     * メタルバーストは通常のダメージ計算を使わない。
     * タイプ相性・攻撃力・防御力・STABも無視。
     */
    defender.currentHp = Math.max(
        0,
        defender.currentHp - metalBurstDamage
    );

    updateHpBars();

    await showMessage(
        `${defender.name} に ${metalBurstDamage} の ダメージ！`
    );

    if (defender.currentHp <= 0) {
        if (
            await checkFainted(
                defender,
                defender === playerPokemon,
                attacker
            )
        ) {
            return true;
        }

        return false;
    }

    return false;
}


       if (move.name === "ふいうち") {

    // 相手が交代した
    if (defender.hasSwitchedThisTurn) {
        await showMessage("しかし しっぱいした！");
        return false;
    }

    // 相手が交代した、技を選んでいない、または変化技を選んだ場合は失敗。
    if (
        !defender.selectedMove ||
        defender.selectedMove.category === "status"
    ) {
        await showMessage("しかし しっぱいした！");
        return false;
    }

    // 相手がすでに行動済み
    if (defender.hasMoved) {
        await showMessage("しかし しっぱいした！");
        return false;
    }
}
if (move.name === "じんらい") {

    // 相手が交代した
    if (defender.hasSwitchedThisTurn) {
        await showMessage("しかし しっぱいした！");
        return false;
    }

    // 相手が交代した、技を選んでいない、または変化技を選んだ場合は失敗。
    if (
        !defender.selectedMove ||
        defender.selectedMove.category === "status"
    ) {
        await showMessage("しかし しっぱいした！");
        return false;
    }

    // 相手がすでに行動済み
    if (defender.hasMoved) {
        await showMessage("しかし しっぱいした！");
        return false;
    }
}

       if (
    attacker.ability === "バトルスイッチ" &&
    attacker.name === "ギルガルド" &&
    (
        move.category === "physical" ||
        move.category === "special"
    )
) {
    attacker.baseAttack = 150;
    attacker.baseDefense = 50;
    attacker.baseSpAttack = 150;
    attacker.baseSpDefense = 50;

    Object.assign(attacker, calculateStats(attacker));

    attacker.form = "blade";

    attacker.spriteFront =
        AEGISLASH_FORM.blade.spriteFront;
    attacker.spriteBack =
        AEGISLASH_FORM.blade.spriteBack;

    if (attacker === playerPokemon) {
        setPokemonSprite(player.sprite, attacker, true);
    } else {
        setPokemonSprite(opponent.sprite, attacker, false);
    }

    await showMessage(
        `${attacker.name} は ブレードフォルムに なった！`
    );
}
        
        if (attacker.status === 'paralyze' && Math.random() < 0.125) {
             await showMessage(`${attacker.name} は しびれて うごけない！`);
            return false;
        }
        
        if (
    attacker.ability === "バトルスイッチ" &&
    attacker.name === "ギルガルド" &&
    move.name === "キングシールド"
) {
    attacker.baseAttack = 50;
    attacker.baseDefense = 150;
    attacker.baseSpAttack = 50;
    attacker.baseSpDefense = 150;

    Object.assign(attacker, calculateStats(attacker));

    attacker.form = "shield";

    attacker.spriteFront =
        AEGISLASH_FORM.shield.spriteFront;
    attacker.spriteBack =
        AEGISLASH_FORM.shield.spriteBack;

    if (attacker === playerPokemon) {
        setPokemonSprite(player.sprite, attacker, true);
    } else {
        setPokemonSprite(opponent.sprite, attacker, false);
    }

    await showMessage(
        `${attacker.name} は シールドフォルムに なった！`
    );
}

// ============================================================
// ぜったいれいど
// ============================================================
if (move.name === "じわれ") {

    await showMessage(
        `${attacker.name} の じわれ！`
    );

    // 命中判定
    if (Math.random() * 100 >= move.accuracy) {
        await showMessage(
            `しかし こうげきは はずれた！`
        );
        return false;
    }

    // こおりタイプには無効
    if (defender.types?.includes("ひこう")) {
        await showMessage(
            `しかし ${defender.name} には きかなかった！`
        );
        return false;
    }

    // 一撃でHPを0にする
    defender.currentHp = 0;

    updateHpBars();

    await showMessage(
        `${defender.name} は たおれた！`
    );

    const isPlayerDefender =
        defender === playerPokemon;

return await checkFainted(
    defender,
    isPlayerDefender,
    attacker
);
}

// ============================================================
// ぜったいれいど
// ============================================================
if (move.name === "ぜったいれいど") {

    await showMessage(
        `${attacker.name} の ぜったいれいど！`
    );

    // 命中判定
    if (Math.random() * 100 >= move.accuracy) {
        await showMessage(
            `しかし こうげきは はずれた！`
        );
        return false;
    }

    // こおりタイプには無効
    if (defender.types?.includes("こおり")) {
        await showMessage(
            `しかし ${defender.name} には きかなかった！`
        );
        return false;
    }

    // 一撃でHPを0にする
    defender.currentHp = 0;

    updateHpBars();

    await showMessage(
        `${defender.name} は たおれた！`
    );

    const isPlayerDefender =
        defender === playerPokemon;

return await checkFainted(
    defender,
    isPlayerDefender,
    attacker
);
}

// ============================================================
// ねこだまし・であいがしら：登場して最初の技でないと失敗
// ============================================================
if ((move.name === 'ねこだまし' || move.name === 'であいがしら') && !isFirstMoveSinceEntry) {
    await showMessage(`${attacker.name} の ${move.name}！`);
    await showMessage('しかし うまく きまらなかった！');
    return false;
}

// ============================================================
// ふきとばし：相手を控えのポケモンと強制的に入れかえる
// ============================================================
if (move.name === 'ふきとばし') {
    await showMessage(`${attacker.name} の ふきとばし！`);

    if (defender.isProtected) {
        await showMessage(`${defender.name} は こうげきから みをまもった！`);
        return false;
    }

    const blownIsPlayer = defender === playerPokemon;
    const blownTeam = blownIsPlayer ? playerTeam : opponentTeam;
    const blownActiveIndex = blownIsPlayer ? playerActiveIndex : opponentActiveIndex;
    const blownCandidates = blownTeam
        .map((p, idx) => ({ p, idx }))
        .filter(({ p, idx }) => idx !== blownActiveIndex && p.currentHp > 0);

    if (blownCandidates.length === 0) {
        await showMessage('しかし うまく きまらなかった！');
        return false;
    }

    const blownPick = blownCandidates[Math.floor(Math.random() * blownCandidates.length)];
    await showMessage(`${defender.name} は ふきとばされた！`);
    if (blownIsPlayer) {
        await executeUTurnSwitch(blownPick.idx);
    } else {
        await executeOpponentAISwitch(blownPick.idx);
    }
    return false;
}

if (move.category === 'status') {
    await handleStatusMove(attacker, defender, move);
    return false;
}
       if (defender.isProtected && (defender.isMaxGuard || (!move?.isDynamaxMove && !move?.isZMove))) {

    // ふかしのこぶしなら貫通
    if (ignoresProtectAbility(attacker)) {
    } else {

        // まず「まもっている！」
        await showMessage(
            `${defender.name} は こうげきから みをまもった！`
        );

        // キングシールドならその後に攻撃下降
        if (
            defender.isKingShield &&
            move.isContact
        ) {
            attacker.statStages.attack = Math.max(
                -6,
                attacker.statStages.attack - 2
            );

            updateStatDisplay(
                playerPokemon,
                document.getElementById('player-stat-display')
            );
            updateStatDisplay(
                opponentPokemon,
                document.getElementById('opponent-stat-display')
            );

            await showMessage(
                `${attacker.name} の こうげきが がくっと さがった！`
            );
        }

        return false;
    }
}

        function getActualAccuracy(attacker, defender, move) {
    let acc = move.accuracy;
    if (acc === undefined || acc === null) return 101;

    // けむりだま × げいげきスコープ
    if (
        defender.item?.name === 'けむりだま' &&
        attacker.item?.name === 'げいげきスコープ'
    ) {
        acc = 40;
    }

    // 天候による命中補正：あめ→かみなり・ぼうふうが必中 / はれ→命中50 / ゆき→ふぶきが必中
    const wt = weather?.type;
    if (move.name === 'かみなり' || move.name === 'ぼうふう') {
        if (wt === 'rain') acc = 101;
        else if (wt === 'sun') acc = 50;
    }
    if (move.name === 'ふぶき' && wt === 'snow') acc = 101;

    // はりきり：物理技の命中が0.8倍
    if (attacker.ability === 'はりきり' && move.category === 'physical' && acc <= 100) acc = Math.floor(acc * 0.8);

    return acc;
}

function isMultiHitMove(move) {
    return [
        'つららばり',
        'ロックブラスト',
        'タネマシンガン',
        'スイープビンタ',
        'トリプルアクセル',
        'みずしゅりけん',
        'ネズミざん'
    ].includes(move.name);
}

// 通常の連続技（つららばり・ロックブラスト・タネマシンガン・スイープビンタ）
// 専用分岐がない連続技をここで処理する。
async function handleMultiHit(attacker, defender, move) {
    let hits;
    // トリプルアクセルは特性「スキルリンク」に関係なく最大3回。
    // 通常の2～5回技だけをスキルリンクで5回に固定する。
    if (move.name === 'トリプルアクセル') {
        hits = 3;
    } else if (move.name === 'ネズミざん') {
        // ネズミざんは最大10回。スキルリンクなら必ず10回、それ以外は1回ごとに命中判定。
        hits = 10;
    } else if (attacker.ability === 'スキルリンク') {
        hits = 5;
    } else {
        const roll = Math.random();
        if (roll < 0.35) hits = 2;
        else if (roll < 0.70) hits = 3;
        else if (roll < 0.85) hits = 4;
        else hits = 5;
    }

    await showMessage(`${attacker.name} の ${move.displayName || move.name}！`);
    let landedHits = 0;
    let lastDamage = 0;
    let lastHitReachedPokemon = false;

    for (let i = 0; i < hits; i++) {
        if (defender.currentHp <= 0) break;

        // トリプルアクセルは2発目・3発目の命中判定も個別に行う。
        // 1発目は handleAttack 側ですでに命中判定済み。
        if (
            (move.name === 'トリプルアクセル' || (move.name === 'ネズミざん' && attacker.ability !== 'スキルリンク')) &&
            i > 0 &&
            attacker.ability !== 'ノーガード' &&
            defender.ability !== 'ノーガード' &&
            Math.random() * 100 >= getActualAccuracy(attacker, defender, move)
        ) {
            break;
        }

        // トリプルアクセルの威力は1発目20、2発目40、3発目60。
        const hitMove = move.name === 'トリプルアクセル'
            ? { ...move, power: 20 * (i + 1) }
            : move;
        const { damage, effectivenessMessage } = calculateDamage(hitMove, attacker, defender);
        if (i === 0 && effectivenessMessage) await showMessage(effectivenessMessage);

        const hitSubstitute = defender.hasSubstitute && !move.isSound;
        const hpBeforeHit = defender.currentHp;
        let actualDamage = damage;
        let survivalMessage = '';

        // 多段技でも、きあいのタスキ・がんじょう等の「一撃で倒されない」効果を
        // 1発ごとに判定する。タスキ等でHP1になった後の次の hit は通常どおり処理する。
        if (!hitSubstitute && hpBeforeHit > 0 && damage >= hpBeforeHit) {
            const ignoreSash = attacker.item?.name === 'げいげきスコープ';
            if (
                defender.item?.name === 'きあいのタスキ' &&
                !defender.item.used &&
                hpBeforeHit === defender.maxHp &&
                !ignoreSash
            ) {
                actualDamage = hpBeforeHit - 1;
                defender.item.used = true;
                survivalMessage = `${defender.name} は きあいのタスキで もちこたえた！`;
            } else if (
                defender.ability === 'がんじょう' &&
                hpBeforeHit === defender.maxHp
            ) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name} は がんじょうで もちこたえた！`;
            } else if (
                defender.ability === 'きずなへんげ' &&
                hpBeforeHit === defender.maxHp
            ) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name} は きずなのちからで もちこたえた！`;
            } else if (
                defender.ability === 'かれないはな' &&
                hpBeforeHit === defender.maxHp
            ) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name} は まだかれない！`;
            } else if (
                defender.ability === 'トレーニング' &&
                hpBeforeHit === defender.maxHp
            ) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name}モードです`;
            } else if (
                defender.item?.name === 'きあいのハチマキ' &&
                Math.random() < 0.1
            ) {
                actualDamage = hpBeforeHit - 1;
                survivalMessage = `${defender.name} は きあいのハチマキで もちこたえた！`;
            }
        }

        const result = await applyDamage(attacker, defender, actualDamage, hitMove, defenderUI);
        if (!result || result.hit === false) break;
        if (survivalMessage) {
            await showMessage(survivalMessage);
            updateHpBars();
        }

        // 接触ダメージ・接触時の状態異常は applyDamage() 側で処理済み。
        // ここではヒット数と追加効果の進行だけを管理する。
        landedHits++;
        lastDamage = actualDamage;
        lastHitReachedPokemon = !hitSubstitute;
        defender.lastDamageTaken = actualDamage;
        defender.lastDamageCategory = move.category;

        // おうじゃのしるしは連続技の各ヒットごとに判定する。
        // 技自体にひるみ効果がある場合は、持ち物による追加判定を行わない。
        const hasFlinchEffect = (Array.isArray(move.secondary) ? move.secondary : (move.secondary ? [move.secondary] : []))
            .some(effect => effect?.effect === 'flinch');
        if (
            attacker.item?.name === 'おうじゃのしるし' &&
            move.category !== 'status' &&
            defender.currentHp > 0 &&
            !hasFlinchEffect &&
            !defender.isFlinched &&
            Math.random() < 0.33
        ) {
            defender.isFlinched = true;
        }

        if (attacker.currentHp <= 0) {
            // applyDamage() はゴツゴツメット等で攻撃側が倒れた場合、
            // すでに checkFainted() を呼び出している。
            // ここで再度呼ぶと、交代・オンライン同期などの瀕死処理が
            // 二重に進む可能性があるため、result.fainted を確認する。
            if (!result.fainted) {
                await checkFainted(attacker, attacker === playerPokemon);
            }
            return true;
        }
        if (defender.currentHp <= 0) {
            const gameOver = await checkFainted(defender, defender === playerPokemon, attacker);
            if (gameOver) return true;
            return false;
        }
    }

    if (landedHits > 0) {
        await showMessage(`${landedHits}かい あたった！`);
        // 追加効果は技全体で1回だけ判定し、みがわりに当たっただけなら発動させない。
        if (lastHitReachedPokemon && defender.currentHp > 0) {
            // handleMultiHit() には isFirstAttacker 引数がないため、
            // 実際の攻撃側から判定する（未定義変数による連続技後の例外を防ぐ）。
            await handlePostAttackEffects(
                attacker,
                defender,
                move,
                attacker === playerPokemon,
                lastDamage
            );
        }

    }

    await applyEmergencyExit(defender, hpBeforeDamage);
    return false;
}

if (
    (
        attacker.ability === "へんげんじざい" ||
        attacker.ability === "リベロ"
    ) &&
    !attacker.teraActive &&
    move.type &&
    (
        attacker.types.length !== 1 ||
        attacker.types[0] !== move.type
    )
) {
    attacker.types = [move.type];

    const abilityName =
        attacker.ability === "リベロ"
            ? "リベロ"
            : "へんげんじざい";

    await showMessage(
        `${attacker.name} の ${abilityName}！\n${move.type}タイプに なった！`
    );
}

const acc = getActualAccuracy(attacker, defender, move);
let isHit = acc > 100 || Math.random() * 100 < acc;

if (attacker.ability === 'ノーガード' || defender.ability === 'ノーガード') {
    isHit = true;
}

if (!isHit) {
    await showMessage(`しかし こうげきは はずれた！`);
    return false;
}

if (isMultiHitMove(move)) {
    return await handleMultiHit(attacker, defender, move);
}


        const { damage, effectivenessMessage, healing } = calculateDamage(move, attacker, defender);
        let finalDamage = damage;
        // 通常のまもるはZワザ・ダイマックスわざを1/4に軽減。ダイウォールはhandleAttack側で完全に防ぐ。
        if (defender.isProtected && !defender.isMaxGuard && (move?.isZMove || move?.isDynamaxMove)) {
            finalDamage = Math.max(1, Math.floor(finalDamage / 4));
        }
        
        if(effectivenessMessage === 'きゅうしょにあたった！') await showMessage(effectivenessMessage);

        if (healing > 0 && attacker.currentHp < attacker.maxHp) {
    attacker.currentHp = Math.min(
        attacker.maxHp,
        attacker.currentHp + healing
    );

    await showMessage(
        `${attacker.name} は たいりょくを かいふくした！`
    );
}

if (defender.hasSubstitute && !move.isSound) {
            if (effectivenessMessage && effectivenessMessage !== 'きゅうしょにあたった！') await showMessage(effectivenessMessage);
            defender.substituteHp -= finalDamage;
            await showMessage(`${defender.name} の みがわりが こうげきを うけた！`);
            if (defender.substituteHp <= 0) {
                defender.hasSubstitute = false;
                defender.substituteHp = 0;
                updateSubstituteMarkers();
                await showMessage(`${defender.name} の みがわりは こわれた！`);
            }
            if (move?.isDynamaxMove && finalDamage > 0) await applyDynamaxMoveEffect(attacker, defender, move);
        } else {
            if (effectivenessMessage && effectivenessMessage !== 'きゅうしょにあたった！') await showMessage(effectivenessMessage);
            defender.lastDamageCategory = move.category;
            const hitCount =
(
    (
        attacker.ability === "おやこあい" ||
        attacker.ability === "ふたつのたましい"
    ) &&
    move.category !== "status"
)
? 2
: 1;

for(let hit = 0; hit < hitCount; hit++){

    let currentDamage =
        hit === 0
        ? finalDamage
        : Math.max(1, Math.floor(finalDamage * 0.5));

    if(hit === 1){
        await showMessage(
            `${attacker.name} の ${
                attacker.ability === "おやこあい"
                    ? "おやこあい"
                    : "ふたつのたましい"
            }！`
        );
    }
    
    const hpBeforeHit = defender.currentHp;

    // きあいのタスキ・がんじょう等：HPを0にしてからHP1に戻すのではなく、
    // 先にダメージを「HP-1」に抑えてHP1で止める。
    let preSurvivalMessage = '';
    if (hpBeforeHit > 0 && currentDamage >= hpBeforeHit) {
        const ignoreSashPre = attacker.item?.name === 'げいげきスコープ';
        const atFull = hpBeforeHit === defender.maxHp;
        if (defender.item?.name === 'きあいのタスキ' && !defender.item.used && atFull && !ignoreSashPre) {
            currentDamage = hpBeforeHit - 1;
            defender.item.used = true;
            preSurvivalMessage = `${defender.name} は きあいのタスキで もちこたえた！`;
        } else if (defender.ability === 'がんじょう' && atFull) {
            currentDamage = hpBeforeHit - 1;
            preSurvivalMessage = `${defender.name} は がんじょうで もちこたえた！`;
        } else if (defender.ability === 'きずなへんげ' && atFull) {
            currentDamage = hpBeforeHit - 1;
            preSurvivalMessage = `${defender.name} は きずなのちからで もちこたえた！`;
        } else if (defender.ability === 'かれないはな' && atFull) {
            currentDamage = hpBeforeHit - 1;
            preSurvivalMessage = `${defender.name} は まだかれない！`;
        } else if (defender.ability === 'トレーニング' && atFull) {
            currentDamage = hpBeforeHit - 1;
            preSurvivalMessage = `${defender.name}モードです`;
        } else if (defender.item?.name === 'きあいのハチマキ' && Math.random() < 0.1) {
            currentDamage = hpBeforeHit - 1;
            preSurvivalMessage = `${defender.name} は きあいのハチマキで もちこたえた！`;
        }
    }

    defender.currentHp = Math.max(
        0,
        defender.currentHp - currentDamage
    );
    defender.lastAttacker = attacker;

    // ダメージ後のHP表示・被弾シェイク・振動を先に実行し、その後ではたきおとすのメッセージを出す。
    if (currentDamage > 0) {
        updateHpBars();
        shakeSprite(defenderUI.sprite, currentDamage);
        vibrateOnHit();
        onlineSendShake(defenderUI === player);
    }
    if (preSurvivalMessage) {
        await showMessage(preSurvivalMessage);
        updateHpBars();
    }
    if (!move?.isDynamaxMove && currentDamage > 0) {
        await applyKnockOffEffect(attacker, defender, move, currentDamage, false);
    }

    // 接触技：ゴツゴツメット・さめはだ・てつのトゲ・せいでんき等
    if (currentDamage > 0 && move.isContact) {
        await applyContactEffects(attacker, defender, move);

        if (attacker.currentHp <= 0) {
            // 接触効果で攻撃側が倒れた。相打ちなら倒された側(defender)の処理を先に行う。
            if (defender.currentHp <= 0) {
                if (await checkFainted(defender, defender === playerPokemon, attacker)) {
                    return true;
                }
            }
            await checkFainted(attacker, attacker === playerPokemon);
            return true;
        }
    }
    if (
    currentDamage > 0 &&
    defender.ability === "イリュージョン" &&
    !defender.diszoroaBroken
) {
    defender.diszoroaBroken = true;

    defender.disguiseData = null;

    if (defender === playerPokemon) {
        updateBattleNameLabel(defender, player.nameEl, defender.name);
        setPokemonSprite(player.sprite, defender, true);
        updatePokemonFloatVisual(defender, player.sprite);
    } else {
        updateBattleNameLabel(defender, opponent.nameEl, defender.name);
        setPokemonSprite(opponent.sprite, defender, false);
        updatePokemonFloatVisual(defender, opponent.sprite);
    }

    await showMessage(
        `${defender.name} の イリュージョンが とけた！`
    );
}

    if (defender.currentHp <= 0) {

    const ignoreSash =
        attacker.item?.name === 'げいげきスコープ';

    if (
        defender.item &&
        defender.item.name === 'きあいのタスキ' &&
        !defender.item.used &&
        hpBeforeHit === defender.maxHp &&
        !ignoreSash
    ) {
        defender.item.used = true;
        defender.currentHp = 1;
        await showMessage(
            `${defender.name} は きあいのタスキで もちこたえた！`
        );
        updateHpBars();

        } else if (
    defender.item &&
    defender.item.name === 'きあいのハチマキ' &&
    Math.random() < 0.1
) {
    defender.currentHp = 1;
    await showMessage(
        `${defender.name} は きあいのハチマキで もちこたえた！`
    );
    updateHpBars();
} else if (defender.ability === 'きずなへんげ' && hpBeforeHit === defender.maxHp) {
                defender.currentHp = 1;
                await showMessage(`${defender.name} は きずなのちからで もちこたえた！`);
                updateHpBars();   
             } else if (defender.ability === 'かれないはな' && hpBeforeHit === defender.maxHp) {
                defender.currentHp = 1;
                await showMessage(`${defender.name} は まだかれない！`);
                updateHpBars();   
             } else if (defender.ability === 'トレーニング' && hpBeforeHit === defender.maxHp) {
                defender.currentHp = 1;
                await showMessage(`${defender.name}モードです`);
                updateHpBars(); 
    } else if (
        defender.ability === 'がんじょう' &&
        hpBeforeHit === defender.maxHp
    ) {
        defender.currentHp = 1;
        await showMessage(
            `${defender.name} は がんじょうで もちこたえた！`
        );
        updateHpBars();

    } else {

    updateHpBars();

    // 相手を倒した場合も、ダイマックスわざの効果（天候・フィールド・味方の能力上昇）は発動する。
    if (move?.isDynamaxMove) await applyDynamaxMoveEffect(attacker, defender, move);

    // 相手を倒してこのループを抜ける場合、下の通常反動処理に到達しないため、
    // ここで反動技の反動を適用する。
    const recoilMovesOnFaint = [
        "フレアドライブ", "ワイルドボルト", "ブレイブバード",
        "もろはのずつき", "すてみタックル", "ボルテッカー", "ウェーブタックル", "ウッドハンマー"
    ];
    if (recoilMovesOnFaint.includes(move.name) && attacker.ability !== "マジックガード") {
        // 相手が使った場合は、実際に減ったHP(実数値)の1/3
        const recoilBaseOnFaint = attacker === opponentPokemon
            ? Math.max(0, hpBeforeHit - defender.currentHp)
            : currentDamage;
        const recoilDamageOnFaint = Math.floor(recoilBaseOnFaint / (move.name === "もろはのずつき" ? 2 : 3));
        if (recoilDamageOnFaint > 0) {
            await showMessage(`${attacker.name} は はんどうで ダメージを うけた！`);
            attacker.currentHp = Math.max(0, attacker.currentHp - recoilDamageOnFaint);
            updateHpBars();
            if (await checkAndUseItem(attacker)) {
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
            if (attacker.currentHp <= 0) {
                // 相打ち：倒された側(defender)の瀕死処理を先に行う。
                // これを飛ばすとゲームが進行しなくなる。
                if (defender.currentHp <= 0) {
                    if (await checkFainted(defender, defender === playerPokemon, attacker)) {
                        return true;
                    }
                }
                await checkFainted(attacker, attacker === playerPokemon);
                return true;
            }
        }
    }

    break;
}
}

    // せいぎのこころ：あくタイプの技を受けると こうげきが上がる
    if (
        defender.ability === 'せいぎのこころ' &&
        currentDamage > 0 &&
        defender.currentHp > 0 &&
        (Array.isArray(move.type) ? move.type : [move.type]).includes('あく') &&
        defender.statStages.attack < 6
    ) {
        defender.statStages.attack = Math.min(6, defender.statStages.attack + 1);
        updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
        updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
        await showMessage(`${defender.name} の せいぎのこころ！`);
        await showMessage(`${defender.name} の こうげきが あがった！`);
    }

    defender.lastDamageTaken = currentDamage;
    defender.lastDamageCategory = move.category;

    // アイススピナー：当たるとフィールドを解除する。
    if (move.name === "アイススピナー" && currentDamage > 0 && field.type !== 'none') {
        field.type = 'none';
        field.turns = 0;
        updateFieldIndicator();
        await showMessage('あしもとは もとに もどった！');
    }

    updateHpBars();

    // ========================================================
// 反動技：相手に与えたダメージの1/3を自分が受ける
// 相手を倒した場合も必ず反動を受ける
// ========================================================
const recoilMoves = [
    "フレアドライブ",
    "ワイルドボルト",
    "ブレイブバード",
    "もろはのずつき",
    "すてみタックル",
    "ボルテッカー",
    "ウェーブタックル",
    "ウッドハンマー"
];

if (
    recoilMoves.includes(move.name) &&
    attacker.ability !== "マジックガード"
) {
    // 相手が使った場合は、実際に減ったHP(実数値)の1/3
    const recoilBase = attacker === opponentPokemon
        ? Math.max(0, hpBeforeHit - defender.currentHp)
        : currentDamage;
    const recoilDamage = Math.floor(recoilBase / (move.name === "もろはのずつき" ? 2 : 3));

    if (recoilDamage > 0) {
        await showMessage(
            `${attacker.name} は はんどうで ダメージを うけた！`
        );

        attacker.currentHp = Math.max(
            0,
            attacker.currentHp - recoilDamage
        );

        updateHpBars();

        if (await checkAndUseItem(attacker)) {
            await new Promise(
                resolve => setTimeout(resolve, 1000)
            );
        }

        if (
            attacker.currentHp <= 0 &&
            await checkFainted(
                attacker,
                attacker === playerPokemon
            )
        ) {
            return true;
        }
    }
}

await handlePostAttackEffects(
    attacker,
    defender,
    move,
    isFirstAttacker,
    currentDamage
);

if(defender.currentHp <= 0){
    break;
}

    if(hit === 0 && hitCount === 2){
        await new Promise(resolve =>
            setTimeout(resolve, 300)
        );
    }
}
            // おうじゃのしるし
const hasFlinchEffect = (Array.isArray(move.secondary) ? move.secondary : (move.secondary ? [move.secondary] : [])).some(effect => effect?.effect === 'flinch');

if (
    finalDamage > 0 &&
    attacker.item?.name === 'おうじゃのしるし' &&
    move.category !== 'status' &&
    defender.currentHp > 0 &&
    !hasFlinchEffect
) {
    if (Math.random() < 0.33) {
        defender.isFlinched = true;
    }
}
        }

        // ========================================================
// 技を使ったことによる自分の能力変化
// みがわりに当たった場合でも発動する
// ========================================================
if (finalDamage > 0 && move.self && move.self.stats) {
    let messages = [];

    move.self.stats.forEach(s => {
        const selfStageDelta = attacker.ability === 'あまのじゃく' ? -s.stage : s.stage;
        attacker.statStages[s.stat] = Math.max(
            -6,
            Math.min(6, attacker.statStages[s.stat] + selfStageDelta)
        );

        const statName = {
            attack: 'こうげき',
            defense: 'ぼうぎょ',
            spAttack: 'とくこう',
            spDefense: 'とくぼう',
            speed: 'すばやさ'
        }[s.stat];

        messages.push(statName);
    });

    updateStatDisplay(
        playerPokemon,
        document.getElementById('player-stat-display')
    );

    updateStatDisplay(
        opponentPokemon,
        document.getElementById('opponent-stat-display')
    );

    await showMessage(
        `${attacker.name} の ${messages.join(' と ')}が さがった！`
    );
}

        updateHpBars();
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        if (defender.currentHp <= 0) {
            // ========================================================
            // 瀕死処理
            // ========================================================
            // 交代技で相手を倒した場合でも、
            // 「相手の後続を出す」→「交代技を使った側が交代する」
            // という順番にする。
            const isPlayerDefender = defender === playerPokemon;

            const gameOver =
                await checkFainted(
                    defender,
                    isPlayerDefender,
                    attacker
                );

            if (gameOver) {
                return true;
            }

            // ========================================================
            // 交代技でKOした場合
            // ========================================================
            const isPivotMove =
                move.name === "とんぼがえり" ||
                move.name === "ボルトチェンジ" ||
                move.name === "クイックターン";

            if (
                isPivotMove &&
                attacker.currentHp > 0
            ) {

                // ----------------------------------------------------
                // プレイヤー側
                // ----------------------------------------------------
                if (attacker === playerPokemon) {

                    const canSwitch =
                        playerTeam.some(
                            (pokemon, index) =>
                                index !== playerActiveIndex &&
                                pokemon.currentHp > 0
                        );

                    if (canSwitch) {
                        await showMessage(
                            `${attacker.name} は お前の元へ 戻っていく！`
                        );

                        uTurnSwitched = true;

                        await showUTurnSwitchSelection();
                    }

                // ----------------------------------------------------
                // COM側
                // ----------------------------------------------------
                } else if (attacker === opponentPokemon) {

                    const canSwitch =
                        opponentTeam.some(
                            (pokemon, index) =>
                                index !== opponentActiveIndex &&
                                pokemon.currentHp > 0
                        );

                    if (canSwitch) {
                        await showMessage(
                            `あいて の ${attacker.name} は 戻っていく！`
                        );

                        const nextIndex =
                            await onlinePickOpponentPivotIndex();

                        if (nextIndex !== -1) {
                            uTurnSwitched = true;

                            await executeOpponentAISwitch(
                                nextIndex
                            );
                        }
                    }
                }
            }

            return false;
        }
        
        const berryHealed = await checkAndUseItem(defender);
        if(berryHealed) await new Promise(resolve => setTimeout(resolve, 1000));
        // ききかいひ：HPが半分以下になったら手持ちに戻る
        await applyEmergencyExit(defender, hpBeforeDamage);
        
       // げきりんが無効化された場合（フェアリータイプなど）は、
       // あばれる状態を開始しない。ダメージが0なのに連続使用状態へ入ると、
       // 次ターンの技選択・ターン進行が噛み合わず停止することがある。
       if (
           move.name === 'げきりん' &&
           !attacker.isRampaging &&
           finalDamage > 0
       ) {
           attacker.isRampaging = true;
           attacker.rampageTurns = Math.floor(Math.random() * 2) + 1;
       }

// ========================================================
// とんぼがえり・ボルトチェンジ・クイックターン
// 攻撃後、自分のポケモンを交代する
// ========================================================

// プレイヤー側
if (
    (
        move.name === "とんぼがえり" ||
        move.name === "ボルトチェンジ" ||
        move.name === "クイックターン"
    ) &&
    attacker === playerPokemon &&
    playerTeam.some(
        (pokemon, index) =>
            index !== playerActiveIndex &&
            pokemon.currentHp > 0
    )
) {
    await showMessage(
        `${attacker.name} は お前の元へ 戻っていく！`
    );

    uTurnSwitched = true;

    await showUTurnSwitchSelection();
}


// COM側
if (
    (
        move.name === "とんぼがえり" ||
        move.name === "ボルトチェンジ" ||
        move.name === "クイックターン"
    ) &&
    attacker === opponentPokemon &&
    opponentTeam.some(
        (pokemon, index) =>
            index !== opponentActiveIndex &&
            pokemon.currentHp > 0
    )
) {
    await showMessage(
        `あいて の ${attacker.name} は 戻っていく！`
    );

    const nextIndex = await onlinePickOpponentPivotIndex();

    if (nextIndex !== -1) {
        uTurnSwitched = true;
        await executeOpponentAISwitch(nextIndex);
    }
}

attacker.hasMoved = true;
    }
    
    // 接触技を受けたときの効果（ゴツゴツメット・さめはだ・てつのトゲ・せいでんき等）。
    // applyDamage と、HPを直接減らす通常の1発技の経路の両方から呼ぶ。
    async function applyContactEffects(attacker, defender, move) {
    if (move.isContact) {
        // ゴツゴツメット：マジックガードなら間接ダメージを受けない。
        if (
            defender.item?.name === 'ゴツゴツメット' &&
            attacker.ability !== 'マジックガード'
        ) {
            const helmetDamage = Math.max(1, Math.floor(attacker.maxHp / 8));
            attacker.currentHp = Math.max(0, attacker.currentHp - helmetDamage);
            await showMessage(`${defender.name} の ゴツゴツメット！`);
            updateHpBars();
            if (attacker.currentHp > 0 && await checkAndUseItem(attacker)) {
                updateHpBars();
            }
        }

        // さめはだ・てつのトゲも、接触した各ヒットで判定する。
        if (
            attacker.currentHp > 0 &&
            attacker.ability !== 'マジックガード' &&
            (defender.ability === 'さめはだ' || defender.ability === 'てつのトゲ')
        ) {
            const recoil = Math.max(1, Math.floor(attacker.maxHp / 8));
            attacker.currentHp = Math.max(0, attacker.currentHp - recoil);
            await showMessage(`${defender.name} の ${defender.ability}！ ${attacker.name} は ダメージを うけた！`);
            updateHpBars();
            if (attacker.currentHp > 0 && await checkAndUseItem(attacker)) {
                updateHpBars();
            }
        }

        // せいでんき・ほのおのからだ・どくのからだ。
        if (attacker.currentHp > 0 && attacker.status == null) {
            const contactStatus = {
                'せいでんき': 'paralyze',
                'ほのおのからだ': 'burn',
                'どくのからだ': 'toxic'
            }[defender.ability];
            if (contactStatus && canInflictSecondaryStatus(attacker, contactStatus) && Math.random() < 0.3) {
                attacker.status = contactStatus;
                const statusLabel = { paralyze: 'まひ', burn: 'やけど', toxic: 'もうどく' }[contactStatus];
                await showMessage(`${defender.name} の ${defender.ability}！`);
                await showMessage(`${attacker.name} は ${statusLabel}になった！`);
                updateStatusMarkers();
            }
        }
    }
    }

    async function applyDamage(attacker, defender, damage, move, defenderUI) {

    // まもる：ダイマックスわざは完全には防がず、外側の処理で1/4ダメージにする。
    if (defender.isProtected && (defender.isMaxGuard || (!move?.isDynamaxMove && !move?.isZMove))) {

    // ふかしのこぶしなら貫通
    if (!ignoresProtectAbility(attacker)) {

        if (
            defender.isKingShield &&
            move.isContact
        ) {
            attacker.statStages.attack = Math.max(
                -6,
                attacker.statStages.attack - 2
            );

            updateStatDisplay(
                playerPokemon,
                document.getElementById('player-stat-display')
            );
            updateStatDisplay(
                opponentPokemon,
                document.getElementById('opponent-stat-display')
            );

            await showMessage(
                `${attacker.name} の こうげきが がくっと さがった！`
            );
        }

        await showMessage(
            `${defender.name} は こうげきから みをまもった！`
        );

        return { hit: false };
    }
}

    // みがわり
    if (defender.hasSubstitute && !move.isSound) {
        defender.substituteHp -= damage;
        await showMessage(`${defender.name} の みがわりが こうげきを うけた！`);

        if (defender.substituteHp <= 0) {
            defender.hasSubstitute = false;
            defender.substituteHp = 0;
            updateSubstituteMarkers();
            await showMessage(`${defender.name} の みがわりは こわれた！`);
        }

        if (move?.isDynamaxMove && damage > 0) await applyDynamaxMoveEffect(attacker, defender, move);
        return { hit: true };
    }

// 本体ダメージ
const hpBeforeDamage = defender.currentHp;
defender.currentHp = Math.max(0, defender.currentHp - damage);
defender.lastDamageTaken = damage;
defender.lastDamageCategory = move.category;
defender.lastAttacker = attacker;

// きあいのタスキ：通常技だけでなくダイマックスわざでも、満タンからの致死ダメージを受けたら判定する。
// ダイマックス中は最大HPも増えているため、その時点の currentHp / maxHp で満タンを判定する。
const sashItem = defender.item;
const sashItemName = typeof sashItem === 'string' ? sashItem : sashItem?.name;
const ignoreSash = attacker.item?.name === 'げいげきスコープ';
if (
    defender.currentHp <= 0 &&
    damage > 0 &&
    sashItemName === 'きあいのタスキ' &&
    !(typeof sashItem === 'object' && sashItem.used) &&
    hpBeforeDamage === defender.maxHp &&
    !ignoreSash
) {
    if (typeof sashItem === 'object') sashItem.used = true;
    defender.currentHp = 1;
    await showMessage(`${defender.name} は きあいのタスキで もちこたえた！`);
    updateHpBars();
}

// 実際に相手本体へダメージを与えたこの場所で処理する。
// まもる・みがわりは上で return するため、持ち物は落ちない。
if (!move?.isDynamaxMove) {
    await applyKnockOffEffect(attacker, defender, move, damage, false);
}

    // 被弾した側を毎回振動させる。
    // 自分が攻撃を受けた場合も、相手が攻撃を受けた場合も同じ処理を通る。
    // 連続技では applyDamage が1発ごとに呼ばれるため、1発ずつ振動する。
    shakeSprite(defenderUI.sprite, damage);
    vibrateOnHit();
    onlineSendShake(defenderUI === player);
    await new Promise(resolve => setTimeout(resolve, 500));

    updateHpBars();

    // ダイマックスわざの追加効果は、実際に命中したダメージ処理から必ず発動させる。
    // _maxEffectApplied により連続技や複数のダメージ経路で二重発動しない。
    if (move?.isDynamaxMove && damage > 0) await applyDynamaxMoveEffect(attacker, defender, move);

    // 接触技の追加効果は、連続技の各ヒットでも一度ずつ処理する。
    // みがわりに当たった場合は上の分岐で戻るため、ここには到達しない。
    await applyContactEffects(attacker, defender, move);

    // 接触効果で攻撃側が倒れた場合も、瀕死処理は一度だけ行う。
    if (attacker.currentHp <= 0) {
        await checkFainted(attacker, attacker === playerPokemon);
        return { hit: true, fainted: true };
    }

    // 防御側の瀕死処理は呼び出し元に任せる。
    if (defender.currentHp <= 0) {
        return { hit: true, fainted: true };
    }

    return { hit: true, fainted: false };
}

    // 追加効果による状態異常の共通判定。トライアタックなどの
    // ランダム状態異常と通常の secondary.status で判定を統一する。
    function canInflictSecondaryStatus(target, status) {
        if (!target || target.status != null || !status) return false;

        const types = Array.isArray(target.types) ? target.types : [];
        const ability = target.ability;

        if (status === 'burn' && (types.includes('ほのお') || ability === 'みずのベール' || ability === 'もらいび')) return false;
        if (status === 'freeze' && (types.includes('こおり') || ability === 'マグマのよろい')) return false;
        if (status === 'paralyze' && (types.includes('でんき') || ability === 'じゅうなん')) return false;
        if ((status === 'poison' || status === 'toxic') &&
            (types.includes('どく') || types.includes('はがね') || ability === 'めんえき')) return false;
        if (status === 'sleep' && (ability === 'ふみん' || ability === 'やるき')) return false;
        if (ability === 'おうごんのからだ' || ability === 'きよめのしお') return false;
        // エレキフィールド：地面にいるポケモンは眠らない。
        if (status === 'sleep' && field?.type === 'electric' && isPokemonGrounded(target)) return false;
        // ミストフィールド：地面にいるポケモンは状態異常にならない。
        if (field?.type === 'misty' && isPokemonGrounded(target)) return false;

        return true;
    }

    async function handlePostAttackEffects(attacker, defender, move, isFirstAttacker, finalDamage) {
        const isPlayerAttacking = attacker === playerPokemon;

        // 効果なし・無効化などでダメージが発生していない場合、追加効果は発動しない。
        if (finalDamage <= 0) return;

        if (move.name === 'うたかたのアリア' && defender.currentHp > 0 && defender.status === 'burn' && !defender.hasSubstitute) {
            defender.status = null;
            await showMessage(`${defender.name} の やけどが なおった！`);
            updateStatusMarkers();
        }
        if (move.name === 'しおづけ' && defender.currentHp > 0 && !defender.saltCured) {
            defender.saltCured = true;
            await showMessage(`${defender.name} は しおづけに なった！`);
        }
        if (move.name === 'ひけん・ちえなみ') {
            const toPlayer = defender === playerPokemon;
            const cur = toPlayer ? playerSpikes : opponentSpikes;
            if (cur < 3) {
                if (toPlayer) playerSpikes++; else opponentSpikes++;
                await showMessage(toPlayer ? 'じぶんの あしもとに まきびしが ちらばった！' : 'あいての あしもとに まきびしが ちらばった！');
            }
        }
        await applyOnHitAbilities(attacker, defender, move);

        // ダイマックスわざの追加効果。
        // 通常の攻撃経路は applyDamage() を通らないため、ここでも発動させる。
        // applyDynamaxMoveEffect 側の _maxEffectApplied により二重発動はしない。
        if (move?.isDynamaxMove) await applyDynamaxMoveEffect(attacker, defender, move);
        
        // ちからずく：追加効果は発動しない（そのぶん威力が上がる）
        if (move.secondary && attacker.ability !== 'ちからずく') {

    const effects = Array.isArray(move.secondary)
        ? move.secondary
        : [move.secondary];

    for (const effect of effects) {
        // 相手のみがわりは相手を対象にする追加効果だけを防ぐ。
        // 自分自身にかかる追加効果（例：攻撃後の素早さ上昇）は止めない。
        if (!effect.self && defender.hasSubstitute) continue;
        // おんみつマント：相手の技の追加効果（自分にかかるものは除く）を受けない
        if (!effect.self && defender.item?.name === 'おんみつマント') continue;

        let chance = effect.chance;
        if (attacker.ability === 'てんのめぐみ') chance *= 2;

        if (Math.random() * 100 < chance) {

            const target =
                effect.self ? attacker : defender;

            switch(effect.effect) {

                case 'flinch':
                    if (isFirstAttacker) {
                        target.isFlinched = true;
                    }
                    break;

                case 'stat':
                    if (
                        (target.ability !== 'クリアボディ' && !isFlowerVeilProtected(target)) ||
                        effect.stage > 0 ||
                        effect.self
                    ) {
                        const stageDelta = target.ability === 'あまのじゃく' ? -effect.stage : effect.stage;
                        const previousStage = target.statStages[effect.stat] || 0;
                        const nextStage = Math.max(
                            -6,
                            Math.min(6, previousStage + stageDelta)
                        );

                        // 能力ランクが上限・下限に達している場合、変化したと誤表示しない。
                        if (nextStage === previousStage) break;
                        target.statStages[effect.stat] = nextStage;

                        const statName = {
                            attack:'こうげき',
                            defense:'ぼうぎょ',
                            spAttack:'とくこう',
                            spDefense:'とくぼう',
                            speed:'すばやさ'
                        }[effect.stat];

                        const verb =
                            stageDelta < 0
                                ? 'さがった'
                                : 'あがった';

                        await showMessage(
                            `${target.name} の ${statName} が ${verb}！`
                        );

                        if (
    effect.stage < 0 &&
    target.item?.name === "しろいハーブ"
) {
    for (const stat in target.statStages) {
        if (target.statStages[stat] < 0) {
            target.statStages[stat] = 0;
        }
    }

    await showMessage(
        `${target.name} の しろいハーブ！`
    );

    await showMessage(
        `${target.name} の のうりょくが もとにもどった！`
    );

    target.item = null;
}

                        updateStatDisplay(
                            playerPokemon,
                            document.getElementById('player-stat-display')
                        );
                        updateStatDisplay(
                            opponentPokemon,
                            document.getElementById('opponent-stat-display')
                        );
                    }
                    break;

                case 'triAttack':

                    {
                        const statuses = ['burn', 'paralyze', 'freeze'];
                        const status = statuses[Math.floor(Math.random() * statuses.length)];

                        if (canInflictSecondaryStatus(target, status)) {
                            target.status = status;
                            const statusName = { burn:'やけど', paralyze:'まひ', freeze:'こおり' }[status];
                            await showMessage(`${target.name} は ${statusName} になった！`);
                            updateStatusMarkers();
                        }
                    }
                    break;

                case 'direClaw':
                    {
                        const statuses = ['poison', 'paralyze', 'sleep'];
                        const status = statuses[Math.floor(Math.random() * statuses.length)];
                        if (canInflictSecondaryStatus(target, status)) {
                            target.status = status;
                            if (status === 'sleep') target.statusTurns = Math.floor(Math.random() * 3) + 2;
                            const statusName = { poison:'どく', paralyze:'まひ', sleep:'ねむり' }[status];
                            await showMessage(`${target.name} は ${statusName} になった！`);
                            updateStatusMarkers();
                        }
                    }
                    break;

                case 'tetraAttack':

                    {
                        const statuses = ['toxic', 'paralyze', 'freeze', 'sleep'];
                        const status = statuses[Math.floor(Math.random() * statuses.length)];

                        if (canInflictSecondaryStatus(target, status)) {
                            target.status = status;
                            if (status === 'sleep') target.statusTurns = Math.floor(Math.random() * 3) + 2;
                            const statusName = { toxic:'もうどく', paralyze:'まひ', freeze:'こおり', sleep:'ねむり' }[status];
                            await showMessage(`${target.name} は ${statusName} になった！`);
                            updateStatusMarkers();
                        }
                    }
                    break;

                case 'status':
                    if (canInflictSecondaryStatus(target, effect.status)) {
                        target.status = effect.status;

                        if (effect.status === 'sleep') {
                            target.statusTurns = Math.floor(Math.random() * 3) + 2;
                        }

                        const statusName = {
                            burn:'やけど', paralyze:'まひ', freeze:'こおり',
                            poison:'どく', toxic:'もうどく', sleep:'ねむり'
                        }[effect.status] || '状態異常';

                        await showMessage(`${target.name} は ${statusName} になった！`);
                        updateStatusMarkers();
                    }
                    break;
            }
        }
    }
}
        
        if (move.name === "ほのおのうず" && defender.currentHp > 0) {

    defender.firespinTurns = 6; // 4ターン継続（公式準拠）

    await showMessage(`${defender.name} は ほのおのうずに しばりつけられた！`);
}
if (move.name === "マグマストーム" && defender.currentHp > 0) {

    defender.magmastormTurns = 6; // 4ターン継続（公式準拠）

    await showMessage(`${defender.name} は マグマストームに しばりつけられた！`);
}
if (move.name === "ミイラしばり" && defender.currentHp > 0) {

    defender.mummyTurns = 6; // 4ターン継続（公式準拠）

    await showMessage(`${defender.name} は ミイラに しばりつけられた！`);
}
        
        // 接触時の持ち物・特性は applyDamage() で各ヒットにつき一度だけ処理する。
        // ここで再処理すると通常技でも二重発動し、連続技では過剰発動する。

        if (attacker.isRampaging && attacker.rampageTurns <= 0) {
            attacker.isRampaging = false;
            attacker.isConfused = true;
            attacker.confusionTurns = Math.floor(Math.random() * 3) + 2; // 2-4 turns
            await showMessage(`${attacker.name} は あばれつかれて こんらんした！`);
        }

        return false;
    }

    function applyRegeneratorOnSwitchOut(pokemon) {
        if (pokemon && pokemon.ability === 'さいせいりょく' && pokemon.currentHp > 0) {
            pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp + Math.floor(pokemon.maxHp / 3));
        }
        if (pokemon) { pokemon.saltCured = false; pokemon.disabledMove = null; pokemon.flashFireBoost = false; pokemon.cursed = false; pokemon.yawnTurns = 0; }
    }

    async function applySpikesOnEntry(pokemon) {
        const layers = pokemon === playerPokemon ? playerSpikes : opponentSpikes;
        if (!layers || pokemon.ability === 'マジックガード' || !isPokemonGrounded(pokemon)) return false;
        const frac = [0, 1 / 8, 1 / 6, 1 / 4][Math.min(3, layers)];
        const damage = Math.max(1, Math.floor(pokemon.maxHp * frac));
        await showMessage(`${pokemon.name} は まきびしの ダメージを うけた！`);
        pokemon.currentHp = Math.max(0, pokemon.currentHp - damage);
        updateHpBars();
        if (await checkAndUseItem(pokemon)) {
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        if (pokemon.currentHp <= 0) {
            await checkFainted(pokemon, pokemon === playerPokemon);
            return true;
        }
        return false;
    }

    async function applySaltCureEndOfTurn() {
        for (const isPlayerSide of [true, false]) {
            const p = isPlayerSide ? playerPokemon : opponentPokemon;
            if (!p || !p.saltCured || p.currentHp <= 0) continue;
            const frac = (p.types.includes('みず') || p.types.includes('はがね')) ? 4 : 8;
            p.currentHp = Math.max(0, p.currentHp - Math.max(1, Math.floor(p.maxHp / frac)));
            await showMessage(`${p.name} は しおづけの ダメージを うけた！`);
            updateHpBars();
            if (p.currentHp <= 0 && await checkFainted(p, isPlayerSide)) return true;
        }
        return false;
    }

    async function applyWishEndOfTurn() {
        for (const isPlayerSide of [true, false]) {
            const wish = isPlayerSide ? playerWish : opponentWish;
            if (!wish) continue;
            wish.turns--;
            if (wish.turns > 0) continue;
            if (isPlayerSide) playerWish = null; else opponentWish = null;
            const target = isPlayerSide ? playerPokemon : opponentPokemon;
            if (target && target.currentHp > 0 && target.currentHp < target.maxHp) {
                target.currentHp = Math.min(target.maxHp, target.currentHp + wish.heal);
                await showMessage(`${target.name} の ねがいごとが かなった！`);
                updateHpBars();
            }
        }
    }

    async function applyOnHitAbilities(attacker, defender, move) {
        if (!defender || defender.currentHp <= 0) return;
        if (defender.ability === 'すなはき' && weather.type !== 'sandstorm') {
            weather = { type: 'sandstorm', turns: getWeatherRockTurns(defender, 'sandstorm') };
            await showMessage(`${defender.name} の すなはき！\nすなあらしが ふきはじめた！`);
            if (typeof updateWeatherIndicator === 'function') updateWeatherIndicator();
        }
        if (defender.ability === 'こぼれダネ' && field.type !== 'grass') {
            field = { type: 'grass', turns: 5 };
            await showMessage(`${defender.name} の こぼれダネ！\nあしもとに くさが おいしげった！`);
            if (typeof updateFieldIndicator === 'function') updateFieldIndicator();
        }
    }

    async function applyStealthRockOnEntry(pokemon) {
        if (await applySpikesOnEntry(pokemon)) return true;
        return await applyStealthRockOnEntryCore(pokemon);
    }

    async function applyStealthRockOnEntryCore(pokemon) {

    const isPlayerPokemon =
        pokemon === playerPokemon;

    const hasStealthRock =
    isPlayerPokemon
        ? playerStealthRock
        : opponentStealthRock;

    if (!hasStealthRock) {
        return false;
    }

    // マジックガードならダメージを受けない
    if (pokemon.ability === "マジックガード") {
        return false;
    }

    const types =
        Array.isArray(pokemon.types)
            ? pokemon.types
            : [pokemon.types];

    // ステルスロックは岩タイプとして相性計算
    const effectiveness =
        calculateTypeEffectiveness(
            "いわ",
            types
        );

    // こうかがない場合はダメージなし
    if (effectiveness === 0) {
        return false;
    }

    const damage =
        Math.max(
            1,
            Math.floor(
                pokemon.maxHp *
                1 / 8 *
                effectiveness
            )
        );

    await showMessage(
        `${pokemon.name} は ステルスロックの ダメージを うけた！`
    );

    pokemon.currentHp =
        Math.max(
            0,
            pokemon.currentHp - damage
        );

    updateHpBars();

    if (await checkAndUseItem(pokemon)) {
        await new Promise(
            resolve =>
                setTimeout(resolve, 500)
        );
    }

    if (pokemon.currentHp <= 0) {

        if (
            await checkFainted(
                pokemon,
                pokemon === playerPokemon
            )
        ) {
            return true;
        }

        return true;
    }

    return false;
}

    async function performTransform(attacker, defender) {
        if (!attacker || !defender || attacker.transformed) return false;
        attacker.transformed = true;
        // テラスタル中の相手は、テラスタイプではなく元のタイプでへんしんする
        const copyTypes = (defender.teraActive && Array.isArray(defender.originalTypes) && defender.originalTypes.length)
            ? defender.originalTypes
            : defender.types;
        attacker.types = Array.isArray(copyTypes) ? [...copyTypes] : [copyTypes];
        attacker.ability = defender.ability;
        attacker.baseAttack = defender.baseAttack;
        attacker.baseDefense = defender.baseDefense;
        attacker.baseSpAttack = defender.baseSpAttack;
        attacker.baseSpDefense = defender.baseSpDefense;
        attacker.baseSpeed = defender.baseSpeed;
        const copiedStats = calculateStats(attacker);
        attacker.attack = copiedStats.attack;
        attacker.defense = copiedStats.defense;
        attacker.spAttack = copiedStats.spAttack;
        attacker.spDefense = copiedStats.spDefense;
        attacker.speed = copiedStats.speed;
        attacker.statStages = { ...defender.statStages };
        attacker.moves = (defender.moves || []).map(move => ({ ...customCloneMove(move), currentPp: Math.min(5, move.pp || 5) }));
        attacker.id = defender.id;
        attacker.transformName = defender.name;
        const isPlayerSide = attacker === playerPokemon;
        const transformSprite = isPlayerSide ? player.sprite : opponent.sprite;
        setPokemonSprite(transformSprite, attacker, isPlayerSide);
        updatePokemonFloatVisual(attacker, transformSprite);
        updateHpBars();
        updateStatDisplay(attacker, document.getElementById(isPlayerSide ? 'player-stat-display' : 'opponent-stat-display'));
        if (isPlayerSide) updateMoves();
        return true;
    }

    async function handleStatusMove(attacker, defender, move) {
        // おうごんのからだ：相手からの変化技（相手を対象にするもの）を受けない
        const GOOD_AS_GOLD_BLOCKED = ['きんぞくおん','フェザーダンス','おにび','さいみんじゅつ','Zさいみんじゅつ','どくどく','でんじは','へびにらみ','ねむりごな','キノコのほうし','やどりぎのタネ','あくび','あやしいひかり','いばる','へんしん'];
        if (defender && attacker !== defender && defender.ability === 'おうごんのからだ' && (GOOD_AS_GOLD_BLOCKED.includes(move.name) || move.apiTarget === 'selected-pokemon')) {
            await showMessage(`${defender.name} の おうごんのからだで\nしかし うまくきまらなかった！`);
            return;
        }
        // マジックミラー：相手を対象にする変化技（まきびし等の場に出す技を含む）を使った側にはねかえす
        if (defender && attacker !== defender && defender.ability === 'マジックミラー' && !magicBounceActive && attacker.ability !== 'かたやぶり' &&
            (GOOD_AS_GOLD_BLOCKED.includes(move.name) || MAGIC_BOUNCE_FIELD_MOVES.includes(move.name) || move.apiTarget === 'selected-pokemon')) {
            await showMessage(`${defender.name} の マジックミラー！\nわざを はねかえした！`);
            magicBounceActive = true;
            try { await handleStatusMove(defender, attacker, move); } finally { magicBounceActive = false; }
            return;
        }
        // いたずらごころ：あくタイプには相手を対象とする変化技が効かない
        const PRANKSTER_TARGETED = ['おにび','どくどく','でんじは','しびれごな','ねむりごな','キノコのほうし','やどりぎのタネ','へびにらみ','あやしいひかり','いばる','さいみんじゅつ','くさぶえ','うたう','あくび','どくガス','なきごえ','にらみつける','こわいかお','いやなおと','すなかけ','どろかけ','フェザーダンス','きんぞくおん'];
        if (attacker.ability === 'いたずらごころ' && defender && attacker !== defender && defender.types.includes('あく') && PRANKSTER_TARGETED.includes(move.name)) {
            await showMessage(`${defender.name} には こうかが ないようだ…`);
            return;
        }
        // まもる・キングシールド：相手を対象にする変化技（あくび・おにび等）を防ぐ
        if (defender && attacker !== defender && defender.isProtected &&
            (PRANKSTER_TARGETED.includes(move.name) || move.apiTarget === 'selected-pokemon') &&
            !ignoresProtectAbility(attacker)) {
            await showMessage(`${defender.name} は こうげきから みをまもった！`);
            return;
        }
        if (move.accuracy < 101 && Math.random() * 100 >= move.accuracy) {
            await showMessage(`しかし うまくきまらなかった！`); return;
        }
        let message = '';
        
        switch(move.name) {
                case 'ねがいごと': {
                    const wishSide = attacker === playerPokemon;
                    if (wishSide ? playerWish : opponentWish) {
                        message = 'しかし うまくきまらなかった！';
                    } else {
                        const w = { turns: 2, heal: Math.floor(attacker.maxHp / 2) };
                        if (wishSide) playerWish = w; else opponentWish = w;
                        message = `${attacker.name} は ねがいごとを した！`;
                    }
                    break;
                }
                case 'ステルスロック':

    if (attacker === playerPokemon) {

        if (opponentStealthRock) {
            message = "しかし うまくきまらなかった！";
        } else {
            opponentStealthRock = true;
            message = "あいての まわりに とがったいわが ただよいはじめた！";
        }

    } else {

        if (playerStealthRock) {
            message = "しかし うまくきまらなかった！";
        } else {
            playerStealthRock = true;
            message = "じぶんの まわりに とがったいわが ただよいはじめた！";
        }

    }

    break;
            case 'こうごうせい':{const synthesisRate=(attacker.ability==='メガソーラー'||weather?.type==='sun')?2/3:1/2;const synthesisHeal=Math.floor(attacker.maxHp*synthesisRate);attacker.currentHp=Math.min(attacker.maxHp,attacker.currentHp+synthesisHeal);updateHpBars();message=attacker.name+' は たいりょくを かいふくした！';break;}
            case '天の祈り':
            case 'はねやすめ':
            case 'じこさいせい':
            case 'あさのひざし':
            case 'なまける':
            case 'はねやすめ':
            case 'つきのひかり':const recoverAmount = Math.floor(attacker.maxHp * 1/2);attacker.currentHp = Math.min(attacker.maxHp, attacker.currentHp + recoverAmount);updateHpBars();message = `${attacker.name} は たいりょくを かいふくした！`;break;
            case 'キングシールド':

    if (attacker.protectUsed) {

        if (Math.random() < 1/3) {
            attacker.isProtected = true;
            attacker.isKingShield = true;
            message = '';
        } else {
            attacker.isProtected = false;
            attacker.isKingShield = false;
            message = `しかし しっぱいした！`;
        }

    } else {

        attacker.isProtected = true;
        attacker.isKingShield = true;
        message = '';
    }

    attacker.protectUsed = attacker.isProtected;

    break;
            case 'まもる':

    attacker.isMaxGuard = !!move.isMaxGuard;
    if (attacker.protectUsed) {

        if (Math.random() < 1/3) {
            attacker.isProtected = true;
            message = `${attacker.name} は まもりの たいせいに はいった！`;
        } else {
            attacker.isProtected = false;
            attacker.isMaxGuard = false;
            message = `しかし しっぱいした！`;
        }

    } else {

        attacker.isProtected = true;
        attacker.isMaxGuard = !!move.isMaxGuard;
        message = `${attacker.name} は まもりの たいせいに はいった！`;
    }

    attacker.protectUsed = attacker.isProtected;

    break;
            case 'へんしん': { const didTransform = await performTransform(attacker, defender); message = didTransform ? attacker.name + ' は ' + defender.name + ' に へんしんした！' : 'しかし うまくきまらなかった！'; break; }
            case 'ぜんかいふく':attacker.currentHp = attacker.maxHp;updateHpBars();message = `${attacker.name} は たいりょくを ぜんかいふくした！`;break;
            case 'りゅうのまい': attacker.statStages.attack = Math.min(6, attacker.statStages.attack + 1); attacker.statStages.speed = Math.min(6, attacker.statStages.speed + 1); message = `${attacker.name} の こうげきと すばやさが あがった！`; break;
            case 'つるぎのまい': attacker.statStages.attack = Math.min(6, attacker.statStages.attack + 2); message = `${attacker.name} の こうげきが ぐーんと あがった！`; break;
            case 'ほたるび': attacker.statStages.spAttack = Math.min(6, attacker.statStages.spAttack + 3); message = `${attacker.name} の とくこうが ぐぐーんと あがった！`; break;
            case 'きんぞくおん': defender.statStages.spDefense = Math.max(-6, defender.statStages.spDefense - 2);
            message = `${defender.name} の とくぼうが がくっと さがった！`; break;
            case 'フェザーダンス': defender.statStages.attack = Math.max(-6, defender.statStages.attack - 2);
            message = `${defender.name} の こうげきが がくっと さがった！`; break;
            case 'ビルドアップ': attacker.statStages.attack = Math.min(6, attacker.statStages.attack + 1); attacker.statStages.defense = Math.min(6, attacker.statStages.defense + 1); message = `${attacker.name} の こうげきと ぼうぎょが あがった！`; break;
            case 'めいそう': attacker.statStages.spAttack = Math.min(6, attacker.statStages.spAttack + 1); attacker.statStages.spDefense = Math.min(6, attacker.statStages.spDefense + 1); message = `${attacker.name} の とくこうと とくぼうが あがった！`; break;
            case 'コスモパワー': attacker.statStages.defense = Math.min(6, attacker.statStages.defense + 1); attacker.statStages.spDefense = Math.min(6, attacker.statStages.spDefense + 1); message = `${attacker.name} の ぼうぎょと とくぼうが あがった！`; break;
            case 'わるだくみ': attacker.statStages.spAttack = Math.min(6, attacker.statStages.spAttack + 2); message = `${attacker.name} の とくこうが ぐーんと あがった！`; break;
            case 'こうそくいどう': attacker.statStages.speed = Math.min(6, attacker.statStages.speed + 2); message = `${attacker.name} の すばやさが ぐーんと あがった！`; break;
            case 'ちょうのまい': attacker.statStages.spAttack = Math.min(6, attacker.statStages.spAttack + 1); attacker.statStages.spDefense = Math.min(6, attacker.statStages.spDefense + 1); attacker.statStages.speed = Math.min(6, attacker.statStages.speed + 1); message = `${attacker.name} の とくこうと とくぼうと すばやさが あがった！`; break;
            case 'しょうりのまい': attacker.statStages.attack = Math.min(6, attacker.statStages.attack + 1); attacker.statStages.defense = Math.min(6, attacker.statStages.defense + 1); attacker.statStages.speed = Math.min(6, attacker.statStages.speed + 1); message = `${attacker.name} の こうげきと ぼうぎょと すばやさが あがった！`; break;
            case 'からをやぶる': attacker.statStages.attack = Math.min(6, attacker.statStages.attack + 2); attacker.statStages.spAttack = Math.min(6, attacker.statStages.spAttack + 2); attacker.statStages.speed = Math.min(6, attacker.statStages.speed + 2); attacker.statStages.defense = Math.max(-6, attacker.statStages.defense - 1); attacker.statStages.spDefense = Math.max(-6, attacker.statStages.spDefense - 1);  message = `${attacker.name} の こうげきと とくこうと すばやさが ぐーんとあがって ぼうぎょと とくぼうが さがった！`; break;
            case 'のろい':
                if (attacker.types.includes('ゴースト')) {
                    if (defender.cursed) { message = `しかし うまくきまらなかった！`; break; }
                    const curseCost = Math.floor(attacker.maxHp / 2);
                    attacker.currentHp = Math.max(0, attacker.currentHp - curseCost);
                    defender.cursed = true;
                    updateHpBars();
                    await showMessage(`${attacker.name} は じぶんの HPを けずって\n${defender.name} に のろいを かけた！`);
                    message = '';
                    await checkFainted(attacker, attacker === playerPokemon);
                    break;
                }
                attacker.statStages.attack = Math.min(6, attacker.statStages.attack + 1); attacker.statStages.defense = Math.min(6, attacker.statStages.defense + 1); attacker.statStages.speed = Math.max(-6, attacker.statStages.speed - 1); message = `${attacker.name} の すばやさが さがり こうげきと ぼうぎょが あがった！`; break;
            case 'おにび': if (!defender.hasSubstitute && defender.ability === 'もらいび') { defender.flashFireBoost = true; message = `${defender.name} の もらいび！\nほのおわざの いりょくが あがった！`; } else if (!defender.hasSubstitute && canInflictSecondaryStatus(defender, 'burn')) { defender.status = 'burn'; message = `あいて の ${defender.name} は やけどを おった！`; } else { message = `しかし うまくきまらなかった！`; } break;
            case 'さいみんじゅつ': if (!defender.hasSubstitute && canInflictSecondaryStatus(defender, 'sleep')) { defender.status = 'sleep'; defender.statusTurns = Math.floor(Math.random() * 3) + 2; message = `あいて の ${defender.name} は ねむってしまった！`; } else { message = `しかし うまくきまらなかった！`; } break;
            case 'Zさいみんじゅつ': if (!defender.hasSubstitute && canInflictSecondaryStatus(defender, 'sleep')) { defender.status = 'sleep'; defender.statusTurns = Math.floor(Math.random() * 3) + 2; message = `あいて の ${defender.name} は ねむった！`; } else { message = `しかし うまくきまらなかった！`; } break;
            case 'どくどく': if (!defender.hasSubstitute && canInflictSecondaryStatus(defender, 'toxic')) { defender.status = 'toxic'; defender.toxicCounter = 1; message = `あいて の ${defender.name} は もうどくを あびた！`; } else { message = `しかし うまくきまらなかった！`; } break;
            case 'でんじは': if (!defender.hasSubstitute && !defender.types.includes("じめん") && canInflictSecondaryStatus(defender, 'paralyze')) { defender.status = 'paralyze'; message = `あいて の ${defender.name} は まひに なった！`; } else { message = `しかし うまくきまらなかった！`; } break;
            case 'へびにらみ': if (!defender.hasSubstitute && canInflictSecondaryStatus(defender, 'paralyze')) { defender.status = 'paralyze'; message = `あいて の ${defender.name} は まひに なった！`; } else { message = `しかし うまくきまらなかった！`; } break;
            case 'ねむりごな' :
            case 'キノコのほうし': if (!defender.hasSubstitute && !defender.types.includes("くさ") && canInflictSecondaryStatus(defender, 'sleep')) { defender.status = 'sleep'; defender.statusTurns = Math.floor(Math.random() * 3) + 2; message = `あいて の ${defender.name} は ねむってしまった！`; } else { message = `しかし うまくきまらなかった！`; } break;
            case 'オーロラベール':

    if (weather.type !== 'snow') {

        message =
            'しかし ゆきが ふっていない！';

    } else if (attacker.auroraVeil > 0) {

        message =
            'しかし すでに オーロラベールがある！';

    } else {

        attacker.auroraVeil =
            attacker.item?.name === 'ひかりのねんど'
            ? 8
            : 5;

        message =
            `${attacker.name} の まわりを オーロラベールが つつんだ！`;
    }

    break;
            case 'やどりぎのタネ': {
    // 公式準拠：くさタイプ（テラスタル中はテラスタイプ）には効かない。
    // すでに宿っている相手・みがわり中の相手には失敗する。
    const seedTargetTypes = defender.teraActive ? [defender.teraType] : [].concat(defender.types || []);
    if (seedTargetTypes.includes("くさ")) {
        message = `${defender.name} には こうかが ないようだ…`;
        break;
    }

    if (defender.seeded || defender.hasSubstitute) {
        message = "しかし うまくきまらなかった！";
        break;
    }

    defender.seeded = true;
    defender.seedSource = attacker;

    message = `${defender.name} に やどりぎを うえつけた！`;
    break;
            }
            case 'みがわり':
                if (attacker.hasSubstitute) { message = `しかし うまくきまらなかった！`; } 
                else {
                    const cost = Math.floor(attacker.maxHp / 4);
                    if (attacker.currentHp > cost) {
                        attacker.currentHp -= cost;
                        attacker.hasSubstitute = true;
                        attacker.substituteHp = cost;
                        updateSubstituteMarkers();
                        message = `${attacker.name} は みがわりを だした！`;
                    } else { message = `しかし たいりょくが たりない！`; }
                }
                updateHpBars();
                break;
            case 'あくび':

    if (
        (field?.type === 'misty' || field?.type === 'electric') &&
        isPokemonGrounded(defender)
    ) {
        message = `しかし フィールドに まもられている！`;
    }
    else if (defender.status !== null) {
        message = `しかし うまくきまらなかった！`;
    }
    else if (
        defender.ability === "ふみん" ||
        defender.ability === "やるき" ||
        defender.ability === "きよめのしお"
    ) {
        message = `しかし ${defender.name} には きかなかった！`;
    }
    else {
        defender.yawnTurns = 2;
        message =
            `あいて の ${defender.name} は ねむけに おそわれた！`;
    }

    break;
            case 'てっぺき': attacker.statStages.defense = Math.min(6, attacker.statStages.defense + 2); message = `${attacker.name} の ぼうぎょが ぐーんと あがった！`; break;
            case 'コットンガード': attacker.statStages.defense = Math.min(6, attacker.statStages.defense + 3); message = `${attacker.name} の ぼうぎょが ぐぐーんと あがった！`; break;
            case 'あやしいひかり':
            case 'いばる': {
                if (move.name === 'いばる' && defender.statStages) {
                    defender.statStages.attack = Math.min(6, (defender.statStages.attack || 0) + 2);
                }
                if (field?.type === 'misty' && isPokemonGrounded(defender)) {
                    message = `しかし ミストフィールドに まもられている！`;
                } else if (defender.isConfused) {
                    message = `しかし ${defender.name} は すでに こんらんしている！`;
                } else {
                    defender.isConfused = true;
                    defender.confusionTurns = Math.floor(Math.random() * 3) + 2;
                    message = `${defender.name} は こんらんした！`;
                }
                break;
            }
            case 'ひかりのかべ':
            case 'リフレクター': {
                const screenKey = move.name === 'ひかりのかべ' ? 'lightScreenTurns' : 'reflectTurns';
                if (attacker[screenKey] > 0) {
                    message = `しかし うまくきまらなかった！`;
                } else {
                    attacker[screenKey] = attacker.item?.name === 'ひかりのねんど' ? 8 : 5;
                    message = `${attacker.name} の まわりを ${move.name} が つつんだ！`;
                }
                break;
            }
            default: {
                // APIから取得した技のうち、既存の個別処理がない変化技は、公式データの能力変化・状態異常・回復情報を使って処理する。
                const apiTargetIsUser = ['user','users-field','ally','user-and-allies','all-allies'].includes(move.apiTarget);
                const apiTarget = apiTargetIsUser ? attacker : defender;
                const apiStatNames = {attack:'attack',defense:'defense','special-attack':'spAttack','special-defense':'spDefense',speed:'speed','accuracy':'accuracy','evasion':'evasion'};
                if (Array.isArray(move.apiStatChanges) && move.apiStatChanges.length) {
                    let changed = false;
                    for (const change of move.apiStatChanges) {
                        const stat = apiStatNames[change.stat];
                        if (!stat || !apiTarget.statStages || !Number(change.change)) continue;
                        const before = apiTarget.statStages[stat] || 0;
                        apiTarget.statStages[stat] = Math.max(-6, Math.min(6, before + Number(change.change)));
                        changed = changed || apiTarget.statStages[stat] !== before;
                    }
                    if (changed) message = `${apiTarget.name} の能力が変化した！`;
                }
                if (!message && move.apiMetaCategory === 'heal') {
                    const heal = Math.max(1, Math.floor(apiTarget.maxHp / 2));
                    if (apiTarget.currentHp < apiTarget.maxHp) {
                        apiTarget.currentHp = Math.min(apiTarget.maxHp, apiTarget.currentHp + heal);
                        updateHpBars();
                        message = `${apiTarget.name} は たいりょくを かいふくした！`;
                    } else message = 'しかし うまくきまらなかった！';
                }
                if (!message && !apiTargetIsUser && move.apiAilment && move.apiAilment !== 'none') {
                    const ailmentMap = {burn:'burn',paralysis:'paralyze',poison:'poison',toxicity:'toxic',sleep:'sleep',freeze:'freeze'};
                    const status = ailmentMap[move.apiAilment];
                    if (status && apiTarget.status == null && apiTarget.ability !== 'きよめのしお' && Math.random()*100 < Number(move.apiEffectChance ?? 100)) {
                        apiTarget.status = status;
                        if (status === 'sleep') apiTarget.statusTurns = Math.floor(Math.random()*3)+2;
                        message = `${apiTarget.name} は 状態異常になった！`;
                    }
                }
                if (!message) message = 'しかし うまくきまらなかった！';
                break;
            }
        }

        if (move.isZMove && move.category === 'status') {

    const zBoostStats = ['defense', 'spDefense', 'speed'];

    // ランダムで1つ選ぶ
    const stat =
        zBoostStats[Math.floor(Math.random() * zBoostStats.length)];

    attacker.statStages[stat] =
        Math.min(6, attacker.statStages[stat] + 2);

    const statNames = {
        defense: "ぼうぎょ",
        spDefense: "とくぼう",
        speed: "すばやさ"
    };

    await showMessage(
        `${attacker.name} の ${statNames[stat]} が あがった！`
    );
}

        updateStatusMarkers();
        updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
        if (message) {
    await showMessage(message);
}
    }

   async function handleEndOfTurnEffects() {
        async function applySpeedBoost(pokemon) {
        if (pokemon.ability === "かそく") {
        // すでに最大ランクならスキップ（+6まで）
            if (pokemon.statStages.speed < 6) {
                pokemon.statStages.speed++;
                updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
                 updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
                await showMessage(`${pokemon.name} の かそく！ すばやさが あがった！`);
                }
            }
         } 

        await applyWishEndOfTurn();
        if (await applySaltCureEndOfTurn()) return true;
         // ⭐ ムラッ気ミント効果
if (playerPokemon.ability === 'ムラっけ') {
    await applyMoody(playerPokemon);
}
if (opponentPokemon.ability === 'ムラっけ') {
    await applyMoody(opponentPokemon);
}
        if (playerPokemon.isProtected) playerPokemon.isProtected = false;
        if (opponentPokemon.isProtected) opponentPokemon.isProtected = false;
        // フィールドの効果
if (field.type === 'psyco' || field.type === 'grass' || field.type === 'electric' || field.type === 'misty') {

  // グラスフィールドの回復
if (field.type === 'grass') {

    // プレイヤー側
    if (
        playerPokemon.currentHp > 0 &&
        isPokemonGrounded(playerPokemon)
    ) {
        const healAmount = Math.max(
            1,
            Math.floor(playerPokemon.maxHp / 16)
        );

        playerPokemon.currentHp = Math.min(
            playerPokemon.maxHp,
            playerPokemon.currentHp + healAmount
        );
    }

    // 相手側
    if (
        opponentPokemon.currentHp > 0 &&
        isPokemonGrounded(opponentPokemon)
    ) {
        const healAmount = Math.max(
            1,
            Math.floor(opponentPokemon.maxHp / 16)
        );

        opponentPokemon.currentHp = Math.min(
            opponentPokemon.maxHp,
            opponentPokemon.currentHp + healAmount
        );
    }

    updateHpBars();
}

    field.turns--;

    if (field.turns <= 0) {
        field.type = 'none';
        field.turns = 0;

        await showMessage('あしもとは もとに もどった！');

        updateFieldIndicator();
    }
}
       // どくどくだま
for (const pokemon of [playerPokemon, opponentPokemon]) {
    if (
        pokemon.item?.name === "どくどくだま" &&
        pokemon.currentHp > 0 &&
        canInflictSecondaryStatus(pokemon, 'toxic')
    ) {
        pokemon.status = "toxic";
        pokemon.toxicCounter = 1;
        await showMessage(
            `${pokemon.name} は どくどくだまで もうどくに なった！`
        );
        updateHpBars();
        updateStatusMarkers();
    }
}
       // かえんだま
for (const pokemon of [playerPokemon, opponentPokemon]) {
    if (
    pokemon.item?.name === "かえんだま" &&
    pokemon.status === null && pokemon.ability !== 'きよめのしお' && pokemon.ability !== 'もらいび'
) {
        pokemon.status = "burn";
        await showMessage(
            `${pokemon.name} は かえんだまで やけどを おった！`
        );
        updateHpBars();
        updateStatusMarkers();
    }
}
        if(weather.type === 'sandstorm') {
            await showMessage('すなあらしが ふきあれる！');
            if(!playerPokemon.types.includes('いわ') && !playerPokemon.types.includes('じめん') && !playerPokemon.types.includes('はがね') && playerPokemon.ability !== 'すなのちから' && playerPokemon.currentHp > 0) {
                 playerPokemon.currentHp = Math.max(0, playerPokemon.currentHp - Math.floor(playerPokemon.maxHp / 16));
                 playerPokemon.currentHp = Math.max(0, playerPokemon.currentHp); 
                 await showMessage(`${playerPokemon.name}は すなあらしで ダメージを うけた！`);
                 updateHpBars();
                 if (await checkFainted(playerPokemon, true)) return true;
            }
             if(!opponentPokemon.types.includes('いわ') && !opponentPokemon.types.includes('じめん') && !opponentPokemon.types.includes('はがね') && opponentPokemon.ability !== 'すなのちから' && opponentPokemon.currentHp > 0) {
                 opponentPokemon.currentHp = Math.max(0, opponentPokemon.currentHp - Math.floor(opponentPokemon.maxHp / 16));
                 opponentPokemon.currentHp = Math.max(0, opponentPokemon.currentHp);
                 await showMessage(`あいての ${opponentPokemon.name}は すなあらしで ダメージを うけた！`);
                 updateHpBars();
                 if (await checkFainted(opponentPokemon, false)) return true;
            }
            weather.turns--;
            if (weather.turns === 0) {
                weather.type = 'none';
                await showMessage('すなあらしは おさまった！');
                updateWeatherIndicator();
            }
        }
        if (weather.type === 'sun') {
            await showMessage('ひざしが つよい！');
            weather.turns--;
            if (weather.turns <= 0) {
                weather.type = 'none';
                weather.turns = 0;
                await showMessage('ひざしが もとにもどった！');
                updateWeatherIndicator();
            }
        }
        if(weather.type === 'rain') {
            await showMessage('あめが ふっている！');
             weather.turns--;
    if (weather.turns === 0) {
        weather.type = 'none';
        await showMessage('あめは やんだ！');
        updateWeatherIndicator();
    }
}
if(weather.type === 'snow') {
            await showMessage('ゆきが ふっている！');
            // ゆきではHPダメージを与えない。
            // アイスボディ：ゆき状態のとき、ターン終了時に最大HPの1/16を回復する。
            for (const [iceBodyMon, iceBodyIsPlayer] of [[playerPokemon, true], [opponentPokemon, false]]) {
                if (iceBodyMon.ability === 'アイスボディ' && iceBodyMon.currentHp > 0 && iceBodyMon.currentHp < iceBodyMon.maxHp) {
                    const iceBodyHeal = Math.min(iceBodyMon.maxHp - iceBodyMon.currentHp, Math.max(1, Math.floor(iceBodyMon.maxHp / 16)));
                    iceBodyMon.currentHp += iceBodyHeal;
                    await showMessage(`${iceBodyIsPlayer ? '' : 'あいての '}${iceBodyMon.name} は アイスボディで かいふくした！`);
                    updateHpBars();
                }
            }
            weather.turns--;
            if (weather.turns === 0) {
                weather.type = 'none';
                await showMessage('ゆきは やんだ！');
                updateWeatherIndicator();
            }
}
        // はれ／エレキフィールドが終わったとき、こだいかっせい・クォークチャージの効果切れを表示
        await syncParadoxFieldBoost(playerPokemon);
        await syncParadoxFieldBoost(opponentPokemon);
        async function applyCurse(target, isPlayer) {
            if (!target.cursed || target.currentHp <= 0) return false;
            const curseDamage = Math.max(1, Math.floor(target.maxHp / 4));
            target.currentHp = Math.max(0, target.currentHp - curseDamage);
            await showMessage(`${target.name} は のろわれている！`);
            updateHpBars();
            return await checkFainted(target, isPlayer);
        }
        async function applyLeechSeed(target, isPlayer) {
    if (!target.seeded || target.currentHp <= 0) return false;

    // 公式準拠：マジックガードは間接ダメージを受けず、吸収側も回復しない。
    if (target.ability === 'マジックガード') return false;

    // 吸い取る量は最大HPの1/8（最低1）。残りHPが少ないときは残りHPぶんだけ。
    const drain = Math.min(target.currentHp, Math.max(1, Math.floor(target.maxHp / 8)));
    target.currentHp = Math.max(0, target.currentHp - drain);
    await showMessage(`${target.name} は やどりぎに たいりょくを うばわれた！`);

    // 回復するのは「種を植えた個体」ではなく、相手側の場にいるポケモン。
    // 吸い取られた側が倒れても回復は行われる。
    const receiver = isPlayer ? opponentPokemon : playerPokemon;
    if (receiver && receiver !== target && receiver.currentHp > 0) {
        receiver.currentHp = Math.min(receiver.maxHp, receiver.currentHp + drain);
    }
    updateHpBars();

    if (await checkFainted(target, isPlayer)) return true;
    playerPokemon.isProtected = false;
    opponentPokemon.isProtected = false;

    return false;
}
async function applyMoody(pokemon) {
    const stats = ['attack', 'defense', 'spAttack', 'spDefense', 'speed'];
    const statLabels = {
        attack: 'こうげき',
        defense: 'ぼうぎょ',
        spAttack: 'とくこう',
        spDefense: 'とくぼう',
        speed: 'すばやさ'
    };

    // 上昇候補（+6除外）
    const incCandidates = stats.filter(s => pokemon.statStages[s] < 6);
    if (incCandidates.length === 0) return;

    const incStat = incCandidates[Math.floor(Math.random() * incCandidates.length)];
    pokemon.statStages[incStat] = Math.min(6, pokemon.statStages[incStat] + 2);

    // 下降候補（今上がった能力と -6除外）
    const decCandidates = stats.filter(s =>
        s !== incStat && pokemon.statStages[s] > -6
    );

    let decStat = null;
    if (decCandidates.length > 0) {
        decStat = decCandidates[Math.floor(Math.random() * decCandidates.length)];
        pokemon.statStages[decStat] = Math.max(-6, pokemon.statStages[decStat] - 1);
    }

    updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
    updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));

    // メッセージ
    let message;
    if (decStat) {
        message = `${pokemon.name}の${statLabels[incStat]}がぐーんと上がって、${statLabels[decStat]}が下がった！`;
    } else {
        message = `${pokemon.name}の${statLabels[incStat]}がぐーんと上がった！`;
    }

    await showMessage(message);
}
            
        // ⭐ マグマストーム継続ダメージ（プレイヤー）
if (playerPokemon.firespinTurns > 0 && playerPokemon.currentHp > 0) {
    playerPokemon.currentHp = Math.max(0, playerPokemon.currentHp - Math.floor(playerPokemon.maxHp / 8));
    playerPokemon.firespinTurns--;

    await showMessage(`${playerPokemon.name} は ほのおのうずの ダメージを うけた！`);
    updateHpBars();
    if (await checkFainted(playerPokemon, true)) return true;

    if (playerPokemon.magmastormTurns === 0) {
        await showMessage(`ほのおのうずの こうかが きれた！`);
    }
}

// ⭐ マグマストーム継続ダメージ（相手）
if (opponentPokemon.firespinTurns > 0 && opponentPokemon.currentHp > 0) {
    opponentPokemon.currentHp = Math.max(0, opponentPokemon.currentHp - Math.floor(opponentPokemon.maxHp / 8));
    opponentPokemon.firespinTurns--;

    await showMessage(`あいての ${opponentPokemon.name} は ほのおのうずの ダメージを うけた！`);
    updateHpBars();
    if (await checkFainted(opponentPokemon, false)) return true;

    if (opponentPokemon.magmastormTurns === 0) {
        await showMessage(`ほのおのうずの こうかが きれた！`);
    }
}
if (playerPokemon.magmastormTurns > 0 && playerPokemon.currentHp > 0) {
    playerPokemon.currentHp = Math.max(0, playerPokemon.currentHp - Math.floor(playerPokemon.maxHp / 8));
    playerPokemon.magmastormTurns--;

    await showMessage(`${playerPokemon.name} は マグマストームの ダメージを うけた！`);
    updateHpBars();
    if (await checkFainted(playerPokemon, true)) return true;

    if (playerPokemon.magmastormTurns === 0) {
        await showMessage(`マグマストームの こうかが きれた！`);
    }
}
// ⭐ マグマストーム継続ダメージ（相手）
if (opponentPokemon.magmastormTurns > 0 && opponentPokemon.currentHp > 0) {
    opponentPokemon.currentHp = Math.max(0, opponentPokemon.currentHp - Math.floor(opponentPokemon.maxHp / 8));
    opponentPokemon.magmastormTurns--;

    await showMessage(`あいての ${opponentPokemon.name} は マグマストームの ダメージを うけた！`);
    updateHpBars();
    if (await checkFainted(opponentPokemon, false)) return true;

    if (opponentPokemon.magmastormTurns === 0) {
        await showMessage(`マグマストームの こうかが きれた！`);
    }
}
        // ⭐ マグマストーム継続ダメージ（プレイヤー）
if (playerPokemon.mummyTurns > 0 && playerPokemon.currentHp > 0) {
    playerPokemon.currentHp = Math.max(0, playerPokemon.currentHp - Math.floor(playerPokemon.maxHp / 6));
    playerPokemon.mummyTurns--;

    await showMessage(`${playerPokemon.name} は ミイラのしばりの ダメージを うけた！`);
    updateHpBars();
    if (await checkFainted(playerPokemon, true)) return true;

    if (playerPokemon.magmastormTurns === 0) {
        await showMessage(`ミイラのしばりの こうかが きれた！`);
    }
}

// ⭐ マグマストーム継続ダメージ（相手）
if (opponentPokemon.mummyTurns > 0 && opponentPokemon.currentHp > 0) {
    opponentPokemon.currentHp = Math.max(0, opponentPokemon.currentHp - Math.floor(opponentPokemon.maxHp / 6));
    opponentPokemon.mummyTurns--;

    await showMessage(`あいての ${opponentPokemon.name} は ミイラのしばりの ダメージを うけた！`);
    updateHpBars();
    if (await checkFainted(opponentPokemon, false)) return true;

    if (opponentPokemon.magmastormTurns === 0) {
        await showMessage(`ミイラのしばりの こうかが きれた！`);
    }
}

       // ========================================================
// あくび：眠気の処理
// ========================================================

async function handleYawnEffect(pokemon) {

    // ひかりのかべ・リフレクターの残りターンを減らす
    for (const [key, label] of [['reflectTurns','リフレクター'], ['lightScreenTurns','ひかりのかべ'], ['auroraVeil','オーロラベール']]) {
        if (pokemon[key] > 0) {
            pokemon[key]--;
            if (pokemon[key] === 0) {
                await showMessage(`${pokemon.name} の ${label} の こうかが きれた！`);
            }
        }
    }

    if (
        pokemon.yawnTurns <= 0 ||
        pokemon.currentHp <= 0
    ) {
        return false;
    }

    pokemon.yawnTurns--;

    if (pokemon.yawnTurns <= 0) {

        // 交代していなければ眠る
        if (pokemon.status === null && pokemon.ability !== 'きよめのしお') {

            pokemon.status = "sleep";

            // 現在のゲームの睡眠ターン数に合わせる
            pokemon.statusTurns =
                Math.floor(Math.random() * 3) + 2;

            await showMessage(
                `${pokemon.name} は ねむってしまった！`
            );

            updateStatusMarkers();
        }
    }

    return false;
}
        // 公式の順序：たべのこし／くろいヘドロ → やどりぎ → どく・やけど等のダメージ
        if (await leftoversEffect(playerPokemon, true)) return true;
        if (await leftoversEffect(opponentPokemon, false)) return true;
        if (await blackSludgeEffect(playerPokemon, true)) return true;
        if (await blackSludgeEffect(opponentPokemon, false)) return true;
        if (await applyLeechSeed(playerPokemon, true)) return true;
        if (await applyLeechSeed(opponentPokemon, false)) return true;
       if (await handleYawnEffect(playerPokemon)) return true;
if (await handleYawnEffect(opponentPokemon)) return true;
        if (await applyCurse(playerPokemon, true)) return true;
        if (await applyCurse(opponentPokemon, false)) return true;
        if (await handleStatusDamage(playerPokemon, true)) return true;
        if (await handleStatusDamage(opponentPokemon, false)) return true;
        if (await applyBerryBasketEffect(playerPokemon, true)) return true;
        if (await applyBerryBasketEffect(opponentPokemon, false)) return true;
        await applySpeedBoost(playerPokemon);
        await applySpeedBoost(opponentPokemon);
        
        async function leftoversEffect(pokemon, isPlayer) {
            if (
                pokemon.item &&
                pokemon.item.name === "たべのこし" &&
                pokemon.currentHp > 0 &&
                pokemon.currentHp < pokemon.maxHp
            ) {
                const heal = Math.floor(pokemon.maxHp * 1/ 16);
                pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp + heal);
                await showMessage(`${pokemon.name} は たべのこしで かいふくした！`);
                updateHpBars();
                await new Promise(resolve => setTimeout(resolve, 800));
                return await checkFainted(pokemon, isPlayer);
            }
            return false;
        }


        // くろいヘドロ：どくタイプは回復、それ以外はダメージ
        async function blackSludgeEffect(pokemon, isPlayer) {
            if (!pokemon || pokemon.item?.name !== 'くろいヘドロ' || pokemon.currentHp <= 0) return false;
            const curTypes = pokemon.teraActive ? [pokemon.teraType] : [].concat(pokemon.types || []);
            if (curTypes.includes('どく')) {
                if (pokemon.currentHp >= pokemon.maxHp) return false;
                const heal = Math.max(1, Math.floor(pokemon.maxHp / 16));
                pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp + heal);
                await showMessage(`${pokemon.name} は くろいヘドロで かいふくした！`);
                updateHpBars();
                await new Promise(resolve => setTimeout(resolve, 800));
                return false;
            }
            if (pokemon.ability === 'マジックガード') return false;
            const dmg = Math.max(1, Math.floor(pokemon.maxHp / 8));
            pokemon.currentHp = Math.max(0, pokemon.currentHp - dmg);
            await showMessage(`${pokemon.name} は くろいヘドロで ダメージを うけた！`);
            updateHpBars();
            await new Promise(resolve => setTimeout(resolve, 800));
            return await checkFainted(pokemon, isPlayer);
        }

        // ラムのみ：かえんだま等で状態異常になった場合もここで治す
        await applyLumBerry(playerPokemon);
        await applyLumBerry(opponentPokemon);

        // ⭐ きのみバスケット効果 ⭐
async function applyBerryBasketEffect(pokemon, isPlayer) {
    if (!pokemon.item || pokemon.item.name !== 'きのみバスケット') return false;

    const effect = Math.floor(Math.random() * 4);

    switch(effect) {
        case 0:
            pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp + Math.floor(pokemon.maxHp / 4));
            await showMessage(`${pokemon.name} の きのみバスケット！ `);
            await showMessage(`おいしいきのみを たべた！`);
            await showMessage(`HPが かいふくした！`);
            break;

        case 1:
            pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp + Math.floor(pokemon.maxHp / 5));
            await showMessage(`${pokemon.name} の きのみバスケット！ `);
            await showMessage(`こつぶのきのみを たべた！`);
            await showMessage(`HPが すこしかいふくした！`);
            break;

        case 2:
            pokemon.currentHp = Math.max(1, pokemon.currentHp - Math.floor(pokemon.maxHp * (1/5)));
            await showMessage(`${pokemon.name} の きのみバスケット！`);
            await showMessage(`にがいきのみだった…`);
            await showMessage(`HPが すこしへってしまった！`);
            break;    

        case 3:
            pokemon.currentHp = Math.max(1, pokemon.currentHp - Math.floor(pokemon.maxHp * (1/4)));
            await showMessage(`${pokemon.name} の きのみバスケット！`);
            await showMessage(`まずいきのみだった……`);
            await showMessage(`HPが おおきくへってしまった！`);
            break;
    }

    updateHpBars();
    await new Promise(resolve => setTimeout(resolve, 600));
    return pokemon.currentHp <= 0;
}
        return false;
    }

    async function handleStatusDamage(pokemon, isPlayer) {
    if (!pokemon || pokemon.currentHp <= 0) return false;
        if (pokemon.ability === 'マジックガード') {
            return false;
        }

        // ポイズンヒール：どく・もうどく状態のとき、ダメージの代わりにHPが回復する
        if (pokemon.ability === 'ポイズンヒール' && (pokemon.status === 'poison' || pokemon.status === 'toxic')) {
            if (pokemon.currentHp < pokemon.maxHp) {
                const poisonHealAmount = Math.max(1, Math.floor(pokemon.maxHp / 8));
                pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp + poisonHealAmount);
                await showMessage(`${pokemon.name} は ポイズンヒールで かいふくした！`);
                updateHpBars();
                await new Promise(resolve => setTimeout(resolve, 800));
            }
            return false;
        }

        let damage = 0;
    let message = '';

    switch (pokemon.status) {
        case 'burn':
            damage = Math.floor(pokemon.maxHp / 16);
            message = `${pokemon.name} は やけどの ダメージを うけた！`;
            break;

        case 'poison':
            damage = Math.floor(pokemon.maxHp / 8);
            message = `${pokemon.name} は どくの ダメージを うけた！`;
            break;

        case 'toxic': // ⭐猛毒
            if (!pokemon.toxicCounter) pokemon.toxicCounter = 1;

            damage = Math.floor(pokemon.maxHp * pokemon.toxicCounter / 16);
            message = `${pokemon.name} は もうどくで ダメージを うけた！`;

            pokemon.toxicCounter++; // ⭐ダメージ後に増やす
            break;

        case 'hypnosis':
            damage = Math.floor(pokemon.maxHp / 8);
            message = `${pokemon.name} は メンタルへの ダメージを うけた！`;
            break;
    }

        if (damage > 0 && pokemon.currentHp > 0) {
            pokemon.currentHp = Math.max(0, pokemon.currentHp - damage);
            await showMessage(message);
            updateHpBars();
            await new Promise(resolve => setTimeout(resolve, 1200));

            return await checkFainted(pokemon, isPlayer);
    }

    return false;
}

async function checkFainted(pokemon, isPlayer, attacker = null) {
    
    // 同じポケモンの瀕死処理を二重に実行しない
    if (pokemon._faintProcessed) {
        return false;
    }

    if (pokemon.currentHp > 0) {
        return false;
    }

    // 同じ瀕死ポケモンを複数回処理しない
    // （多段技や追加効果などから checkFainted が重複して呼ばれるのを防ぐ）
    if (pokemon.faintProcessed) {
        return false;
    }
    pokemon.faintProcessed = true;

    // 瀕死処理開始時点でロックする
pokemon._faintProcessed = true;

    const faintedSprite =
        isPlayer ? player.sprite : opponent.sprite;

    playRetroSound('faint');
    faintedSprite.classList.add('sprite-faint');
    onlineSendFaint(isPlayer);

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    await showMessage(
        `${isPlayer ? "" : "あいて の "}${pokemon.name} は たおれた${isPlayer ? "..." : "！"}`
    );

    // ========================================================
    // 倒れた表示のあとに、撃破した側の「敵を倒したとき」の特性を発動
    // ビーストブースト／しろのいななきは、必ず「○○は たおれた！」の
    // 表示が終わってから発動する。
    // ========================================================
    const faintRewardAttacker = attacker || pokemon.lastAttacker;

    if (
        faintRewardAttacker &&
        faintRewardAttacker.currentHp > 0 &&
        faintRewardAttacker.ability === "ビーストブースト"
    ) {
        const stats = {
            attack: faintRewardAttacker.attack,
            defense: faintRewardAttacker.defense,
            spAttack: faintRewardAttacker.spAttack,
            spDefense: faintRewardAttacker.spDefense,
            speed: faintRewardAttacker.speed
        };

        const highestStat = Object.keys(stats).reduce(
            (a, b) => stats[a] >= stats[b] ? a : b
        );

        faintRewardAttacker.statStages[highestStat] = Math.min(
            6,
            faintRewardAttacker.statStages[highestStat] + 1
        );

        const statNames = {
            attack: "こうげき",
            defense: "ぼうぎょ",
            spAttack: "とくこう",
            spDefense: "とくぼう",
            speed: "すばやさ"
        };

        await showMessage(
            `${faintRewardAttacker.name} の ビーストブースト！`
        );

        await showMessage(
            `${faintRewardAttacker.name} の ${statNames[highestStat]}が あがった！`
        );

        updateStatDisplay(
            faintRewardAttacker,
            faintRewardAttacker === playerPokemon
                ? document.getElementById('player-stat-display')
                : document.getElementById('opponent-stat-display')
        );
    }

    if (
        faintRewardAttacker &&
        faintRewardAttacker.currentHp > 0 &&
        faintRewardAttacker.ability === "しろのいななき"
    ) {
        faintRewardAttacker.statStages.attack = Math.min(
            6,
            faintRewardAttacker.statStages.attack + 1
        );

        await showMessage(
            `${faintRewardAttacker.name} の しろのいななき！`
        );

        await showMessage(
            `${faintRewardAttacker.name} の こうげきが あがった！`
        );

        updateStatDisplay(
            faintRewardAttacker,
            faintRewardAttacker === playerPokemon
                ? document.getElementById('player-stat-display')
                : document.getElementById('opponent-stat-display')
        );
    }

    // ========================================================
    // プレイヤー側
    // ========================================================
    if (isPlayer) {

        const nextIndex = playerTeam.findIndex(
            (pokemon, index) =>
                index !== playerActiveIndex &&
                pokemon.currentHp > 0
        );

        // 3匹すべて倒れた
        if (nextIndex === -1) {

            screenOverlay.classList.add('active');

            await new Promise(resolve =>
                setTimeout(resolve, 1500)
            );

            endGame(false);
            return true;
        }

        // 次のポケモンを選択させる
        forcedSwitchPending = true;

        // オーナー側が瀕死になった場合、参加側には4択のコマンドを出さず、
        // 「オーナーが次のポケモンを選んでいる」状態にする。
        // 交代前の入力状態を残すと、参加側がHP0/古いポケモンに対して
        // 技を選べるようになり、両端の進行がずれてしまう。
        if (difficulty === 'online' && onlineRole === 'host') {
            onlineSendState(
                'switch',
                'オーナーが 次のポケモンを えらんでいます…'
            );
        }

        await showForcedSwitchSelection();

        return false;
    }

    // ========================================================
    // 相手側
    // ========================================================

    // まだ生きている交代先があるか確認
    // 場を離れるポケモンに付いていたやどりぎは解除される。
    if (opponentPokemon) {
        opponentPokemon.seeded = false;
        opponentPokemon.seedSource = null;
    }

    const remainingOpponentIndexes = opponentTeam
        .map((pokemon, index) => ({ pokemon, index }))
        .filter(({ pokemon, index }) =>
            index !== opponentActiveIndex &&
            pokemon.currentHp > 0
        );

    // 相手の3匹すべて倒れたときだけ勝利
    if (remainingOpponentIndexes.length === 0) {

        await new Promise(resolve =>
            setTimeout(resolve, 500)
        );

        endGame(true);
        return true;
    }

    // 相手が人間の場合は、相手自身に交代先を選ばせる
    if (difficulty === "online" && onlineRole === "host") {
        // 相手側（ゲスト）が次のポケモンを選ぶ時間。
        // 「○○はどうする？」ではなく、交代待ちであることを明示する。
        const remoteAction = await onlineAskGuestToSwitch('faint');
        let nextIndex = remoteAction.actionType === 'switch' ? remoteAction.index : -1;
        if (!remainingOpponentIndexes.some(x => x.index === nextIndex)) {
            nextIndex = remainingOpponentIndexes[0].index;
        }

        opponentActiveIndex = nextIndex;
        opponentPokemon = opponentTeam[opponentActiveIndex];

        // ゲスト側にも「選んだポケモンが場に出た」状態を即時反映。
        // ここではメッセージだけでなく、交代後の activeIndex / HP / 状態も
        // state として送る。これを先に送らないと、ゲスト側が
        // 「○○をくりだした！」の表示だけで古い状態のまま止まることがある。
        onlineSendState('switch', `あいて は ${getShownName(opponentPokemon)} を くりだした！`);
    } else {
        let nextIndex = chooseBestOpponentSwitch();
        if (nextIndex === -1) nextIndex = remainingOpponentIndexes[0].index;
        opponentActiveIndex = nextIndex;
        opponentPokemon = opponentTeam[opponentActiveIndex];
    }

    // 相手は選んだ次のポケモンを出す

    // 相手も交代時に能力変化をリセット
    opponentPokemon.statStages = {
        attack: 0,
        defense: 0,
        spAttack: 0,
        spDefense: 0,
        speed: 0
    };
updateStatDisplay(
    opponentPokemon,
    document.getElementById('opponent-stat-display')
);

    await showMessage(
        `あいて は ${getShownName(opponentPokemon)} を くりだした！`
    );

    opponent.sprite.classList.remove('sprite-faint');

    const opponentShown =
        opponentPokemon.disguiseData || opponentPokemon;

    updateBattleNameLabel(opponentPokemon, opponent.nameEl, opponentShown.name);

    document.getElementById(
        'opponent-max-hp'
    ).textContent =
        opponentPokemon.maxHp;

    setPokemonSprite(opponent.sprite, opponentShown);
    updatePokemonFloatVisual(opponentPokemon, opponent.sprite);

    opponent.sprite.className =
        `mx-auto ${
            opponentPokemon.id === 'necrozma-ultra' ||
            opponentPokemon.id === 'eternatus-eternamax'
                ? 'h-28 sm:h-36 md:h-44'
                : 'h-24 sm:h-32 md:h-40'
        } object-contain transition-all duration-1000`;

    await handleAbilityEffectsOnEntry("opponent");

updateStatDisplay(
    opponentPokemon,
    document.getElementById('opponent-stat-display')
);

    updateHpBars();
    updateStatusMarkers();
    updateSubstituteMarkers();

    // オンライン対戦では、交代後の完全な状態をもう一度送る。
    // 特にゲストが先に倒されて交代した場合、この同期を入れることで
    // 「○○をくりだした！」のところで両端の処理がずれるのを防ぐ。
    if (difficulty === 'online' && onlineRole === 'host') {
        onlineSendState('switch', `あいて は ${getShownName(opponentPokemon)} を くりだした！`);
    }

    return false;
}
async function showForcedSwitchSelection() {

    battleMenu.style.display = 'none';
    movesContainer.style.display = 'none';

    const switchContainer =
        document.getElementById('switch-selection-container');

    if (switchContainer) {
        switchContainer.remove();
    }

    const container =
        document.createElement('div');

    container.id =
        'switch-selection-container';

    container.className =
        'fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60';

    const box =
        document.createElement('div');

    box.className =
        'nes-container is-rounded bg-white p-6 w-11/12 max-w-2xl';

    const title =
        document.createElement('p');

    title.className =
        'font-bold text-center mb-4';

    title.textContent =
        '次のポケモンを選んでください';

    box.appendChild(title);

    const grid =
        document.createElement('div');

    grid.className =
        'grid grid-cols-1 sm:grid-cols-3 gap-4';

    playerTeam.forEach(
        (pokemon, index) => {

            if (
                index === playerActiveIndex ||
                pokemon.currentHp <= 0
            ) {
                return;
            }

            const button =
                document.createElement('button');

            button.className =
                'nes-container bg-white p-4 cursor-pointer';

            button.innerHTML = `
                <p class="font-bold">
                    ${pokemon.name}
                </p>
                <p class="text-sm mt-2">
                    HP ${pokemon.currentHp} / ${pokemon.maxHp}
                </p>
            `;

            // カーソルを合わせたらポケモン詳細を表示
            button.addEventListener('mouseover', (e) => {
                selectionTooltip.innerHTML =
                    getTooltipContent(pokemon);

                selectionTooltip.style.display = 'block';

               let left = e.clientX + 20;
let top = e.clientY + 20;

                if (
                    left + selectionTooltip.offsetWidth >
                    window.innerWidth
                ) {
                    left =
                        e.pageX -
                        selectionTooltip.offsetWidth -
                        20;
                }

                if (
                    top + selectionTooltip.offsetHeight >
                    window.innerHeight + window.scrollY
                ) {
                    top =
                        e.pageY -
                        selectionTooltip.offsetHeight -
                        20;
                }

                selectionTooltip.style.left =
                    `${left}px`;

                selectionTooltip.style.top =
                    `${top}px`;
            });

            button.addEventListener('mousemove', (e) => {
                let left = e.pageX + 20;
                let top = e.pageY + 20;

                if (
                    left + selectionTooltip.offsetWidth >
                    window.innerWidth
                ) {
                    left =
                        e.pageX -
                        selectionTooltip.offsetWidth -
                        20;
                }

                if (
                    top + selectionTooltip.offsetHeight >
                    window.innerHeight + window.scrollY
                ) {
                    top =
                        e.pageY -
                        selectionTooltip.offsetHeight -
                        20;
                }

                selectionTooltip.style.left =
                    `${left}px`;

                selectionTooltip.style.top =
                    `${top}px`;
            });

            button.addEventListener('mouseout', () => {
                selectionTooltip.style.display = 'none';
            });

            button.onclick =
                async () => {
                    button.disabled = true;
                    hideSelectionTooltips();

                    if (onlineMode && onlineRole === 'guest') {
                        onlineGuestSendSwitch(index);
                        container.remove();
                        return;
                    }

                    await executeForcedSwitch(index);

                    container.remove();
                };

            grid.appendChild(button);
        }
    );

    box.appendChild(grid);
    container.appendChild(box);

    document.body.appendChild(container);
}
async function executeForcedSwitch(newIndex) {

    // ひんしによる強制交代でも、場を離れたポケモンのやどりぎ状態を解除。
    if (playerPokemon) {
        playerPokemon.seeded = false;
        playerPokemon.seedSource = null;
        playerPokemon.choiceLockedMove = null;
    }
    playerActiveIndex = newIndex;

    playerPokemon =
        playerTeam[playerActiveIndex];

    // 強制交代でも能力変化をリセット
    playerPokemon.statStages = {
        attack: 0,
        defense: 0,
        spAttack: 0,
        spDefense: 0,
        speed: 0
    };
updateStatDisplay(
    playerPokemon,
    document.getElementById('player-stat-display')
);

    const playerShown =
    playerPokemon.disguiseData ||
    playerPokemon;

updateBattleNameLabel(playerPokemon, player.nameEl, playerShown.name);

player.maxHpEl.textContent =
    playerPokemon.maxHp;

setPokemonSprite(player.sprite, playerShown, true);

player.sprite.className =
    `mx-auto ${
        playerPokemon.id === 'necrozma-ultra' ||
        playerPokemon.id === 'eternatus-eternamax'
            ? 'h-28 sm:h-36 md:h-44'
            : 'h-24 sm:h-32 md:h-40'
    } object-contain transition-all duration-1000`;

player.sprite.classList.remove(
    'sprite-faint'
);

    await showMessage(
    `${playerPokemon.name} を くりだした！`
);

if (await applyStealthRockOnEntry(playerPokemon)) {
    forcedSwitchPending = false;
    isBattleInProgress = false;
    return;
}

await handleAbilityEffectsOnEntry("player");

    updateHpBars();
    updateStatusMarkers();
    updateSubstituteMarkers();
    updateMoves();

    // オンラインでは「交代完了」と「次の入力開始」を別の状態として同期する。
    // ここで phase='switch' のまま送ると、参加側は交代後も「相手の行動待ち」と
    // 判断してしまい、HP0だった古いポケモンにコマンドが出たり、入力が止まる。
    // そのため、交代後の最新状態を送ったあと、両端を明確に「次の技選択」へ進める。
    if (difficulty === 'online' && onlineRole === 'host') {
        onlineSendState(
            'input',
            `${getShownName(playerPokemon)} を くりだした！ ${getShownName(playerPokemon)} は どうする？`
        );
    }

    forcedSwitchPending = false;

    battleMenu.style.display = 'grid';
    movesContainer.style.display = 'none';
    enableMoves();
}
// ============================================================
// AI：3vs3 通常ターンの交代判断
// 「このまま戦うより交代した方が明確に得」なら交代
// ============================================================

function shouldOpponentSwitch() {

    // かげふみ：交代できない
    if (isTrappedByShadowTag(opponentPokemon, playerPokemon)) {
        return false;
    }

    // 直前のターンに交代した場合、連続して交代しない
    if (opponentSwitchedLastTurn) {
        return false;
    }

    // EASYでは交代判断をしない
    if (difficulty === "easy") {
        return false;
    }

    if (
        !opponentPokemon ||
        !playerPokemon ||
        opponentPokemon.currentHp <= 0 ||
        playerPokemon.currentHp <= 0
    ) {
        return false;
    }

    // 交代候補
    const candidates = opponentTeam
        .map((pokemon, index) => ({
            pokemon,
            index
        }))
        .filter(({ pokemon, index }) =>
            index !== opponentActiveIndex &&
            pokemon.currentHp > 0
        );

    if (candidates.length === 0) {
        return false;
    }

    // V12: 行動表（自分の技/交代 x 相手の技/交代）から「負けない手」を選び、交代が最善なら交代する。
    if (difficulty !== "online" && window.AI_V12) {
        try {
            const v12Switch = window.AI_V12.shouldSwitch();
            if (typeof v12Switch === "boolean") return v12Switch;
        } catch (e) { console.warn('[AI V12] shouldSwitch', e); }
    }

    // ========================================================
    // 現在の対面を評価
    // ========================================================

    const currentAttack =
        getAIBestAttack(
            opponentPokemon,
            playerPokemon
        );

    const currentDefense =
        getAIBestAttack(
            playerPokemon,
            opponentPokemon
        );

    let stayScore = 0;

    if (currentAttack) {
        stayScore +=
            currentAttack.expected;

        // 確定KOできるなら基本的に居座る
        if (
            currentAttack.damage >=
            playerPokemon.currentHp
        ) {
            stayScore += 15000;
        }

        // 2発圏内
        else if (
            currentAttack.damage * 2 >=
            playerPokemon.currentHp
        ) {
            stayScore += 2500;
        }
    }

    if (currentDefense) {

        stayScore -=
            currentDefense.expected * 1.5;

        // 相手に確定KOされる
        if (
            currentDefense.damage >=
            opponentPokemon.currentHp
        ) {
            stayScore -= 15000;
        }

        // 2発圏内
        else if (
            currentDefense.damage * 2 >=
            opponentPokemon.currentHp
        ) {
            stayScore -= 3000;
        }
    }

    // ========================================================
    // 交代候補の中で一番強いポケモンを探す
    // ========================================================

    let bestSwitchIndex = -1;
    let bestSwitchScore = -Infinity;

    for (const candidate of candidates) {

        const pokemon =
            candidate.pokemon;

        let switchScore = 0;

        const attack =
            getAIBestAttack(
                pokemon,
                playerPokemon
            );

        const defense =
            getAIBestAttack(
                playerPokemon,
                pokemon
            );

        // 攻撃性能
        if (attack) {

            switchScore +=
                attack.expected * 2;

            // 確定KO
            if (
                attack.damage >=
                playerPokemon.currentHp
            ) {
                switchScore += 12000;
            }

            // 2発圏内
            else if (
                attack.damage * 2 >=
                playerPokemon.currentHp
            ) {
                switchScore += 3000;
            }

            const effectiveness =
                getAITypeEffectiveness(
                    attack.move,
                    pokemon,
                    playerPokemon
                );

            if (effectiveness >= 4) {
                switchScore += 3000;
            }
            else if (effectiveness >= 2) {
                switchScore += 1400;
            }
            else if (effectiveness <= 0.25) {
                switchScore -= 2000;
            }
            else if (effectiveness <= 0.5) {
                switchScore -= 800;
            }
        }

        // 防御性能
        if (defense) {

            switchScore -=
                defense.expected * 1.8;

            // 出した瞬間に倒される
            if (
                defense.damage >=
                pokemon.currentHp
            ) {
                switchScore -= 12000;
            }

            // 2発圏内
            else if (
                defense.damage * 2 >=
                pokemon.currentHp
            ) {
                switchScore -= 2500;
            }
        }

        // HP
        switchScore +=
            (
                pokemon.currentHp /
                pokemon.maxHp
            ) * 1500;

        if (
            switchScore >
            bestSwitchScore
        ) {
            bestSwitchScore =
                switchScore;

            bestSwitchIndex =
                candidate.index;
        }
    }

    if (bestSwitchIndex === -1) {
        return false;
    }

    // ========================================================
    // 交代する価値が十分あるか
    // ========================================================

    const advantage =
        bestSwitchScore -
        stayScore;

    // ハードなら積極的に交代
    if (
        difficulty === "hard" &&
        advantage >= 2500
    ) {
        return true;
    }

    // ノーマルはかなり明確な有利不利だけ
    if (
        (
            difficulty === "normal" ||
            difficulty === "ノーマル"
        ) &&
        advantage >= 5000
    ) {
        return true;
    }

    return false;
}
    
// ============================================================
// AI：3vs3 最強交代AI
// 自分・相手の残りポケモン全体を評価して交代先を決定
// ============================================================

function chooseBestOpponentSwitch() {

    // V12: 交代先も「出した後に負けにくいか」で選ぶ。失敗時は従来ロジック。
    if (difficulty !== "easy" && difficulty !== "online" && window.AI_V12) {
        try {
            const v12Index = window.AI_V12.chooseSwitch();
            if (Number.isInteger(v12Index) && v12Index >= 0 && v12Index !== opponentActiveIndex &&
                opponentTeam[v12Index] && opponentTeam[v12Index].currentHp > 0) return v12Index;
        } catch (e) { console.warn('[AI V12] chooseSwitch', e); }
    }

    const candidates = opponentTeam
        .map((pokemon, index) => ({
            pokemon,
            index
        }))
        .filter(({ pokemon, index }) =>
            index !== opponentActiveIndex &&
            pokemon.currentHp > 0
        );

    if (candidates.length === 0) {
        return -1;
    }

    // プレイヤー側の生存ポケモン
    const playerCandidates = playerTeam
        .filter(pokemon =>
            pokemon.currentHp > 0
        );

    let bestIndex = candidates[0].index;
    let bestScore = -Infinity;

    for (const candidate of candidates) {

        const pokemon = candidate.pokemon;

        if (!pokemon) continue;

        let score = 0;

        // ====================================================
        // ① HP
        // ====================================================

        const hpRate =
            pokemon.currentHp /
            pokemon.maxHp;

        score += hpRate * 3500;

        // ====================================================
        // ② 今出ているプレイヤーへの性能
        // ====================================================

        const activeBest =
            getAIBestAttack(
                pokemon,
                playerPokemon
            );

        if (activeBest) {

            const damage =
                activeBest.damage;

            const expected =
                activeBest.expected;

            score += expected * 2;

            // 確定KO
            if (
                damage >=
                playerPokemon.currentHp
            ) {
                score += 12000;
            }

            // 2発以内
            else if (
                damage * 2 >=
                playerPokemon.currentHp
            ) {
                score += 3500;
            }

            // 効果抜群
            const effectiveness =
                getAITypeEffectiveness(
                    activeBest.move,
                    pokemon,
                    playerPokemon
                );

            if (effectiveness >= 4) {
                score += 2500;
            }
            else if (effectiveness >= 2) {
                score += 1200;
            }
            else if (effectiveness <= 0.25) {
                score -= 1800;
            }
            else if (effectiveness <= 0.5) {
                score -= 700;
            }
        }

        // ====================================================
        // ③ プレイヤー側から受ける最大ダメージ
        // ====================================================

        let strongestIncoming = 0;

        for (const player of playerCandidates) {

            const playerBest =
                getAIBestAttack(
                    player,
                    pokemon
                );

            if (!playerBest) {
                continue;
            }

            const incoming =
                playerBest.damage;

            strongestIncoming =
                Math.max(
                    strongestIncoming,
                    incoming
                );
        }

        score -=
            strongestIncoming * 1.8;

        // 出した瞬間に倒される
        if (
            strongestIncoming >=
            pokemon.currentHp
        ) {
            score -= 12000;
        }

        // ====================================================
        // ④ 3匹全体に対する攻撃性能
        // ====================================================

        for (const player of playerCandidates) {

            const bestAttack =
                getAIBestAttack(
                    pokemon,
                    player
                );

            if (!bestAttack) {
                continue;
            }

            const damage =
                bestAttack.damage;

            const expected =
                bestAttack.expected;

            // 全体的な火力
            score +=
                expected * 0.8;

            // 確定KOできる相手
            if (
                damage >=
                player.currentHp
            ) {
                score += 4500;
            }

            // 2発圏内
            else if (
                damage * 2 >=
                player.currentHp
            ) {
                score += 1200;
            }

            // 3発圏内
            else if (
                damage * 3 >=
                player.currentHp
            ) {
                score += 300;
            }
        }

        // ====================================================
        // ⑤ タイプ相性：プレイヤー3匹全体
        // ====================================================

        let superEffectiveCount = 0;
        let resistedCount = 0;

        for (const move of pokemon.moves) {

            if (
                (move.currentPp ?? 0) <= 0 ||
                move.category === "status" ||
                !move.power
            ) {
                continue;
            }

            for (const player of playerCandidates) {

                const effectiveness =
                    getAITypeEffectiveness(
                        move,
                        pokemon,
                        player
                    );

                if (effectiveness >= 2) {
                    superEffectiveCount++;
                }

                if (
                    effectiveness > 0 &&
                    effectiveness <= 0.5
                ) {
                    resistedCount++;
                }
            }
        }

        score +=
            superEffectiveCount * 180;

        score +=
            resistedCount * 120;

        // ====================================================
        // ⑥ プレイヤー3匹の攻撃をどれだけ受けにくいか
        // ====================================================

        for (const player of playerCandidates) {

            for (const move of player.moves) {

                if (
                    (move.currentPp ?? 0) <= 0 ||
                    move.category === "status" ||
                    !move.power
                ) {
                    continue;
                }

                const effectiveness =
                    getAITypeEffectiveness(
                        move,
                        player,
                        pokemon
                    );

                if (effectiveness === 0) {
                    score += 700;
                }
                else if (effectiveness <= 0.25) {
                    score += 500;
                }
                else if (effectiveness <= 0.5) {
                    score += 250;
                }
                else if (effectiveness >= 4) {
                    score -= 1200;
                }
                else if (effectiveness >= 2) {
                    score -= 500;
                }
            }
        }

        // ====================================================
        // ⑦ 交代先が状態異常になっている場合
        // ====================================================

        if (
            pokemon.status &&
            pokemon.status !== "none"
        ) {
            score -= 700;
        }

        // ====================================================
        // ⑧ 交代先の素早さ
        // ====================================================

        const speed =
            getAIEffectiveStat(
                pokemon,
                "speed"
            );

        const playerFastestSpeed =
            playerCandidates.length > 0
                ? Math.max(
                    ...playerCandidates.map(
                        player =>
                            getAIEffectiveStat(
                                player,
                                "speed"
                            )
                    )
                )
                : 0;

        if (speed > playerFastestSpeed) {
            score += 800;
        }
        else if (
            speed >=
            playerFastestSpeed * 0.9
        ) {
            score += 300;
        }

        // ====================================================
        // ⑨ 残りの味方との役割重複を少し避ける
        // ====================================================

        for (const ally of opponentTeam) {

            if (
                ally === pokemon ||
                ally.currentHp <= 0
            ) {
                continue;
            }

            const allyTypes =
                Array.isArray(ally.types)
                    ? ally.types
                    : [ally.types];

            const myTypes =
                Array.isArray(pokemon.types)
                    ? pokemon.types
                    : [pokemon.types];

            const sharedType =
                myTypes.some(
                    type =>
                        allyTypes.includes(type)
                );

            if (sharedType) {
                score -= 80;
            }
        }

        // ====================================================
        // ⑩ 残りの相手全体に対して最低1匹は強く出られるか
        // ====================================================

        let favorableMatchups = 0;

        for (const player of playerCandidates) {

            let matchupScore = 0;

            // 自分からの最大火力
            const myBest =
                getAIBestAttack(
                    pokemon,
                    player
                );

            if (myBest) {
                matchupScore +=
                    myBest.expected;
            }

            // 相手からの最大火力
            const enemyBest =
                getAIBestAttack(
                    player,
                    pokemon
                );

            if (enemyBest) {
                matchupScore -=
                    enemyBest.expected;
            }

            if (matchupScore > 0) {
                favorableMatchups++;
            }
        }

        score +=
            favorableMatchups * 900;

        // ====================================================
        // ⑪ 完全に不利なポケモンは大幅減点
        // ====================================================

        let badMatchups = 0;

        for (const player of playerCandidates) {

            const myBest =
                getAIBestAttack(
                    pokemon,
                    player
                );

            const enemyBest =
                getAIBestAttack(
                    player,
                    pokemon
                );

            if (
                enemyBest &&
                myBest &&
                enemyBest.damage >=
                pokemon.currentHp &&
                myBest.damage <
                player.currentHp
            ) {
                badMatchups++;
            }
        }

        score -=
            badMatchups * 2500;

        // ====================================================
        // 最終判定
        // ====================================================

        if (score > bestScore) {

            bestScore =
                score;

            bestIndex =
                candidate.index;
        }
    }

    return bestIndex;
}
    function getStatModifier(stage) {
        if (stage >= 0) return (2 + stage) / 2;
        return 2 / (2 - stage);
    }
    function getPokemonSpeed(pokemon) {
        let speed = pokemon.speed * getStatModifier(pokemon.statStages.speed);
        if (isAncientBoostActive(pokemon) && getAncientBoostStat(pokemon) === "speed") speed *= 1.5;
        if (pokemon.status === 'paralyze') speed *= 0.5;
        speed *= getWeatherSpeedMultiplier(pokemon);
        if (pokemon.ability === 'かるわざ') {
            const holding = !!(pokemon.item && pokemon.item.name && pokemon.item.name !== 'なにも持たせない' && !pokemon.item.used);
            if (holding) pokemon.__unburdenHadItem = true;
            else if (pokemon.__unburdenHadItem) speed *= 2;
        }
        if (pokemon.item && pokemon.item.name === 'こだわりスカーフ') {
            speed *= 1.5;
        }
        return speed;
    }

async function applyGeigekiScopeOnEnter(pokemon) {
    const up = [];
    const down = [];

    if (pokemon.statStages.speed < 6) {
        pokemon.statStages.speed++;
        up.push('素早さ');
    }

    if (up.length === 0 && down.length === 0) return;

    let message = `${pokemon.name} の げいげきスコープ！\n`;

    if (up.length && down.length) {
        message += `${up.join('・')}が上がって、${down.join('・')}が下がった！`;
    } else if (up.length) {
        message += `${up.join('・')}が上がった！`;
    } else {
        message += `${down.join('・')}が下がった！`;
    }

    await showMessage(message);
    updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
    updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
}
    
    async function checkAndUseItem(pokemon) {
        if (pokemon.item && pokemon.item.name === "オボンの実" && !pokemon.item.used && pokemon.currentHp > 0 && pokemon.currentHp <= pokemon.maxHp / 2) {
            pokemon.item.used = true;
            const healAmount = Math.floor(pokemon.maxHp / 4);
            pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp + healAmount);
            await showMessage(`${pokemon.name} は オボンの実で かいふくした！`);
            updateHpBars();
            return true;
        }
        return false;
    }

    function isPokemonGrounded(pokemon) {
        if (!pokemon) return false;
        if (pokemon.grounded === false || pokemon.isGrounded === false) return false;
        if (pokemon.item?.name === 'ふうせん' && !pokemon.item.used) return false;
        const types = Array.isArray(pokemon.types) ? pokemon.types : [pokemon.types].filter(Boolean);
        return !types.includes('ひこう') && pokemon.ability !== 'ふゆう';
    }

    function calculateTypeEffectiveness(moveType, defenderTypes) {
        let totalMultiplier = 1;
        defenderTypes.forEach(defendingType => {
            totalMultiplier *= typeChart[moveType]?.[defendingType] ?? 1;
        });
        return totalMultiplier;
    }
    
function calculateDamage(move, attacker, defender) {

    // 実際に攻撃に使うタイプ
    let attackTypes = move.dynamicAppliedType
        ? [move.dynamicAppliedType]
        : Array.isArray(move.type)
            ? [...move.type]
            : [move.type];

    // スカイスキン
    // ノーマル技をひこうタイプとして扱う
    if (
        attacker.ability === "スカイスキン" &&
        attackTypes.includes("ノーマル") &&
        move.category !== "status"
    ) {
        attackTypes = attackTypes.map(type =>
            type === "ノーマル" ? "ひこう" : type
        );
    }

    // フェアリースキン：ノーマル技をフェアリータイプにする
    if (attacker.ability === "フェアリースキン" && attackTypes.includes("ノーマル") && move.category !== "status") {
        attackTypes = attackTypes.map(type => type === "ノーマル" ? "フェアリー" : type);
    }

    // フリーズスキン：ノーマル技をこおりタイプにする
    if (attacker.ability === "フリーズスキン" && attackTypes.includes("ノーマル") && move.category !== "status") {
        attackTypes = attackTypes.map(type => type === "ノーマル" ? "こおり" : type);
    }

    if (move.name === 'ウェザーボール') {
        const ballWeather = attacker.ability === 'メガソーラー' ? 'sun' : (weather?.type || 'none');
        const ballType = { sun: 'ほのお', rain: 'みず', sandstorm: 'いわ', snow: 'こおり' }[ballWeather];
        if (ballType) attackTypes = [ballType];
    }

    let attackType = attackTypes[0];

    let effectivenessMessage = '';
    const level = 50;
    const critStage = move.critPriority || 0;

const critRates = [
    1 / 24, // 通常
    1 / 8,  // +1
    1 / 2,  // +2
    1       // +3以上 確定
];

let isCrit =
    Math.random() <
    critRates[Math.min(critStage, 3)];
    const atkStageFix = (stage) =>
    isCrit && stage < 0 ? 0 : stage;

const defStageFix = (stage) =>
    isCrit && stage > 0 ? 0 : stage;
    if (
    defender.ability === "ばけのかわ" &&
    !defender.disguiseBroken
) {
    defender.disguiseBroken = true;

    if (defender.name === "ミミッキュ") {
        let sprite;

        defender.bustedSpriteFront =
            "https://play.pokemonshowdown.com/sprites/gen5/mimikyu-busted.png";
        defender.bustedSpriteBack =
            "https://play.pokemonshowdown.com/sprites/gen5-back/mimikyu-busted.png";

        if (defender === playerPokemon) {
            sprite = player.sprite;
            setPokemonSprite(sprite, defender, true);
        } else {
            sprite = opponent.sprite;
            setPokemonSprite(sprite, defender, false);
        }
        updatePokemonFloatVisual(defender, sprite);

    }

    return {
        damage: 0,
        effectivenessMessage: `${defender.name} の ばけのかわが はがれた！`
    };
}

        if (defender.ability === 'ふゆう' && attackTypes.includes('じめん')) return { damage: 0, effectivenessMessage: `${defender.name} の ふゆう` };
        if (defender.item?.name === 'ふうせん' && !defender.item.used && attackTypes.includes('じめん')) return { damage: 0, effectivenessMessage: `${defender.name} は ふうせんで ういている！` };
        if (defender.ability === 'れいたい' && attackTypes.includes('かくとう')) return { damage: 0, effectivenessMessage: `${defender.name} の れいたい` };
        if (defender.ability === 'ちくでん' && attackTypes.includes('でんき')) return { damage: 0, healing: Math.floor(defender.maxHp / 4) };
        // もらいび：ほのお技を受けない。自分のほのお技の威力が1.5倍になる
        if (defender.ability === 'もらいび' && attackTypes.includes('ほのお')) {
            defender.flashFireBoost = true;
            return { damage: 0, effectivenessMessage: `${defender.name} の もらいび！\nほのおわざの いりょくが あがった！` };
        }
        if (defender.ability === 'コンデンサー' && attackTypes.includes('でんき')) return { damage: 0, effectivenessMessage: `${defender.name} の コンデンサー` };

        // カタストロフィ：相手の現在HPの半分を固定ダメージで与える
        if (move.name === 'カタストロフィ') {
            return { damage: Math.max(1, Math.floor(defender.currentHp / 2)), effectivenessMessage: '' };
        }
        let attackStat, defenseStat;
        if (move.category === 'physical') {

    if (move.name === 'ボディプレス') {
        attackStat =
            attacker.defense *
            getStatModifier(atkStageFix(defender.ability === 'てんねん' ? 0 : attacker.statStages.defense));
} else {

    attackStat =
        attacker.attack *
        getStatModifier(atkStageFix(defender.ability === 'てんねん' ? 0 : attacker.statStages.attack));

    // こだいかっせい：攻撃が最高能力なら物理火力を上げる。
    if (isAncientBoostActive(attacker) && getAncientBoostStat(attacker) === "attack") {
        attackStat *= 1.3;
    }
    // ちからもち：物理技のこうげきが2倍
    if (attacker.ability === "ちからもち") attackStat *= 2;
    // はりきり：物理技のこうげきが1.5倍（命中は0.8倍）
    if (attacker.ability === "はりきり") attackStat *= 1.5;
    // どくぼうそう：どく・もうどく状態のとき物理技の威力が1.5倍
    if (attacker.ability === "どくぼうそう" && (attacker.status === "poison" || attacker.status === "toxic")) {
        attackStat *= 1.5;
    }
    // わざわいのおふだ
    if (defender.ability === "わざわいのおふだ") {
        attackStat *= 0.75;
    }
}

    let defenseStage = attacker.ability === 'てんねん' ? 0 : defender.statStages.defense;

if (move.name === "せいなるつるぎ" && defenseStage > 0) {
    defenseStage = 0;
}

defenseStat =
    defender.defense *
    getStatModifier(defStageFix(defenseStage));

// ふしぎなうろこ：状態異常のとき ぼうぎょが1.5倍
if (defender.ability === 'ふしぎなうろこ' && defender.status) defenseStat *= 1.5;

if (defender.item?.name === 'しんかのきせき' && canUseEviolite(defender)) {
    defenseStat *= 1.5;
}

if (isAncientBoostActive(defender) && getAncientBoostStat(defender) === "defense") {
    defenseStat *= 1.3;
}

// ゆき：こおりタイプの物理防御が1.5倍
if (weather.type === "snow" && defender.types.includes("こおり")) {
    defenseStat *= 1.5;
}

// わざわいのつるぎ
if (attacker.ability === "わざわいのつるぎ") {
    defenseStat *= 0.75;
}

}
else if (move.category === 'special') {

    attackStat =
    attacker.spAttack *
    getStatModifier(atkStageFix(defender.ability === 'てんねん' ? 0 : attacker.statStages.spAttack));

if (isAncientBoostActive(attacker) && getAncientBoostStat(attacker) === "spAttack") {
    attackStat *= 1.3;
}

// わざわいのうつわ
if (defender.ability === "わざわいのうつわ") {
    attackStat *= 0.75;
}

    defenseStat =
        defender.spDefense *
        getStatModifier(defStageFix(attacker.ability === 'てんねん' ? 0 : defender.statStages.spDefense));

    if (defender.item?.name === 'しんかのきせき' && canUseEviolite(defender)) {
        defenseStat *= 1.5;
    }

    if (isAncientBoostActive(defender) && getAncientBoostStat(defender) === "spDefense") {
        defenseStat *= 1.3;
    }

        // ゆき補正
    if (
        weather.type === "sandstorm" &&
        defender.types.includes("いわ")
    ) {
        defenseStat *= 1.5;
    }

    if (attacker.ability === "わざわいのたま") {
    defenseStat *= 0.75;
}

    if (defender.item?.name === "たいきゅうチョッキ") {
        defenseStat *= 1.5;
    }
}

        let movePower = move.power;
        if (move.name === 'ウェザーボール') {
            const ballWeather = attacker.ability === 'メガソーラー' ? 'sun' : (weather?.type || 'none');
            movePower = ballWeather === 'none' ? 50 : 100;
        }
        if (move.name === "おはかまいり") movePower = getLastRespectsPower(attacker);
        if ( move.name === "からげんき" && ( attacker.status === "burn" ||attacker.status === "poison" ||attacker.status === "toxic" ||attacker.status === "paralyze" )) { movePower *= 2; }
        if ( move.name === "ふっとう" && ( attacker.status === "burn" )) { movePower *= 2; }
        if (move.name === "てんびんのさいだん") {

    const attackerHpRate =
        attacker.currentHp / attacker.maxHp;

    const defenderHpRate =
        defender.currentHp / defender.maxHp;

    // 自分のHP割合が相手より低いほど威力アップ
    if (attackerHpRate < defenderHpRate) {

        const difference =
            defenderHpRate - attackerHpRate;

        // HP割合の差 × 100 を威力に加算
        movePower += Math.floor(difference * 100);
    }
}
        if ((attacker.ability === 'もうか' && attacker.currentHp / attacker.maxHp <= 1/3 && attackTypes.includes('ほのお')) || (attacker.ability === 'げきりゅう' && attacker.currentHp / attacker.maxHp <= 1/3 && attackTypes.includes('みず')) || (attacker.ability === 'しんりょく' && attacker.currentHp / attacker.maxHp <= 1/3 && attackTypes.includes('くさ')) || (attacker.ability === 'むしのしらせ' && attacker.currentHp / attacker.maxHp <= 1/3 && attackTypes.includes('むし'))) movePower *= 1.5;
        if (attacker.ability === 'テクニシャン' && move.power <= 60) movePower *= 1.5;
        if (attacker.item && attacker.item.name === 'こだわりハチマキ' && move.category === 'physical') movePower *= 1.5;
        if (attacker.item && attacker.item.name === 'こだわりメガネ' && move.category === 'special') movePower *= 1.5;
        if (attacker.item && attacker.item.name === 'ちからのハチマキ' && move.category === 'physical') movePower *= 1.1;
        if (attacker.item && attacker.item.name === 'ものしりメガネ' && move.category === 'special') movePower *= 1.1;
        if (attacker.item && attacker.item.name === 'ノーマルジュエル' && !attacker.item.used && move.category !== 'status' && attackTypes.includes('ノーマル')) movePower *= 1.3;
        if (attacker.item && attacker.item.name === 'なにも持たせない' && move.power <= 2000) movePower *= 1;
        // ちからずく：追加効果のある技の威力が1.3倍
        if (attacker.ability === 'ちからずく' && move.secondary) movePower *= 1.3;
        // そうだいしょう：倒された味方1匹ごとに威力+10%（最大5匹）
        if (attacker.ability === 'そうだいしょう') movePower *= 1 + Math.min(5, getFaintedAlliesCount(attacker)) * 0.1;
        if (attacker.ability === 'きずなへんげ' && move.category && move.power <= 2000) movePower *= 1.5;
        if (attacker.ability === 'フェアリースキン' && move.type === 'ノーマル' && move.category !== 'status') movePower *= 1.2; if ((attacker.ability === 'フェアリーオーラ' || (defender && defender.ability === 'フェアリーオーラ')) && attackTypes.includes('フェアリー')) movePower *= 1.33;
        if (attacker.ability === 'かたいツメ' && move.isContact) movePower *= 1.3;
        if (attacker.ability === 'がんじょうあご' && move.isburb) movePower *= 1.5;
        if (attacker.ability === 'きれあじ' && move.isSlicing) movePower *= 1.5;
        if (move.name === 'たたりめ' && defender.status) movePower *= 2;
        // アナライズ：相手より後に行動するとき威力1.3倍
        if (attacker.ability === 'アナライズ' && defender.hasMoved === true) movePower *= 1.3;
        if (attacker.ability === 'りゅうのあご' && attackTypes.includes('ドラゴン')) movePower *= 1.5;
        if (attacker.ability === "スカイスキン" && move.type === "ノーマル" && move.category !== "status") {movePower *= 1.2;}
        // フリーズスキン：ノーマル技がこおりタイプになり威力1.2倍
        if (attacker.ability === "フリーズスキン" && move.type === "ノーマル" && move.category !== "status") movePower *= 1.2;
        // もらいび：ほのお技を受けた後、自分のほのお技の威力が1.5倍
        if (attacker.ability === 'もらいび' && attacker.flashFireBoost && attackTypes.includes('ほのお')) movePower *= 1.5;
        // すじがねいり：はがね技の威力が1.5倍
        if (attacker.ability === 'すじがねいり' && attackTypes.includes('はがね')) movePower *= 1.5;
        // すなのちから：すなあらし中、いわ・じめん・はがね技の威力が1.3倍
        if (attacker.ability === 'すなのちから' && weather?.type === 'sandstorm' &&
            (attackTypes.includes('いわ') || attackTypes.includes('じめん') || attackTypes.includes('はがね'))) movePower *= 1.3;

const hasStatus =
    attacker.status &&
    attacker.status !== "none";

if (hasStatus && move.category === "physical" && attacker.ability === "こんじょう") {
    movePower *= 1.5;
}

// 天候補正・やけど補正は、公式どおり基本ダメージの計算後に掛ける
let weatherMult = 1;
if (weather.type === 'rain') {
    if (attackTypes.includes('みず')) weatherMult = 1.5;
    if (attackTypes.includes('ほのお')) weatherMult = 0.5;
}
if (weather.type === 'sun') {
    if (attackTypes.includes('ほのお')) weatherMult = 1.5;
    if (attackTypes.includes('みず')) weatherMult = 0.5;
}
// やけど：物理技のダメージ半減（こんじょう・からげんきは対象外。ボディプレスは対象）
const burnApplies = attacker.status === 'burn' && move.category === 'physical' && attacker.ability !== 'こんじょう' && move.name !== 'からげんき';
const attackerGrounded = isPokemonGrounded(attacker);
const defenderGrounded = isPokemonGrounded(defender);

// サイコフィールド：地面にいる使用者のエスパー技を1.3倍
if (field.type === 'psyco' && attackerGrounded && attackTypes.includes('エスパー')) movePower *= 1.3;
// ワイドフォース：サイコフィールド中、地面にいる使用者が使うと威力1.5倍
if (move.name === 'ワイドフォース' && field.type === 'psyco' && attackerGrounded) movePower *= 1.5;

// グラスフィールド：地面にいる使用者のくさ技を1.3倍。
// 地面にいる対象へのじしん等は威力半減。
if (field.type === 'grass') {
    if (attackerGrounded && attackTypes.includes('くさ')) movePower *= 1.3;
    if (defenderGrounded && ['じしん', 'じならし', 'マグニチュード'].includes(move.name)) movePower *= 0.5;
}

// エレキフィールド：地面にいる使用者のでんき技を1.3倍
if (field.type === 'electric' && attackerGrounded && attackTypes.includes('でんき')) movePower *= 1.3;

// トランジスタ：でんき技の威力が1.3倍
if (attacker.ability === 'トランジスタ' && attackTypes.includes('でんき')) movePower *= 1.3;

// ミストフィールド：地面にいる対象へのドラゴン技を半減
if (field.type === 'misty' && defenderGrounded && attackTypes.includes('ドラゴン')) movePower *= 0.5;

// きよめのしお：ゴーストタイプのわざのダメージを半減
if (defender.ability === 'きよめのしお' && attackTypes.includes('ゴースト')) movePower *= 0.5;

        let damage = Math.floor(Math.floor(Math.floor(2 * level / 5 + 2) * movePower * attackStat / defenseStat) / 50) + 2;
        // 公式の計算順：基本ダメージ → 天候 → 急所 → 乱数(16段階) → STAB → 相性 → やけど → その他
        if (weatherMult !== 1) damage = Math.floor(damage * weatherMult);
        if (isCrit) damage = Math.floor(damage * 1.5);
        damage = Math.floor(damage * (85 + Math.floor(Math.random() * 16)) / 100);

        // ステラ：各タイプ1回目の技が強化される（元タイプ一致は2倍、それ以外は1.2倍）
        let stellarBoostType = null;
        if (attacker.stellarActive) {
            attacker.stellarBoostedTypes = attacker.stellarBoostedTypes || [];
            const stellarT = attackTypes[0];
            if (stellarT && (!attacker.stellarBoostedTypes.includes(stellarT) || attacker.stellarCurrentMove === move)) {
                stellarBoostType = stellarT;
                if (!attacker.stellarBoostedTypes.includes(stellarT)) attacker.stellarBoostedTypes.push(stellarT);
                attacker.stellarCurrentMove = move;
            }
        }
        const originalAttackerTypes = attacker.teraActive && Array.isArray(attacker.originalTypes)
            ? attacker.originalTypes
            : (Array.isArray(attacker.types) ? attacker.types : [attacker.types].filter(Boolean));
        const hasOriginalStab = attackTypes.some(type => originalAttackerTypes.includes(type));
        const hasTeraStab = !!attacker.teraActive && attackTypes.includes(attacker.teraType);
        if (hasOriginalStab || hasTeraStab) {
            let stabMultiplier = 1.5;
            if (attacker.ability === 'てきおうりょく') {
                stabMultiplier = hasTeraStab && originalAttackerTypes.includes(attacker.teraType)
                    ? 2.25
                    : (hasOriginalStab ? 2 : 1.5);
            } else if (hasTeraStab && originalAttackerTypes.includes(attacker.teraType)) {
                stabMultiplier = 2;
            } else if (hasTeraStab) {
                stabMultiplier = 1.5;
            }
            if (stellarBoostType && hasOriginalStab) {
                stabMultiplier = attacker.ability === 'てきおうりょく' ? 2.25 : 2;
            }
            damage = Math.floor(damage * stabMultiplier);
        }
        if (stellarBoostType && !hasOriginalStab) damage = Math.floor(damage * 1.2);

       // 攻撃タイプが複数ある技は各タイプの相性を掛け合わせる。
// フリーズドライは、こおり技に対するみずタイプの耐性を弱点に置き換える。
const defenderTypesForDamage = defender.teraActive
    ? [defender.teraType]
    : (Array.isArray(defender.types) ? defender.types : [defender.types].filter(Boolean));
const typeMultiplier = attackTypes.reduce((moveMultiplier, attackingType) => {
    const againstDefender = defenderTypesForDamage.reduce((defMultiplier, defendingType) => {
        const multiplier = move.name === "フリーズドライ" && attackingType === "こおり" && defendingType === "みず"
            ? 2
            : (typeChart[attackingType]?.[defendingType] ?? 1);
        return defMultiplier * multiplier;
    }, 1);
    return moveMultiplier * againstDefender;
}, 1);
       let actualTypeMultiplier = typeMultiplier;

if (
    (attacker.ability === "きもったま" || attacker.ability === "しんがん") &&
    defenderTypesForDamage.includes("ゴースト") &&
    attackTypes.some(type => type === "ノーマル" || type === "かくとう") &&
    typeMultiplier === 0
) {
    // ゴーストタイプの無効だけを無視し、複合タイプ側の耐性・弱点は残す。
    actualTypeMultiplier = attackTypes.reduce((moveMultiplier, attackingType) => {
        const againstDefender = defenderTypesForDamage.reduce((defMultiplier, defendingType) => {
            const multiplier = defendingType === "ゴースト" && (attackingType === "ノーマル" || attackingType === "かくとう")
                ? 1
                : (typeChart[attackingType]?.[defendingType] ?? 1);
            return defMultiplier * multiplier;
        }, 1);
        return moveMultiplier * againstDefender;
    }, 1);
}

        if (isCrit) {
             effectivenessMessage = 'きゅうしょにあたった！';
        }
        else if (actualTypeMultiplier > 1) effectivenessMessage = "こうかは ばつぐんだ！";
        else if (actualTypeMultiplier < 1 && actualTypeMultiplier > 0) effectivenessMessage = "こうかは いまひとつの ようだ...";
        else if (actualTypeMultiplier === 0) effectivenessMessage = "こうかが ない みたいだ...";

        damage = Math.floor(damage * actualTypeMultiplier);
        if (burnApplies) damage = Math.floor(damage * 0.5);
        if (attacker.ability === 'ブレインフォース' && actualTypeMultiplier > 1) damage = Math.floor(damage * 1.25);
        if (defender.ability === 'マルチスケイル' && defender.currentHp === defender.maxHp && !defender.hasSubstitute) damage = Math.floor(damage * 0.5);
        if (defender.ability === 'はどうのぼうご' && move.isContact) damage = Math.floor(damage * 0.5);
        if (defender.ability === 'あついしぼう' && (attackTypes.includes('ほのお') || attackTypes.includes('こおり'))) damage = Math.floor(damage * 0.5);
        if (attacker.item?.name === 'たつじんのおび' && actualTypeMultiplier > 1) damage = Math.floor(damage * 1.2);
        if (attacker.ability === 'メガランチャー' && PULSE_MOVES.includes(move.name)) damage = Math.floor(damage * 1.5);
        if (defender.ability === 'フィルター' && actualTypeMultiplier > 1) damage = Math.floor(damage * 0.75);
        // 半減きのみ：効果ばつぐんのダメージを半減（消費は攻撃後の処理で行う）
        if (resistBerryApplies(defender, attackTypes, actualTypeMultiplier)) damage = Math.floor(damage * 0.5);
        if (attacker.item?.name === 'いのちのたま' && move.category !== 'status') damage = Math.floor(damage * 1.3);

        // ひかりのかべ・リフレクター・オーロラベールは急所に当たると無視される
        if (!isCrit) {
            if (defender.auroraVeil > 0) {
                damage = Math.floor(damage * 0.5);
            } else {
                if (move.category === 'physical' && defender.reflectTurns > 0) damage = Math.floor(damage * 0.5);
                if (move.category === 'special' && defender.lightScreenTurns > 0) damage = Math.floor(damage * 0.5);
            }
        }
        
let healing = 0;

if (move.name === "ギガドレイン" || move.name === "ウッドホーン" || move.name === "シャカシャカほう") {
    healing = Math.floor(damage / 2);
}

if (move.name === "きゅうけつ") {
    healing = Math.floor(damage / 2);
}

if (move.name === "ドレインパンチ") {
    healing = Math.floor(damage / 2);
}

if (move.name === "ドレインキッス") {
    healing = Math.floor(damage * 3 / 4);
}

if (move.name === "ソウルドレイン") {
    healing = Math.floor(damage * 3 / 4);
}

// サイコフィールドは地面にいる対象への先制技を防ぐ。
const blockedByPsychicField =
    field?.type === 'psyco' &&
    isPokemonGrounded(defender) &&
    (move.priority ?? 0) > 0 &&
    move.category !== 'status';

const finalDamage = blockedByPsychicField
    ? 0
    : Math.max(actualTypeMultiplier > 0 ? 1 : 0, damage);

return {
    damage: finalDamage,
    effectivenessMessage,
    healing
};
    }
    
    function updateStatusMarkers() {
        // PokeAPI spritesには状態異常専用マーカーがないため、状態ごとの視認しやすい記号で表示する。
        const statusMarkers = {
            burn: { label: 'やけど', color: '#ef4444' },
            freeze: { label: 'こおり', color: '#38bdf8' },
            paralyze: { label: 'まひ', color: '#facc15' },
            poison: { label: 'どく', color: '#a855f7' },
            toxic: { label: 'もうどく', color: '#710297' },
            sleep: { label: 'ねむり', color: '#71717a' }
        };
        [player, opponent].forEach(p => {
            const pokemon = p === player ? playerPokemon : opponentPokemon;
            if (pokemon && pokemon.status && statusMarkers[pokemon.status]) {
                const marker = statusMarkers[pokemon.status];
                p.statusEl.className = 'status-badge condition-marker';
                p.statusEl.style.display = 'inline-flex';
                p.statusEl.style.backgroundColor = marker.color;
                p.statusEl.textContent = marker.label;
                p.statusEl.title = marker.label;
                p.statusEl.setAttribute('aria-label', marker.label);
            } else if (p.statusEl) {
                p.statusEl.style.display = 'none';
                p.statusEl.textContent = '';
            }
        });
    }

    function updateHpBars() {
        // HP更新時に残りターン表示も同期する（ターン経過・ダイマックス解除を反映）。
        if (playerPokemon) updateBattleNameLabel(playerPokemon, player.nameEl);
        if (opponentPokemon) updateBattleNameLabel(opponentPokemon, opponent.nameEl);
        if (opponentPokemon) opponentAppearedIds.add(opponentPokemon.partyId || opponentPokemon.id);
        if(playerPokemon) {
            const playerHpPercent = (playerPokemon.currentHp / playerPokemon.maxHp) * 100;
            player.hpBar.style.width = `${playerHpPercent}%`;
            player.currentHpEl.textContent = Math.max(0, Math.round(playerPokemon.currentHp));
            updateHpBarColor(player.hpBar, playerHpPercent);
        }
        if(opponentPokemon){
            const opponentHpPercent = (opponentPokemon.currentHp / opponentPokemon.maxHp) * 100;
            opponent.hpBar.style.width = `${opponentHpPercent}%`;
            updateHpBarColor(opponent.hpBar, opponentHpPercent);
        }
        const opponentCurrentHpEl = document.getElementById("opponent-current-hp");
        const opponentMaxHpEl = document.getElementById("opponent-max-hp");
        if (opponentPokemon) {
            const opponentHpPercent = (opponentPokemon.currentHp / opponentPokemon.maxHp) * 100;
            if (opponentCurrentHpEl) opponentCurrentHpEl.textContent = ` ${Math.round(opponentHpPercent)}% `;
            if (opponentMaxHpEl) opponentMaxHpEl.textContent = "";
        } else {
            if (opponentCurrentHpEl) opponentCurrentHpEl.textContent = "";
            if (opponentMaxHpEl) opponentMaxHpEl.textContent = "";
        }
        updateSubstituteMarkers();
    }
    
    function updateHpBarColor(bar, percent) {
        bar.classList.remove('low', 'critical');
        if (percent < 20) bar.classList.add('critical');
        else if (percent < 50) bar.classList.add('low');
    }
     function updateSubstituteMarkers() {
    const playerSub = document.getElementById('player-substitute');
    const opponentSub = document.getElementById('opponent-substitute');

    if (playerSub) playerSub.style.display = playerPokemon?.hasSubstitute ? 'inline-block' : 'none';
    if (opponentSub) opponentSub.style.display = opponentPokemon?.hasSubstitute ? 'inline-block' : 'none';
}
// ============================================================
// バトルログ：表示されたメッセージをターンごとに記録し、いつでも見返せる
// ============================================================
const battleLog = [];            // { turn, text, kind }
let battleLogFinished = false;   // 前の対戦が終わっていたら、次のメッセージで新しいログを始める
let battleLogModal = null;

function battleLogKind(text) {
    if (/ひんし|たおれた|めのまえが|ひょうてい|じかんぎれ|もちじかん/.test(text)) return 'faint';
    if (/こうかは ばつぐん/.test(text)) return 'super';
    if (/こうかは いまひとつ|こうかが ない|こうかは ないようだ/.test(text)) return 'resist';
    if (/きゅうしょに あたった/.test(text)) return 'crit';
    if (/メガシンカ|テラスタル|ダイマックス|Zワザ|ゲッコウガ.*きずな/.test(text)) return 'form';
    if (/を くりだした|ひっこめた|もどれ|ゆけっ|いけっ|こうたい/.test(text)) return 'switch';
    if (/しょうぶ に かった|ひきわけ/.test(text)) return 'result';
    return 'normal';
}
function battleLogPush(text, opts) {
    if (typeof text !== 'string') return;
    const t = text.trim();
    if (!t) return;
    if (/は どうする[？?]?$/.test(t)) return; // 「どうする？」は記録しない
    if (battleLogFinished) { battleLog.length = 0; battleLogFinished = false; }
    const last = battleLog[battleLog.length - 1];
    if (opts && opts.dedupe && last && last.text === t && last.turn === currentTurn) return; // 通信の再送対策
    const entry = { turn: currentTurn, text: t, kind: (opts && opts.kind) || battleLogKind(t) };
    battleLog.push(entry);
    if (opts && opts.finish) battleLogFinished = true;
    if (battleLogModal && battleLogModal.isOpen()) battleLogModal.refresh();
}
const BATTLE_LOG_COLORS = {
    normal: '#cfd8dc', faint: '#e53935', super: '#fb8c00', resist: '#78909c',
    crit: '#8e24aa', form: '#7e57c2', switch: '#1e88e5', result: '#43a047'
};
function battleLogToText() {
    let out = '', turn = null;
    battleLog.forEach(e => {
        if (e.turn !== turn) { turn = e.turn; out += `${out ? '\n' : ''}【ターン ${turn}】\n`; }
        out += e.text + '\n';
    });
    return out;
}
function ensureBattleLogModal() {
    if (battleLogModal) return battleLogModal;
    const overlay = document.createElement('div');
    overlay.id = 'battle-log-modal';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:6000;background:rgba(0,0,0,.7);display:none;align-items:center;justify-content:center;padding:10px;';
    const panel = document.createElement('div');
    panel.style.cssText = 'background:#fff;color:#111;border:4px solid #111;border-radius:8px;width:min(580px,100%);height:min(82vh,720px);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,.5);';
    const head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 10px;background:#263238;color:#fff;flex:none;';
    const title = document.createElement('div');
    title.style.cssText = 'font-weight:700;font-size:1rem;flex:1;';
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button'; copyBtn.textContent = 'コピー';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button'; closeBtn.textContent = 'とじる';
    [copyBtn, closeBtn].forEach(b => { b.style.cssText = 'padding:5px 12px;border:2px solid #fff;border-radius:6px;background:#455a64;color:#fff;font-size:.85rem;cursor:pointer;'; });
    head.append(title, copyBtn, closeBtn);
    const body = document.createElement('div');
    body.style.cssText = 'flex:1;overflow-y:auto;padding:0 0 8px;background:#fafafa;-webkit-overflow-scrolling:touch;';
    const legend = document.createElement('div');
    legend.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px 12px;padding:5px 10px;background:#eceff1;font-size:.72rem;flex:none;border-top:1px solid #cfd8dc;';
    [['faint','ひんし・時間切れ'],['super','こうかばつぐん'],['resist','いまひとつ'],['crit','きゅうしょ'],['form','メガ・テラス等'],['switch','こうたい']].forEach(([k, label]) => {
        const i = document.createElement('span');
        i.innerHTML = `<span style="display:inline-block;width:10px;height:10px;background:${BATTLE_LOG_COLORS[k]};border-radius:2px;margin-right:4px;vertical-align:-1px;"></span>${label}`;
        legend.appendChild(i);
    });
    panel.append(head, body, legend);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    const render = (stickBottom) => {
        title.textContent = `📜 バトルログ（${battleLog.length}件）`;
        body.replaceChildren();
        if (!battleLog.length) {
            const empty = document.createElement('div');
            empty.style.cssText = 'padding:30px 10px;text-align:center;color:#78909c;font-size:.9rem;';
            empty.textContent = 'まだ ログが ありません';
            body.appendChild(empty);
            return;
        }
        let turn = null;
        let rowIdx = 0;
        battleLog.forEach(e => {
            if (e.turn !== turn) {
                turn = e.turn; rowIdx = 0;
                const h = document.createElement('div');
                h.style.cssText = 'position:sticky;top:0;z-index:1;padding:4px 10px;background:#37474f;color:#fff;font-weight:700;font-size:.85rem;letter-spacing:.05em;';
                h.textContent = `ターン ${turn}`;
                body.appendChild(h);
            }
            const row = document.createElement('div');
            const color = BATTLE_LOG_COLORS[e.kind] || BATTLE_LOG_COLORS.normal;
            const strong = e.kind === 'faint' || e.kind === 'result';
            row.style.cssText = `padding:6px 10px 6px 12px;border-left:5px solid ${color};font-size:.9rem;line-height:1.55;background:${rowIdx % 2 ? '#f1f4f6' : '#fff'};${strong ? 'font-weight:700;' : ''}word-break:break-word;`;
            row.textContent = e.text;
            body.appendChild(row);
            rowIdx++;
        });
        if (stickBottom) body.scrollTop = body.scrollHeight;
    };
    const api = {
        isOpen: () => overlay.style.display !== 'none',
        open() { overlay.style.display = 'flex'; render(true); },
        close() { overlay.style.display = 'none'; },
        refresh() {
            const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 60;
            render(nearBottom);
        }
    };
    closeBtn.onclick = api.close;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) api.close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && api.isOpen()) api.close(); });
    copyBtn.onclick = async () => {
        const text = battleLogToText();
        try { await navigator.clipboard.writeText(text); copyBtn.textContent = 'コピーしました'; }
        catch (err) {
            const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); copyBtn.textContent = 'コピーしました'; } catch (e2) { copyBtn.textContent = 'コピー失敗'; }
            ta.remove();
        }
        setTimeout(() => { copyBtn.textContent = 'コピー'; }, 1500);
    };
    battleLogModal = api;
    return api;
}
function openBattleLog() { ensureBattleLogModal().open(); }
// 「ログ」ボタン：対戦中は左上の一覧に、対戦が終わったあとはオープニング画面の右下に出す
function updateBattleLogButtons(active) {
    let inBattleBtn = document.getElementById('battle-log-button');
    if (active && !inBattleBtn) {
        const stack = document.getElementById('battle-status-stack');
        if (stack) {
            inBattleBtn = document.createElement('button');
            inBattleBtn.id = 'battle-log-button';
            inBattleBtn.type = 'button';
            inBattleBtn.className = 'text-sm bg-black/50 text-white p-1 rounded border border-white/60 cursor-pointer';
            inBattleBtn.textContent = '📜 ログ';
            inBattleBtn.onclick = openBattleLog;
            const teamBtn = document.getElementById('opponent-team-button');
            stack.insertBefore(inBattleBtn, teamBtn ? teamBtn.nextSibling : null);
        }
    }
    if (inBattleBtn) inBattleBtn.style.display = active ? '' : 'none';
    let fab = document.getElementById('battle-log-fab');
    const opening = document.getElementById('opening-screen');
    const showFab = !active && battleLog.length > 0 && !!opening && opening.style.display === 'block';
    if (showFab && !fab) {
        fab = document.createElement('button');
        fab.id = 'battle-log-fab';
        fab.type = 'button';
        fab.textContent = '📜 前回のバトルログ';
        fab.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:900;padding:8px 12px;border:3px solid #111;border-radius:8px;background:#fff;color:#111;font-size:.85rem;font-weight:700;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.4);';
        fab.onclick = openBattleLog;
        document.body.appendChild(fab);
    }
    if (fab) fab.style.display = showFab ? '' : 'none';
}

// ============================================================
// TOD（タイムオーバーデス）：試合時間20分・持ち時間7分
//  - 試合時間が切れたら、そのターンの終了時に判定で勝敗を決める
//    1. 生き残っているポケモンの数  2. 残りHPの割合  3. 残りHPの合計（実数値）
//    すべて同じなら引き分け
//  - 行動選択の「持ち時間」が先に0秒になると、判定を待たず敗北
// ============================================================
const TOD_MATCH_LIMIT = 20 * 60;
const TOD_THINK_LIMIT = 7 * 60;
const battleClock = { active: false, match: TOD_MATCH_LIMIT, think: TOD_THINK_LIMIT, pending: false, judging: false, timedOut: false, last: 0, gid: 0, hud: null };

function todFormat(sec) {
    const t = Math.max(0, Math.ceil(sec));
    return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
}
function todVisible(el) {
    return !!el && el.style.display !== 'none' && el.getClientRects().length > 0;
}
function todIsBattleActive() {
    const bs = document.getElementById('battle-screen');
    return !!bs && bs.style.display === 'block' && !battleEndProcessed && !!playerPokemon && !!opponentPokemon && playerTeam.length > 0;
}
// プレイヤーが行動（わざ・交代）を選んでいる最中か
function todPlayerThinking() {
    if (onlineMode && onlineWaitingForRemote) return false;
    if (document.getElementById('switch-selection-container')) return true; // ひんし後などの交代先選び
    if (isBattleInProgress) return false;
    const container = document.getElementById('moves-container');
    const buttons = container ? [...container.querySelectorAll('button')] : [];
    if (!buttons.length) return false;
    // 演出中は全ボタンが操作ロックされる。PP切れ・こだわり固定などで使えない技（opacity-50）は
    // 「選べる状態」の一部なので、それらだけが無効の場合は選択中として数える。
    const selectable = buttons.some(b => !b.disabled) || buttons.every(b => b.classList.contains('opacity-50'));
    if (!selectable) return false;
    return todVisible(document.getElementById('battle-menu')) || todVisible(container);
}
// 壁の残りターン表示（オーロラベール・リフレクター・ひかりのかべ）
function todUpdateScreenIndicator() {
    let el = document.getElementById('screen-indicator');
    if (!el) {
        const stack = document.getElementById('battle-status-stack');
        if (!stack) return;
        el = document.createElement('div');
        el.id = 'screen-indicator';
        el.className = 'text-sm bg-black/50 text-white p-1 rounded';
        el.style.lineHeight = '1.5';
        el.style.display = 'none';
        const weatherEl = document.getElementById('weather-indicator');
        stack.insertBefore(el, weatherEl ? weatherEl.nextSibling : null);
        if (!document.getElementById('screen-indicator-style')) {
            const st = document.createElement('style');
            st.id = 'screen-indicator-style';
            st.textContent = 'body.smartphone-mode #screen-indicator{font-size:10px !important;}';
            document.head.appendChild(st);
        }
    }
    const rows = [];
    const collect = (label, pokemon) => {
        if (!pokemon) return;
        [['auroraVeil', 'オーロラベール'], ['reflectTurns', 'リフレクター'], ['lightScreenTurns', 'ひかりのかべ']].forEach(([key, name]) => {
            if (pokemon[key] > 0) rows.push(`${label}: ${name}（残り${pokemon[key]}ターン）`);
        });
    };
    collect('じぶん', playerPokemon);
    collect('あいて', opponentPokemon);
    el.replaceChildren(...rows.map(text => { const d = document.createElement('div'); d.textContent = text; return d; }));
    el.style.display = rows.length ? 'block' : 'none';
}
function todEnsureHud() {
    if (battleClock.hud && document.body.contains(battleClock.hud)) return battleClock.hud;
    const stack = document.getElementById('battle-status-stack');
    if (!stack) return null;
    const el = document.createElement('div');
    el.id = 'battle-clock-display';
    el.className = 'text-sm bg-black/50 text-white p-1 rounded';
    el.style.lineHeight = '1.5';
    const m = document.createElement('div'); m.className = 'tod-match';
    const t = document.createElement('div'); t.className = 'tod-think';
    el.append(m, t);
    stack.insertBefore(el, stack.firstChild);
    battleClock.hud = el;
    return el;
}
function todRender(thinking) {
    const el = todEnsureHud();
    if (!el) return;
    el.style.display = '';
    const m = el.querySelector('.tod-match'), t = el.querySelector('.tod-think');
    m.textContent = '試合時間 ' + todFormat(battleClock.match);
    m.style.color = battleClock.match <= 60 ? '#ff6b6b' : '';
    t.textContent = (thinking ? '▶ ' : '') + 'もちじかん ' + todFormat(battleClock.think);
    t.style.color = battleClock.think <= 60 ? '#ff6b6b' : '';
}
// 時間切れ時点のチーム状況から勝敗を判定する
function todJudge() {
    const sum = (team) => ({
        alive: team.filter(p => p && p.currentHp > 0).length,
        cur: team.reduce((a, p) => a + Math.max(0, (p && p.currentHp) || 0), 0),
        max: team.reduce((a, p) => a + ((p && p.maxHp) || 0), 0)
    });
    const a = sum(playerTeam), b = sum(opponentTeam);
    const ra = a.max ? a.cur / a.max : 0, rb = b.max ? b.cur / b.max : 0;
    const pct = (r) => (Math.round(r * 1000) / 10) + '%';
    if (a.alive !== b.alive) {
        return { result: a.alive > b.alive ? 'win' : 'lose', reason: `のこりのポケモン　じぶん ${a.alive}ひき　あいて ${b.alive}ひき` };
    }
    if (Math.abs(ra - rb) > 1e-9) {
        return { result: ra > rb ? 'win' : 'lose', reason: `のこりHPの わりあい　じぶん ${pct(ra)}　あいて ${pct(rb)}` };
    }
    if (a.cur !== b.cur) {
        return { result: a.cur > b.cur ? 'win' : 'lose', reason: `のこりHPの ごうけい　じぶん ${a.cur}　あいて ${b.cur}` };
    }
    return { result: 'draw', reason: 'すべて おなじ だった！' };
}
function endGameDraw() {
    if (battleEndProcessed) return;
    battleEndProcessed = true;
    battleLogPush('ひきわけ！', { kind: 'result', finish: true });
    safeSessionStorage.removeItem('pokemonBattleInProgress');
    disableMoves();
    battleMenu.style.display = 'none';
    movesContainer.style.display = 'none';
    messageText.style.display = '';
    messageText.textContent = 'ひきわけ！';
    if (difficulty === 'online' && onlineRole === 'host') {
        onlineSendState('result', 'ひきわけ！');
        onlineSend({ type: 'result', guestWon: false, draw: true, ratingDelta: 0, recordResult: false });
        setTimeout(() => { onlineCleanup(); showOpeningScreen(); }, 1800);
        return;
    }
    // 引き分けはレート・連勝連敗・戦績を変えない
    setTimeout(() => { showOpeningScreen(); }, 1800);
}
async function todDoJudge() {
    if (battleClock.judging || battleEndProcessed) return;
    battleClock.judging = true;
    const gid = battleClock.gid;
    disableMoves();
    const j = todJudge();
    await showMessage('じかんぎれ！　たいせんは ひょうていに もちこまれた！', 2000);
    await showMessage(j.reason, 2400);
    if (battleEndProcessed || gid !== battleClock.gid) return;
    isBattleInProgress = false;
    if (j.result === 'draw') endGameDraw();
    else endGame(j.result === 'win');
}
// 持ち時間切れ：判定を待たずに敗北
async function todPlayerTimeout() {
    if (battleClock.timedOut || battleEndProcessed) return;
    battleClock.timedOut = true;
    const gid = battleClock.gid;
    disableMoves();
    const sw = document.getElementById('switch-selection-container');
    if (sw) sw.remove();
    await showMessage('もちじかんが なくなってしまった！', 1800);
    if (battleEndProcessed || gid !== battleClock.gid) return;
    executeSurrender();
}
function todTick() {
    const now = performance.now();
    const dt = battleClock.last ? Math.min(120, (now - battleClock.last) / 1000) : 0;
    battleClock.last = now;
    const active = todIsBattleActive();
    updateBattleLogButtons(active);
    if (!active) {
        if (battleClock.active) {
            battleClock.active = false;
            if (battleClock.hud) battleClock.hud.style.display = 'none';
            const si = document.getElementById('screen-indicator');
            if (si) si.style.display = 'none';
        }
        return;
    }
    if (!battleClock.active) { // 新しい対戦の開始
        battleClock.active = true;
        battleClock.gid++;
        battleClock.match = TOD_MATCH_LIMIT;
        battleClock.think = TOD_THINK_LIMIT;
        battleClock.pending = false;
        battleClock.judging = false;
        battleClock.timedOut = false;
    }
    const thinking = !battleClock.timedOut && !battleClock.judging && todPlayerThinking();
    if (battleClock.match > 0) {
        battleClock.match = Math.max(0, battleClock.match - dt);
        if (battleClock.match === 0) battleClock.pending = true;
    }
    if (thinking) {
        battleClock.think = Math.max(0, battleClock.think - dt);
        if (battleClock.think === 0) todPlayerTimeout();
    }
    todRender(thinking);
    todUpdateScreenIndicator();
    // 判定はホスト／1人用のみが行い、ターンの切れ目（演出が終わった後）で実行する
    if (battleClock.pending && !battleClock.judging && !battleClock.timedOut &&
        !(onlineMode && onlineRole === 'guest') &&
        !isBattleInProgress && !document.getElementById('switch-selection-container')) {
        todDoJudge();
    }
}
setInterval(todTick, 500);

// ============================================================
// CPUの降参：もうどうやっても勝てないと確定したときだけ、にげる
// ============================================================
// 「絶対に勝ち筋がない」を厳密に判定するため、次の条件を全て満たすときだけ降参する。
//   ・CPUの生き残り全員が、こちらの生き残り全員に一切ダメージを与えられない
//     （攻撃技が全てタイプ・特性で無効、または使える攻撃技がない）
//   ・どく・やけど・やどりぎ・設置技・すなあらし・接触ダメージなど、間接的な削りの手段もない
//   ・効果が読み切れない技（ゆびをふる・みやぶる等）や、ダメージにつながりうる技は
//     持っていない（許可リストにない技があれば「まだ勝ち筋あり」とみなす）
const CPU_SAFE_STATUS_MOVES = new Set([
    'つるぎのまい','めいそう','わるだくみ','りゅうのまい','ちょうのまい','からをやぶる','かげぶんしん',
    'ビルドアップ','ぼうぎょしじ','てっぺき','じこさいせい','はねやすめ','ねむる','まもる','みきり',
    'みがわり','リフレクター','ひかりのかべ','オーロラベール','こうそくいどう','でんじは',
    'キノコのほうし','さいみんじゅつ','くさぶえ','あくび','なきごえ','にらみつける','しっぽをふる',
    'ちからをすいとる','ほたるび','かたくなる','まるくなる','じこあんじ','ギアチェンジ','いやしのはどう'
]);
const CPU_RISKY_ABILITIES = ['さめはだ','てつのトゲ','ゆうばく','どくのトゲ','ほのおのからだ','せいでんき','ミイラ','のろわれボディ'];
const CPU_RISKY_ITEMS = ['ゴツゴツメット','くっつきバリ'];
const CPU_TYPE_VARIABLE_MOVES = ['テラバースト','ウェザーボール','ネイチャーパワー','ナチュラルギフト','さばきのつぶて','マルチアタック'];

function cpuHasNoWinningPath() {
    if (typeof onlineMode !== 'undefined' && onlineMode) return false;
    if (difficulty === 'online') return false;
    const cpuAlive = (opponentTeam || []).filter(p => p && p.currentHp > 0);
    const playerAlive = (playerTeam || []).filter(p => p && p.currentHp > 0);
    if (!cpuAlive.length || !playerAlive.length) return false;

    // 設置技・天候による間接ダメージが残っているなら、まだ勝ち筋はある
    if (playerStealthRock || playerSpikes) return false;
    if (weather && weather.type === 'sandstorm') return false;
    // こちら側に継続ダメージの手段が残っている場合
    for (const p of playerAlive) {
        if (['poison', 'toxic', 'burn'].includes(p.status)) return false;
        if (Object.keys(p).some(k => /perish|cursed|saltCured|seeded|nightmare|bound|trapped/i.test(k) && p[k])) return false;
    }

    for (const cpu of cpuAlive) {
        if (CPU_RISKY_ABILITIES.includes(cpu.ability)) return false;
        if (cpu.item && CPU_RISKY_ITEMS.includes(cpu.item.name || cpu.item)) return false;
        const usable = (cpu.moves || []).filter(m => m && ((m.currentPp ?? m.pp) > 0));
        // 技のPPが尽きるとわるあがきを使うため、ダメージを与えられる
        if (usable.length === 0) return false;
        for (const move of usable) {
            if (move.category === 'status') {
                if (!CPU_SAFE_STATUS_MOVES.has(move.name)) return false;
                continue;
            }
            if (CPU_TYPE_VARIABLE_MOVES.includes(move.name)) return false;
            // 攻撃技：こちらの生き残り全員に無効のときだけ「ダメージなし」とみなす
            for (const target of playerAlive) {
                let eff;
                try { eff = getAITypeEffectiveness(move, cpu, target); } catch (e) { return false; }
                if (!(eff <= 0)) return false;
            }
        }
    }
    return true;
}

async function cpuMaybeSurrender() {
    if (battleEndProcessed) return false;
    let hopeless = false;
    try { hopeless = cpuHasNoWinningPath(); } catch (e) { hopeless = false; }
    if (!hopeless) return false;
    await showMessage('あいては もう かてないと さとって にげだした！');
    endGame(true);
    return true;
}

function endGame(playerWon) {
    if (battleEndProcessed) return;
    battleEndProcessed = true;
    battleLogPush(playerWon ? 'しょうぶ に かった！' : 'めのまえが まっくら になった…', { kind: 'result', finish: true });
    // 勝敗確定時に一度だけ専用ジングルを再生する。
    playRetroSound(playerWon ? 'victory' : 'defeat');

    if (difficulty === "online" && onlineRole === "host") {
        safeSessionStorage.removeItem('pokemonBattleInProgress');
        disableMoves();
        const delta = playerWon ? (Math.floor(Math.random()*11)+10 + (winStreak + 1) * 3) : -(Math.floor(Math.random()*11)+10 + (loseStreak + 1) * 2);
        if (ratingEnabled) {
            if (playerWon) { winStreak++; loseStreak=0; winCount++; rating += delta; }
            else { loseStreak++; winStreak=0; loseCount++; rating=Math.max(1,rating+delta); }
            updateRating();
            saveMatchHistory(playerWon ? 'win' : 'lose', playerTeam, opponentTeam);
        } else updateRating();
        onlineSendState(
            'result',
            playerWon ? 'しょうぶ に かった！' : 'めのまえが まっくら になった…'
        );
        onlineSend({type:'result', guestWon:!playerWon, ratingDelta: ratingEnabled ? -delta : 0, recordResult: ratingEnabled});
        messageText.textContent = playerWon ? 'しょうぶ に かった！' : 'めのまえが まっくら になった…';
        setTimeout(() => { onlineCleanup(); showOpeningScreen(); }, 1800);
        return;
    }

    // ============================================================
    // 対戦終了：リロードしても「途中離脱」扱いにしない
    // ============================================================
    safeSessionStorage.removeItem(
        'pokemonBattleInProgress'
    );

    disableMoves();

    menu.style.display = "none";
    battleMenu.style.display = "none";
    movesContainer.style.display = "none";

    if (playerWon) {
        screenOverlay.classList.remove("active");
        winScreen.style.display = "flex";
        if (ratingEnabled) {
            const gain = Math.floor(Math.random() * 11) + 10;
            winStreak++;
            loseStreak = 0;
            rating += gain + winStreak * 3;
            winCount++;
        }
        winText.textContent = `しょうぶ に かった！`;
    } else {
        screenOverlay.classList.add("active");
        gameOverScreen.style.display = "flex";
        if (ratingEnabled) {
            const loss = Math.floor(Math.random() * 11) + 10;
            loseStreak++;
            winStreak = 0;
            rating = Math.max(1, rating - loss - loseStreak * 2);
            loseCount++;
        }
        gameOverText.textContent = `めのまえが まっくら になった...`;
    }

    updateRating();
    // レート変動OFFなら戦績・連勝連敗・履歴を一切変更しない。
    if (ratingEnabled) saveMatchHistory(playerWon ? 'win' : 'lose', playerTeam, opponentTeam);

    // 結果を少し表示してから、必ずオープニング画面へ戻る
    setTimeout(() => {
        showOpeningScreen();
    }, 1800);
}

    function showMessage(text, duration = 1500, messageAlreadyGuestView = false, guestMessageOverride = null) {
    battleLogPush(text);
    return new Promise(resolve => {
        messageText.style.display = '';
        // text は常にローカル画面（オーナーならオーナー視点）に表示する。
        messageText.textContent = text;

        // ホストは演出途中のメッセージとHP状態を逐次ゲストへ送る。
        // ゲスト向けの文面が別に指定されている場合、ローカル表示には流用しない。
        if (onlineMode && onlineRole === 'host' && onlineConn && onlineConn.open && playerTeam.length) {
            const outgoingMessage = guestMessageOverride !== null ? guestMessageOverride : text;
            const outgoingAlreadyGuestView = guestMessageOverride !== null || messageAlreadyGuestView;
            onlineSendState('event', outgoingMessage, outgoingAlreadyGuestView);
        }

        setTimeout(resolve, duration);
    });
}
    
    function disableMoves() { movesContainer.querySelectorAll('button').forEach(b => b.disabled = true); }
    function enableMoves() { 
        if(playerPokemon && playerPokemon.isRampaging) return;
        movesContainer.querySelectorAll('button').forEach(b => b.disabled = false); 
    }

    function resetGame() {
    gameId++;

    messageText.textContent = '';
    messageText.style.display = '';

    battleScreen.style.display = '';
    menu.style.display = '';

    gameOverScreen.style.display = '';
    winScreen.style.display = '';

    screenOverlay.classList.remove('active');

    enableMoves();

    playerPokemon = undefined;
    opponentPokemon = undefined;

    // 前のゲームのポケモン・選択内容を完全にリセット
    playerTeam = [];
    opponentTeam = [];
    playerActiveIndex = 0;
    opponentActiveIndex = 0;
    selectedPlayerKeys = [];
    selectedPlayerItemNames = [];
    selectedOpponentKeys = [];
    selectedOpponentItemNames = [];
    currentPlayerItemIndex = 0;
    currentOpponentItemIndex = 0;
    forcedSwitchPending = false;

    selectedPlayerKey = undefined;
    selectedPlayerItemName = undefined;
    selectedOpponentKey = undefined;
    selectedOpponentItemName = undefined;
    playerPokemon = undefined;
opponentPokemon = undefined;
isBattleInProgress = false;

    if (onlineMode) onlineCleanup();
    difficulty = undefined;
    currentTurn = 1;

    weather = { type: 'none', turns: 0 };
    field = { type: 'none', turns: 0 };
    // 前の試合の天候・フィールド表示・状態異常バッジを残さない。
    updateWeatherIndicator();
    updateFieldIndicator();
    updateStatusMarkers();

    showOpeningScreen();
}
    // いかく等で能力を下げられたときのだっしゅつパック判定（登場処理が終わってから交代する）
    async function handleAbilityEffectsOnEntry(side = "both") {
        const pBefore = playerPokemon, oBefore = opponentPokemon;
        const pStages = pBefore?.statStages ? { ...pBefore.statStages } : null;
        const oStages = oBefore?.statStages ? { ...oBefore.statStages } : null;
        const result = await handleAbilityEffectsOnEntryCore(side);
        const playerEntered = side === "player" || side === "both";
        const opponentEntered = side === "opponent" || side === "both";
        // 相手側が登場した場合は自分側、自分側が登場した場合は相手側が、いかく等の対象になる
        if ((playerEntered) && oBefore === opponentPokemon) {
            await checkEjectPack(playerPokemon, opponentPokemon, oStages);
        }
        if ((opponentEntered) && pBefore === playerPokemon) {
            await checkEjectPack(opponentPokemon, playerPokemon, pStages);
        }
        return result;
    }

    async function handleAbilityEffectsOnEntryCore(side = "both") {
    // 「場に出たとき」の特性は、実際に今回出てきた側だけ発動する。
    // これにより、相手が交代したときに自分の「いかく」などがもう一度発動するのを防ぐ。
    const playerEntered = side === "player" || side === "both";
    const opponentEntered = side === "opponent" || side === "both";

    // ブーストエナジー：こだいかっせいのポケモンが場に出た瞬間に発動メッセージを表示。
    // ダメージ計算などで先に発動済みになっていても、場に出た時点で未消費ならここで表示する。
    const ancientBoostStatLabels = {
        attack: "こうげき",
        defense: "ぼうぎょ",
        spAttack: "とくこう",
        spDefense: "とくぼう",
        speed: "すばやさ"
    };
    const activateBoosterEnergyOnEntry = async (pokemon) => {
        if (!pokemon || (pokemon.ability !== "こだいかっせい" && pokemon.ability !== "クォークチャージ") ||
            pokemon.item?.name !== "ブーストエナジー" || pokemon.boostEnergyConsumed) return;
        // はれ／エレキフィールドで発動中ならブーストエナジーは消費しない
        if (isParadoxFieldActive(pokemon)) return;

        pokemon.boostEnergyConsumed = true;
        pokemon.ancientBoostActivated = true;
        pokemon.pendingAncientBoostMessage = false;
        const boostedStat = getAncientBoostStat(pokemon);
        await showMessage(`${getShownName(pokemon)} の ${pokemon.ability}！`);
        await showMessage(`${ancientBoostStatLabels[boostedStat] || "能力"}が上がった！`);
    };

    if (playerEntered && playerPokemon.ability === "すなおこし" || opponentEntered && opponentPokemon.ability === "すなおこし") {
        weather.type = 'sandstorm';
        weather.turns = getWeatherRockTurns((opponentEntered && opponentPokemon.ability === "すなおこし") ? opponentPokemon : playerPokemon, 'sandstorm');
        await showMessage('すなあらしが ふきはじめた！');
    }

    if (playerEntered && playerPokemon.ability === "ゆきふらし" || opponentEntered && opponentPokemon.ability === "ゆきふらし") {
        weather.type = 'snow';
        weather.turns = getWeatherRockTurns((opponentEntered && opponentPokemon.ability === "ゆきふらし") ? opponentPokemon : playerPokemon, 'snow');
        await showMessage('ゆきが ふりはじめた！');
    }

    if (playerEntered && playerPokemon.ability === "あめふらし" || opponentEntered && opponentPokemon.ability === "あめふらし") {
        weather.type = 'rain';
        weather.turns = getWeatherRockTurns((opponentEntered && opponentPokemon.ability === "あめふらし") ? opponentPokemon : playerPokemon, 'rain');
        await showMessage('あめが ふりはじめた！');
    }

    if (playerEntered && playerPokemon.ability === "ひでり" || opponentEntered && opponentPokemon.ability === "ひでり") {
        weather.type = 'sun';
        weather.turns = getWeatherRockTurns((opponentEntered && opponentPokemon.ability === "ひでり") ? opponentPokemon : playerPokemon, 'sun');
        await showMessage('ひざしが つよくなった！');
    }

    if (playerEntered && playerPokemon.ability === "サイコメイカー" || opponentEntered && opponentPokemon.ability === "サイコメイカー") {
        field.type = 'psyco';
        field.turns = 5;
        await showMessage('あしもとが ふしぎなかんじに なった！');
    }

    if (playerEntered && playerPokemon.ability === "グラスメイカー" || opponentEntered && opponentPokemon.ability === "グラスメイカー") {
        field.type = 'grass';
        field.turns = 5;
        await showMessage('あしもとに くさが おいしげった！');
    }

    if (playerEntered && playerPokemon.ability === "ミストメイカー" || opponentEntered && opponentPokemon.ability === "ミストメイカー") {
        field.type = 'misty';
        field.turns = 5;
        await showMessage('あたりに ミストが たちこめた！');
    }

    // エレキメイカー：場に出たときエレキフィールドにする
    if (playerEntered && playerPokemon.ability === "エレキメイカー" || opponentEntered && opponentPokemon.ability === "エレキメイカー") {
        field.type = 'electric';
        field.turns = 5;
        await showMessage('あしもとに 電気が かけめぐる！');
        if (typeof updateFieldIndicator === 'function') updateFieldIndicator();
    }

    // こだいかっせい（はれ）・クォークチャージ（エレキフィールド）の発動、ブーストエナジーの発動
    if (playerEntered && playerPokemon) playerPokemon.paradoxFieldNotified = false;
    if (opponentEntered && opponentPokemon) opponentPokemon.paradoxFieldNotified = false;
    await syncParadoxFieldBoost(playerPokemon);
    await syncParadoxFieldBoost(opponentPokemon);
    if (playerEntered) await activateBoosterEnergyOnEntry(playerPokemon);
    if (opponentEntered) await activateBoosterEnergyOnEntry(opponentPokemon);

    // 場に出た直後は「登場して最初の技」（ねこだまし・であいがしら用）
    if (playerEntered && playerPokemon) playerPokemon.firstMovePending = true;
    if (opponentEntered && opponentPokemon) opponentPokemon.firstMovePending = true;

    // わざわい系特性：場に出たとき、どの能力が弱まったかを表示する
    const ruinAbilityLabels = {
        "わざわいのつるぎ": "ぼうぎょ",
        "わざわいのたま": "とくぼう",
        "わざわいのうつわ": "とくこう",
        "わざわいのおふだ": "こうげき"
    };
    const announceRuinAbility = async (pokemon, prefix) => {
        if (!pokemon) return;
        const statLabel = ruinAbilityLabels[pokemon.ability];
        if (!statLabel) return;
        await showMessage(`${prefix}${pokemon.name} の ${pokemon.ability}で\nまわりの ポケモンの ${statLabel}が 弱まった！`);
    };
    if (playerEntered) await announceRuinAbility(playerPokemon, 'じぶんの ');
    if (opponentEntered) await announceRuinAbility(opponentPokemon, 'あいての ');

    // いかく：場に出たとき相手のこうげきを1段階下げる
    if (
        playerEntered &&
        playerPokemon.ability === "いかく" &&
        opponentPokemon.ability !== "クリアボディ" &&
        opponentPokemon.ability !== "きもったま" &&
        opponentPokemon.ability !== "せいしんりょく" &&
        !isFlowerVeilProtected(opponentPokemon)
    ) {
        await showMessage(`じぶんの ${playerPokemon.name} の いかく！`);
        opponentPokemon.statStages.attack -= 1;
        await showMessage(`あいて の ${opponentPokemon.name} の こうげきが さがった！`);
        updateStatDisplay(
            opponentPokemon,
            document.getElementById('opponent-stat-display')
        );
    }

    if (
        opponentEntered &&
        opponentPokemon.ability === "いかく" &&
        playerPokemon.ability !== "クリアボディ" &&
        playerPokemon.ability !== "きもったま" &&
        playerPokemon.ability !== "せいしんりょく" &&
        !isFlowerVeilProtected(playerPokemon)
    ) {
        await showMessage(`あいて の ${opponentPokemon.name} の いかく！`);
        playerPokemon.statStages.attack -= 1;
        await showMessage(`じぶんの ${playerPokemon.name} の こうげきが さがった！`);
        updateStatDisplay(
            playerPokemon,
            document.getElementById('player-stat-display')
        );
    }

    // かわりもの：場に出たとき相手のポケモンにへんしんする
    if (playerEntered && playerPokemon.ability === 'かわりもの' && !playerPokemon.transformed && opponentPokemon && opponentPokemon.currentHp > 0) {
        await showMessage('じぶんの ' + playerPokemon.name + ' の かわりもの！');
        if (await performTransform(playerPokemon, opponentPokemon)) {
            await showMessage(playerPokemon.name + ' は ' + opponentPokemon.name + ' に へんしんした！');
        }
    }

    if (opponentEntered && opponentPokemon.ability === 'かわりもの' && !opponentPokemon.transformed && playerPokemon && playerPokemon.currentHp > 0) {
        await showMessage('あいての ' + opponentPokemon.name + ' の かわりもの！');
        if (await performTransform(opponentPokemon, playerPokemon)) {
            await showMessage(opponentPokemon.name + ' は ' + playerPokemon.name + ' に へんしんした！');
        }
    }

    // 場に出たときに発動する能力上昇系の特性
    if (playerEntered && playerPokemon.ability === "ダウンロード") {
        await showMessage(`じぶんの ${playerPokemon.name} の ダウンロード！`);
        if (opponentPokemon.defense < opponentPokemon.spDefense) {
            playerPokemon.statStages.attack++;
            await showMessage(`${playerPokemon.name} の こうげきが あがった！`);
            updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
        } else {
            playerPokemon.statStages.spAttack++;
            await showMessage(`${playerPokemon.name} の とくこうが あがった！`);
            updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
        }
    }

    if (opponentEntered && opponentPokemon.ability === "ダウンロード") {
        await showMessage(`あいての ${opponentPokemon.name} の ダウンロード！`);
        if (playerPokemon.defense < playerPokemon.spDefense) {
            opponentPokemon.statStages.attack++;
            await showMessage(`${opponentPokemon.name} の こうげきが あがった！`);
            updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
        } else {
            opponentPokemon.statStages.spAttack++;
            await showMessage(`${opponentPokemon.name} の とくこうが あがった！`);
            updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
        }
    }

    if (playerEntered && playerPokemon.ability === "かたいつぼ") {
        await showMessage(`じぶんの ${playerPokemon.name} の かたいつぼ！`);
        playerPokemon.statStages.defense++;
        playerPokemon.statStages.spDefense++;
        await showMessage(`${playerPokemon.name} の ぼうぎょと とくぼうが あがった！`);
        updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
    }

    if (opponentEntered && opponentPokemon.ability === "かたいつぼ") {
        await showMessage(`あいての ${opponentPokemon.name} の かたいつぼ！`);
        opponentPokemon.statStages.defense++;
        opponentPokemon.statStages.spDefense++;
        await showMessage(`${opponentPokemon.name} の ぼうぎょと とくぼうが あがった！`);
        updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
    }

    if (playerEntered && playerPokemon.ability === "たましいのうろこ") {
        await showMessage(`じぶんの ${playerPokemon.name} の たましいのうろこ！`);
        playerPokemon.statStages.defense++;
        playerPokemon.statStages.spDefense++;
        await showMessage(`${playerPokemon.name} の ぼうぎょと とくぼうが あがった！`);
        updateStatDisplay(playerPokemon, document.getElementById('player-stat-display'));
    }

    if (opponentEntered && opponentPokemon.ability === "たましいのうろこ") {
        await showMessage(`あいての ${opponentPokemon.name} の たましいのうろこ！`);
        opponentPokemon.statStages.defense++;
        opponentPokemon.statStages.spDefense++;
        await showMessage(`${opponentPokemon.name} の ぼうぎょと とくぼうが あがった！`);
        updateStatDisplay(opponentPokemon, document.getElementById('opponent-stat-display'));
    }

    updateWeatherIndicator();
    updateFieldIndicator();

}

    function formatRemainingTurns(turns) {
        return Number(turns) > 0 ? `（残り${turns}ターン）` : '';
    }

    function updateWeatherIndicator() {
    const battle = document.getElementById('battle-screen');
    if (battle) {
        battle.classList.remove('weather-sun', 'weather-rain', 'weather-sandstorm', 'weather-snow');
        if (['sun', 'rain', 'sandstorm', 'snow'].includes(weather.type)) {
            battle.classList.add('weather-' + weather.type);
        }
    }
    if (weather.type === 'sun') {
        weatherIndicator.textContent = `状態: はれ${formatRemainingTurns(weather.turns)}`;
        weatherIndicator.style.display = 'block';
    } else if (weather.type === 'sandstorm') {
        weatherIndicator.textContent = `状態: すなあらし${formatRemainingTurns(weather.turns)}`;
        weatherIndicator.style.display = 'block';
    } else if (weather.type === 'rain') {
        weatherIndicator.textContent = `状態: あめ${formatRemainingTurns(weather.turns)}`;
        weatherIndicator.style.display = 'block';
    } else if (weather.type === 'snow') {
        weatherIndicator.textContent = `状態: ゆき${formatRemainingTurns(weather.turns)}`;
        weatherIndicator.style.display = 'block';
    } else {
        weatherIndicator.style.display = 'none';
    }
}
function updateFieldIndicator() {
    const battle = document.getElementById('battle-screen');
    if (battle) {
        battle.classList.remove('field-grass', 'field-psyco', 'field-electric', 'field-misty');
        if (['grass', 'psyco', 'electric', 'misty'].includes(field.type)) {
            battle.classList.add('field-' + field.type);
        }
    }
    if (field.type === 'psyco') {
        fieldIndicator.textContent = `状態: サイコフィールド${formatRemainingTurns(field.turns)}`;
        fieldIndicator.style.display = 'block';
    } else if (field.type === 'grass') {
        fieldIndicator.textContent = `状態: グラスフィールド${formatRemainingTurns(field.turns)}`;
        fieldIndicator.style.display = 'block';
    } else if (field.type === 'electric') {
        fieldIndicator.textContent = `状態: エレキフィールド${formatRemainingTurns(field.turns)}`;
        fieldIndicator.style.display = 'block';
    } else if (field.type === 'misty') {
        fieldIndicator.textContent = `状態: ミストフィールド${formatRemainingTurns(field.turns)}`;
        fieldIndicator.style.display = 'block';
    } else {
        fieldIndicator.style.display = 'none';
    }
}


    function getPokemonCardImage(pokemonData, isPlayer = true, isShiny = false) {
    if (pokemonData.images) {
        return isPlayer ? (isShiny ? pokemonData.images.shinyBack : pokemonData.images.back)
                        : (isShiny ? pokemonData.images.shinyFront : pokemonData.images.front);
    }
    return `${POKE_API_BASE_URL}${pokemonData.id}.gif`; // 通常ポケモン
}

    restartButton.onclick = resetGame;
winRestartButton.onclick = resetGame;


// ============================================================
// リロードによる途中離脱判定
// ============================================================

const battleWasInProgress =
    safeSessionStorage.getItem('pokemonBattleInProgress') === 'true';

if (battleWasInProgress) {

    // 更新による敗北を1回だけ記録
    handleRefreshLoss();

}

// AI（ai-v12.js）へ渡す橋渡し。ゲーム本体はこの関数群の中にあるため、必要なものだけ公開する。
window.AI_BRIDGE = {
    getAIDamage: getAIDamage,
    getAIAccuracy: getAIAccuracy,
    calculateTypeEffectiveness: calculateTypeEffectiveness,
    getPokemonSpeed: getPokemonSpeed,
    hasChoiceItem: hasChoiceItem,
    createPokemonInstance: createPokemonInstance,
    pokemonBaseData: pokemonBaseData,
    customOriginalPokemonBaseData: customOriginalPokemonBaseData,
    hazards: () => ({ playerStealthRock, opponentStealthRock, playerSpikes, opponentSpikes }),
    getDifficulty: () => difficulty,
    getTurn: () => currentTurn,
    // テラスタル/ダイマックスの判断用（ダイ技への変換とルールのON/OFF）
    makeDynamaxMove: makeDynamaxMove,
    rules: () => ({ tera: !!teraRuleEnabled, dynamax: !!dynamaxRuleEnabled })
};

// 起動時は必ずオープニング画面から開始
// ここでも明示的に表示状態を指定して、初回起動時の表示漏れを防ぐ
openingScreen.style.display = 'block';
historyScreen.style.display = 'none';
gameContainer.style.display = 'none';
showOpeningScreen();
});

</script>

    <script src="ai.js"></script>
    <script src="ai-v12.js"></script>

</body>
</html>
