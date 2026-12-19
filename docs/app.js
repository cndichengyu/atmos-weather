(() => {
  // ------------------------------------------------------------ 天气场景配置
  const MOODS = {
    sunny: {
      city: '大理市',
      temp: '14°',
      hi: '15°',
      lo: '4°',
      cond: '晴朗 · 22° 日晕与光学镜头光斑',
      screen: 'sunny',
      palette: [[31, 104, 196], [73, 148, 223], [126, 184, 236]],
      cloudColor: [255, 255, 255],
      cloudAlpha: 0.24,
      rain: 0,
      snow: 0,
      stars: 0,
      sun: 1,
      godRays: 0,
    },
    rain: {
      city: '浦东新区',
      temp: '5°',
      hi: '8°',
      lo: '4°',
      cond: '小雨 · 流动云层、斜雨与玻璃水珠',
      screen: 'rain',
      palette: [[86, 98, 114], [91, 106, 126], [82, 98, 119]],
      cloudColor: [188, 196, 206],
      cloudAlpha: 0.50,
      rain: 1,
      snow: 0,
      stars: 0,
      sun: 0,
      godRays: 0.75,
    },
    night: {
      city: '北京市',
      temp: '-2°',
      hi: '0°',
      lo: '-7°',
      cond: '晴夜 · 闪烁星河与月色光晕',
      screen: 'details',
      palette: [[7, 14, 30], [15, 28, 56], [28, 46, 82]],
      cloudColor: [84, 102, 134],
      cloudAlpha: 0.22,
      rain: 0,
      snow: 0,
      stars: 1,
      sun: 0,
      godRays: 0,
    },
    snow: {
      city: '哈尔滨',
      temp: '-9°',
      hi: '-6°',
      lo: '-16°',
      cond: '中雪 · 景深飘雪与冷灰云幕',
      screen: 'widget',
      palette: [[112, 126, 144], [134, 149, 168], [158, 173, 188]],
      cloudColor: [228, 234, 242],
      cloudAlpha: 0.42,
      rain: 0,
      snow: 1,
      stars: 0,
      sun: 0,
      godRays: 0.25,
    },
  };

  const SCREENS = {
    sunny: { src: 'images/sunny.png', alt: '晴日大理 · 日轮与 22° 日晕动效' },
    rain: { src: 'images/rain.png', alt: '阴雨浦东 · 流动云层与雨滴玻璃卡片' },
    map: { src: 'images/map.png', alt: '全屏降水雷达与 12 小时时间轴' },
    widget: { src: 'images/widget.png', alt: 'iOS 风格桌面天气小组件' },
    cities: { src: 'images/cities.png', alt: '城市动态卡片列表与搜索' },
    details: { src: 'images/details.png', alt: '风罗盘、月相、日落与紫外线卡片' },
  };

  let currentMood = 'sunny';
  const live = {
    palette: MOODS.sunny.palette.map(c => [...c]),
    cloudColor: [...MOODS.sunny.cloudColor],
    cloudAlpha: MOODS.sunny.cloudAlpha,
    rain: 0,
    snow: 0,
    stars: 0,
    sun: 1,
    godRays: 0,
  };

  // ------------------------------------------------------------ 实时天空 Canvas
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  let W = 0, H = 0, DPR = 1;

  // 预渲染柔和云团贴图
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

  const drops = Array.from({ length: 170 }, () => {
    const d = Math.random();
    return {
      x: Math.random() * 1.2 - 0.1,
      y: Math.random(),
      speed: 0.55 + d * 0.75,
      len: 14 + d * 24,
      alpha: 0.12 + d * 0.28,
      w: 0.7 + d * 0.7,
    };
  });

  const flakes = Array.from({ length: 110 }, () => {
    const d = Math.random();
    return {
      x: Math.random(),
      y: Math.random(),
      speed: 0.035 + d * 0.065,
      r: 1.2 + d * 2.8,
      alpha: 0.40 + d * 0.50,
      sway: 10 + Math.random() * 20,
      phase: Math.random() * Math.PI * 2,
    };
  });

  const stars = Array.from({ length: 140 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.75,
    r: 0.6 + Math.random() * 1.3,
    alpha: 0.35 + Math.random() * 0.65,
    freq: 0.5 + Math.random() * 1.8,
    phase: Math.random() * Math.PI * 2,
  }));

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const lerp = (a, b, f) => a + (b - a) * f;
  let t = 0;
  let lastTs = performance.now();

  function drawSun(time, strength) {
    if (strength <= 0.01) return;
    const sx = W * (0.76 + 0.006 * Math.sin(time * 0.17));
    const sy = Math.min(H * 0.14, 130) + 6 * Math.cos(time * 0.13);
    const breath = 0.94 + 0.06 * Math.sin(time * 0.7);
    const base = Math.min(W, 920);

    // 宽域天光
    const skyGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, base * 0.85);
    skyGlow.addColorStop(0, `rgba(255,255,255,${0.48 * strength})`);
    skyGlow.addColorStop(0.25, `rgba(242,248,255,${0.22 * strength})`);
    skyGlow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = skyGlow;
    ctx.fillRect(0, 0, W, H);

    // 22° 彩虹日晕
    const ringR = base * 0.36;
    const ringW = base * 0.048;
    const maxR = ringR + ringW * 2;
    const stop = r => Math.max(0, Math.min(1, r / maxR));
    const a = 0.15 * strength * breath;
    const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, maxR);
    halo.addColorStop(stop(ringR - ringW * 1.4), 'rgba(255,255,255,0)');
    halo.addColorStop(stop(ringR - ringW * 0.65), `rgba(255,165,148,${a * 0.65})`);
    halo.addColorStop(stop(ringR - ringW * 0.15), `rgba(255,232,162,${a * 0.70})`);
    halo.addColorStop(stop(ringR + ringW * 0.35), `rgba(182,242,202,${a * 0.55})`);
    halo.addColorStop(stop(ringR + ringW * 0.85), `rgba(156,204,255,${a * 0.50})`);
    halo.addColorStop(stop(ringR + ringW * 1.6), 'rgba(255,255,255,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sx, sy, maxR, 0, Math.PI * 2);
    ctx.fill();

    // 过曝日轮核心
    const core = ctx.createRadialGradient(sx, sy, 0, sx, sy, base * 0.14 * breath);
    core.addColorStop(0, `rgba(255,255,255,${strength})`);
    core.addColorStop(0.24, `rgba(255,254,246,${0.92 * strength})`);
    core.addColorStop(0.55, `rgba(255,250,235,${0.32 * strength})`);
    core.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(sx, sy, base * 0.14 * breath, 0, Math.PI * 2);
    ctx.fill();

    // 沿轴线分布的镜头光斑
    const cx = W * 0.45, cy = H * 0.48;
    const dx = cx - sx, dy = cy - sy;
    const wob = 0.014 * Math.sin(time * 0.35);
    [
      [0.44 + wob, 18, 0.13],
      [0.78 - wob, 34, 0.08],
      [1.16 + wob, 54, 0.055],
      [1.52, 16, 0.10],
    ].forEach(([f, r, k]) => {
      const fx = sx + dx * f;
      const fy = sy + dy * f;
      const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, r);
      fg.addColorStop(0, `rgba(255,255,255,${k * strength})`);
      fg.addColorStop(0.7, `rgba(215,236,255,${k * 0.65 * strength})`);
      fg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(fx, fy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function frame(now) {
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;
    t += dt;

    const target = MOODS[currentMood];
    const k = Math.min(1, dt * 3.6);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        live.palette[i][j] = lerp(live.palette[i][j], target.palette[i][j], k);
      }
      live.cloudColor[i] = lerp(live.cloudColor[i], target.cloudColor[i], k);
    }
    live.cloudAlpha = lerp(live.cloudAlpha, target.cloudAlpha, k);
    live.rain = lerp(live.rain, target.rain, k);
    live.snow = lerp(live.snow, target.snow, k);
    live.stars = lerp(live.stars, target.stars, k);
    live.sun = lerp(live.sun, target.sun, k);
    live.godRays = lerp(live.godRays, target.godRays, k);

    // 背景渐变天空
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    const rgb = c => `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
    bg.addColorStop(0, rgb(live.palette[0]));
    bg.addColorStop(0.5, rgb(live.palette[1]));
    bg.addColorStop(1, rgb(live.palette[2]));
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 太阳 / 日晕 / 光斑
    drawSun(t, live.sun);

    // 星空 & 月光
    if (live.stars > 0.01) {
      const mx = W * 0.80, my = Math.min(H * 0.14, 120);
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 240);
      mg.addColorStop(0, `rgba(210,228,255,${0.26 * live.stars})`);
      mg.addColorStop(0.35, `rgba(170,202,255,${0.09 * live.stars})`);
      mg.addColorStop(1, 'rgba(170,202,255,0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, 240, 0, Math.PI * 2);
      ctx.fill();

      for (const s of stars) {
        const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.freq + s.phase)) * live.stars;
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // 偶发流星
      const cycle = t % 9;
      if (cycle < 0.7) {
        const p = cycle / 0.7;
        const sx = W * (0.68 - p * 0.16);
        const sy = H * (0.10 + p * 0.11);
        const grad = ctx.createLinearGradient(sx, sy, sx + 90, sy - 58);
        grad.addColorStop(0, `rgba(255,255,255,${(1 - p) * 0.85 * live.stars})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 90, sy - 58);
        ctx.stroke();
      }
    }

    // 漂移云层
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

    // 丁达尔光束（阴雨/雪）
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

    // 斜雨
    if (live.rain > 0.01) {
      ctx.lineCap = 'round';
      for (const d of drops) {
        const total = H + d.len * 2;
        const y = ((d.y * total + t * d.speed * H * 0.95) % total) - d.len;
        const x = (d.x * W + y * 0.12) % (W * 1.1);
        ctx.strokeStyle = `rgba(255,255,255,${d.alpha * live.rain})`;
        ctx.lineWidth = d.w;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + d.len * 0.12, y + d.len);
        ctx.stroke();
      }
    }

    // 飘雪
    if (live.snow > 0.01) {
      for (const f of flakes) {
        const total = H + 24;
        const y = ((f.y * total + t * f.speed * H) % total) - 12;
        const x = f.x * W + Math.sin(t * 0.75 + f.phase) * f.sway;
        ctx.fillStyle = `rgba(255,255,255,${f.alpha * live.snow})`;
        ctx.beginPath();
        ctx.arc(x, y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ------------------------------------------------------------ 场景与手机预览联动
  const heroLoc = document.getElementById('hero-loc-text');
  const heroTemp = document.getElementById('hero-temp');
  const heroHi = document.getElementById('hero-hi');
  const heroLo = document.getElementById('hero-lo');
  const heroCond = document.getElementById('hero-cond');
  const phoneImg = document.getElementById('hero-phone-img');

  function setScreen(key) {
    const sc = SCREENS[key];
    if (!sc) return;
    phoneImg.style.opacity = '0.35';
    setTimeout(() => {
      phoneImg.src = sc.src;
      phoneImg.alt = sc.alt;
      phoneImg.style.opacity = '1';
    }, 110);
    document.querySelectorAll('.screen-tab').forEach(b => {
      b.classList.toggle('active', b.dataset.screen === key);
    });
  }

  function setMood(mood, syncPhone = true) {
    if (!MOODS[mood]) return;
    currentMood = mood;
    document.body.dataset.weather = mood;
    const m = MOODS[mood];
    heroLoc.textContent = `${m.city} · Android 原生复刻`;
    heroTemp.textContent = m.temp;
    heroHi.textContent = m.hi;
    heroLo.textContent = m.lo;
    heroCond.textContent = m.cond;
    document.querySelectorAll('.mood-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mood === mood);
    });
    if (syncPhone) setScreen(m.screen);
  }

  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => setMood(btn.dataset.mood, true));
  });

  document.querySelectorAll('.screen-tab').forEach(btn => {
    btn.addEventListener('click', () => setScreen(btn.dataset.screen));
  });

  // ------------------------------------------------------------ 互动逐小时 / 10日三视图卡片
  const HOURLY_DATA = [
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

  function renderHourly(mode) {
    if (mode === 'weather') {
      hourlyTitle.textContent = '天气状况';
      hourlySub.textContent = '气温 (°C) · 逐小时与日出日落';
    } else if (mode === 'precip') {
      hourlyTitle.textContent = '降水';
      hourlySub.textContent = '强度 · 降雨概率与 10 日逐时雨柱联动';
    } else {
      hourlyTitle.textContent = '风';
      hourlySub.textContent = '风速（级）· 阵风与 10 日风速折线联动';
    }
    hourlyStrip.innerHTML = HOURLY_DATA.map(h => {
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
