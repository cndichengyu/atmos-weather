(() => {
  // ------------------------------------------------------------ 天气场景配置
  const MOODS = {
    sunny: {
      city: '大理市',
      tag: '示例晴日',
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
    cloudy: {
      city: '北京市',
      tag: '多云',
      temp: '6°',
      hi: '9°',
      lo: '1°',
      cond: '多云 · 立体流动云层与柔和天光',
      screen: 'sunny',
      palette: [[121, 136, 154], [140, 156, 173], [162, 177, 191]],
      cloudColor: [224, 230, 236],
      cloudAlpha: 0.46,
      rain: 0,
      snow: 0,
      stars: 0,
      sun: 0.18,
      godRays: 0.45,
    },
    rain: {
      city: '浦东新区',
      tag: '示例阴雨',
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
      tag: '示例晴夜',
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
      tag: '示例降雪',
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

  let currentSky = 'sunny';
  let activeBtn = 'sunny';
  let userSwitched = false;
  let localWeather = null;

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

    const skyGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, base * 0.85);
    skyGlow.addColorStop(0, `rgba(255,255,255,${0.48 * strength})`);
    skyGlow.addColorStop(0.25, `rgba(242,248,255,${0.22 * strength})`);
    skyGlow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = skyGlow;
    ctx.fillRect(0, 0, W, H);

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

    const core = ctx.createRadialGradient(sx, sy, 0, sx, sy, base * 0.14 * breath);
    core.addColorStop(0, `rgba(255,255,255,${strength})`);
    core.addColorStop(0.24, `rgba(255,254,246,${0.92 * strength})`);
    core.addColorStop(0.55, `rgba(255,250,235,${0.32 * strength})`);
    core.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(sx, sy, base * 0.14 * breath, 0, Math.PI * 2);
    ctx.fill();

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

    const target = MOODS[currentSky] || MOODS.sunny;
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

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    const rgb = c => `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
    bg.addColorStop(0, rgb(live.palette[0]));
    bg.addColorStop(0.5, rgb(live.palette[1]));
    bg.addColorStop(1, rgb(live.palette[2]));
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawSun(t, live.sun);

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
  const heroLoc = document.getElementById('hero-loc');
  const heroLocText = document.getElementById('hero-loc-text');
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

  function applyHeroDisplay(info, skyKey, btnKey, syncPhone) {
    currentSky = MOODS[skyKey] ? skyKey : 'sunny';
    activeBtn = btnKey;
    document.body.dataset.weather = currentSky;
    heroLocText.textContent = info.locLabel;
    heroTemp.textContent = info.temp;
    heroHi.textContent = info.hi;
    heroLo.textContent = info.lo;
    heroCond.textContent = info.cond;
    document.querySelectorAll('.mood-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mood === activeBtn);
    });
    if (syncPhone && info.screen) setScreen(info.screen);
  }

  function setMood(mood, syncPhone = true) {
    if (mood === 'local' && localWeather) {
      applyHeroDisplay(localWeather, localWeather.sky, 'local', syncPhone);
      return;
    }
    const m = MOODS[mood];
    if (!m) return;
    applyHeroDisplay(
      { locLabel: `${m.city} · ${m.tag}`, temp: m.temp, hi: m.hi, lo: m.lo, cond: m.cond, screen: m.screen },
      mood,
      mood,
      syncPhone,
    );
  }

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
    if (code >= 95) return '雷雨';
    return '多云';
  }

  function wmoEmoji(code, isDay) {
    if (code === 0 || code === 1) return isDay ? '☀️' : '🌙';
    if (code === 2) return isDay ? '⛅' : '☁️';
    if (code === 3) return '☁️';
    if (code === 45 || code === 48) return '🌫';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return '❄️';
    if (code >= 95) return '⛈';
    if (code >= 51 && code <= 82) return '🌧';
    return '☁️';
  }

  function wmoToSky(code, isDay) {
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return 'rain';
    if (!isDay) return 'night';
    if (code === 3 || code === 45 || code === 48) return 'cloudy';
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
      const r = await fetch('https://get.geojs.io/v1/ip/geo.json');
      const d = await r.json();
      const lat = parseFloat(d.latitude);
      const lon = parseFloat(d.longitude);
      if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
        let city = d.city || d.region || '当前位置';
        try {
          const gr = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&localityLanguage=zh-Hans`);
          const gd = await gr.json();
          city = gd.locality || gd.city || gd.principalSubdivision || city;
        } catch (_) {}
        return { city, lat, lon };
      }
    } catch (_) {}
    return null;
  }

  async function initIpWeather() {
    const loc = await detectIpLocation();
    if (!loc) {
      if (!userSwitched) setMood('sunny', false);
      return;
    }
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
      const screen = sky === 'rain' ? 'rain' : (sky === 'snow' ? 'widget' : (sky === 'night' ? 'details' : 'sunny'));

      localWeather = {
        city: loc.city,
        locLabel: `${loc.city} · 当前 IP 实时天气`,
        temp: `${temp}°`,
        hi: `${hi}°`,
        lo: `${lo}°`,
        cond: `${condText} · 体感温度 ${feels}°`,
        sky,
        screen,
      };

      document.querySelectorAll('.mood-btn[data-mood="local"]').forEach(b => {
        b.style.display = 'inline-flex';
        b.textContent = `📍 ${loc.city}`;
      });
      heroLoc.classList.add('clickable');

      const hr = fcRes.hourly;
      if (hr && hr.time && hr.time.length) {
        const curTime = cur.time.slice(0, 13);
        let startIdx = hr.time.findIndex(ts => ts.slice(0, 13) >= curTime);
        if (startIdx < 0) startIdx = 0;
        const next7 = [];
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
        if (next7.length) {
          hourlyData = next7;
          renderHourly(hourlyMode);
        }
      }

      if (daily.time && daily.time.length >= 4 && dailyMini) {
        const days = daily.time.slice(0, 4).map((ds, i) => ({
          label: i === 0 ? '今天' : ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date(ds + 'T12:00:00').getDay()],
          icon: wmoEmoji(daily.weather_code[i], true),
          lo: daily.temperature_2m_min[i],
          hi: daily.temperature_2m_max[i],
        }));
        const allLo = Math.min(...days.map(d => d.lo));
        const allHi = Math.max(...days.map(d => d.hi));
        const span = Math.max(1, allHi - allLo);
        dailyMini.innerHTML = days.map((d, i) => {
          const left = ((d.lo - allLo) / span) * 100;
          const width = Math.max(10, ((d.hi - d.lo) / span) * 100);
          const dot = i === 0 ? `<div class="temp-dot" style="left:${Math.max(left, Math.min(left + width, ((cur.temperature_2m - allLo) / span) * 100)).toFixed(1)}%"></div>` : '';
          return `<div class="d-row">
            <span>${d.label}</span><span>${d.icon}</span><span class="d-lo">${Math.round(d.lo)}°</span>
            <div class="temp-track"><div class="temp-fill" style="left:${left.toFixed(1)}%;width:${width.toFixed(1)}%;background:linear-gradient(90deg,${tempHex(d.lo)},${tempHex(d.hi)})"></div>${dot}</div>
            <span class="d-hi">${Math.round(d.hi)}°</span>
          </div>`;
        }).join('');
      }

      if (aqRes && aqRes.current) {
        const aq = cnAqi(aqRes.current);
        if (aq) {
          const aqiVal = document.getElementById('aqi-val');
          const aqiDot = document.getElementById('aqi-dot');
          if (aqiVal) aqiVal.textContent = `${aq.aqi} - ${aq.cat}`;
          if (aqiDot) aqiDot.style.left = `${Math.max(2, Math.min(98, (aq.aqi / 500) * 100))}%`;
        }
      }

      if (!userSwitched) setMood('local', true);
    } catch (_) {
      if (!userSwitched) setMood('sunny', false);
    }
  }
  initIpWeather();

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
