<p align="center">
  <img src="docs/images/icon.svg" width="96" height="96" alt="天气 Atmos Weather 图标" />
</p>

<h1 align="center">天气 · Atmos Weather</h1>

<p align="center">
  <strong>晴雨云光，尽在掌间。</strong><br/>
  面向 Android 原生打造的 iOS 26 风格苹果天气应用：AGSL 实时流动云层与 22° 日晕、Liquid Glass 液态玻璃折射、三视图联动预报、全屏降水雷达、桌面小组件与自定义天气源（闭源免费发布）。
</p>

<p align="center">
  <a href="https://cndichengyu.github.io/atmos-weather/"><strong>🌐 访问官方网站</strong></a>
  &nbsp;·&nbsp;
  <a href="https://gh-proxy.org/https://github.com/cndichengyu/atmos-weather/releases/download/v1.4.3/atmos-weather-v1.4.3.apk"><strong>国内高速下载 (v1.4.3 · 18.5 MB)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/cndichengyu/atmos-weather/releases"><strong>📦 全部版本</strong></a>
</p>

---

## 画面一览

<p align="center">
  <img src="docs/images/sunny.png" width="185" alt="晴日大理 · 22° 日晕与光斑" />
  <img src="docs/images/rain.png" width="185" alt="阴雨浦东 · 流动云层与雨珠卡片" />
  <img src="docs/images/modes.png" width="185" alt="降水与风速三视图联动" />
  <img src="docs/images/details.png" width="185" alt="吸顶头部与风月相指标" />
</p>

<p align="center">
  <img src="docs/images/wind_map.png" width="185" alt="动态风力流线地图" />
  <img src="docs/images/map.png" width="185" alt="全屏降水雷达地图" />
  <img src="docs/images/cities.png" width="185" alt="城市管理与搜索" />
  <img src="docs/images/widget.png" width="185" alt="iOS 风格桌面小组件" />
  <img src="docs/images/sources.png" width="185" alt="自定义天气数据源" />
</p>

## 核心特性

- **AGSL 实时动态天色与光学**：晴日呈现过曝日轮、缓慢流转的光丝、22° 彩虹日晕与镜头光斑；多云与雨天实时生成立体流动云层、丁达尔光束与斜雨，雨天卡片表面凝结水珠，昼夜两套配色。
- **Liquid Glass 液态玻璃与吸顶折叠**：Android 13+ 采用硬件高斯模糊串联 AGSL 曲面边缘折射、RGB 色散与果冻弹性按压；上滑时头部平滑收起，各天气卡片标题吸顶、内容自然裁切收起。
- **逐小时与 10 日三视图联动**：支持「天气状况 / 降水 / 风」三模式一键切换，并与 10 日预报（温度区间条 / 逐时降水柱 / 风速折线）实时联动。
- **完整气象与天文面板**：中国国标 AQI 渐变刻度条、风力风向罗盘、本地天文算法月相（照射范围 / 下次月落 / 下次满月）、日出日落曲线、紫外线指数、体感温度、近 10 年同期平均最高温、降水量、能见度、湿度与气压表。
- **全屏降水 / 气温雷达地图**：低饱和浅色高德底图叠加双三次插值预报网格，支持 12 小时时间轴播放、图层切换与城市温度标注。
- **iOS 风格桌面小组件**：支持小（2×2）/ 中（4×2）/ 大（4×4）三种尺寸随拉伸自适应，同款动态天色与云层。
- **自由接入天气数据源**：默认使用免密钥 Open-Meteo，同时支持在设置中填入密钥接入 **和风天气 QWeather**、**彩云天气**、**OpenWeather One Call 3.0** 或任意兼容 Open-Meteo 格式的自定义接口，密钥仅保存在本机。
- **字体与定位**：默认内置 iOS 风格字体（超细大号温度 + 苹方风格中文），支持在设置中一键切换系统字体；纯系统 `LocationManager` 定位，国内机型无需 Google Play 服务。

## 同系列应用

- [地图 · Atlas Maps](https://cndichengyu.github.io/atlas-maps/)
- [备忘录 · Memo Notes](https://cndichengyu.github.io/memo-notes/)
- [图书 · Folio Books](https://cndichengyu.github.io/folio-books/)
- [iOS 键盘](https://cndichengyu.github.io/ios-keyboard/)

## 安装要求

- Android 8.0（API 26）及以上，推荐 Android 13+ 以获得完整 AGSL 实时云层、日晕与 Liquid Glass 光学折射效果。
- 本仓库仅用于官方网站展示与正式版 APK 发布，应用源码以闭源方式维护。
