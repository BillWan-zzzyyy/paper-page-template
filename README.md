# paper-page-template

[中文](#中文说明) | [English](#english)

在线示例 / Live demo: https://www.zhengyangwan.com/paper-page-template/

---

## 中文说明

一个用于论文项目主页的静态模板：纯 HTML + CSS + 少量 JavaScript，不需要构建，放进 GitHub 仓库、打开 GitHub Pages 就能用。版式改编自 Shikun Liu 的 [Clarity](https://shikun.io/projects/clarity)。页头是期刊论文式的标题区（期刊/会议行、标题、作者、单位、带图标的链接按钮），在正文栏内左对齐；另有可选的居中样式 `is-centered`，沿用常见的 [Nerfies](https://nerfies.github.io) 排法。正文用衬线字体 Charter（已随模板打包），标题用系统无衬线字体；正文栏宽 760px，图表栏宽 1000px；支持浅色/深色模式。在线示例用的是我们的论文 Sky-Drive（arXiv:2504.18010）。

### 快速开始

1. 在本仓库页面点 **Use this template → Create a new repository**，建一个自己的仓库（例如 `my-paper`）。
2. 编辑 `starter.html`。每个区块上方都有注释，说明填什么、可以删什么。
3. 写完后把 `starter.html` 重命名为 `index.html`，覆盖原来的示例页（Sky-Drive）。示例用到的 `assets/figures/skydrive-*.webp` 和 `og.png` 也一并删掉或换成自己的。
4. 仓库 **Settings → Pages → Build and deployment**：Source 选 **Deploy from a branch**，Branch 选 `main`，目录选 `/ (root)`，保存。一两分钟后页面会出现在 `https://<用户名>.github.io/<仓库名>/`。

本地预览：在仓库根目录运行 `python3 -m http.server 8000`，然后打开 http://localhost:8000/ 。直接双击打开 HTML 文件也能看，但前后对比滑块是 ES module，`file://` 下浏览器不会加载它。

### 在哪里改什么

| 内容 | 位置（`starter.html`） | 说明 |
|---|---|---|
| 标题、副标题 | `<header class="paper-header">` 里的 `h1.title`、`p.paper-subtitle` | 副标题可删；页头默认左对齐，给 `header` 加 `is-centered` 改为居中 |
| 作者 | `ol.paper-authors`，每人一个 `<li>` | 上标数字对应单位；`*` 共同一作，`✉` 通讯作者 |
| 单位 | `p.paper-affil`，每个单位一个 `<span>` | 编号与作者上标一致；脚注写在 `p.paper-notes` |
| 会议/期刊 | `p.paper-venue`（页头第一行，标题上方） | 如 "CVPR 2026 (Oral)"、"arXiv preprint, 2026"；可删 |
| 链接按钮 | `ul.paper-links` | 见下方“链接按钮” |
| 预览图（teaser） | `<figure class="container blog large teaser">` | 一张宽图，也可以换成 `<video muted loop playsinline autoplay>` |
| 摘要 | `<section id="abstract">` | 建议与论文原文一致；`ul.key-points` 可选 |
| 图 | `<figure class="container blog large">` + `<figcaption>` | 图片放 `assets/figures/` |
| 表格 | `<div class="table-wrapper"><table>` | 见下方“结果表格” |
| 视频 | `div.video-grid` | 视频放 `assets/videos/`（自己新建目录） |
| BibTeX | `<section id="bibtex">` 里的 `pre.bibtex > code` | 复制按钮由脚本自动加上 |
| `<head>` 元数据 | `<title>`、`description`、`canonical`、`og:*`、`twitter:*`、`citation_*` | 见下 |

`<head>` 注意事项：

- `canonical`、`og:url`、`og:image`、`twitter:image` **必须写完整的绝对地址**（以 `https://` 开头），例如 `https://<用户名>.github.io/<仓库名>/assets/figures/og.png`。写相对路径时，微信、Slack、X 等平台抓不到预览图。
- 分享预览图 `og.png` 建议 1200×630。
- `citation_*` 标签供 Google Scholar 识别：每位作者一条 `citation_author`，格式 "姓, 名"（"Last, First"）；日期写成 `YYYY/MM/DD`。
- 页面里有公式时，取消注释 `<head>` 中的 MathJax 一行（它从 CDN 加载）。

### 组件参考

以下片段都来自 `starter.html`，可以直接复制。

**链接按钮。** 所有按钮同一种样式：细边框方角按钮，深蓝文字、红色图标；还没准备好的链接去掉 `href`，加 `role="link" aria-disabled="true"`，会显示成灰色虚线框、不可点。

```html
<ul class="paper-links" role="list">
  <li><a class="link-btn" href="https://arxiv.org/abs/0000.00000"><svg class="icon" aria-hidden="true"><use href="#i-arxiv"/></svg><span>arXiv</span></a></li>
  <li><a class="link-btn" href="#bibtex"><svg class="icon" aria-hidden="true"><use href="#i-cite"/></svg><span>BibTeX</span></a></li>
  <li><a class="link-btn" role="link" aria-disabled="true"><svg class="icon" aria-hidden="true"><use href="#i-data"/></svg><span>Data (coming soon)</span></a></li>
</ul>
```

可用图标：`i-paper` `i-arxiv` `i-code` `i-video` `i-data` `i-poster` `i-slides` `i-cite` `i-globe`。图标定义在 `<body>` 开头的 SVG sprite 里，要加新图标就在那里加一个 `<symbol>`。

**带图注的图。**

```html
<figure class="container blog large">
  <img src="assets/figures/overview.webp" width="1600" height="900" alt="Describe the method overview figure.">
  <figcaption><b>Figure 2.</b> Method overview. Name the inputs, the main components and the output.</figcaption>
</figure>
```

写上图片真实的 `width` 和 `height`，浏览器可以提前留出位置，加载时页面不会跳动。

**结果表格。** 数字列加 `class="num"`（右对齐）；自己方法的那一行加 `class="ours"`；每列最好的值用 `<b>`。 单元格默认不换行，窄屏时表格在容器内横向滚动；需要换行的单元格加 `class="wrap"`。

```html
<div class="table-wrapper">
  <table>
    <caption><b>Table 1.</b> Main results on the benchmark. ↑ higher is better, ↓ lower is better. Best in bold.</caption>
    <thead>
      <tr><th scope="col">Method</th><th scope="col" class="num">Metric A ↑</th><th scope="col" class="num">Metric C ↓</th></tr>
    </thead>
    <tbody>
      <tr><td>Baseline A</td><td class="num">61.2</td><td class="num">4.31</td></tr>
      <tr class="ours"><td>Ours</td><td class="num"><b>71.5</b></td><td class="num"><b>3.10</b></td></tr>
    </tbody>
  </table>
</div>
```

**视频网格。** `columns-2`、`columns-3`、`columns-4` 控制列数；`p.row-label` 是一行的小标题。`data-src` 让视频在接近可视区时才开始下载，`data-autoplay` 让它在可见时自动播放、离开时暂停；自动播放的视频点击可暂停/继续。

```html
<div class="container blog large">
  <div class="video-grid columns-3">
    <p class="row-label">Scene or task name</p>
    <figure class="clip">
      <video muted loop playsinline preload="none" poster="assets/videos/clip1.jpg" data-src="assets/videos/clip1.mp4" data-autoplay></video>
      <figcaption>Clip one</figcaption>
    </figure>
    <!-- more <figure class="clip"> ... -->
  </div>
</div>
```

**对比行。** 同一输入、每个方法一段视频；自己的方法用 `figcaption class="ours"`，成功/失败用 `.tag-pass` / `.tag-fail` 标注。

```html
<p class="row-label">Comparison on the same input</p>
<figure class="clip">
  <video muted loop playsinline preload="none" poster="assets/videos/base.jpg" data-src="assets/videos/base.mp4" data-autoplay></video>
  <figcaption>Baseline A <span class="tag-fail">Failure</span></figcaption>
</figure>
<figure class="clip">
  <video muted loop playsinline preload="none" poster="assets/videos/ours.jpg" data-src="assets/videos/ours.mp4" data-autoplay></video>
  <figcaption class="ours">Ours <span class="tag-pass">Success</span></figcaption>
</figure>
```

**前后对比滑块。** 依赖 `assets/scripts/img-comparison-slider.js`。图片偏暗时给滑块加 `white` 类，分隔线和标签会变成浅色。页面没有用到滑块时，删掉 `<head>` 里那行 `<script defer type="module" src="assets/scripts/img-comparison-slider.js">`（文件本身也可以删）。

```html
<figure class="container blog large">
  <img-comparison-slider class="slider-container">
    <figure slot="first" class="before">
      <img src="assets/figures/input.webp" width="1600" height="900" alt="Input image.">
      <figcaption>Input</figcaption>
    </figure>
    <figure slot="second" class="after">
      <img src="assets/figures/ours.webp" width="1600" height="900" alt="Our result on the same image.">
      <figcaption>Ours</figcaption>
    </figure>
  </img-comparison-slider>
  <figcaption><b>Figure 3.</b> Drag the divider to compare the input with our result.</figcaption>
</figure>
```

**圆点切换（slide dots）。** 同一位置放几组图，一次显示一组。每个 `[data-slides]` 互相独立，一页可以有多个。

```html
<div class="container blog large" data-slides>
  <div class="slide-menu">
    <ul class="dots">
      <li class="dot active"></li>
      <li class="dot"></li>
    </ul>
  </div>
  <div class="slide-content">
    <div class="columns-2"><img src="assets/figures/a1.jpg" alt=""><img src="assets/figures/a2.jpg" alt=""></div>
  </div>
  <div class="slide-content" style="display: none;">
    <div class="columns-2"><img src="assets/figures/b1.jpg" alt=""><img src="assets/figures/b2.jpg" alt=""></div>
  </div>
</div>
```

**BibTeX。** 把条目粘进 `code`，脚本会在右上角加一个 Copy 按钮（页面上所有 `pre > code` 都会加）。

```html
<section class="container blog main" id="bibtex">
  <h2>BibTeX</h2>
  <pre class="bibtex"><code>@inproceedings{author2026title,
  title     = {Paper Title: A Short Descriptive Subtitle},
  author    = {Author, First and Author, Second and Author, Third},
  booktitle = {Conference},
  year      = {2026}
}</code></pre>
</section>
```

### 容器宽度

内容都放在 `container blog <宽度>` 里，宽度类决定栏宽（两侧另有 24px 边距，手机上 16px）：

| 类 | 最大宽度 | 用途 |
|---|---|---|
| `main` | 760px | 正文、摘要、BibTeX |
| `large` | 1000px | 图、表、视频网格 |
| `extra-large` | 1200px | 特别宽的图 |
| `max` | 全宽，无边距 | 通栏图片或视频 |

正文和宽图交替时，把文字放在 `container blog main` 里，图单独放一个 `container blog large`（见 `starter.html` 的 Method 一节）。

### 视频准备

建议：H.264 编码的 mp4，最高 720p，去掉音轨，每段配一张封面图（poster）。这样文件小，各浏览器都能自动播放（浏览器只允许静音视频自动播放）。

```sh
# 剪出第 5 秒起的 8 秒，缩到 720p（原片更小则不放大），去音轨，便于网页边下边播
ffmpeg -ss 5 -t 8 -i input.mov -an -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart assets/videos/clip.mp4

# 取第 1 秒的一帧作封面
ffmpeg -ss 1 -i assets/videos/clip.mp4 -frames:v 1 -q:v 3 assets/videos/clip.jpg
```

`-crf` 越大文件越小、画质越差，一般 23 到 28 之间。不需要剪辑时去掉 `-ss 5 -t 8`。

### 深色模式

- 右上角按钮在三种状态间循环：跟随系统 → 浅色 → 深色。默认跟随系统。
- 选择保存在浏览器的 `localStorage`（键名 `theme`），选回“跟随系统”时清除；多个标签页会同步。
- `<head>` 里有一小段内联脚本，在样式加载前就设好主题，避免刷新时闪一下白屏。它必须留在样式表之前。
- 深色模式下，图片背后会垫一层白色底（`--figure-bg`），这样透明背景或为白底设计的论文插图仍然看得清。
- 系统开启“减少动态效果”时，视频不自动播放，改为显示播放控件。

### 修改配色

颜色都定义在 `assets/stylesheets/_tokens.scss`：`light-tokens` 和 `dark-tokens` 两组，例如 `--heading`（标题，默认深蓝 `#16233f`）、`--accent`（强调色，默认深红 `#b4161b`）、`--btn-border`（链接按钮边框）。改完后重新编译一次 CSS：

```sh
npx -y sass@1 --style=compressed --no-source-map --silence-deprecation=import assets/stylesheets/paper.scss assets/stylesheets/paper.css
```

编译好的 `paper.css` 要一起提交，GitHub Pages 不会替你编译。除了改 Sass 之外，平时编辑页面不需要任何构建步骤。

### 文件结构

```
index.html                 在线示例（Sky-Drive）；用 starter.html 替换它
starter.html               空白起点，每个区块都有注释
assets/
  stylesheets/
    paper.css              编译好的样式（页面引用的就是它）
    paper.scss             Sass 入口
    _tokens.scss           颜色、字体、栏宽等设计变量
    _master.scss           Sass 变量和 Charter 字体声明
    _base.scss             基础排版、容器、图注、表格
    _grid.scss             多列网格（columns-2/3/4 等）
    _paper.scss            页头、链接按钮、视频网格、BibTeX 等组件
  scripts/
    paper.js               主题切换、复制按钮、视频懒加载、圆点切换
    img-comparison-slider.js  前后对比滑块（只在用到时需要）
  fonts/Charter/           Charter 字体（4 个 woff2）
  figures/                 图片、favicon.svg、og.png、placeholder-*.svg
.nojekyll                  让 GitHub Pages 原样发布，不经过 Jekyll
LICENSE                    CC BY-SA 4.0 全文
NOTICE                     来源说明与第三方声明
```

### 致谢与许可

- 版式改编自 Shikun Liu 的 [Clarity](https://github.com/lorenmt/clarity-template)（[介绍页](https://shikun.io/projects/clarity)）。请保留页脚里指向 Clarity 的致谢链接，这是 Clarity 作者的要求。
- 可选的居中页头（`is-centered`）沿用 [Nerfies](https://nerfies.github.io) 项目主页的排法（CC BY-SA 4.0）。
- 正文字体 Charter 由 Matthew Carter 设计，Bitstream 免费发布，见 https://practicaltypography.com/charter.html 。
- [img-comparison-slider](https://github.com/sneas/img-comparison-slider) 作者 Dmytro Snisarenko，MIT 许可。
- 本模板以 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 发布，完整条款见 `LICENSE`，第三方声明见 `NOTICE`。
- 示例页中 Sky-Drive 的图片与文字归论文作者所有，不在本模板许可范围内；用本模板做自己的页面时请替换掉。

---

## English

A static template for paper project pages: plain HTML, CSS and a little JavaScript, no build step. Put it in a GitHub repository, turn on GitHub Pages, and it is live. The layout is adapted from [Clarity](https://shikun.io/projects/clarity) by Shikun Liu. The header is a journal-article style title block (venue line, title, authors, affiliations, icon link buttons), left-aligned on the text column; an optional `is-centered` variant follows the common [Nerfies](https://nerfies.github.io) arrangement. Body text is set in Charter (bundled), headings in the system sans-serif; text column 760px, figure column 1000px; light and dark mode. The live demo shows our paper Sky-Drive (arXiv:2504.18010): https://www.zhengyangwan.com/paper-page-template/

### Quick start

1. Click **Use this template → Create a new repository**.
2. Edit `starter.html`. Every block has a comment saying what goes there and what can be deleted.
3. When done, rename `starter.html` to `index.html`, replacing the demo page. Remove the demo images (`assets/figures/skydrive-*.webp`, `og.png`) or replace them with your own.
4. **Settings → Pages**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`. The page appears at `https://<user>.github.io/<repo>/` after a minute or two.

To preview locally, run `python3 -m http.server 8000` in the repository root and open http://localhost:8000/. Opening the HTML file directly mostly works, but browsers do not load the comparison slider (an ES module) from `file://`.

### What to edit

The table in the Chinese section above maps each part of the page to its block in `starter.html`. In short: header (`p.paper-venue` above `h1.title`, then `ol.paper-authors`, `p.paper-affil`, `p.paper-notes`, `ul.paper-links`; add `is-centered` to the `header` for a centred layout), teaser figure, abstract, method and results sections, BibTeX, and the `<head>` metadata.

In `<head>`, `canonical`, `og:url`, `og:image` and `twitter:image` must be absolute URLs (starting with `https://`); social sites do not resolve relative paths. Use a 1200×630 `og.png`. Give one `citation_author` per author as "Last, First" and the date as `YYYY/MM/DD` so Google Scholar can index the page. Uncomment the MathJax line if the page has equations.

### Components

The Chinese section has copy-paste snippets for each component, taken from `starter.html`:

- Link buttons: `a.link-btn`; all buttons share one quiet, squared style (ink label, accent icon). Drop the `href` and add `role="link" aria-disabled="true"` for links that are not ready. Icons: `i-paper i-arxiv i-code i-video i-data i-poster i-slides i-cite i-globe`.
- Figure with caption: `<figure class="container blog large">` with `<img width height>` and `<figcaption>`.
- Results table: `div.table-wrapper > table`; `class="num"` on numeric cells, `tr.ours` for your method, `<b>` for the best value per column. Cells do not wrap (the table scrolls sideways on phones); add `class="wrap"` to a cell that should.
- Video grid: `div.video-grid.columns-2|3|4`, each clip `<video muted loop playsinline preload="none" poster data-src data-autoplay>`. `data-src` loads the file near the viewport; `data-autoplay` plays it while visible.
- Comparison row: one clip per method, `figcaption.ours` for yours, `.tag-pass` / `.tag-fail` labels.
- Before/after slider: `<img-comparison-slider class="slider-container">` with `slot="first"` / `slot="second"` figures; add class `white` for dark images. Delete the `img-comparison-slider.js` script tag in `<head>` if the page has no slider.
- Slide dots: a `[data-slides]` box with `ul.dots` and several `div.slide-content`.
- BibTeX: `pre.bibtex > code`; a Copy button is added automatically.

Container widths: `main` 760px, `large` 1000px, `extra-large` 1200px, `max` full width (plus a 24px gutter, 16px on phones).

### Videos

Use H.264 mp4, at most 720p, no audio track, and a poster frame for each clip:

```sh
ffmpeg -ss 5 -t 8 -i input.mov -an -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart assets/videos/clip.mp4
ffmpeg -ss 1 -i assets/videos/clip.mp4 -frames:v 1 -q:v 3 assets/videos/clip.jpg
```

### Dark mode

The toggle cycles system → light → dark and follows the system by default. The choice is stored in `localStorage` (`theme`) and applied by a small inline script in `<head>` before the stylesheet loads, so there is no flash. In dark mode images get a white backing so figures drawn for a white page stay readable. With reduced motion enabled, videos do not autoplay and show controls instead.

### Re-theming

Edit the colour tokens in `assets/stylesheets/_tokens.scss`, then rebuild:

```sh
npx -y sass@1 --style=compressed --no-source-map --silence-deprecation=import assets/stylesheets/paper.scss assets/stylesheets/paper.css
```

Commit the compiled `paper.css`. No build is needed for anything else.

### Credits and licence

Adapted from [Clarity](https://github.com/lorenmt/clarity-template) by Shikun Liu; please keep the footer credit link. The optional centred header (`is-centered`) follows the arrangement of the [Nerfies](https://nerfies.github.io) project page (CC BY-SA 4.0). Charter typeface designed by Matthew Carter (https://practicaltypography.com/charter.html). [img-comparison-slider](https://github.com/sneas/img-comparison-slider) by Dmytro Snisarenko, MIT licence. This template is released under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); see `LICENSE` for the full text and `NOTICE` for third-party notices. The Sky-Drive figures and text in the demo belong to the paper's authors and are not covered by the template licence.
