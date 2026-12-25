(() => {
  const stage = document.getElementById('blob-stage');
  const cursorAura = document.getElementById('cursor-aura');
  const btnReset = document.getElementById('btn-reset');
  const repulsionSlider = document.getElementById('repulsion-slider');
  const repulsionValue = document.getElementById('repulsion-value');

  const modal = document.getElementById('detail-modal');
  const modalCard = document.getElementById('detail-card');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalMood = document.getElementById('modal-mood');
  const modalMeta = document.getElementById('modal-meta');
  const modalNotes = document.getElementById('modal-notes');
  const modalPlayBtn = document.getElementById('modal-play-btn');
  const playIcon = document.getElementById('play-icon');
  const playerStatus = document.getElementById('player-status');
  const playerTime = document.getElementById('player-time');
  const playerProgress = document.getElementById('player-progress');
  const eqIndicator = document.getElementById('eq-indicator');

  if (!stage || !cursorAura || !modal) return;

  const ZINE_ITEMS = [
    {
      id: 'taifu',
      title: '『台風一過』',
      lines: ['“台風”が過ぎたあと', '晴天の中、荒れた街を歩く時'],
      fill: '#E5A992',
      stroke: '#F9E3D4',
      textAlign: 'left',
      textOffset: { x: 8, y: -2 },
      homeX: 0.25,
      homeY: 0.25,
      baseW: 325,
      baseH: 205,
      collisionRadius: 112,
      svgPath: 'M 42,46 C 72,34 94,16 124,16 C 154,16 172,38 202,26 C 232,14 268,32 276,62 C 282,84 274,98 294,116 C 314,134 294,160 256,170 C 218,180 184,180 144,178 C 104,176 74,198 46,192 C 22,186 24,146 22,116 C 20,86 6,62 42,46 Z',
      meta: '収録：Album『Fine』(1999) / 作詞・作曲：堀込高樹',
      notes: '嵐の去った後の澄み渡る青空と、どこか生々しい街の風景を切り取った名曲。爽やかなアコースティックの響きの中に、キリンジならではの少しシニカルで文学的な視点が光ります。'
    },
    {
      id: 'shirt-happiness',
      title: '『奴のシャツ』『ハピネス』',
      lines: ['キリンジのお洒落な歌詞・音楽性に', '食らわされたい時'],
      fill: '#7A463B',
      stroke: '#4A3531',
      textAlign: 'right',
      textOffset: { x: -10, y: -12 },
      homeX: 0.73,
      homeY: 0.26,
      baseW: 365,
      baseH: 225,
      collisionRadius: 120,
      svgPath: 'M 28,36 C 78,10 218,8 292,26 C 352,40 356,92 342,148 C 330,196 322,216 292,208 C 262,200 232,196 202,212 C 176,226 164,196 146,174 C 122,144 82,144 48,144 C 24,144 4,84 28,36 Z',
      meta: '収録：『奴のシャツ』(1998) / 『ハピネス』(2000)',
      notes: '洗練されたコードワークと、思わずニヤリとしてしまうウィットに富んだ言葉選びの真骨頂。軽やかなグルーヴに身を委ねながら、その圧倒的な音楽センスに酔いしれる2曲です。'
    },
    {
      id: 'jonathan',
      title: '『ジョナサン』',
      lines: ['逃げ出したい気持ちを', '前向きに後押ししてもらいたい時'],
      fill: '#834857',
      stroke: '#4A3875',
      textAlign: 'center',
      textOffset: { x: 0, y: -4 },
      homeX: 0.49,
      homeY: 0.52,
      baseW: 360,
      baseH: 220,
      collisionRadius: 118,
      svgPath: 'M 34,64 C 66,46 92,24 134,20 C 176,16 196,6 218,12 C 244,18 282,52 316,84 C 348,114 342,148 308,164 C 282,176 298,184 276,184 C 254,184 252,214 234,212 C 216,210 222,178 192,182 C 162,186 134,196 116,212 C 102,224 94,186 72,182 C 44,176 18,164 16,126 C 14,94 12,76 34,64 Z',
      meta: '収録：Single『牡牛座ラプソディ』c/w (1999) / 作詞・作曲：堀込高樹',
      notes: '日常のしがらみや閉塞感からふっと抜け出したくなる瞬間に聴きたい一曲。軽快なリズムと伸びやかなメロディが、背中を優しく、かつ粋に押し出してくれます。'
    },
    {
      id: 'shootin-star',
      title: '『SHOOTIN’ STAR』',
      lines: ['Suchmosのグルーブ感や', 'マイケル・ジャクソンの歌い方を感じたい時'],
      fill: '#B56E82',
      stroke: '#9471C9',
      textAlign: 'left',
      textOffset: { x: 6, y: 28 },
      homeX: 0.28,
      homeY: 0.77,
      baseW: 390,
      baseH: 265,
      collisionRadius: 132,
      svgPath: 'M 32,36 C 58,12 88,44 106,74 C 124,104 152,54 182,68 C 212,82 232,124 278,136 C 324,148 368,144 374,178 C 380,212 376,256 342,256 C 308,256 292,232 256,242 C 220,252 192,236 156,248 C 120,260 88,244 54,242 C 20,240 16,204 16,144 C 16,84 12,54 32,36 Z',
      meta: '収録：Album『3』(2000) / 作詞・作曲：堀込泰行',
      notes: 'タイトでうねるベースラインとソウルフルなファルセットが心地よいアーバン・ファンク。時代を超えて現代のバンドシーンとも共鳴する、極上のグルーヴを体感できます。'
    },
    {
      id: 'siren',
      title: '『サイレンの歌』',
      lines: ['夕暮れに気持ちが沈む時'],
      fill: '#978897',
      stroke: '#6CB4E4',
      textAlign: 'center',
      textOffset: { x: 4, y: 12 },
      homeX: 0.78,
      homeY: 0.76,
      baseW: 280,
      baseH: 235,
      collisionRadius: 108,
      svgPath: 'M 116,32 C 142,10 182,24 198,64 C 214,104 264,124 264,168 C 264,212 224,228 176,220 C 128,212 84,214 44,198 C 4,182 14,132 44,104 C 74,76 90,54 116,32 Z',
      meta: '収録：Single『グッデイ・グッバイ』c/w (2000) / 作詞・作曲：堀込泰行',
      notes: '日が落ちて空が群青色に染まる頃、理由もなく押し寄せる寂しさにそっと寄り添うバラード。儚く美しい旋律が、沈んだ心を静かに包み込んでくれます。'
    }
  ];

  const CHARM_SHAPES = {
    vinyl: {
      w: 60, h: 60, r: 25,
      path: 'M 30,6 C 43,6 54,17 54,30 C 54,43 43,54 30,54 C 17,54 6,43 6,30 C 6,17 17,6 30,6 Z M 30,18 C 23.4,18 18,23.4 18,30 C 18,36.6 23.4,42 30,42 C 36.6,42 42,36.6 42,30 C 42,23.4 36.6,18 30,18 Z M 30,25 C 27.2,25 25,27.2 25,30 C 25,32.8 27.2,35 30,35 C 32.8,35 35,32.8 35,30 C 35,27.2 32.8,25 30,25 Z'
    },
    cassette: {
      w: 68, h: 46, r: 24,
      path: 'M 12,8 L 56,8 C 59,8 61,10 61,13 L 61,33 C 61,36 59,38 56,38 L 12,38 C 9,38 7,36 7,33 L 7,13 C 7,10 9,8 12,8 Z M 21,18 C 18.2,18 16,20.2 16,23 C 16,25.8 18.2,28 21,28 C 23.8,28 26,25.8 26,23 C 26,20.2 23.8,18 21,18 Z M 47,18 C 44.2,18 42,20.2 42,23 C 42,25.8 44.2,28 47,28 C 49.8,28 52,25.8 52,23 C 52,20.2 49.8,18 47,18 Z M 18,33 L 50,33 L 47,38 L 21,38 Z'
    },
    quarterRest: {
      w: 44, h: 64, r: 21,
      path: 'M 20,9 L 31,21 L 21,31 L 31,42 C 26,43 22,46 23,51 C 24,54 27,56 30,56 C 22,58 15,53 15,46 C 15,42 18,39 22,38 L 14,29 L 23,20 L 16,12 Z'
    },
    pick: {
      w: 54, h: 54, r: 22,
      path: 'M 27,8 C 36,8 46,16 46,24 C 46,34 34,47 27,47 C 20,47 8,34 8,24 C 8,16 18,8 27,8 Z'
    },
    coffeeCup: {
      w: 62, h: 54, r: 23,
      path: 'M 11,14 L 42,14 L 42,29 C 42,38 35,43 26.5,43 C 18,43 11,38 11,29 Z M 42,18 L 48,18 C 52,18 54,21 54,25 C 54,29 52,32 48,32 L 42,32 L 42,28 L 47,28 C 49,28 50,27 50,25 C 50,23 49,22 47,22 L 42,22 Z M 8,45 L 45,45 L 43,48 L 10,48 Z'
    },
    wineGlass: {
      w: 48, h: 64, r: 22,
      path: 'M 14,9 L 34,9 L 35,23 C 35,31 30,36 25.5,36.5 L 25.5,51 L 34,53 L 34,56 L 14,56 L 14,53 L 22.5,51 L 22.5,36.5 C 18,36 13,31 13,23 Z'
    },
    glasses: {
      w: 74, h: 42, r: 23,
      path: 'M 7,14 L 12,14 C 14,11 26,11 29,15 L 33,17 L 41,17 L 45,15 C 48,11 60,11 62,14 L 67,14 L 67,18 L 63,18 C 63,27 57,32 51,32 C 45,32 41,27 41,20 L 33,20 C 33,27 29,32 23,32 C 17,32 11,27 11,18 L 7,18 Z M 21,15 C 16,15 14,18 14,22 C 14,26 17,29 22,29 C 27,29 30,26 30,21 C 30,17 26,15 21,15 Z M 53,15 C 48,15 44,17 44,21 C 44,26 47,29 52,29 C 57,29 60,26 60,22 C 60,18 58,15 53,15 Z'
    },
    nib: {
      w: 48, h: 62, r: 21,
      path: 'M 24,7 L 37,33 L 32,45 L 34,53 L 14,53 L 16,45 L 11,33 Z M 24,7 L 24,27 M 24,27 C 21.8,27 20,28.8 20,31 C 20,33.2 21.8,35 24,35 C 26.2,35 28,33.2 28,31 C 28,28.8 26.2,27 24,27 Z'
    },
    key: {
      w: 66, h: 44, r: 22,
      path: 'M 18,10 C 24.5,10 29,14.5 29.8,20 L 58,20 L 58,25 L 54,25 L 54,31 L 49,31 L 49,25 L 44,25 L 44,30 L 39,30 L 39,25 L 29.8,25 C 29,30.5 24.5,35 18,35 C 11,35 6,29.5 6,22.5 C 6,15.5 11,10 18,10 Z M 18,16 C 14.5,16 12,18.8 12,22.5 C 12,26.2 14.5,29 18,29 C 21.5,29 24,26.2 24,22.5 C 24,18.8 21.5,16 18,16 Z'
    },
    stamp: {
      w: 54, h: 60, r: 23,
      path: 'M 10,8 Q 14,11 18,8 Q 22,11 27,8 Q 32,11 36,8 Q 40,11 44,8 Q 42,14 44,19 Q 42,24 44,30 Q 42,36 44,41 Q 42,46 44,52 Q 40,49 36,52 Q 32,49 27,52 Q 22,49 18,52 Q 14,49 10,52 Q 12,46 10,41 Q 12,36 10,30 Q 12,24 10,19 Q 12,14 10,8 Z M 16,15 L 38,15 L 38,45 L 16,45 Z'
    },
    moon: {
      w: 56, h: 56, r: 23,
      path: 'M 36,10 C 23,11 14,22 16,35 C 18,46 29,52 40,48 C 31,46 25,38 26,28 C 27,20 32,14 39,11 C 38,10 37,10 36,10 Z'
    },
    sparkle: {
      w: 48, h: 48, r: 19,
      path: 'M 24,4 C 25.5,17 31,22.5 44,24 C 31,25.5 25.5,31 24,44 C 22.5,31 17,25.5 4,24 C 17,22.5 22.5,17 24,4 Z'
    },
    orbit: {
      w: 68, h: 46, r: 23,
      path: 'M 34,14 C 39,14 43,18 43,23 C 43,28 39,32 34,32 C 29,32 25,28 25,23 C 25,18 29,14 34,14 Z M 8,26 C 7,20 19,14 34,12 C 49,10 61,13 61,19 C 61,25 49,31 34,33 C 19,35 8,32 8,26 Z'
    },
    bean: {
      w: 68, h: 48, r: 24,
      path: 'M 14,22 C 16,11 31,9 44,13 C 56,17 61,27 55,35 C 49,42 38,37 30,36 C 21,35 12,33 14,22 Z'
    },
    pebble: {
      w: 64, h: 52, r: 24,
      path: 'M 16,16 C 24,9 42,10 50,18 C 58,26 55,39 45,43 C 34,47 18,45 12,36 C 7,29 9,22 16,16 Z'
    }
  };

  const DECORATIVE_CHARMS = [
    { type: 'glasses',     homeX: 0.48, homeY: 0.12, fill: '#7A463B', stroke: '#FFF8F2', rot: -6, scale: 1.05 },
    { type: 'sparkle',     homeX: 0.08, homeY: 0.13, fill: 'transparent', stroke: '#FFF8F2', rot: 14, scale: 0.92 },
    { type: 'coffeeCup',   homeX: 0.49, homeY: 0.30, fill: '#E5A992', stroke: '#4A3531', rot: 7, scale: 0.96 },
    { type: 'vinyl',       homeX: 0.93, homeY: 0.12, fill: '#4A3531', stroke: '#FFF8F2', rot: -15, scale: 0.95 },
    { type: 'stamp',       homeX: 0.07, homeY: 0.38, fill: '#978897', stroke: '#FFF8F2', rot: 12, scale: 0.92 },
    { type: 'cassette',    homeX: 0.14, homeY: 0.49, fill: '#E5A992', stroke: '#4A3531', rot: -14, scale: 1.02 },
    { type: 'moon',        homeX: 0.87, homeY: 0.47, fill: '#6CB4E4', stroke: '#FFF8F2', rot: -18, scale: 1.0 },
    { type: 'pick',        homeX: 0.31, homeY: 0.43, fill: '#B56E82', stroke: '#FFF8F2', rot: -22, scale: 0.88 },
    { type: 'pebble',      homeX: 0.69, homeY: 0.42, fill: '#7A463B', stroke: '#4A3531', rot: 15, scale: 0.92 },
    { type: 'wineGlass',   homeX: 0.94, homeY: 0.59, fill: '#834857', stroke: '#FFF8F2', rot: 14, scale: 0.95 },
    { type: 'quarterRest', homeX: 0.25, homeY: 0.56, fill: '#FFF8F2', stroke: '#4A3531', rot: 12, scale: 0.92 },
    { type: 'nib',         homeX: 0.58, homeY: 0.72, fill: '#E2B46D', stroke: '#4A3531', rot: 22, scale: 1.02 },
    { type: 'bean',        homeX: 0.54, homeY: 0.88, fill: '#834857', stroke: '#9471C9', rot: -8, scale: 1.02 },
    { type: 'key',         homeX: 0.07, homeY: 0.67, fill: '#E2B46D', stroke: '#FFF8F2', rot: -28, scale: 0.95 },
    { type: 'orbit',       homeX: 0.63, homeY: 0.59, fill: 'transparent', stroke: '#6CB4E4', rot: -12, scale: 0.94 },
    { type: 'vinyl',       homeX: 0.93, homeY: 0.88, fill: '#7A463B', stroke: '#F9E3D4', rot: 18, scale: 0.94 },
    { type: 'sparkle',     homeX: 0.46, homeY: 0.76, fill: '#FFF8F2', stroke: '#FFF8F2', rot: 20, scale: 0.8 },
    { type: 'pick',        homeX: 0.66, homeY: 0.92, fill: '#978897', stroke: '#FFF8F2', rot: 28, scale: 0.9 },
    { type: 'coffeeCup',   homeX: 0.13, homeY: 0.93, fill: 'rgba(255, 248, 242, 0.2)', stroke: '#F9E3D4', rot: -8, scale: 0.88 },
    { type: 'pebble',      homeX: 0.40, homeY: 0.93, fill: '#E5A992', stroke: '#7A463B', rot: -14, scale: 0.88 },
    { type: 'stamp',       homeX: 0.75, homeY: 0.55, fill: '#B56E82', stroke: '#4A3875', rot: -15, scale: 0.84 },
    { type: 'moon',        homeX: 0.41, homeY: 0.35, fill: 'rgba(255, 248, 242, 0.18)', stroke: '#F9E3D4', rot: 32, scale: 0.82 }
  ];

  let stageRect = stage.getBoundingClientRect();
  let scaleFactor = 1;
  let repulsionStrength = 1.0;
  const blobs = [];

  const pointer = {
    x: -9999, y: -9999, prevX: -9999, prevY: -9999,
    vx: 0, vy: 0, active: false,
    draggingBlob: null, dragOffsetX: 0, dragOffsetY: 0,
    downX: 0, downY: 0, movedDistance: 0
  };

  let isPlaying = false;
  let playTimer = null;
  let playSeconds = 0;

  function computeResponsiveScale() {
    const w = stageRect.width;
    if (w < 460) scaleFactor = 0.64;
    else if (w < 680) scaleFactor = 0.78;
    else if (w < 900) scaleFactor = 0.9;
    else scaleFactor = 1.0;
  }

  function initBlobs() {
    stageRect = stage.getBoundingClientRect();
    computeResponsiveScale();

    ZINE_ITEMS.forEach((item, index) => {
      const el = document.createElement('div');
      el.className = 'blob-entity';
      el.dataset.id = item.id;
      el.style.zIndex = '15';

      const w = item.baseW * scaleFactor;
      const h = item.baseH * scaleFactor;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;

      const alignClass =
        item.textAlign === 'right' ? 'align-right' :
        item.textAlign === 'center' ? 'align-center' : 'align-left';

      el.innerHTML = `
        <svg viewBox="0 0 ${item.baseW} ${item.baseH}" preserveAspectRatio="none">
          <path class="blob-path" d="${item.svgPath}" fill="${item.fill}" stroke="${item.stroke}" stroke-width="2.4" stroke-linejoin="round" />
        </svg>
        <div class="blob-text-wrap ${alignClass}" style="transform: translate(${item.textOffset.x * scaleFactor}px, ${item.textOffset.y * scaleFactor}px);">
          <div class="zine-song-title" style="font-size: ${Math.max(13, 18.5 * scaleFactor)}px;">${item.title}</div>
          <div class="zine-song-desc" style="font-size: ${Math.max(10.5, 12.5 * scaleFactor)}px;">
            ${item.lines.map((line) => `<div>${line}</div>`).join('')}
          </div>
        </div>
      `;

      stage.appendChild(el);

      const restAngle = (index % 2 === 0 ? 1 : -1) * 0.7;
      const blobObj = {
        ...item,
        isCharm: false, mass: 2.6, maxTilt: 5.0, restAngle,
        el,
        x: item.homeX * stageRect.width,
        y: item.homeY * stageRect.height,
        vx: 0, vy: 0, angle: restAngle, vAngle: 0,
        scale: 1, targetScale: 1, w, h,
        radius: item.collisionRadius * scaleFactor,
        hovered: false
      };

      el.addEventListener('pointerdown', (e) => onBlobPointerDown(e, blobObj));
      el.addEventListener('pointerenter', () => {
        blobObj.hovered = true;
        blobObj.targetScale = 1.035;
        el.classList.add('is-hovered');
        el.style.zIndex = '30';
      });
      el.addEventListener('pointerleave', () => {
        blobObj.hovered = false;
        if (pointer.draggingBlob !== blobObj) {
          blobObj.targetScale = 1.0;
          el.classList.remove('is-hovered');
          el.style.zIndex = '15';
        }
      });

      blobs.push(blobObj);
    });

    DECORATIVE_CHARMS.forEach((charm, idx) => {
      const shapeDef = CHARM_SHAPES[charm.type];
      const el = document.createElement('div');
      el.className = 'blob-entity is-charm';
      el.dataset.id = `charm-${idx}`;
      el.style.zIndex = '8';

      const itemScale = charm.scale || 1.0;
      const baseW = shapeDef.w * itemScale;
      const baseH = shapeDef.h * itemScale;
      const w = baseW * scaleFactor;
      const h = baseH * scaleFactor;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;

      el.innerHTML = `
        <svg viewBox="0 0 ${shapeDef.w} ${shapeDef.h}" preserveAspectRatio="xMidYMid meet">
          <path class="blob-path" d="${shapeDef.path}" fill="${charm.fill}" stroke="${charm.stroke}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round" fill-rule="evenodd" />
        </svg>
      `;

      stage.appendChild(el);

      const charmObj = {
        id: `charm-${idx}`, isCharm: true, mass: 0.75, maxTilt: 165,
        restAngle: charm.rot, homeX: charm.homeX, homeY: charm.homeY,
        baseW, baseH, collisionRadius: shapeDef.r * itemScale,
        el,
        x: charm.homeX * stageRect.width,
        y: charm.homeY * stageRect.height,
        vx: 0, vy: 0, angle: charm.rot, vAngle: 0,
        scale: 1, targetScale: 1, w, h,
        radius: shapeDef.r * itemScale * scaleFactor,
        hovered: false
      };

      el.addEventListener('pointerdown', (e) => onBlobPointerDown(e, charmObj));
      el.addEventListener('pointerenter', () => {
        charmObj.hovered = true;
        charmObj.targetScale = 1.15;
        el.classList.add('is-hovered');
        el.style.zIndex = '25';
        charmObj.vAngle += (Math.random() > 0.5 ? 1 : -1) * 3.2;
      });
      el.addEventListener('pointerleave', () => {
        charmObj.hovered = false;
        if (pointer.draggingBlob !== charmObj) {
          charmObj.targetScale = 1.0;
          el.classList.remove('is-hovered');
          el.style.zIndex = '8';
        }
      });

      blobs.push(charmObj);
    });
  }

  function handleResize() {
    stageRect = stage.getBoundingClientRect();
    computeResponsiveScale();
    blobs.forEach((b) => {
      b.w = b.baseW * scaleFactor;
      b.h = b.baseH * scaleFactor;
      b.radius = b.collisionRadius * scaleFactor;
      b.el.style.width = `${b.w}px`;
      b.el.style.height = `${b.h}px`;

      if (!b.isCharm) {
        const titleEl = b.el.querySelector('.zine-song-title');
        const descEl = b.el.querySelector('.zine-song-desc');
        const wrapEl = b.el.querySelector('.blob-text-wrap');
        titleEl.style.fontSize = `${Math.max(13, 18.5 * scaleFactor)}px`;
        descEl.style.fontSize = `${Math.max(10.5, 12.5 * scaleFactor)}px`;
        wrapEl.style.transform = `translate(${b.textOffset.x * scaleFactor}px, ${b.textOffset.y * scaleFactor}px)`;
      }

      const padX = b.w * 0.45;
      const padY = b.h * 0.45;
      b.x = Math.max(padX, Math.min(stageRect.width - padX, b.x));
      b.y = Math.max(padY, Math.min(stageRect.height - padY, b.y));
    });
  }

  function onBlobPointerDown(e, blobObj) {
    e.stopPropagation();
    const rect = stage.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;

    pointer.draggingBlob = blobObj;
    pointer.dragOffsetX = nx - blobObj.x;
    pointer.dragOffsetY = ny - blobObj.y;
    pointer.downX = e.clientX;
    pointer.downY = e.clientY;
    pointer.movedDistance = 0;

    blobObj.targetScale = blobObj.isCharm ? 1.18 : 1.045;
    blobObj.el.classList.add('is-hovered');
    blobObj.el.style.zIndex = '35';
  }

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;

    if (!pointer.active) {
      pointer.prevX = nx;
      pointer.prevY = ny;
    }

    pointer.vx = nx - pointer.prevX;
    pointer.vy = ny - pointer.prevY;
    pointer.prevX = nx;
    pointer.prevY = ny;
    pointer.x = nx;
    pointer.y = ny;
    pointer.active = true;

    cursorAura.style.left = `${nx}px`;
    cursorAura.style.top = `${ny}px`;
    cursorAura.style.opacity = '1';

    if (pointer.draggingBlob) {
      const b = pointer.draggingBlob;
      const dist = Math.hypot(e.clientX - pointer.downX, e.clientY - pointer.downY);
      pointer.movedDistance = Math.max(pointer.movedDistance, dist);

      const targetX = nx - pointer.dragOffsetX;
      const targetY = ny - pointer.dragOffsetY;
      b.vx = (targetX - b.x) * 0.35;
      b.vy = (targetY - b.y) * 0.35;
      b.x = targetX;
      b.y = targetY;
    }
  });

  stage.addEventListener('pointerleave', () => {
    pointer.active = false;
    pointer.vx = 0;
    pointer.vy = 0;
    cursorAura.style.opacity = '0';
  });

  window.addEventListener('pointerup', () => {
    if (pointer.draggingBlob) {
      const b = pointer.draggingBlob;
      if (pointer.movedDistance < 8) {
        if (b.isCharm) {
          b.scale = 1.32;
          b.vAngle += (Math.random() > 0.5 ? 1 : -1) * 14;
          b.vy -= 4.5;
        } else {
          openModal(b);
        }
      }
      if (!b.hovered) {
        b.targetScale = 1.0;
        b.el.classList.remove('is-hovered');
        b.el.style.zIndex = b.isCharm ? '8' : '15';
      }
      pointer.draggingBlob = null;
    }
  });

  function updatePhysics() {
    const cursorRadius = 92 * scaleFactor;

    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      if (pointer.draggingBlob === b) continue;

      const springK = b.isCharm ? (b.hovered ? 0.002 : 0.0045) : (b.hovered ? 0.004 : 0.0095);
      b.vx += (b.homeX * stageRect.width - b.x) * springK;
      b.vy += (b.homeY * stageRect.height - b.y) * springK;

      if (pointer.active) {
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const effectiveRange = b.radius + cursorRadius;

        if (dist < effectiveRange && dist > 0.001) {
          const overlap = 1 - dist / effectiveRange;
          const nx = dx / dist;
          const ny = dy / dist;
          const mobility = 1 / b.mass;

          const pushForce = overlap * overlap * 3.1 * repulsionStrength * mobility;
          b.vx += nx * pushForce;
          b.vy += ny * pushForce;

          const cursorSpeed = Math.min(28, Math.hypot(pointer.vx, pointer.vy));
          if (cursorSpeed > 0.4) {
            b.vx += pointer.vx * overlap * 0.16 * repulsionStrength * mobility;
            b.vy += pointer.vy * overlap * 0.16 * repulsionStrength * mobility;
            const cross = nx * pointer.vy - ny * pointer.vx;
            b.vAngle += cross * (b.isCharm ? 0.032 : 0.004) * overlap * repulsionStrength;
          }
        }
      }
    }

    for (let i = 0; i < blobs.length; i++) {
      for (let j = i + 1; j < blobs.length; j++) {
        const a = blobs[i];
        const b = blobs[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minDist = (a.radius + b.radius) * ((a.isCharm && b.isCharm) ? 0.94 : 0.88);

        if (dist < minDist && dist > 0.001) {
          const overlap = minDist - dist;
          const nx = dx / dist;
          const ny = dy / dist;
          const totalMass = a.mass + b.mass;
          const separateForce = overlap * 0.085;

          if (pointer.draggingBlob !== a) {
            a.vx -= nx * separateForce * (b.mass / totalMass);
            a.vy -= ny * separateForce * (b.mass / totalMass);
          }
          if (pointer.draggingBlob !== b) {
            b.vx += nx * separateForce * (a.mass / totalMass);
            b.vy += ny * separateForce * (a.mass / totalMass);
          }

          a.vAngle -= nx * (a.isCharm ? 0.35 : 0.03);
          b.vAngle += nx * (b.isCharm ? 0.35 : 0.03);
        }
      }
    }

    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      if (pointer.draggingBlob !== b) {
        const damping = b.isCharm ? 0.90 : (b.hovered ? 0.82 : 0.87);
        b.vx *= damping;
        b.vy *= damping;

        const maxSpeed = b.isCharm ? 18 : 14;
        const speed = Math.hypot(b.vx, b.vy);
        if (speed > maxSpeed) {
          b.vx = (b.vx / speed) * maxSpeed;
          b.vy = (b.vy / speed) * maxSpeed;
        }
        b.x += b.vx;
        b.y += b.vy;
      }

      const marginX = b.w * 0.46;
      const marginY = b.h * 0.46;
      if (b.x < marginX) { b.x = marginX; b.vx *= -0.5; }
      else if (b.x > stageRect.width - marginX) { b.x = stageRect.width - marginX; b.vx *= -0.5; }

      if (b.y < marginY) { b.y = marginY; b.vy *= -0.5; }
      else if (b.y > stageRect.height - marginY) { b.y = stageRect.height - marginY; b.vy *= -0.5; }

      b.vAngle += (b.restAngle - b.angle) * (b.isCharm ? 0.012 : 0.045);
      b.vAngle *= b.isCharm ? 0.91 : 0.82;
      b.angle = Math.max(-b.maxTilt, Math.min(b.maxTilt, b.angle + b.vAngle));
      b.scale += (b.targetScale - b.scale) * 0.18;

      const drawX = b.x - b.w * 0.5;
      const drawY = b.y - b.h * 0.5;
      b.el.style.transform = `translate3d(${drawX.toFixed(2)}px, ${drawY.toFixed(2)}px, 0) rotate(${b.angle.toFixed(2)}deg) scale(${b.scale.toFixed(3)})`;
    }

    pointer.vx *= 0.75;
    pointer.vy *= 0.75;
    requestAnimationFrame(updatePhysics);
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      blobs.forEach((b) => {
        b.vx = (b.homeX * stageRect.width - b.x) * 0.14;
        b.vy = (b.homeY * stageRect.height - b.y) * 0.14;
        b.vAngle = (b.restAngle - b.angle) * 0.18;
      });
    });
  }

  if (repulsionSlider && repulsionValue) {
    repulsionSlider.addEventListener('input', (e) => {
      repulsionStrength = parseFloat(e.target.value);
      repulsionValue.textContent = `${repulsionStrength.toFixed(1)}x`;
      const auraSize = 100 + repulsionStrength * 36;
      cursorAura.style.width = `${auraSize}px`;
      cursorAura.style.height = `${auraSize}px`;
    });
  }

  function openModal(item) {
    stopAudioPreview();
    modalCard.style.backgroundColor = item.fill;
    modalCard.style.borderColor = item.stroke;
    modalTitle.textContent = item.title;
    modalMood.textContent = item.lines.join(' ');
    modalMeta.textContent = item.meta;
    modalNotes.textContent = item.notes;
    modal.classList.remove('hidden-modal');
    modal.classList.add('visible-modal');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    stopAudioPreview();
    modal.classList.remove('visible-modal');
    modal.classList.add('hidden-modal');
    modal.setAttribute('aria-hidden', 'true');
  }

  function toggleAudioPreview() {
    if (isPlaying) {
      stopAudioPreview();
    } else {
      isPlaying = true;
      playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
      playerStatus.textContent = '再生中... キリンジ ZINE プレビュー';
      eqIndicator.style.opacity = '1';

      playTimer = setInterval(() => {
        playSeconds += 0.2;
        if (playSeconds >= 30) {
          stopAudioPreview();
          return;
        }
        const sec = Math.floor(playSeconds);
        playerTime.textContent = `0:${sec.toString().padStart(2, '0')} / 0:30`;
        playerProgress.style.width = `${(playSeconds / 30) * 100}%`;
      }, 200);
    }
  }

  function stopAudioPreview() {
    isPlaying = false;
    clearInterval(playTimer);
    playSeconds = 0;
    playIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
    playerStatus.textContent = '試聴プレビュー（ZINEサンプル）';
    playerTime.textContent = '0:00 / 0:30';
    playerProgress.style.width = '0%';
    eqIndicator.style.opacity = '0.3';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  modalPlayBtn.addEventListener('click', toggleAudioPreview);

  window.addEventListener('resize', handleResize);
  window.addEventListener('load', () => {
    initBlobs();
    requestAnimationFrame(updatePhysics);
  });
})();