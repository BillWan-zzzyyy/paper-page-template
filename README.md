# paper-page-template

[中文](#中文说明) | [English](#english)

在线示例 / Live demo: https://www.zhengyangwan.com/paper-page-template/

---

## 中文说明

一个用于论文项目主页的静态模板：纯 HTML + CSS + 少量 JavaScript，不需要构建，放进 GitHub 仓库、打开 GitHub Pages 就能用。版式就是 Shikun Liu 的 [Clarity](https://shikun.io/projects/clarity)：样式表基本原样保留（字号、行距、间距、断点、栏宽都是 Clarity 的），只做了做论文主页需要的少量改动——封面里放论文页头（期刊/会议行、标题、作者、单位、带图标的链接按钮）、结果表格、视频网格、BibTeX 复制按钮、浅色/深色模式。全页（代码除外）只用一种字体 Century Gothic；没有安装它的访客看到的是随模板打包的免费近似字体 Didact Gothic，页面不向任何第三方服务器发请求。浅色模式下整页是纯白底。在线示例用的是我们的论文 Sky-Drive（arXiv:2504.18010）。

### 快速开始

1. 在本仓库页面点 **Use this template → Create a new repository**，建一个自己的仓库（例如 `my-paper`）。
2. 编辑 `starter.html`。每个区块上方都有注释，说明填什么、可以删什么。
3. 写完后把 `starter.html` 重命名为 `index.html`，覆盖原来的示例页（Sky-Drive）。示例用到的 `assets/figures/skydrive-*.webp` 和 `og.png` 也一并删掉或换成自己的。
4. 仓库 **Settings → Pages → Build and deployment**：Source 选 **Deploy from a branch**，Branch 选 `main`，目录选 `/ (root)`，保存。一两分钟后页面会出现在 `https://<用户名>.github.io/<仓库名>/`。

本地预览：在仓库根目录运行 `python3 -m http.server 8000`，然后打开 http://localhost:8000/ 。直接双击打开 HTML 文件也能看，但前后对比滑块是 ES module，`file://` 下浏览器不会加载它。

### 页面结构

```
<header class="container blog" id="first-content">   封面（白底，下方一条细线）
  <nav class="site-bar">                             顶部细栏：左边主页链接，右边几个文字链接和主题按钮
  <div class="blog-title">
    <div class="blog-intro">                         左栏：论文页头
      <div> 期刊行、标题、作者、单位、脚注、TL;DR </div>
      <div class="info"> 链接按钮 </div>
    </div>
    <div class="blog-cover"> 封面图（可选） </div>   右栏：封面图，带柔和的光晕
  </div>
</header>
<main>
  <section class="container blog main first"> 摘要 </section>
  <figure class="container blog large gray"> 大图 + 图注（通栏色带，浅色模式下为白色） </figure>
  <section class="container blog main"> 正文、栏内小图 </section>
  ...
</main>
<footer class="site-footer"> 页脚 </footer>
```

正文里章节标题用 `<h2>`，小节用 `<h3>`（全页只有标题一个 `<h1>`）；它们的样子分别对应 Clarity 的章节 `h1` 和 `h2`。普通 `<p>` 不用加类名，就是 Clarity 的 `p.text` 正文样式。

### 在哪里改什么

| 内容 | 位置（`starter.html`） | 说明 |
|---|---|---|
| 顶部细栏 | `nav.site-bar` | 左边实验室/个人主页（可删掉 `site-bar-home` 那一行），右边几个链接和主题按钮 |
| 会议/期刊 | `p.paper-venue`（标题上方） | 只写会议或期刊名，如 "CVPR"、"Journal of Intelligent and Connected Vehicles"；可删 |
| 标题 | `h1.title` | |
| 作者 | `ol.paper-authors`，每人一个 `<li>` | 上标数字对应单位；`*` 共同一作，`✉` 通讯作者。名字和上标不会被拆到两行 |
| 单位、脚注 | `p.paper-affil`（每个单位一个 `<span>`）、`p.paper-notes` | 小字、斜体 |
| 一句话概述 | `p.paper-summary` | 可删 |
| 链接按钮 | `ul.paper-links` | 见下方“链接按钮” |
| 封面图 | `div.blog-cover` | 可选；删掉整个 div，页头就变成居中的单栏 |
| 摘要 | `<section id="abstract">` | 建议与论文原文一致；`ul.key-points` 可选 |
| 图 | 栏内小图：正文容器里的 `<figure>`；大图：`<figure class="container blog large gray">` | 见下方“图” |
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

**链接按钮。** 就是 Clarity 的按钮：小号大写字母、加字距、浅色圆角底，图标在前、文字在后。还没准备好的链接去掉 `href`，加 `role="link" aria-disabled="true"`，会变灰、不可点。旧的类名 `link-btn` 仍然可用，和 `button` 一样。

```html
<ul class="paper-links" role="list">
  <li><a class="button" href="https://arxiv.org/abs/0000.00000"><svg class="icon" aria-hidden="true"><use href="#i-arxiv"/></svg><span>arXiv</span></a></li>
  <li><a class="button" href="#bibtex"><svg class="icon" aria-hidden="true"><use href="#i-cite"/></svg><span>BibTeX</span></a></li>
  <li><a class="button" role="link" aria-disabled="true"><svg class="icon" aria-hidden="true"><use href="#i-data"/></svg><span>Data (coming soon)</span></a></li>
</ul>
```

可用图标：`i-paper` `i-arxiv` `i-code` `i-video` `i-data` `i-poster` `i-slides` `i-cite` `i-globe`。图标定义在 `<body>` 开头的 SVG sprite 里，要加新图标就在那里加一个 `<symbol>`（24×24 网格、2px 线条）。

**封面图。** 同一张图写两次，第二张（`background`）被模糊成光晕。实验室照片、效果图、示意图都可以。也可以放视频：`<video class="foreground" muted loop playsinline autoplay poster="cover.jpg" src="cover.mp4"></video>`，光晕用海报图 `<img class="background" src="cover.jpg" alt="" aria-hidden="true">`。

```html
<div class="blog-cover">
  <img class="foreground" src="assets/figures/cover.webp" width="1600" height="1100" alt="Describe the cover image.">
  <img class="background" src="assets/figures/cover.webp" width="1600" height="1100" alt="" aria-hidden="true">
</div>
```

**图。** 按 Clarity 的做法分两种：

- 普通的小图放在正文栏里，和文字在同一个容器中：

  ```html
  <div class="container blog main">
    <p>...</p>
    <figure>
      <img src="assets/figures/detail.webp" width="1200" height="800" alt="Describe the figure.">
      <figcaption><b>Figure 2.</b> A smaller diagram that sits with the text.</figcaption>
    </figure>
  </div>
  ```

- 一两张总览大图单独放进一条通栏色带，上下留出比正文块更多的空间。浅色模式下色带是白色，只起留白和定宽的作用；深色模式下 `gray` 是一条灰色色带，`gray-linear` 只在上下边缘渐变成灰色（适合白底的图）。色带里的图宽由 `main` / `large` / `extra-large` 决定。

  ```html
  <figure class="container blog large gray">
    <img src="assets/figures/overview.webp" width="1600" height="900" alt="Describe the method overview figure.">
    <figcaption><b>Figure 1.</b> Method overview. Name the inputs, the main components and the output.</figcaption>
  </figure>
  ```

写上图片真实的 `width` 和 `height`，浏览器可以提前留出位置，加载时页面不会跳动。两张图并排：`<div class="columns-2"><figure>…</figure><figure>…</figure></div>`（手机上自动变成上下排）。

**结果表格。** 三线表，数字列加 `class="num"`（右对齐）；自己方法的那一行加 `class="ours"`（很浅的底色，方法名为强调色）；每列最好的值用 `<b>`。单元格默认不换行，窄屏时表格在容器内横向滚动，表题保持在原位；需要换行的单元格加 `class="wrap"`。列多的表格单独放进一个 `container blog large`。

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
<figure class="container blog main gray">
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
<div class="container blog main gray" data-slides>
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

**BibTeX。** 把条目粘进 `code`，脚本会在右上角加一个 Clarity 式的复制按钮（页面上所有 `pre > code` 都会加），长行会自动换行。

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

和 Clarity 一样，内容都放在 `container blog <宽度>` 里，宽度类决定左右留白（按窗口宽度的百分比，随屏幕大小分档变化）。以 1440px 宽的窗口为例：

| 类 | 左右留白 | 内容宽度（约） | 用途 |
|---|---|---|---|
| `main` | 24vw | 750px | 正文、摘要、栏内小图、BibTeX |
| `large` | 16vw | 980px | 大图、列多的表格、视频网格 |
| `extra-large` | 12vw | 1095px | 特别宽的图 |
| `max` | 0 | 全宽 | 通栏图片或视频 |

再加 `gray` 或 `gray-linear` 就是一条通栏色带（铺满整个页面宽度，内容宽度不变；浅色模式下为白色，深色模式下为灰色）。摘要等第一个正文块加 `first`，在封面下面留出 Clarity 原来的间距。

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
- 深色模式下封面色带变成深蓝灰色，图片色带和页脚是深灰色；图片背后会垫一层白色底（`--figure-bg`），这样透明背景或为白底设计的论文插图仍然看得清。
- 系统开启“减少动态效果”时，视频不自动播放，改为显示播放控件。

### 修改配色

颜色都定义在 `assets/stylesheets/_tokens.scss`：`light-tokens` 和 `dark-tokens` 两组。浅色模式是纯白页面：页面底色 `--bg`、封面 `--cover-bg`、图片色带和面板 `--gray-5`、页脚和代码块 `--gray-1` 都是 `#ffffff`，封面没有渐变（`--cover-gradient: none`）。封面下方和页脚上方各有一条细线 `--band-rule`，代码和 BibTeX 用细线框 `--rule`；只有封面上的链接按钮（`--chip-bg`）和结果表里 “ours” 那一行（`--ours-bg`）保留很浅的底色。封面图背后的模糊光晕在白底上调淡了（`--cover-glow`，不透明度 0.55）。其余是 Clarity 的灰阶（`--gray-10` … `--gray-100`、正文 `--black`），加上 `--heading`（标题，默认深蓝 `#16233f`）和 `--accent`（强调色，默认深红 `#b4161b`，只用在链接悬停、期刊行、当前圆点和 “ours” 标记）。想让封面重新带颜色，给 `--cover-bg` 换个浅色，或把 `--cover-gradient` 设成一个渐变（例如 `linear-gradient(120deg, #d9e3ee, #f4ead8)`），再把 `--band-rule` 设为 `transparent`。深色模式没有变。改完后重新编译一次 CSS：

```sh
npx -y sass@1 --style=compressed --no-source-map --silence-deprecation=import assets/stylesheets/paper.scss assets/stylesheets/paper.css
```

编译好的 `paper.css` 要一起提交，GitHub Pages 不会替你编译。除了改 Sass 之外，平时编辑页面不需要任何构建步骤。

### 字体

全页（代码除外）只用一种字体：Century Gothic。三个用途的变量都在 `_tokens.scss` 开头，默认前两个指向同一套字体：

- `--font-display`：论文标题、章节标题（`h2`、`h3`）、链接按钮和标签（大写字母加字距）。标题一律用常规字重，层级靠字号和颜色区分。
- `--font-text`：正文、列表、作者、单位、期刊行（斜体）、一句话概述、图注、表格（数字用等宽的齐线数字）、顶部细栏和页脚。
- `--font-mono`：代码和 BibTeX，用系统自带的等宽字体。

Century Gothic 是 Monotype 的商业字体，**模板里没有附带它**，也不能附带。页面的处理方式：

- 访客电脑上装有 Century Gothic（装了 Microsoft Office 的 Windows 电脑通常都有），页面直接用本机的这份字体（`@font-face` 里的 `"Page Gothic Local"`，用 `local()` 引用，不下载任何文件）。
- 没有装的访客看到的是随模板打包的免费近似字体 [Didact Gothic](https://github.com/ossobuffo/didact-gothic)（SIL Open Font License 1.1，`"Page Gothic"`）。它只有常规体，粗体和斜体由浏览器合成。它的 `@font-face` 加了 `size-adjust: 115%` 和 `ascent-override` / `descent-override`，字号、字宽和行高都对齐 Century Gothic，所以两种情况下排版和换行基本一样。
- 注意：Mac 版 Office 随附的字体只给 Office 自己用，Safari 也可能不让网页使用用户自己安装的字体，所以在 Mac 上一般看到的是 Didact Gothic。

字号沿用 Clarity 的阶梯（按屏幕宽度 16–22px）；正文行距加大到 1.7，因为几何无衬线字体 x 高度大、字形宽。在 1440px 宽的窗口里，约 750px 的正文栏每行约 85 个字符。

换字体：把字体文件放进 `assets/fonts/`，在 `_master.scss` 里写对应的 `@font-face`，再改 `_tokens.scss` 里的 `--font-display` / `--font-text`（可以让标题和正文用不同字体），然后重新编译 CSS。只想用系统字体的话，直接改变量即可。别忘了把两个 HTML 文件 `<head>` 里的字体 `preload` 链接改成新文件。

### 文件结构

```
index.html                 在线示例（Sky-Drive）；用 starter.html 替换它
starter.html               空白起点，每个区块都有注释
assets/
  stylesheets/
    paper.css              编译好的样式（页面引用的就是它）
    paper.scss             Sass 入口
    _tokens.scss           三个字体变量，浅色/深色两套颜色
    _master.scss           Clarity 的 _master.scss：字号、断点、@font-face
    _base.scss             Clarity 的 main.scss（改动写在文件开头）
    _base_free.scss        Clarity 的 main_free.scss（免费字体版的字号覆盖）
    _grid.scss             Clarity 的多列网格（columns-2/3/4 等）
    _paper.scss            论文主页用的部分：顶部细栏、页头、按钮图标、图、表格、视频网格、BibTeX、页脚
  scripts/
    paper.js               主题切换、复制按钮、视频懒加载、圆点切换
    img-comparison-slider.js  前后对比滑块（只在用到时需要）
  fonts/DidactGothic/      Didact Gothic（Century Gothic 的免费近似字体；400，拉丁字符和拉丁扩展子集）
  figures/                 图片、favicon.svg、og.png、placeholder-*.svg
.nojekyll                  让 GitHub Pages 原样发布，不经过 Jekyll
LICENSE                    CC BY-SA 4.0 全文
NOTICE                     来源说明与第三方声明
```

想看和 Clarity 原版差在哪里：把 `_master.scss`、`_base.scss`、`_base_free.scss`、`_grid.scss` 分别和 Clarity 仓库里的 `assets/stylesheets/_master.scss`、`main.scss`、`main_free.scss`、`clarity/clarity.scss` 做 diff 即可，改动很少，每个文件开头也有说明。

### 致谢与许可

- 版式和样式表来自 Shikun Liu 的 [Clarity](https://github.com/lorenmt/clarity-template)（[介绍页](https://shikun.io/projects/clarity)）。请保留页脚里指向 Clarity 的致谢链接，这是 Clarity 作者的要求。
- 打包的字体 [Didact Gothic](https://github.com/ossobuffo/didact-gothic)（Daniel Johnson），SIL Open Font License 1.1；字体文件取自 [@fontsource/didact-gothic](https://fontsource.org/fonts/didact-gothic)。Century Gothic 是 Monotype 的商业字体，不随模板分发。
- [img-comparison-slider](https://github.com/sneas/img-comparison-slider) 作者 Dmytro Snisarenko，MIT 许可。
- 本模板以 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 发布，完整条款见 `LICENSE`，第三方声明见 `NOTICE`。
- 示例页中 Sky-Drive 的图片与文字归论文作者所有，不在本模板许可范围内；用本模板做自己的页面时请替换掉。

---

## English

A static template for paper project pages: plain HTML, CSS and a little JavaScript, no build step. Put it in a GitHub repository, turn on GitHub Pages, and it is live. The layout is [Clarity](https://shikun.io/projects/clarity) by Shikun Liu, with its stylesheet kept almost as it is (Clarity's type sizes, line heights, spacing, breakpoints and column widths). The changes are the few a paper page needs: a paper header inside Clarity's cover (venue, title, authors, affiliations, icon link buttons), a results table, video grids, a BibTeX copy button, and light/dark mode. The whole page (code aside) is set in one typeface, Century Gothic; visitors who do not have it installed see a bundled free look-alike, Didact Gothic, so the page makes no third-party requests. In light mode the page is plain white. The live demo shows our paper Sky-Drive (arXiv:2504.18010): https://www.zhengyangwan.com/paper-page-template/

### Quick start

1. Click **Use this template → Create a new repository**.
2. Edit `starter.html`. Every block has a comment saying what goes there and what can be deleted.
3. When done, rename `starter.html` to `index.html`, replacing the demo page. Remove the demo images (`assets/figures/skydrive-*.webp`, `og.png`) or replace them with your own.
4. **Settings → Pages**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`. The page appears at `https://<user>.github.io/<repo>/` after a minute or two.

To preview locally, run `python3 -m http.server 8000` in the repository root and open http://localhost:8000/. Opening the HTML file directly mostly works, but browsers do not load the comparison slider (an ES module) from `file://`.

### Page structure

The cover is `<header class="container blog" id="first-content">`: a white band (a hairline below it) with the top bar (`nav.site-bar`) at the top, the paper header on the left (`div.blog-intro`) and an optional cover image with a soft glow on the right (`div.blog-cover`). Without a cover image the header becomes one centred column. Below it, text goes in `<section class="container blog main">` blocks; the first one gets `first`. Section headings are `<h2>` and sub-sections `<h3>` (the title is the page's only `<h1>`); they look like Clarity's section `h1` and `h2`. A plain `<p>` looks like Clarity's `p.text`, no class needed.

### What to edit

The table in the Chinese section maps each part of the page to its block in `starter.html`. In short: the top bar; the header (`p.paper-venue`, `h1.title`, `ol.paper-authors`, `p.paper-affil`, `p.paper-notes`, optional `p.paper-summary`, `ul.paper-links`); the cover image; abstract, method and results sections; BibTeX; and the `<head>` metadata.

In `<head>`, `canonical`, `og:url`, `og:image` and `twitter:image` must be absolute URLs (starting with `https://`); social sites do not resolve relative paths. Use a 1200×630 `og.png`. Give one `citation_author` per author as "Last, First" and the date as `YYYY/MM/DD` so Google Scholar can index the page. Uncomment the MathJax line if the page has equations.

### Components

The Chinese section has copy-paste snippets for each component, taken from `starter.html`:

- Link buttons: `a.button` inside `ul.paper-links`, Clarity's small uppercase letter-spaced chip with the icon before the label. `link-btn` still works as an alias. Drop the `href` and add `role="link" aria-disabled="true"` for links that are not ready. Icons: `i-paper i-arxiv i-code i-video i-data i-poster i-slides i-cite i-globe`.
- Cover image: `div.blog-cover` with the same image twice, `img.foreground` and `img.background` (blurred into the glow). A `video.foreground` works too, with its poster as the background image. Delete the div for a single-column header.
- Figures, as in Clarity: small figures as a `<figure>` inside the text container; the one or two big overview diagrams as `<figure class="container blog large gray">` (a full-bleed band with extra room above and below: white in light mode; in dark mode `gray` is a grey band and `gray-linear` fades to grey only at its edges, for figures drawn on white). Captions are `<figcaption>`.
- Results table: `div.table-wrapper > table`, booktabs rules; `class="num"` on numeric cells, `tr.ours` for your method, `<b>` for the best value per column. Cells do not wrap (the table scrolls sideways on phones, its caption stays in place); add `class="wrap"` to a cell that should. Give a wide table its own `container blog large`.
- Video grid: `div.video-grid.columns-2|3|4`, each clip `<video muted loop playsinline preload="none" poster data-src data-autoplay>`; `p.row-label` above a row. `data-src` loads the file near the viewport; `data-autoplay` plays it while visible.
- Comparison row: one clip per method, `figcaption.ours` for yours, `.tag-pass` / `.tag-fail` labels.
- Before/after slider: `<img-comparison-slider class="slider-container">` with `slot="first"` / `slot="second"` figures; add class `white` for dark images. Delete the `img-comparison-slider.js` script tag in `<head>` if the page has no slider.
- Slide dots: a `[data-slides]` box with `ul.dots` and several `div.slide-content`.
- BibTeX: `pre.bibtex > code`; Clarity's copy button is added automatically and long lines wrap.

Container widths are Clarity's: the width class sets the side padding as a share of the window width, in steps by screen size. At a 1440px window: `main` 24vw each side (about 750px of text), `large` 16vw (about 980px), `extra-large` 12vw (about 1095px), `max` none. Add `gray` or `gray-linear` for a full-bleed band (white in light mode, grey in dark mode).

### Videos

Use H.264 mp4, at most 720p, no audio track, and a poster frame for each clip:

```sh
ffmpeg -ss 5 -t 8 -i input.mov -an -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart assets/videos/clip.mp4
ffmpeg -ss 1 -i assets/videos/clip.mp4 -frames:v 1 -q:v 3 assets/videos/clip.jpg
```

### Dark mode

The toggle cycles system → light → dark and follows the system by default. The choice is stored in `localStorage` (`theme`) and applied by a small inline script in `<head>` before the stylesheet loads, so there is no flash. In dark mode the cover band turns dark blue-grey, the figure bands and footer dark grey, and images get a white backing so figures drawn for a white page stay readable. With reduced motion enabled, videos do not autoplay and show controls instead.

### Re-theming

Edit the colour tokens in `assets/stylesheets/_tokens.scss`. The light theme is a plain white page: `--bg`, the cover (`--cover-bg`, with `--cover-gradient: none`), the figure bands and panels (`--gray-5`), and the footer and code blocks (`--gray-1`) are all `#ffffff`. A hairline (`--band-rule`) runs under the cover and above the footer, and code and BibTeX get a hairline outline (`--rule`); only the link buttons on the cover (`--chip-bg`) and the `tr.ours` table row (`--ours-bg`) keep a pale fill. The blurred glow behind the cover image is toned down on white (`--cover-glow`, opacity 0.55). The rest is Clarity's grey ramp (`--gray-10` … `--gray-100`, body text `--black`), plus `--heading` (ink navy `#16233f`) and `--accent` (deep red `#b4161b`, used sparingly). For a tinted cover, give `--cover-bg` a pale colour or set `--cover-gradient` to a gradient (e.g. `linear-gradient(120deg, #d9e3ee, #f4ead8)`), and set `--band-rule` to `transparent`. Dark mode is unchanged. Then rebuild:

```sh
npx -y sass@1 --style=compressed --no-source-map --silence-deprecation=import assets/stylesheets/paper.scss assets/stylesheets/paper.css
```

Commit the compiled `paper.css`. No build is needed for anything else.

### Fonts

The whole page, code aside, uses one typeface: Century Gothic. Three custom properties at the top of `_tokens.scss` set the roles; the first two point at the same family by default:

- `--font-display`: the paper title, section headings (`h2`, `h3`), and the link buttons and tags (capitals with letter-spacing). Headings are all regular weight and differ by size and colour.
- `--font-text`: body text, lists, authors, affiliations, the venue line (italic), the TL;DR, captions, tables (lining, tabular figures), the top bar and the footer.
- `--font-mono`: code and BibTeX, the system monospace font.

Century Gothic is a commercial Monotype font, so **it is not included** and cannot be. Instead:

- Visitors who have Century Gothic installed (common on Windows with Microsoft Office) see their own copy: the `"Page Gothic Local"` family in `_master.scss` refers to it with `local()`, and nothing is downloaded.
- Everyone else sees the bundled free look-alike [Didact Gothic](https://github.com/ossobuffo/didact-gothic) (SIL Open Font License 1.1, the `"Page Gothic"` family). It has a regular weight only; the browser synthesizes bold and italic. Its `@font-face` rules carry `size-adjust: 115%` and `ascent-override` / `descent-override` so its size, width and line metrics match Century Gothic, and text sets and wraps almost the same either way.
- On a Mac, the fonts that come with Office are private to Office, and Safari may not expose user-installed fonts to web pages, so Mac visitors usually see Didact Gothic.

Type sizes are Clarity's (16–22px by screen width). Body text gets a line height of 1.7, since a geometric sans with a large x-height and wide letters needs more leading; a 750px text column (a 1440px window) holds about 85 characters per line.

To change the typeface, put the files in `assets/fonts/`, declare them with `@font-face` in `_master.scss`, point `--font-display` and/or `--font-text` in `_tokens.scss` at the new family (they can differ) and rebuild. For a system font, just change the properties. Update the font `preload` links in the `<head>` of both HTML files to match.

### Files

`_master.scss`, `_base.scss`, `_base_free.scss` and `_grid.scss` are Clarity's `_master.scss`, `main.scss`, `main_free.scss` and `clarity/clarity.scss` with short, listed changes at the top of each file, so a diff against upstream is easy to review. `_tokens.scss` holds the font stacks and the light/dark colours, and `_paper.scss` the paper-page parts (including which elements use the display face). The bundled font lives in `assets/fonts/DidactGothic/`.

### Credits and licence

Layout and stylesheet from [Clarity](https://github.com/lorenmt/clarity-template) by Shikun Liu; please keep the footer credit link. [Didact Gothic](https://github.com/ossobuffo/didact-gothic) by Daniel Johnson, SIL Open Font License 1.1 (files from @fontsource/didact-gothic). Century Gothic is a commercial Monotype font and is not distributed with the template. [img-comparison-slider](https://github.com/sneas/img-comparison-slider) by Dmytro Snisarenko, MIT licence. This template is released under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); see `LICENSE` for the full text and `NOTICE` for third-party notices. The Sky-Drive figures and text in the demo belong to the paper's authors and are not covered by the template licence.
