(() => {
  // ------------------------------------------------------------ 7 大天气场景配置（非定位模式不显示城市名）
  const MOODS = {
    sunny: {
      title: '晴朗',
      temp: '14°',
      hi: '15°',
      lo: '4°',
      feels: '体感温度：12°',
      cond: '晴朗 · 22° 日晕、散景光斑与柔和天光',
      aqi: 24,
      aqiCat: '优',
      hours: [
        { t: '现在', i: '☀️', p: '', v: '14°' },
        { t: '15时', i: '☀️', p: '', v: '15°' },
        { t: '16时', i: '☀️', p: '', v: '14°' },
        { t: '17时', i: '🌤', p: '', v: '12°' },
        { t: '18:20', i: '🌇', p: '', v: '日落' },
      ],
      days: [
        { l: '今天', i: '☀️', lo: '4°', hi: '15°', f0: 25, fw: 58, c: '#55C2F5,#8BD86A,#FFD60A' },
        { l: '周日', i: '☀️', lo: '5°', hi: '16°', f0: 30, fw: 60, c: '#55C2F5,#8BD86A,#FFD60A' },
        { l: '周一', i: '⛅', lo: '4°', hi: '14°', f0: 25, fw: 52, c: '#55C2F5,#8BD86A' },
      ],
      palette: [[31, 104, 196], [73, 148, 223], [126, 184, 236]],
      cloudAlpha: 0.24, rain: 0, snow: 0, stars: 0, sun: 1, godRays: 0, thunder: 0, fog: 0, hail: 0,
    },
    cloudy: {
      title: '多云',
      temp: '8°',
      hi: '11°',
      lo: '3°',
      feels: '体感温度：6°',
      cond: '多云 · 立体流动云层与柔和天光',
      aqi: 38,
      aqiCat: '优',
      hours: [
        { t: '现在', i: '☁️', p: '', v: '8°' },
        { t: '15时', i: '⛅', p: '', v: '10°' },
        { t: '16时', i: '☁️', p: '', v: '9°' },
        { t: '17时', i: '☁️', p: '', v: '7°' },
        { t: '18时', i: '☁️', p: '', v: '6°' },
      ],
      days: [
        { l: '今天', i: '☁️', lo: '3°', hi: '11°', f0: 22, fw: 48, c: '#55C2F5,#8BD86A' },
        { l: '周日', i: '⛅', lo: '4°', hi: '12°', f0: 28, fw: 52, c: '#55C2F5,#8BD86A' },
        { l: '周一', i: '☀️', lo: '2°', hi: '13°', f0: 18, fw: 62, c: '#55C2F5,#FFD60A' },
      ],
      palette: [[121, 136, 154], [140, 156, 173], [162, 177, 191]],
      cloudAlpha: 0.46, rain: 0, snow: 0, stars: 0, sun: 0.18, godRays: 0.45, thunder: 0, fog: 0, hail: 0,
    },
    rain: {
      title: '小雨',
      temp: '6°',
      hi: '8°',
      lo: '4°',
      feels: '体感温度：2°',
      cond: '小雨 · 流动云层、斜雨弹跳水花与玻璃水珠',
      aqi: 21,
      aqiCat: '优',
      hours: [
        { t: '现在', i: '🌧', p: '90%', v: '6°' },
        { t: '15时', i: '🌧', p: '85%', v: '6°' },
        { t: '16时', i: '🌧', p: '80%', v: '5°' },
        { t: '16:54', i: '🌇', p: '', v: '日落' },
        { t: '18时', i: '🌧', p: '70%', v: '5°' },
      ],
      days: [
        { l: '今天', i: '🌧', lo: '4°', hi: '8°', f0: 36, fw: 28, c: '#55C2F5,#6AD0C2' },
        { l: '周日', i: '🌧', lo: '2°', hi: '7°', f0: 24, fw: 32, c: '#49A4F5,#55C2F5' },
        { l: '周一', i: '☁️', lo: '1°', hi: '9°', f0: 18, fw: 44, c: '#49A4F5,#8BD86A' },
      ],
      palette: [[86, 98, 114], [91, 106, 126], [82, 98, 119]],
      cloudAlpha: 0.50, rain: 1, snow: 0, stars: 0, sun: 0, godRays: 0.75, thunder: 0, fog: 0, hail: 0,
    },
    thunder: {
      title: '雷暴',
      temp: '16°',
      hi: '19°',
      lo: '12°',
      feels: '体感温度：15°',
      cond: '雷雨 · 分叉闪电电弧、暴雨与水花飞溅',
      aqi: 19,
      aqiCat: '优',
      hours: [
        { t: '现在', i: '⛈', p: '100%', v: '16°' },
        { t: '15时', i: '⛈', p: '95%', v: '16°' },
        { t: '16时', i: '🌧', p: '85%', v: '15°' },
        { t: '17时', i: '🌧', p: '70%', v: '14°' },
        { t: '18时', i: '☁️', p: '35%', v: '13°' },
      ],
      days: [
        { l: '今天', i: '⛈', lo: '12°', hi: '19°', f0: 22, fw: 48, c: '#55C2F5,#8BD86A' },
        { l: '周日', i: '🌧', lo: '11°', hi: '17°', f0: 16, fw: 42, c: '#55C2F5,#8BD86A' },
        { l: '周一', i: '⛅', lo: '12°', hi: '21°', f0: 22, fw: 60, c: '#8BD86A,#FFD60A' },
      ],
      palette: [[40, 46, 58], [52, 61, 77], [66, 76, 94]],
      cloudAlpha: 0.62, rain: 1.35, snow: 0, stars: 0, sun: 0, godRays: 0, thunder: 1, fog: 0, hail: 0,
    },
    snow: {
      title: '中雪',
      temp: '-9°',
      hi: '-6°',
      lo: '-16°',
      feels: '体感温度：-14°',
      cond: '中雪 · 阵风摇曳景深飘雪与冷灰云幕',
      aqi: 18,
      aqiCat: '优',
      hours: [
        { t: '现在', i: '❄️', p: '90%', v: '-9°' },
        { t: '15时', i: '❄️', p: '85%', v: '-10°' },
        { t: '16时', i: '❄️', p: '80%', v: '-11°' },
        { t: '17时', i: '🌨', p: '65%', v: '-12°' },
        { t: '18时', i: '☁️', p: '30%', v: '-14°' },
      ],
      days: [
        { l: '今天', i: '❄️', lo: '-16°', hi: '-6°', f0: 12, fw: 50, c: '#5E5CE6,#3D7BF7' },
        { l: '周日', i: '❄️', lo: '-18°', hi: '-8°', f0: 4, fw: 48, c: '#5E5CE6,#3D7BF7' },
        { l: '周一', i: '⛅', lo: '-15°', hi: '-5°', f0: 18, fw: 52, c: '#5E5CE6,#55C2F5' },
      ],
      palette: [[112, 126, 144], [134, 149, 168], [158, 173, 188]],
      cloudAlpha: 0.44, rain: 0, snow: 1, stars: 0, sun: 0, godRays: 0.22, thunder: 0, fog: 0.25, hail: 0,
    },
    fog: {
      title: '大雾',
      temp: '4°',
      hi: '7°',
      lo: '1°',
      feels: '体感温度：2°',
      cond: '大雾 · 多层流动雾浪与柔和漫射微光',
      aqi: 64,
      aqiCat: '良',
      hours: [
        { t: '现在', i: '🌫', p: '', v: '4°' },
        { t: '15时', i: '🌫', p: '', v: '5°' },
        { t: '16时', i: '🌫', p: '', v: '6°' },
        { t: '17时', i: '☁️', p: '', v: '5°' },
        { t: '18时', i: '🌫', p: '', v: '3°' },
      ],
      days: [
        { l: '今天', i: '🌫', lo: '1°', hi: '7°', f0: 20, fw: 40, c: '#49A4F5,#55C2F5' },
        { l: '周日', i: '⛅', lo: '2°', hi: '10°', f0: 26, fw: 52, c: '#55C2F5,#8BD86A' },
        { l: '周一', i: '☀️', lo: '3°', hi: '12°', f0: 32, fw: 58, c: '#55C2F5,#8BD86A' },
      ],
      palette: [[134, 144, 155], [156, 166, 176], [178, 186, 194]],
      cloudAlpha: 0.36, rain: 0, snow: 0, stars: 0, sun: 0.14, godRays: 0.30, thunder: 0, fog: 1, hail: 0,
    },
    hail: {
      title: '冰雹',
      temp: '3°',
      hi: '6°',
      lo: '-1°',
      feels: '体感温度：-2°',
      cond: '冰雹 · 晶透冰粒急坠弹跳与寒风骤雨',
      aqi: 22,
      aqiCat: '优',
      hours: [
        { t: '现在', i: '🧊', p: '95%', v: '3°' },
        { t: '15时', i: '⛈', p: '85%', v: '3°' },
        { t: '16时', i: '🌧', p: '70%', v: '2°' },
        { t: '17时', i: '🌨', p: '55%', v: '1°' },
        { t: '18时', i: '☁️', p: '25%', v: '0°' },
      ],
      days: [
        { l: '今天', i: '🧊', lo: '-1°', hi: '6°', f0: 22, fw: 44, c: '#3D7BF7,#55C2F5' },
        { l: '周日', i: '🌧', lo: '0°', hi: '7°', f0: 28, fw: 44, c: '#49A4F5,#55C2F5' },
        { l: '周一', i: '⛅', lo: '1°', hi: '10°', f0: 32, fw: 54, c: '#55C2F5,#8BD86A' },
      ],
      palette: [[66, 78, 95], [80, 96, 116], [94, 112, 134]],
      cloudAlpha: 0.56, rain: 0.72, snow: 0, stars: 0, sun: 0, godRays: 0, thunder: 0.45, fog: 0.15, hail: 1,
    },
    night: {
      title: '晴夜',
      temp: '-2°',
      hi: '0°',
      lo: '-7°',
      feels: '体感温度：-5°',
      cond: '晴夜 · 闪烁星河、划空流星与月色光晕',
      aqi: 32,
      aqiCat: '优',
      hours: [
        { t: '现在', i: '🌙', p: '', v: '-2°' },
        { t: '22时', i: '🌙', p: '', v: '-3°' },
        { t: '23时', i: '🌙', p: '', v: '-4°' },
        { t: '0时', i: '🌙', p: '', v: '-5°' },
        { t: '1时', i: '🌙', p: '', v: '-6°' },
      ],
      days: [
        { l: '今天', i: '🌙', lo: '-7°', hi: '0°', f0: 14, fw: 46, c: '#5E5CE6,#3D7BF7,#55C2F5' },
        { l: '周日', i: '☀️', lo: '-6°', hi: '2°', f0: 20, fw: 50, c: '#3D7BF7,#55C2F5' },
        { l: '周一', i: '⛅', lo: '-4°', hi: '4°', f0: 32, fw: 52, c: '#3D7BF7,#55C2F5' },
      ],
      palette: [[7, 14, 30], [15, 28, 56], [28, 46, 82]],
      cloudAlpha: 0.22, rain: 0, snow: 0, stars: 1, sun: 0, godRays: 0, thunder: 0, fog: 0, hail: 0,
    },
  };

  const SCREENS = {
    wind: { src: 'images/wind_map.png', alt: '动态风力流线地图 · 深钴蓝底图与 12 小时风速轴' },
    map: { src: 'images/map.png', alt: '全屏降水雷达与 12 小时时间轴' },
    widget: { src: 'images/widget.png', alt: 'iOS 风格桌面天气小组件' },
    details: { src: 'images/details.png', alt: '风罗盘、写实 3D 月相、日落与紫外线' },
    cities: { src: 'images/cities.png', alt: '城市动态卡片列表与搜索' },
  };

  let currentSky = 'sunny';
  let activeBtn = 'sunny';
  let userSwitched = false;
  let localWeather = null;

  const live = {
    palette: MOODS.sunny.palette.map(c => [...c]),
    cloudAlpha: MOODS.sunny.cloudAlpha,
    rain: 0, snow: 0, stars: 0, sun: 1, godRays: 0, thunder: 0, fog: 0, hail: 0,
  };

  // 鼠标平滑视差坐标 (-1..1)
  const mouse = { tx: 0, ty: 0, x: 0, y: 0 };
  window.addEventListener('pointermove', e => {
    mouse.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    mouse.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }, { passive: true });

  // ------------------------------------------------------------ 实时天空 Canvas（整页 + 手机内同步）
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const pCanvas = document.getElementById('phone-sky-canvas');
  const pCtx = pCanvas.getContext('2d');
  const phoneFrame = document.getElementById('hero-phone-frame');
  let W = 0, H = 0, DPR = 1, PW = 288, PH = 640;

  const cloudSprites = Array.from({ length: 4 }, (_, k) => {
    const oc = document.createElement('canvas');
    oc.width = 480;
    oc.height = 240;
    const g = oc.getContext('2d');
    let s = 97 + k * 37;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 36; i++) {
      const u = rnd() * 2 - 1;
      const x = 240 + u * 175;
      const dome = 1 - u * u;
      const y = 152 - dome * (32 + rnd() * 48) + (rnd() - 0.5) * 30;
      const r = (24 + rnd() * 58) * (0.55 + dome * 0.55);
      const grad = g.createRadialGradient(x, y, r * 0.1, x, y, r);
      const a = 0.08 + rnd() * 0.14;
      grad.addColorStop(0, `rgba(255,255,255,${a})`);
      grad.addColorStop(0.55, `rgba(255,255,255,${a * 0.55})`);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    return oc;
  });

  const clouds = Array.from({ length: 12 }, (_, i) => ({
    sp: i % cloudSprites.length,
    x: Math.random() * 1.4 - 0.2,
    y: -0.06 + (i / 12) * 0.42 + Math.random() * 0.06,
    w: 0.42 + Math.random() * 0.52,
    speed: 0.004 + Math.random() * 0.007,
    alpha: 0.55 + Math.random() * 0.45,
  }));

  const bokehOrbs = Array.from({ length: 9 }, (_, i) => ({
    x: 0.1 + (i * 0.11) % 0.82,
    y: 0.16 + ((i * 0.19) % 0.66),
    r: 34 + (i % 4) * 28,
    phase: i * 1.4,
    speed: 0.14 + (i % 3) * 0.06,
    depth: 0.4 + (i % 3) * 0.35,
  }));

  const drops = Array.from({ length: 210 }, () => {
    const d = Math.random();
    return { x: Math.random() * 1.2 - 0.1, y: Math.random(), speed: 0.58 + d * 0.80, len: 14 + d * 24, alpha: 0.12 + d * 0.28, w: 0.7 + d * 0.7 };
  });

  const splashes = Array.from({ length: 34 }, (_, i) => ({
    x: Math.random(),
    period: 0.48 + (i % 7) * 0.08,
    offset: Math.random() * 4,
    spread: 10 + (i % 5) * 4,
    jump: 14 + (i % 4) * 5,
  }));

  const flakes = Array.from({ length: 130 }, () => {
    const d = Math.random();
    return { x: Math.random(), y: Math.random(), speed: 0.032 + d * 0.068, r: 1.2 + d * 3.4, alpha: 0.36 + d * 0.54, sway: 12 + Math.random() * 24, phase: Math.random() * Math.PI * 2, soft: d > 0.72 };
  });

  // 冰雹粒子（含触底物理弹跳）
  const hailstones = Array.from({ length: 64 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: 0.08 + Math.random() * 0.06,
    vy: 0.95 + Math.random() * 0.55,
    r: 2.2 + Math.random() * 2.8,
    bounced: false,
    alpha: 0.65 + Math.random() * 0.35,
  }));

  const stars = Array.from({ length: 160 }, () => ({
    x: Math.random(), y: Math.random() * 0.78, r: 0.6 + Math.random() * 1.4, alpha: 0.35 + Math.random() * 0.65, freq: 0.5 + Math.random() * 2.0, phase: Math.random() * Math.PI * 2,
  }));

  // 分叉闪电生成器
  let boltState = { nextAt: 1.6, startAt: -10, dur: 0.75, segs: [], branches: [] };
  function buildBolt(w, h) {
    let x = w * (0.18 + Math.random() * 0.64);
    let y = 0;
    const segs = [[x, y]];
    const branches = [];
    for (let i = 0; i < 12; i++) {
      x += (Math.random() - 0.5) * w * 0.10;
      y += h * (0.04 + Math.random() * 0.04);
      segs.push([x, y]);
      if (i >= 2 && i <= 8 && Math.random() < 0.5) {
        const br = [[x, y]];
        let bx = x, by = y;
        const dir = Math.random() < 0.5 ? -1 : 1;
        for (let b = 0; b < 4; b++) {
          bx += dir * w * (0.018 + Math.random() * 0.036);
          by += h * (0.025 + Math.random() * 0.03);
          br.push([bx, by]);
        }
        branches.push(br);
      }
    }
    return { segs, branches };
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    const rect = pCanvas.getBoundingClientRect();
    PW = Math.max(1, rect.width || 288);
    PH = Math.max(1, rect.height || 640);
    pCanvas.width = Math.round(PW * DPR);
    pCanvas.height = Math.round(PH * DPR);
    pCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const lerp = (a, b, f) => a + (b - a) * f;
  let t = 0;
  let lastTs = performance.now();

  function drawSunOn(g, w, h, time, strength, sxRatio, syPx, mx = 0, my = 0) {
    if (strength <= 0.01) return;
    const sx = w * (sxRatio + 0.006 * Math.sin(time * 0.17)) - mx * 14;
    const sy = syPx + 4 * Math.cos(time * 0.13) - my * 10;
    const breath = 0.94 + 0.06 * Math.sin(time * 0.7);
    const base = Math.min(w, 920);

    const skyGlow = g.createRadialGradient(sx, sy, 0, sx, sy, base * 0.88);
    skyGlow.addColorStop(0, `rgba(255,255,255,${0.48 * strength})`);
    skyGlow.addColorStop(0.25, `rgba(242,248,255,${0.22 * strength})`);
    skyGlow.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = skyGlow;
    g.fillRect(0, 0, w, h);

    const ringR = base * 0.36;
    const ringW = base * 0.048;
    const maxR = ringR + ringW * 2;
    const stop = r => Math.max(0, Math.min(1, r / maxR));
    const a = 0.15 * strength * breath;
    const halo = g.createRadialGradient(sx, sy, 0, sx, sy, maxR);
    halo.addColorStop(stop(ringR - ringW * 1.4), 'rgba(255,255,255,0)');
    halo.addColorStop(stop(ringR - ringW * 0.65), `rgba(255,165,148,${a * 0.65})`);
    halo.addColorStop(stop(ringR - ringW * 0.15), `rgba(255,232,162,${a * 0.70})`);
    halo.addColorStop(stop(ringR + ringW * 0.35), `rgba(182,242,202,${a * 0.55})`);
    halo.addColorStop(stop(ringR + ringW * 0.85), `rgba(156,204,255,${a * 0.50})`);
    halo.addColorStop(stop(ringR + ringW * 1.6), 'rgba(255,255,255,0)');
    g.fillStyle = halo;
    g.beginPath();
    g.arc(sx, sy, maxR, 0, Math.PI * 2);
    g.fill();

    const core = g.createRadialGradient(sx, sy, 0, sx, sy, base * 0.14 * breath);
    core.addColorStop(0, `rgba(255,255,255,${strength})`);
    core.addColorStop(0.24, `rgba(255,254,246,${0.92 * strength})`);
    core.addColorStop(0.55, `rgba(255,250,235,${0.32 * strength})`);
    core.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = core;
    g.beginPath();
    g.arc(sx, sy, base * 0.14 * breath, 0, Math.PI * 2);
    g.fill();
  }

  function drawFogOn(g, w, h, time, strength) {
    if (strength <= 0.01) return;
    for (let i = 0; i < 5; i++) {
      const yy = h * (0.20 + i * 0.17) + Math.sin(time * 0.25 + i * 1.5) * 18;
      const bandH = h * (0.20 + (i % 2) * 0.08);
      const shift = (((time * (0.015 + i * 0.004)) % 1) * w);
      const grad = g.createLinearGradient(0, yy - bandH * 0.5, 0, yy + bandH * 0.5);
      const a = (0.14 + (i % 3) * 0.04) * strength;
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, `rgba(244,248,252,${a})`);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.fillRect(-w + shift, yy - bandH * 0.5, w * 3, bandH);
    }
  }

  function drawBoltOn(g, w, h, flash, segs, branches) {
    if (flash <= 0.02 || !segs.length) return;
    g.fillStyle = `rgba(218,232,255,${flash * 0.30})`;
    g.fillRect(0, 0, w, h);
    const trace = pts => {
      g.beginPath();
      g.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
      g.stroke();
    };
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.strokeStyle = `rgba(140,192,255,${flash * 0.48})`;
    g.lineWidth = 8;
    trace(segs);
    g.strokeStyle = `rgba(255,255,255,${flash * 0.96})`;
    g.lineWidth = 2.4;
    trace(segs);
    for (const br of branches) {
      g.strokeStyle = `rgba(140,192,255,${flash * 0.32})`;
      g.lineWidth = 4;
      trace(br);
      g.strokeStyle = `rgba(255,255,255,${flash * 0.72})`;
      g.lineWidth = 1.3;
      trace(br);
    }
  }

  function drawPhoneEffects(boltFlash) {
    pCtx.clearRect(0, 0, PW, PH);
    drawSunOn(pCtx, PW, PH, t, live.sun, 0.70, 52, mouse.x * 0.25, mouse.y * 0.25);

    if (live.stars > 0.01) {
      const mx = PW * 0.78, my = 56;
      const mg = pCtx.createRadialGradient(mx, my, 0, mx, my, 90);
      mg.addColorStop(0, `rgba(215,232,255,${0.28 * live.stars})`);
      mg.addColorStop(1, 'rgba(170,202,255,0)');
      pCtx.fillStyle = mg;
      pCtx.beginPath();
      pCtx.arc(mx, my, 90, 0, Math.PI * 2);
      pCtx.fill();
      for (let i = 0; i < 60; i++) {
        const s = stars[i];
        const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.freq + s.phase)) * live.stars;
        pCtx.fillStyle = `rgba(255,255,255,${a})`;
        pCtx.beginPath();
        pCtx.arc(s.x * PW, s.y * PH * 0.65, s.r * 0.75, 0, Math.PI * 2);
        pCtx.fill();
      }
    }

    pCtx.save();
    for (let i = 0; i < 6; i++) {
      const c = clouds[i];
      const sp = cloudSprites[c.sp];
      const cw = c.w * PW * 1.4;
      const ch = cw * 0.5;
      const span = PW + cw;
      const x = (((c.x * PW + t * c.speed * PW) % span) + span) % span - cw;
      const y = c.y * PH * 0.7 - ch * 0.25;
      pCtx.globalAlpha = c.alpha * live.cloudAlpha * 0.85;
      pCtx.drawImage(sp, x, y, cw, ch);
    }
    pCtx.restore();

    drawFogOn(pCtx, PW, PH, t, live.fog * 0.9);

    if (boltFlash > 0.03) {
      pCtx.fillStyle = `rgba(218,232,255,${boltFlash * 0.38})`;
      pCtx.fillRect(0, 0, PW, PH);
    }

    if (live.rain > 0.01) {
      pCtx.lineCap = 'round';
      for (let i = 0; i < 60; i++) {
        const d = drops[i];
        const len = d.len * 0.55;
        const total = PH + len * 2;
        const y = ((d.y * total + t * d.speed * PH * 0.95) % total) - len;
        const x = (d.x * PW + y * 0.12) % (PW * 1.1);
        pCtx.strokeStyle = `rgba(255,255,255,${Math.min(1, d.alpha * live.rain)})`;
        pCtx.lineWidth = 0.75;
        pCtx.beginPath();
        pCtx.moveTo(x, y);
        pCtx.lineTo(x + len * 0.12, y + len);
        pCtx.stroke();
      }
    }

    if (live.hail > 0.01) {
      for (let i = 0; i < 24; i++) {
        const h = hailstones[i];
        pCtx.fillStyle = `rgba(225,244,255,${h.alpha * live.hail})`;
        pCtx.beginPath();
        pCtx.arc(h.x * PW, h.y * PH, h.r * 0.65, 0, Math.PI * 2);
        pCtx.fill();
      }
    }

    if (live.snow > 0.01) {
      const gust = Math.sin(t * 0.35) * 10;
      for (let i = 0; i < 50; i++) {
        const f = flakes[i];
        const total = PH + 16;
        const y = ((f.y * total + t * f.speed * PH) % total) - 8;
        const x = f.x * PW + Math.sin(t * 0.8 + f.phase) * f.sway * 0.45 + gust * (f.r / 4);
        pCtx.fillStyle = `rgba(255,255,255,${f.alpha * live.snow})`;
        pCtx.beginPath();
        pCtx.arc(x, y, f.r * 0.7, 0, Math.PI * 2);
        pCtx.fill();
      }
    }
  }

  function frame(now) {
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;
    t += dt;

    mouse.x = lerp(mouse.x, mouse.tx, Math.min(1, dt * 4.5));
    mouse.y = lerp(mouse.y, mouse.ty, Math.min(1, dt * 4.5));

    // 手机微妙呼吸浮动 + 鼠标 3D 视差倾斜
    if (phoneFrame && window.innerWidth > 960) {
      const bob = Math.sin(t * 1.15) * 5;
      const rx = (-mouse.y * 4.2).toFixed(2);
      const ry = (mouse.x * 5.2).toFixed(2);
      phoneFrame.style.transform = `translateY(${bob.toFixed(2)}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }

    const target = MOODS[currentSky] || MOODS.sunny;
    const k = Math.min(1, dt * 3.6);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        live.palette[i][j] = lerp(live.palette[i][j], target.palette[i][j], k);
      }
    }
    live.cloudAlpha = lerp(live.cloudAlpha, target.cloudAlpha, k);
    live.rain = lerp(live.rain, target.rain, k);
    live.snow = lerp(live.snow, target.snow, k);
    live.stars = lerp(live.stars, target.stars, k);
    live.sun = lerp(live.sun, target.sun, k);
    live.godRays = lerp(live.godRays, target.godRays, k);
    live.thunder = lerp(live.thunder, target.thunder, k);
    live.fog = lerp(live.fog, target.fog, k);
    live.hail = lerp(live.hail, target.hail, k);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    const rgb = c => `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
    bg.addColorStop(0, rgb(live.palette[0]));
    bg.addColorStop(0.5, rgb(live.palette[1]));
    bg.addColorStop(1, rgb(live.palette[2]));
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawSunOn(ctx, W, H, t, live.sun, 0.76, Math.min(H * 0.14, 130), mouse.x, mouse.y);

    // 晴天散景漂浮光斑 + 镜头光斑 + 地平线微光
    if (live.sun > 0.01) {
      for (const b of bokehOrbs) {
        const bx = b.x * W + Math.sin(t * b.speed + b.phase) * 38 - mouse.x * 26 * b.depth;
        const by = b.y * H + Math.cos(t * b.speed * 0.8 + b.phase) * 24 - mouse.y * 18 * b.depth;
        const a = (0.045 + 0.028 * Math.sin(t * 0.5 + b.phase)) * live.sun;
        const bg2 = ctx.createRadialGradient(bx, by, 0, bx, by, b.r);
        bg2.addColorStop(0, `rgba(255,255,255,${a})`);
        bg2.addColorStop(0.65, `rgba(225,242,255,${a * 0.45})`);
        bg2.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = bg2;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      const sx = W * 0.76 - mouse.x * 14, sy = Math.min(H * 0.14, 130) - mouse.y * 10;
      const dx = W * 0.45 - sx, dy = H * 0.48 - sy;
      const wob = 0.014 * Math.sin(t * 0.35);
      [[0.44 + wob, 18, 0.14], [0.78 - wob, 36, 0.085], [1.16 + wob, 58, 0.055], [1.52, 18, 0.10]].forEach(([f, r, amp]) => {
        const fx = sx + dx * f, fy = sy + dy * f;
        const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, r);
        fg.addColorStop(0, `rgba(255,255,255,${amp * live.sun})`);
        fg.addColorStop(0.7, `rgba(215,236,255,${amp * 0.65 * live.sun})`);
        fg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(fx, fy, r, 0, Math.PI * 2);
        ctx.fill();
      });
      const horiz = ctx.createLinearGradient(0, H * 0.76, 0, H);
      horiz.addColorStop(0, 'rgba(255,255,255,0)');
      horiz.addColorStop(1, `rgba(255,255,255,${0.12 * live.sun})`);
      ctx.fillStyle = horiz;
      ctx.fillRect(0, H * 0.76, W, H * 0.24);
    }

    // 星空 & 月光 & 周期性划空流星
    if (live.stars > 0.01) {
      const mx = W * 0.80 - mouse.x * 10, my = Math.min(H * 0.14, 120) - mouse.y * 8;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 250);
      mg.addColorStop(0, `rgba(210,228,255,${0.28 * live.stars})`);
      mg.addColorStop(0.35, `rgba(170,202,255,${0.10 * live.stars})`);
      mg.addColorStop(1, 'rgba(170,202,255,0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, 250, 0, Math.PI * 2);
      ctx.fill();

      for (const s of stars) {
        const a = s.alpha * (0.45 + 0.55 * Math.sin(t * s.freq + s.phase)) * live.stars;
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      const period = 5.4;
      const cycle = t % period;
      if (cycle < 0.75) {
        const idx = Math.floor(t / period);
        const p = cycle / 0.75;
        const sx0 = W * (0.30 + ((idx * 37) % 55) / 100);
        const sy0 = H * (0.08 + ((idx * 19) % 22) / 100);
        const sx = sx0 - W * 0.22 * p;
        const sy = sy0 + H * 0.13 * p;
        const env = Math.sin(p * Math.PI);
        const grad = ctx.createLinearGradient(sx, sy, sx + 110, sy - 65);
        grad.addColorStop(0, `rgba(255,255,255,${env * 0.95 * live.stars})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 110, sy - 65);
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${env * live.stars})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 流动云层
    ctx.save();
    for (const c of clouds) {
      const sp = cloudSprites[c.sp];
      const cw = c.w * Math.max(W, 820);
      const ch = cw * 0.5;
      const span = W + cw;
      const x = (((c.x * W + t * c.speed * W) % span) + span) % span - cw;
      const y = c.y * H - ch * 0.35;
      ctx.globalAlpha = c.alpha * live.cloudAlpha;
      ctx.drawImage(sp, x, y, cw, ch);
    }
    ctx.restore();

    // 滚动雾浪
    drawFogOn(ctx, W, H, t, live.fog);

    // 丁达尔光束
    if (live.godRays > 0.02) {
      for (let i = 0; i < 5; i++) {
        const x0 = W * (0.36 + i * 0.11) + W * 0.025 * Math.sin(t * 0.09 + i * 1.3);
        const bw = W * (0.03 + 0.02 * (i % 3));
        const len = H * 0.58;
        const slant = W * 0.07;
        const a = (0.045 + 0.025 * Math.sin(t * 0.28 + i * 1.7)) * live.godRays;
        const g = ctx.createLinearGradient(x0, 0, x0 + slant, len);
        g.addColorStop(0, `rgba(255,255,255,${a})`);
        g.addColorStop(0.55, `rgba(255,255,255,${a * 0.35})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x0, 0);
        ctx.lineTo(x0 + bw, 0);
        ctx.lineTo(x0 + bw * 2.2 + slant, len);
        ctx.lineTo(x0 + slant, len);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 雷暴分叉闪电
    let boltFlash = 0;
    if (live.thunder > 0.05) {
      if (t >= boltState.nextAt) {
        const b = buildBolt(W, H);
        boltState = { startAt: t, dur: 0.72, nextAt: t + 2.4 + Math.random() * 3.4, segs: b.segs, branches: b.branches };
      }
      const bdt = t - boltState.startAt;
      if (bdt >= 0 && bdt <= boltState.dur) {
        boltFlash = Math.min(1, Math.exp(-bdt * 8.5) + 0.65 * Math.exp(-Math.abs(bdt - 0.15) * 24)) * live.thunder;
        drawBoltOn(ctx, W, H, boltFlash, boltState.segs, boltState.branches);
      }
    }

    // 斜雨 + 底部物理弹跳水花
    if (live.rain > 0.01) {
      ctx.lineCap = 'round';
      const slant = 0.12 + mouse.x * 0.05;
      for (const d of drops) {
        const total = H + d.len * 2;
        const y = ((d.y * total + t * d.speed * H * 0.98) % total) - d.len;
        const x = ((d.x * W + y * slant) % (W * 1.15) + W * 1.15) % (W * 1.15) - W * 0.075;
        ctx.strokeStyle = `rgba(255,255,255,${Math.min(0.85, d.alpha * live.rain)})`;
        ctx.lineWidth = d.w;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + d.len * slant, y + d.len);
        ctx.stroke();
      }
      for (const sp of splashes) {
        const cyc = Math.floor((t + sp.offset) / sp.period);
        const ph = ((t + sp.offset) % sp.period) / sp.period;
        const bx = ((sp.x + cyc * 0.37) % 1) * W;
        const by = H - 3;
        const env = (1 - ph) * 0.55 * Math.min(1.2, live.rain);
        const dx = sp.spread * ph;
        const dy = sp.jump * 4 * ph * (1 - ph);
        const r = 1.2 + (1 - ph) * 1.1;
        ctx.fillStyle = `rgba(255,255,255,${env})`;
        ctx.beginPath();
        ctx.arc(bx - dx, by - dy, r, 0, Math.PI * 2);
        ctx.arc(bx + dx * 0.85, by - dy * 0.78, r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 冰雹（高速坠落 + 触底弹跳反弹）
    if (live.hail > 0.01) {
      for (const h of hailstones) {
        h.x += (h.vx + mouse.x * 0.04) * dt;
        h.y += h.vy * dt;
        if (h.bounced) h.vy += 2.6 * dt;
        if (h.y >= 0.992 && !h.bounced) {
          h.y = 0.992;
          h.vy = -(0.28 + Math.random() * 0.24);
          h.vx = (Math.random() - 0.5) * 0.28;
          h.bounced = true;
        }
        if (h.y > 1.05 || h.x > 1.08 || h.x < -0.08) {
          h.x = Math.random();
          h.y = -0.04 - Math.random() * 0.15;
          h.vx = 0.08 + Math.random() * 0.06;
          h.vy = 0.95 + Math.random() * 0.55;
          h.bounced = false;
        }
        const hx = h.x * W, hy = h.y * H;
        ctx.fillStyle = `rgba(225,244,255,${h.alpha * live.hail})`;
        ctx.beginPath();
        ctx.arc(hx, hy, h.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${0.95 * live.hail})`;
        ctx.beginPath();
        ctx.arc(hx - h.r * 0.3, hy - h.r * 0.3, h.r * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 景深飘雪（带阵风摇曳与柔和光晕）
    if (live.snow > 0.01) {
      const gust = Math.sin(t * 0.35) * 28 + mouse.x * 22;
      for (const f of flakes) {
        const total = H + 28;
        const y = ((f.y * total + t * f.speed * H) % total) - 14;
        const x = ((f.x * W + Math.sin(t * 0.78 + f.phase) * f.sway + gust * (f.r / 4)) % (W + 30) + (W + 30)) % (W + 30) - 15;
        if (f.soft) {
          const sg = ctx.createRadialGradient(x, y, 0, x, y, f.r * 1.8);
          sg.addColorStop(0, `rgba(255,255,255,${f.alpha * live.snow})`);
          sg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(x, y, f.r * 1.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255,255,255,${f.alpha * live.snow})`;
          ctx.beginPath();
          ctx.arc(x, y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    drawPhoneEffects(boltFlash);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ------------------------------------------------------------ Hero 与手机画面实时同步
  const heroLoc = document.getElementById('hero-loc');
  const heroLocText = document.getElementById('hero-loc-text');
  const heroTemp = document.getElementById('hero-temp');
  const heroHi = document.getElementById('hero-hi');
  const heroLo = document.getElementById('hero-lo');
  const heroCond = document.getElementById('hero-cond');
  const phoneImg = document.getElementById('hero-phone-img');
  const livePhone = document.getElementById('live-phone');
  const lpSubloc = document.getElementById('lp-subloc');
  const lpCity = document.getElementById('lp-city');
  const lpTemp = document.getElementById('lp-temp');
  const lpHi = document.getElementById('lp-hi');
  const lpLo = document.getElementById('lp-lo');
  const lpFeels = document.getElementById('lp-feels');
  const lpAqiT = document.getElementById('lp-aqi-t');
  const lpAqiDot = document.getElementById('lp-aqi-dot');
  const lpAqiS = document.getElementById('lp-aqi-s');
  const lpHours = document.getElementById('lp-hours');
  const lpDaily = document.getElementById('lp-daily');
  const lpClock = document.getElementById('lp-clock');

  const updateClock = () => {
    const d = new Date();
    lpClock.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };
  updateClock();
  setInterval(updateClock, 30000);

  function setScreen(key) {
    if (key === 'live') {
      phoneImg.classList.add('hidden');
    } else {
      const sc = SCREENS[key];
      if (!sc) return;
      phoneImg.src = sc.src;
      phoneImg.alt = sc.alt;
      phoneImg.classList.remove('hidden');
    }
    document.querySelectorAll('.screen-tab').forEach(b => {
      b.classList.toggle('active', b.dataset.screen === key);
    });
  }

  function renderLivePhone(info, skyKey, isLocal) {
    livePhone.dataset.sky = skyKey;
    lpSubloc.textContent = isLocal ? '我的位置' : '';
    lpCity.textContent = isLocal ? info.city : info.title;
    lpTemp.textContent = info.temp;
    lpHi.textContent = info.hi;
    lpLo.textContent = info.lo;
    lpFeels.textContent = info.feels;
    const aqi = info.aqi != null ? info.aqi : 24;
    const cat = info.aqiCat || '优';
    lpAqiT.textContent = `${aqi} - ${cat}`;
    lpAqiDot.style.left = `${Math.max(3, Math.min(97, (aqi / 500) * 100))}%`;
    lpAqiS.textContent = `当前 AQI (CN) 为 ${aqi}。`;
    lpHours.innerHTML = info.hours.map(h =>
      `<div class="lp-hcol"><div class="lp-ht">${h.t}</div><div class="lp-hi">${h.i}</div><div class="lp-hp">${h.p}</div><div class="lp-hv">${h.v}</div></div>`
    ).join('');
    lpDaily.innerHTML = info.days.map(d =>
      `<div class="lp-drow"><span>${d.l}</span><span>${d.i}</span><span class="lp-dlo">${d.lo}</span><div class="lp-dtrack"><div class="lp-dfill" style="left:${d.f0}%;width:${d.fw}%;background:linear-gradient(90deg,${d.c})"></div></div><span class="lp-dhi">${d.hi}</span></div>`
    ).join('');
  }

  function applyHeroDisplay(info, skyKey, btnKey, isLocal, syncPhone) {
    currentSky = MOODS[skyKey] ? skyKey : 'sunny';
    activeBtn = btnKey;
    document.body.dataset.weather = currentSky;
    if (isLocal && info.city) {
      heroLoc.style.display = 'inline-flex';
      heroLocText.textContent = info.city;
    } else {
      heroLoc.style.display = 'none';
    }
    heroTemp.textContent = info.temp;
    heroHi.textContent = info.hi;
    heroLo.textContent = info.lo;
    heroCond.textContent = info.cond;
    renderLivePhone(info, currentSky, isLocal);
    document.querySelectorAll('.mood-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mood === activeBtn);
    });
    if (syncPhone) setScreen('live');
    // 切换雷暴/冰雹时立即触发一次闪电展示
    if (currentSky === 'thunder') boltState.nextAt = t + 0.25;
  }

  function setMood(mood, syncPhone = true) {
    if (mood === 'local' && localWeather) {
      applyHeroDisplay(localWeather, localWeather.sky, 'local', true, syncPhone);
      return;
    }
    const m = MOODS[mood];
    if (!m) return;
    applyHeroDisplay(m, mood, mood, false, syncPhone);
  }

  setMood('sunny', true);

  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      userSwitched = true;
      setMood(btn.dataset.mood, true);
    });
  });

  heroLoc.addEventListener('click', () => {
    if (localWeather) setMood('local', true);
  });

  document.querySelectorAll('.screen-tab').forEach(btn => {
    btn.addEventListener('click', () => setScreen(btn.dataset.screen));
  });

  // ------------------------------------------------------------ 滚入渐显动画
  if ('IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.section-head, .wcard');
    targets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    targets.forEach(el => io.observe(el));
  }

  // ------------------------------------------------------------ 互动逐小时 / 多日三视图卡片
  let hourlyMode = 'weather';
  let hourlyData = [
    { time: '现在', icon: '🌧', pop: '100%', temp: '5°', bar: 42, wind: '3级', gust: '10m/s' },
    { time: '16时', icon: '🌧', pop: '100%', temp: '5°', bar: 52, wind: '3级', gust: '11m/s' },
    { time: '16:54', icon: '🌇', pop: '', temp: '日落', bar: 0, wind: '🌇', gust: '日落', event: true },
    { time: '17时', icon: '🌦', pop: '85%', temp: '5°', bar: 36, wind: '3级', gust: '10m/s' },
    { time: '18时', icon: '🌧', pop: '80%', temp: '5°', bar: 32, wind: '4级', gust: '12m/s' },
    { time: '19时', icon: '☁️', pop: '40%', temp: '4°', bar: 18, wind: '3级', gust: '9m/s' },
    { time: '20时', icon: '☁️', pop: '', temp: '4°', bar: 8, wind: '2级', gust: '7m/s' },
  ];

  const hourlyStrip = document.getElementById('hourly-strip');
  const hourlyTitle = document.getElementById('hourly-title');
  const hourlySub = document.getElementById('hourly-sub');
  const dailyMini = document.getElementById('daily-mini');

  function renderHourly(mode) {
    hourlyMode = mode;
    if (mode === 'weather') {
      hourlyTitle.textContent = '天气状况';
      hourlySub.textContent = localWeather ? `${localWeather.city}实时逐小时预报 · 气温 (°C)` : '气温 (°C) · 逐小时与日出日落';
    } else if (mode === 'precip') {
      hourlyTitle.textContent = '降水';
      hourlySub.textContent = '强度 · 降雨概率与 10 日逐时雨柱联动';
    } else {
      hourlyTitle.textContent = '风';
      hourlySub.textContent = '风速（级）· 阵风与 10 日风速折线联动';
    }
    hourlyStrip.innerHTML = hourlyData.map(h => {
      if (mode === 'weather') {
        return `<div class="h-cell">
          <div class="h-time">${h.time}</div>
          <div class="h-mid"><div class="h-icon">${h.icon}</div>${h.pop ? `<div class="h-pop">${h.pop}</div>` : ''}</div>
          <div class="h-val">${h.temp}</div>
        </div>`;
      }
      if (mode === 'precip') {
        return `<div class="h-cell">
          <div class="h-time">${h.time}</div>
          <div class="h-mid">${h.event ? `<div class="h-icon">${h.icon}</div>` : `<div class="precip-bar-bg"><div class="precip-bar-fill" style="height:${h.bar}%"></div></div>`}</div>
          <div class="h-val" style="color:${h.event ? '#fff' : 'var(--cyan)'};font-size:13px">${h.event ? '日落' : (h.pop || '0%')}</div>
        </div>`;
      }
      return `<div class="h-cell">
        <div class="h-time">${h.time}</div>
        <div class="h-mid"><div class="h-val">${h.wind}</div></div>
        <div class="h-val" style="font-size:12px;color:var(--text-dim)">${h.gust}</div>
      </div>`;
    }).join('');
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  }
  renderHourly('weather');
  document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => renderHourly(b.dataset.mode)));

  // ------------------------------------------------------------ 首次进入按 IP 自动显示当地实时天气
  function wmoText(code) {
    if (code === 0) return '晴朗';
    if (code === 1) return '大部晴朗';
    if (code === 2) return '局部多云';
    if (code === 3) return '多云';
    if (code === 45 || code === 48) return '有雾';
    if (code >= 51 && code <= 57) return '毛毛雨';
    if (code === 61 || code === 80) return '小雨';
    if (code === 63 || code === 81) return '中雨';
    if (code === 65 || code === 82) return '大雨';
    if (code === 66 || code === 67) return '冻雨';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return '降雪';
    if (code === 96 || code === 99) return '冰雹';
    if (code >= 95) return '雷雨';
    return '多云';
  }

  function wmoEmoji(code, isDay) {
    if (code === 0 || code === 1) return isDay ? '☀️' : '🌙';
    if (code === 2) return isDay ? '⛅' : '☁️';
    if (code === 3) return '☁️';
    if (code === 45 || code === 48) return '🌫';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return '❄️';
    if (code === 96 || code === 99) return '🧊';
    if (code >= 95) return '⛈';
    if (code >= 51 && code <= 82) return '🌧';
    return '☁️';
  }

  function wmoToSky(code, isDay) {
    if (code === 96 || code === 99) return 'hail';
    if (code >= 95) return 'thunder';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if (code === 45 || code === 48) return 'fog';
    if (!isDay) return 'night';
    if (code === 3) return 'cloudy';
    return 'sunny';
  }

  function windLevel(kmh) {
    const th = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];
    let lv = 0;
    for (const v of th) if (kmh >= v) lv++;
    return lv;
  }

  function cnAqi(cur) {
    const I = [0, 50, 100, 150, 200, 300, 400, 500];
    const iaqi = (v, bp) => {
      if (v == null || Number.isNaN(v) || v < 0) return -1;
      for (let i = 1; i < bp.length; i++) {
        if (v <= bp[i]) return ((I[i] - I[i - 1]) / (bp[i] - bp[i - 1])) * (v - bp[i - 1]) + I[i - 1];
      }
      return 500;
    };
    const vals = [
      iaqi(cur.pm2_5, [0, 35, 75, 115, 150, 250, 350, 500]),
      iaqi(cur.pm10, [0, 50, 150, 250, 350, 420, 500, 600]),
      iaqi(cur.ozone, [0, 160, 200, 300, 400, 800, 1000, 1200]),
      iaqi(cur.nitrogen_dioxide, [0, 100, 200, 700, 1200, 2340, 3090, 3840]),
      iaqi(cur.sulphur_dioxide, [0, 150, 500, 650, 800, 1600, 2100, 2620]),
      iaqi(cur.carbon_monoxide != null ? cur.carbon_monoxide / 1000 : -1, [0, 5, 10, 35, 60, 90, 120, 150]),
    ].filter(x => x >= 0);
    if (!vals.length) return null;
    const aqi = Math.round(Math.max(...vals));
    const cat = aqi <= 50 ? '优' : aqi <= 100 ? '良' : aqi <= 150 ? '轻度污染' : aqi <= 200 ? '中度污染' : aqi <= 300 ? '重度污染' : '严重污染';
    return { aqi, cat };
  }

  function tempHex(c) {
    if (c <= 0) return '#3D7BF7';
    if (c <= 8) return '#55C2F5';
    if (c <= 16) return '#8BD86A';
    if (c <= 24) return '#FFD60A';
    if (c <= 30) return '#FF9F0A';
    return '#FF453A';
  }

  async function detectIpLocation() {
    try {
      const r = await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=zh-Hans');
      const d = await r.json();
      if (d && typeof d.latitude === 'number' && typeof d.longitude === 'number') {
        const city = (d.locality || d.city || d.principalSubdivision || '').trim();
        if (city) return { city, lat: d.latitude, lon: d.longitude };
      }
    } catch (_) {}
    try {
      const r = await fetch('https://ipwho.is/?lang=zh-CN');
      const d = await r.json();
      if (d && d.success !== false && typeof d.latitude === 'number') {
        const rawCity = (d.city || '').trim();
        const rawRegion = (d.region || '').trim();
        const city = (rawRegion && rawCity && rawRegion.startsWith(rawCity) && rawRegion.endsWith('市'))
          ? rawRegion
          : (rawCity || rawRegion || d.country || '当前位置');
        return { city, lat: d.latitude, lon: d.longitude };
      }
    } catch (_) {}
    try {
      const r = await fetch('https://ipinfo.io/json');
      const d = await r.json();
      if (d && d.loc) {
        const [lat, lon] = d.loc.split(',').map(Number);
        if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
          return { city: d.city || d.region || '当前位置', lat, lon };
        }
      }
    } catch (_) {}
    return null;
  }

  async function initIpWeather() {
    const loc = await detectIpLocation();
    if (!loc) return;
    try {
      const fcUrl = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat.toFixed(4)}&longitude=${loc.lon.toFixed(4)}` +
        '&current=temperature_2m,apparent_temperature,is_day,weather_code,wind_speed_10m' +
        '&hourly=temperature_2m,precipitation_probability,precipitation,weather_code,is_day,wind_speed_10m,wind_gusts_10m' +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=5';
      const aqUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${loc.lat.toFixed(4)}&longitude=${loc.lon.toFixed(4)}` +
        '&current=pm2_5,pm10,ozone,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide&timezone=auto';

      const [fcRes, aqRes] = await Promise.all([
        fetch(fcUrl).then(r => r.json()),
        fetch(aqUrl).then(r => r.json()).catch(() => null),
      ]);
      const cur = fcRes.current;
      const daily = fcRes.daily;
      if (!cur || !daily) return;

      const isDay = cur.is_day === 1;
      const sky = wmoToSky(cur.weather_code, isDay);
      const temp = Math.round(cur.temperature_2m);
      const feels = Math.round(cur.apparent_temperature);
      const hi = Math.round(daily.temperature_2m_max[0]);
      const lo = Math.round(daily.temperature_2m_min[0]);
      const condText = wmoText(cur.weather_code);
      const aq = aqRes && aqRes.current ? cnAqi(aqRes.current) : null;

      const hr = fcRes.hourly;
      const next7 = [];
      if (hr && hr.time && hr.time.length) {
        const curTime = cur.time.slice(0, 13);
        let startIdx = hr.time.findIndex(ts => ts.slice(0, 13) >= curTime);
        if (startIdx < 0) startIdx = 0;
        for (let i = 0; i < 7 && startIdx + i < hr.time.length; i++) {
          const idx = startIdx + i;
          const hCode = i === 0 ? cur.weather_code : hr.weather_code[idx];
          const hDay = i === 0 ? isDay : hr.is_day[idx] === 1;
          const pop = Math.round(hr.precipitation_probability[idx] || 0);
          const prec = hr.precipitation[idx] || 0;
          const ws = i === 0 ? (cur.wind_speed_10m || 0) : (hr.wind_speed_10m[idx] || 0);
          const wg = hr.wind_gusts_10m[idx] || ws;
          const hourNum = parseInt(hr.time[idx].slice(11, 13), 10);
          next7.push({
            time: i === 0 ? '现在' : `${hourNum}时`,
            icon: wmoEmoji(hCode, hDay),
            pop: pop >= 20 ? `${pop}%` : '',
            temp: `${Math.round(i === 0 ? cur.temperature_2m : hr.temperature_2m[idx])}°`,
            bar: prec <= 0 ? (pop >= 20 ? 12 : 4) : Math.min(100, Math.max(16, Math.round(Math.sqrt(prec / 6) * 100))),
            wind: `${windLevel(ws)}级`,
            gust: `${Math.round(wg / 3.6)}m/s`,
          });
        }
      }

      const dayItems = [];
      let allLo = 0, allHi = 10;
      if (daily.time && daily.time.length >= 3) {
        const rawDays = daily.time.slice(0, 4).map((ds, i) => ({
          label: i === 0 ? '今天' : ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date(ds + 'T12:00:00').getDay()],
          icon: wmoEmoji(daily.weather_code[i], true),
          lo: daily.temperature_2m_min[i],
          hi: daily.temperature_2m_max[i],
        }));
        allLo = Math.min(...rawDays.map(d => d.lo));
        allHi = Math.max(...rawDays.map(d => d.hi));
        const span = Math.max(1, allHi - allLo);
        rawDays.forEach(d => {
          const left = ((d.lo - allLo) / span) * 100;
          const width = Math.max(10, ((d.hi - d.lo) / span) * 100);
          dayItems.push({
            l: d.label, i: d.icon, lo: `${Math.round(d.lo)}°`, hi: `${Math.round(d.hi)}°`,
            f0: left.toFixed(1), fw: width.toFixed(1), c: `${tempHex(d.lo)},${tempHex(d.hi)}`,
          });
        });
      }

      localWeather = {
        city: loc.city,
        title: condText,
        temp: `${temp}°`,
        hi: `${hi}°`,
        lo: `${lo}°`,
        feels: `体感温度：${feels}°`,
        cond: `${condText} · 体感温度 ${feels}°`,
        sky,
        aqi: aq ? aq.aqi : 24,
        aqiCat: aq ? aq.cat : '优',
        hours: next7.slice(0, 5).map(h => ({ t: h.time, i: h.icon, p: h.pop, v: h.temp })),
        days: dayItems.slice(0, 3),
      };

      document.querySelectorAll('.mood-btn[data-mood="local"]').forEach(b => {
        b.style.display = 'inline-flex';
        b.textContent = `📍 ${loc.city}`;
      });
      heroLoc.classList.add('clickable');

      if (next7.length) {
        hourlyData = next7;
        renderHourly(hourlyMode);
      }

      if (dayItems.length && dailyMini) {
        const span = Math.max(1, allHi - allLo);
        dailyMini.innerHTML = dayItems.map((d, i) => {
          const dot = i === 0 ? `<div class="temp-dot" style="left:${Math.max(Number(d.f0), Math.min(Number(d.f0) + Number(d.fw), ((cur.temperature_2m - allLo) / span) * 100)).toFixed(1)}%"></div>` : '';
          return `<div class="d-row">
            <span>${d.l}</span><span>${d.i}</span><span class="d-lo">${d.lo}</span>
            <div class="temp-track"><div class="temp-fill" style="left:${d.f0}%;width:${d.fw}%;background:linear-gradient(90deg,${d.c})"></div>${dot}</div>
            <span class="d-hi">${d.hi}</span>
          </div>`;
        }).join('');
      }

      if (aq) {
        const aqiVal = document.getElementById('aqi-val');
        const aqiDot = document.getElementById('aqi-dot');
        if (aqiVal) aqiVal.textContent = `${aq.aqi} - ${aq.cat}`;
        if (aqiDot) aqiDot.style.left = `${Math.max(2, Math.min(98, (aq.aqi / 500) * 100))}%`;
      }

      if (!userSwitched) setMood('local', true);
    } catch (_) {}
  }
  initIpWeather();

  // ------------------------------------------------------------ 国内高速下载节点自动测速与切换
  const mirrorDropdown = document.getElementById('mirror-dropdown');
  const mirrorToggle = document.getElementById('mirror-toggle');
  if (mirrorDropdown && mirrorToggle) {
    mirrorToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = mirrorDropdown.classList.toggle('open');
      mirrorToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!mirrorDropdown.contains(e.target)) {
        mirrorDropdown.classList.remove('open');
        mirrorToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const mirrorItems = Array.from(document.querySelectorAll('.mirror-item'));
  const primaryLinks = document.querySelectorAll('.js-dl-primary');
  const mirrorStatusSpan = document.querySelector('#mirror-status span');
  const mirrorBtnLabel = document.getElementById('mirror-btn-label');
  const mirrorProbes = [
    { idx: 0, name: '高速线路 1', ping: 'https://gh-proxy.org/' },
    { idx: 1, name: '高速线路 2', ping: 'https://gh-proxy.com/' },
    { idx: 2, name: '高速线路 3', ping: 'https://hk.gh-proxy.org/' },
    { idx: 3, name: '高速线路 4', ping: 'https://gh.ddlc.top/' },
    { idx: 4, name: '高速线路 5', ping: 'https://git.yylx.win/' },
  ];

  function pickMirror(idx, statusMsg, shortName) {
    const item = mirrorItems[idx];
    if (!item) return;
    mirrorItems.forEach((l) => l.classList.remove('active'));
    item.classList.add('active');
    const url = item.getAttribute('href');
    if (url) primaryLinks.forEach((a) => a.setAttribute('href', url));
    if (mirrorStatusSpan && statusMsg) mirrorStatusSpan.textContent = statusMsg;
    if (mirrorBtnLabel && shortName) mirrorBtnLabel.textContent = shortName;
  }

  mirrorItems.forEach((item, idx) => {
    item.addEventListener('click', () => {
      const label = item.querySelector('span')?.textContent || `线路 ${idx + 1}`;
      pickMirror(idx, `已切换至：${label} · 18.5 MB · 零广告免密钥`, label);
      mirrorDropdown?.classList.remove('open');
      mirrorToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  let mirrorPicked = false;
  mirrorProbes.forEach((m) => {
    const t0 = performance.now();
    const ctrl = new AbortController();
    const tm = setTimeout(() => ctrl.abort(), 3200);
    fetch(m.ping, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal })
      .then(() => {
        clearTimeout(tm);
        const ms = Math.max(12, Math.round(performance.now() - t0));
        const item = mirrorItems[m.idx];
        const msEl = item?.querySelector('.ms-val');
        if (msEl) msEl.textContent = `${ms}ms`;
        if (!mirrorPicked) {
          mirrorPicked = true;
          pickMirror(m.idx, `已优选最快国内节点：${m.name} (${ms}ms) · 18.5 MB · 零广告免密钥`, m.name);
        }
      })
      .catch(() => {
        clearTimeout(tm);
        const msEl = mirrorItems[m.idx]?.querySelector('.ms-val');
        if (msEl) msEl.textContent = '超时';
      });
  });

  // ------------------------------------------------------------ 支付宝 / 微信收款码切换
  const qrPanel = document.getElementById('qr-panel');
  const qrImg = document.getElementById('qr-img');
  const qrHint = document.getElementById('qr-hint');
  document.querySelectorAll('.pay-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const pay = btn.dataset.pay;
      document.querySelectorAll('.pay-tab').forEach(b => b.classList.toggle('active', b === btn));
      const isWechat = pay === 'wechat';
      qrPanel.classList.toggle('wechat', isWechat);
      qrImg.src = isWechat ? 'images/donate_wechat.png' : 'images/donate_alipay.png';
      qrImg.alt = isWechat ? '微信赞赏码' : '支付宝赞赏码';
      qrHint.textContent = isWechat ? '打开微信「扫一扫」' : '打开支付宝「扫一扫」';
    });
  });

  // ------------------------------------------------------------ 截图灯箱
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  document.querySelectorAll('.shot-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = card.querySelector('strong').textContent + ' — ' + card.querySelector('span').textContent;
      lightbox.classList.add('open');
    });
  });
  const closeLb = () => lightbox.classList.remove('open');
  document.getElementById('lb-close').addEventListener('click', closeLb);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
})();
