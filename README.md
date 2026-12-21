# paper-page-template

[中文](#中文说明) | [English](#english)

在线示例 / Live demo: https://www.zhengyangwan.com/paper-page-template/

---

## 中文说明

一个用于论文项目主页的静态模板：纯 HTML + 一个 CSS 文件 + 少量 JavaScript，不需要任何构建步骤，放进 GitHub 仓库、打开 GitHub Pages 就能用。版式来自 Amritansh Kwatra 的 [Tufte Project Pages](https://github.com/tansh-kwa/tufte-project-pages)（它又基于 [Tufte CSS](https://github.com/edwardtufte/tufte-css)）：标题、正文、图和表在左侧主栏（约占文字区宽度的 55%），图注、作者单位和旁注放在右侧的页边栏里，宽图横跨两栏、图注在下方。在这个基础上加了论文主页需要的部分：作者与单位、期刊/会议行、带图标的链接行、页头下的预览图（teaser）、三线表、视频网格、前后对比滑块、BibTeX 复制按钮、浅色/深色模式。全页（代码除外）只用一种字体 Century Gothic；没有安装它的访客看到的是随模板打包的免费近似字体 Didact Gothic，页面不向任何第三方服务器发请求。在线示例用的是我们的论文 Sky-Drive（arXiv:2504.18010）。

### 快速开始

1. 在本仓库页面点 **Use this template → Create a new repository**，建一个自己的仓库（例如 `my-paper`）。
2. 编辑 `starter.html`。每个区块上方都有注释，说明填什么、可以删什么。
3. 写完后把 `starter.html` 重命名为 `index.html`，覆盖原来的示例页（Sky-Drive）。示例用到的 `assets/figures/skydrive-*.webp` 和 `og.png` 也一并删掉或换成自己的。
4. 仓库 **Settings → Pages → Build and deployment**：Source 选 **Deploy from a branch**，Branch 选 `main`，目录选 `/ (root)`，保存。一两分钟后页面会出现在 `https://<用户名>.github.io/<仓库名>/`。

本地预览：在仓库根目录运行 `python3 -m http.server 8000`，然后打开 http://localhost:8000/ 。直接双击打开 HTML 文件也能看，但前后对比滑块是 ES module，`file://` 下浏览器不会加载它。

页面就是普通 HTML，直接改。如果更喜欢写 Markdown，Tufte Project Pages 本身提供一个 Python 生成器（Markdown + YAML 头信息 → HTML），见它的 README；不过它生成的页面用的是它自己的 `tufte.css` 和类名，不是本模板的。

### 页面结构

```
<main>
  <article>
    <header class="paper-header">
      <nav class="site-bar">              顶部细栏：左边可选的主页链接，右上角几个小链接和主题按钮
      <h1 class="title">                  标题（主栏，常规字重）
      <div class="byline">                作者、会议名、概述、链接（主栏）| 单位和脚注（页边栏）
        <ol class="paper-authors">        作者
        <div class="paper-affil">         单位和脚注（页边栏，与下面几行并排）
        <p class="paper-venue">           期刊/会议名（斜体，标题色）
        <p class="paper-summary">         一句话概述（可选）
        <ul class="paper-links">          链接行：图标 + 小号大写文字
      </div>
      <figure class="teaser">             预览图（主栏），图注在页边栏（可选）
    </header>
    <section> h2、正文、列表、图、表 ... </section>
    ...
  </article>
</main>
<footer class="site-footer"> 页脚 </footer>
```

`<section>` 里的所有内容默认都在主栏里；`<figure>` 的图在主栏、`<figcaption>` 在页边栏，顶端对齐；视频网格加 `class="fullwidth"` 可以横跨两栏。章节标题用 `<h2>`，小节用 `<h3>`（全页只有标题一个 `<h1>`）。普通 `<p>` 和列表不用加类名。

### 在哪里改什么

| 内容 | 位置（`starter.html`） | 说明 |
|---|---|---|
| 顶部细栏 | `nav.site-bar` | 左边实验室/个人主页（可删掉 `site-bar-home` 那一行），右上角几个链接和主题按钮 |
| 标题 | `h1.title` | |
| 作者 | `div.byline > ol.paper-authors`，每人一个 `<li>` | 上标数字对应单位；`*` 共同一作，`✉` 通讯作者。名字和上标不会被拆到两行 |
| 单位、脚注 | `div.byline > div.paper-affil`，每个单位一个 `<p>`，脚注是 `p.paper-notes` | 显示在作者右边的页边栏里；手机上移到作者下方 |
| 会议/期刊 | `p.paper-venue` | 只写会议或期刊名，如 "CVPR"、"Journal of Intelligent and Connected Vehicles"；可删 |
| 一句话概述 | `p.paper-summary` | 可删 |
| 链接 | `ul.paper-links` | 见下方“链接行” |
| 预览图 | `figure.teaser` | 可选；图注在页边栏 |
| 摘要 | `<section id="abstract">` | 建议与论文原文一致；`ul.key-points` 可选 |
| 图 | `<figure>` | 见下方“图” |
| 旁注 | `span.sidenote-number` + `span.sidenote` | 见下方“旁注” |
| 表格 | `<figure class="table">` 里的 `div.table-wrapper > table` | 见下方“结果表格” |
| 视频 | `div.video-grid` | 视频放 `assets/videos/`（自己新建目录） |
| BibTeX | `<section id="bibtex">` 里的 `pre.bibtex > code` | 复制按钮由脚本自动加上 |
| `<head>` 元数据 | `<title>`、`description`、`canonical`、`og:*`、`twitter:*`、`citation_*` | 见下 |

`<head>` 注意事项：

- `canonical`、`og:url`、`og:image`、`twitter:image` **必须写完整的绝对地址**（以 `https://` 开头），例如 `https://<用户名>.github.io/<仓库名>/assets/figures/og.png`。写相对路径时，微信、Slack、X 等平台抓不到预览图。
- 分享预览图 `og.png` 建议 1200×630。
- `citation_*` 标签供 Google Scholar 识别：每位作者一条 `citation_author`，格式 "姓, 名"（"Last, First"）；日期写成 `YYYY/MM/DD`。
- 页面里有公式时，取消注释 `<head>` 中的 MathJax 一行（它从 CDN 加载，是页面唯一的外部请求）。

### 组件参考

以下片段都来自 `starter.html`，可以直接复制。

**作者和单位。** 作者在主栏，单位和脚注在右侧页边栏，与第一行作者对齐。会议名、概述和链接行也写在 `div.byline` 里（放在 `paper-affil` 后面），这样它们紧跟作者，单位在旁边并排，中间不会空出一块。

```html
<div class="byline">
  <ol class="paper-authors" role="list">
    <li><a href="https://example.com">First Author</a><sup>1,*</sup></li>
    <li><a href="https://example.com">Last Author</a><sup>2,✉</sup></li>
  </ol>
  <div class="paper-affil">
    <p><sup>1</sup>University Name</p>
    <p><sup>2</sup>Company or Institute</p>
    <p class="paper-notes"><sup>*</sup>Equal contribution<br><sup>✉</sup>Corresponding author</p>
  </div>
  <p class="paper-venue">Conference or Journal Name</p>
  <ul class="paper-links" role="list">...</ul>
</div>
```

**链接行。** 图标 + 小号大写文字，文字下一条细线，没有按钮底色和边框。还没准备好的链接去掉 `href`，加 `role="link" aria-disabled="true"`，会变灰、不可点。

```html
<ul class="paper-links" role="list">
  <li><a href="https://arxiv.org/abs/0000.00000"><svg class="icon" aria-hidden="true"><use href="#i-arxiv"/></svg><span>arXiv</span></a></li>
  <li><a href="#bibtex"><svg class="icon" aria-hidden="true"><use href="#i-cite"/></svg><span>BibTeX</span></a></li>
  <li><a role="link" aria-disabled="true"><svg class="icon" aria-hidden="true"><use href="#i-data"/></svg><span>Data (coming soon)</span></a></li>
</ul>
```

可用图标：`i-paper` `i-arxiv` `i-code` `i-video` `i-data` `i-poster` `i-slides` `i-cite` `i-globe`。图标定义在 `<body>` 开头的 SVG sprite 里，要加新图标就在那里加一个 `<symbol>`（24×24 网格、2px 线条）。

**图。** 图在主栏，图注在右侧页边栏、和图的顶端对齐；"Figure N." 用 `<b>`。图的大小有上限：宽度不超过主栏，高度不超过屏幕高度的 72%（很高的图会按比例缩小），这样图注总能放在右边。总览图、流程图这类宽图也照样放在主栏里。几张图连续写就会上下堆叠，每张的图注在各自旁边。手机上图注一律显示在图下方。

```html
<figure>
  <img src="assets/figures/detail.webp" width="1200" height="800" alt="Describe the figure.">
  <figcaption><b>Figure 2.</b> A smaller diagram that sits with the text.</figcaption>
</figure>

<figure>
  <img src="assets/figures/overview.webp" width="1600" height="900" alt="Describe the method overview figure.">
  <figcaption><b>Figure 1.</b> Method overview. Name the inputs, the main components and the output.</figcaption>
</figure>
```

写上图片真实的 `width` 和 `height`，浏览器可以提前留出位置，加载时页面不会跳动。深色模式下图片背后会垫一层白底。

**旁注（sidenote）。** Tufte 版式的特色：带编号的注释放在页边栏，与正文对应的那一行对齐。两个 `span` 紧跟在对应的词后面，必须在 `<p>` 里面；编号自动生成。不要编号就只写 `<span class="marginnote">…</span>`。手机上旁注显示在该行下方（一直可见，不需要点开）。Tufte Project Pages 生成的 `label.margin-toggle` + `input.margin-toggle` 写法也能用。

```html
<p>... can go in a sidenote<span class="sidenote-number"></span><span class="sidenote">A sidenote sits in the margin next to the line it belongs to.</span> instead of a footnote.</p>
```

**结果表格。** 三线表（表格上下各一条粗线、表头下一条细线），数字用等宽数字、右对齐（`class="num"`）；每列最好的值用 `<b>`；自己方法的那一行加 `class="ours"`，只有方法名变成强调色。表题和图注一样放在页边栏。单元格默认不换行（表头可以换行），表格比主栏宽时在容器内横向滚动，不会撑宽页面；需要换行的单元格加 `class="wrap"`。

```html
<figure class="table">
  <div class="table-wrapper">
    <table>
      <thead>
        <tr><th scope="col">Method</th><th scope="col" class="num">Metric A ↑</th><th scope="col" class="num">Metric C ↓</th></tr>
      </thead>
      <tbody>
        <tr><td>Baseline A</td><td class="num">61.2</td><td class="num">4.31</td></tr>
        <tr class="ours"><td>Ours</td><td class="num"><b>71.5</b></td><td class="num"><b>3.10</b></td></tr>
      </tbody>
    </table>
  </div>
  <figcaption><b>Table 1.</b> Main results on the benchmark. ↑ higher is better, ↓ lower is better. Best in bold.</figcaption>
</figure>
```

**视频网格。** `columns-2`、`columns-3`、`columns-4` 控制列数，`fullwidth` 让它横跨两栏；`p.row-label` 是一行的小标题。`data-src` 让视频在接近可视区时才开始下载，`data-autoplay` 让它在可见时自动播放、离开时暂停；自动播放的视频点击可暂停/继续。手机上三列、四列变成两列，很窄时一列。

```html
<div class="video-grid columns-3 fullwidth">
  <p class="row-label">Scene or task name</p>
  <figure class="clip">
    <video muted loop playsinline preload="none" poster="assets/videos/clip1.jpg" data-src="assets/videos/clip1.mp4" data-autoplay></video>
    <figcaption>Clip one</figcaption>
  </figure>
  <!-- more <figure class="clip"> ... -->
</div>
```

**对比行。** 同一输入、每个方法一段视频；自己的方法用 `figcaption class="ours"`，成功/失败用 `.tag-pass` / `.tag-fail` 标注（小号大写文字，无底色）。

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
<figure>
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

**BibTeX。** 把条目粘进 `code`，脚本会在右上角加一个小的 “Copy” 按钮（页面上所有 `pre > code` 都会加），点击后显示 “Copied”；长行会自动换行。

```html
<section id="bibtex">
  <h2>BibTeX</h2>
  <pre class="bibtex"><code>@inproceedings{author2026title,
  title     = {Paper Title: A Short Descriptive Subtitle},
  author    = {Author, First and Author, Second and Author, Third},
  booktitle = {Conference},
  year      = {2026}
}</code></pre>
</section>
```

### 栏宽和字号

栏宽是 `paper.css` 开头的三个数（文字区宽度的百分比）：`--main: 55`（主栏）、`--gutter: 4`（两栏间距）、`--side: 32`（页边栏）。页面外框沿用 Tufte Project Pages：`body` 宽 87.5%、左边留白 12.5%、最宽 1400px。

- 1100px 以上：上面的比例。1440px 宽的窗口里主栏约 690px、页边栏约 400px。
- 900–1099px：左右各留 4%，主栏 58%、页边栏 36%，正文略小。
- 900px 以下：单栏。图注、单位、旁注都移到对应的图、作者或那一行下方，一直显示。

正文 17.25px（根字号 15px × 1.15），行距 1.7。Century Gothic 这类几何无衬线字体比 Tufte 原来的 ET Book 宽，所以字号比原版的 18px 略小、行距从约 1.42 加大到 1.7，主栏每行约 70–85 个字符。图注和旁注 14.25px、行距 1.55。标题 33px、常规字重；`h2` 24px，`h3` 约 19px，都不用斜体。

### 视频准备

建议：H.264 编码的 mp4，最高 720p，去掉音轨，每段配一张封面图（poster）。这样文件小，各浏览器都能自动播放（浏览器只允许静音视频自动播放）。

```sh
# 剪出第 5 秒起的 8 秒，缩到 720p（原片更小则不放大），去音轨，便于网页边下边播
ffmpeg -ss 5 -t 8 -i input.mov -an -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart assets/videos/clip.mp4

# 取第 1 秒的一帧作封面
ffmpeg -ss 1 -i assets/videos/clip.mp4 -frames:v 1 -q:v 3 assets/videos/clip.jpg
```

`-crf` 越大文件越小、画质越差，一般 23 到 28 之间。不需要剪辑时去掉 `-ss 5 -t 8`。

### 浅色和深色模式

- 右上角的小按钮在三种状态间循环：跟随系统 → 浅色 → 深色。默认跟随系统。
- 选择保存在浏览器的 `localStorage`（键名 `theme`），选回“跟随系统”时清除；多个标签页会同步。
- `<head>` 里有一小段内联脚本，在样式加载前就设好主题，避免刷新时闪一下。它必须留在样式表之前。
- 深色模式下背景是 `#111113`，文字变浅，强调色变成 `#ff7b72`；图片背后垫一层白底（`--figure-bg`），这样透明背景或为白底设计的论文插图仍然看得清。
- 系统开启“减少动态效果”时，视频不自动播放，改为显示播放控件。

### 修改配色

颜色都在 `assets/stylesheets/paper.css` 开头的 Tokens 部分：`:root` 是浅色，`:root[data-theme="dark"]` 和下面 `prefers-color-scheme: dark` 里的那一组是深色（两处值相同，改深色时两处一起改）。浅色模式：背景纯白 `--bg: #ffffff`（不是 Tufte 原版的米白 `#fffff8`），正文近黑 `--text`，标题和期刊行深蓝 `--heading: #16233f`，链接和强调色深红 `--accent: #b4161b`（正文链接、“ours” 方法名、旁注编号），细线 `--rule`，表格线 `--rule-strong`。改完保存即可，不需要编译。

### 字体

全页（代码除外）只用一种字体：Century Gothic。`paper.css` 里有两个字体变量：`--font-text`（全页）和 `--font-mono`（代码和 BibTeX，用系统自带的等宽字体）。

Century Gothic 是 Monotype 的商业字体，**模板里没有附带它**，也不能附带。页面的处理方式：

- 访客电脑上装有 Century Gothic（装了 Microsoft Office 的 Windows 电脑通常都有），页面直接用本机的这份字体（`@font-face` 里的 `"Page Gothic Local"`，用 `local()` 引用，不下载任何文件）。
- 没有装的访客看到的是随模板打包的免费近似字体 [Didact Gothic](https://github.com/ossobuffo/didact-gothic)（SIL Open Font License 1.1，`"Page Gothic"`）。它只有常规体，粗体和斜体由浏览器合成。它的 `@font-face` 加了 `size-adjust: 115%` 和 `ascent-override` / `descent-override`，字号、字宽和行高都对齐 Century Gothic，所以两种情况下排版和换行基本一样。
- 注意：Mac 版 Office 随附的字体只给 Office 自己用，Safari 也可能不让网页使用用户自己安装的字体，所以在 Mac 上一般看到的是 Didact Gothic。

换字体：把字体文件放进 `assets/fonts/`，在 `paper.css` 开头写对应的 `@font-face`，再改 `--font-text`。只想用系统字体的话，直接改变量即可。别忘了把两个 HTML 文件 `<head>` 里的字体 `preload` 链接改成新文件。

### 文件结构

```
index.html                 在线示例（Sky-Drive）；用 starter.html 替换它
starter.html               空白起点，每个区块都有注释
assets/
  stylesheets/
    paper.css              全部样式（改自 Tufte Project Pages 的 tufte.css，改动写在文件开头）
  scripts/
    paper.js               主题切换、复制按钮、视频懒加载
    img-comparison-slider.js  前后对比滑块（只在用到时需要）
  fonts/DidactGothic/      Didact Gothic（Century Gothic 的免费近似字体；400，拉丁字符和拉丁扩展子集）
  figures/                 图片、favicon.svg、og.png、placeholder-*.svg
.nojekyll                  让 GitHub Pages 原样发布，不经过 Jekyll
LICENSE                    MIT 许可全文
NOTICE                     来源说明与第三方声明
```

### 致谢与许可

- 版式和样式表来自 Amritansh Kwatra 的 [Tufte Project Pages](https://github.com/tansh-kwa/tufte-project-pages)（MIT），它基于 Dave Liepmann 的 [Tufte CSS](https://github.com/edwardtufte/tufte-css)（MIT）。请保留页脚里的模板致谢行。
- 打包的字体 [Didact Gothic](https://github.com/ossobuffo/didact-gothic)（Daniel Johnson），SIL Open Font License 1.1；字体文件取自 [@fontsource/didact-gothic](https://fontsource.org/fonts/didact-gothic)。Century Gothic 是 Monotype 的商业字体，不随模板分发。
- [img-comparison-slider](https://github.com/sneas/img-comparison-slider) 作者 Dmytro Snisarenko，MIT 许可。
- 本模板以 MIT 许可发布，完整条款见 `LICENSE`，第三方声明见 `NOTICE`。
- 示例页中 Sky-Drive 的图片与文字归论文作者所有，不在本模板许可范围内；用本模板做自己的页面时请替换掉。
- 历史：本模板早先基于 Shikun Liu 的 Clarity（CC BY-SA 4.0），那一版保留在 git 标签 `clarity-version` 上；现在的版本不再包含 Clarity 的代码。

---

## English

A static template for paper project pages: plain HTML, one CSS file and a little JavaScript, with no build step. Put it in a GitHub repository, turn on GitHub Pages, and it is live. The layout comes from [Tufte Project Pages](https://github.com/tansh-kwa/tufte-project-pages) by Amritansh Kwatra (itself based on [Tufte CSS](https://github.com/edwardtufte/tufte-css)): the title, text, figures and tables sit in a main column (about 55% of the text block), while captions, affiliations and sidenotes sit in a margin column on the right; wide figures span both columns with the caption below. On top of that come the parts a paper page needs: authors and affiliations, a venue line, an icon link row, a teaser figure under the header, booktabs tables, video grids, a before/after slider, a BibTeX copy button, and light/dark mode. The whole page (code aside) is set in one typeface, Century Gothic; visitors who do not have it installed see a bundled free look-alike, Didact Gothic, so the page makes no third-party requests. The live demo shows our paper Sky-Drive (arXiv:2504.18010): https://www.zhengyangwan.com/paper-page-template/

### Quick start

1. Click **Use this template → Create a new repository**.
2. Edit `starter.html`. Every block has a comment saying what goes there and what can be deleted.
3. When done, rename `starter.html` to `index.html`, replacing the demo page. Remove the demo images (`assets/figures/skydrive-*.webp`, `og.png`) or replace them with your own.
4. **Settings → Pages**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`. The page appears at `https://<user>.github.io/<repo>/` after a minute or two.

To preview locally, run `python3 -m http.server 8000` in the repository root and open http://localhost:8000/. Opening the HTML file directly mostly works, but browsers do not load the comparison slider (an ES module) from `file://`.

The pages are plain HTML, edited by hand. If you would rather write Markdown, Tufte Project Pages itself has a Python generator (Markdown with YAML front matter → HTML); see its README. Its output uses its own `tufte.css` and class names, not this template's.

### Page structure

`<main><article>` holds a `<header class="paper-header">` and the `<section>`s. The header contains, in order: the top bar (`nav.site-bar`: an optional home link, a few small links and the theme toggle at the top right), the title (`h1.title`, regular weight, main column), the byline (`div.byline`, which holds, in order, `ol.paper-authors`, `div.paper-affil` with affiliations and notes in the margin column beside the following rows, the venue `p.paper-venue` (italic, heading colour), an optional TL;DR `p.paper-summary` and the link row `ul.paper-links`) and an optional teaser (`figure.teaser`). The `<footer class="site-footer">` follows `</main>`.

Everything inside a `<section>` sits in the main column. A `<figure>` puts its media in the main column and its `<figcaption>` in the margin, top-aligned. Figure media is capped at the main column's width and 72% of the screen height, so the caption always fits on the right; a video grid can take `class="fullwidth"` to span both columns. Section headings are `<h2>` and sub-sections `<h3>` (the title is the page's only `<h1>`). Plain `<p>` and lists need no class.

### What to edit

The table in the Chinese section maps each part of the page to its block in `starter.html`. In `<head>`, `canonical`, `og:url`, `og:image` and `twitter:image` must be absolute URLs (starting with `https://`); social sites do not resolve relative paths. Use a 1200×630 `og.png`. Give one `citation_author` per author as "Last, First" and the date as `YYYY/MM/DD` so Google Scholar can index the page. Uncomment the MathJax line if the page has equations (it loads from a CDN and is the page's only external request).

### Components

The Chinese section has copy-paste snippets for each component, taken from `starter.html`:

- Byline: `div.byline` with `ol.paper-authors` (one `<li>` per author, superscripts for affiliations, `*` equal contribution, `✉` corresponding author) and `div.paper-affil` (one `<p>` per affiliation, then `p.paper-notes`), followed by the venue, TL;DR and link row. Affiliations sit in the margin beside the authors, venue and links, and under the authors on phones.
- Link row: `ul.paper-links`, each link an icon plus a `<span>` label, set in small letter-spaced capitals with a hairline under the label; no boxes. Drop the `href` and add `role="link" aria-disabled="true"` for links that are not ready (they turn grey). Icons: `i-paper i-arxiv i-code i-video i-data i-poster i-slides i-cite i-globe`, defined in the SVG sprite at the top of `<body>` (24×24 grid, 2px strokes).
- Figures: `<figure><img><figcaption><b>Figure N.</b> …</figcaption></figure>`, media in the main column (at most 72vh tall) and caption in the margin, wide diagrams included. Consecutive figures stack, each with its caption beside it. On phones captions sit under their figure, always visible. Give images their real `width` and `height`.
- Sidenotes: `<span class="sidenote-number"></span><span class="sidenote">…</span>` right after the word, inside a `<p>`; numbered automatically. `<span class="marginnote">…</span>` for an unnumbered note. On phones they appear as an indented block under the line, always visible (Tufte Project Pages uses a tap-to-reveal toggle there; its `label.margin-toggle` + `input.margin-toggle` markup still works here).
- Results table: `<figure class="table">` with `div.table-wrapper > table` and a `<figcaption>` in the margin. Booktabs rules, tabular figures, `class="num"` for right-aligned numeric cells, `<b>` for the best value per column, `tr.ours` turns your method's name accent-coloured. Cells do not wrap (headers may); a table wider than the column scrolls sideways inside its wrapper, never the page. Add `class="wrap"` to a cell that should wrap.
- Video grid: `div.video-grid.columns-2|3|4` (add `fullwidth` to span both columns), each clip `<video muted loop playsinline preload="none" poster data-src data-autoplay>`; `p.row-label` above a row. `data-src` loads the file near the viewport; `data-autoplay` plays it while visible; a click pauses or resumes.
- Comparison row: one clip per method, `figcaption.ours` for yours, `.tag-pass` / `.tag-fail` labels in small capitals.
- Before/after slider: `<img-comparison-slider class="slider-container">` with `slot="first"` / `slot="second"` figures inside a normal `<figure>`; add class `white` for dark images. Delete the `img-comparison-slider.js` script tag in `<head>` if the page has no slider.
- BibTeX: `pre.bibtex > code`; a small "Copy" button is added automatically and long lines wrap.

### Columns and type

The column widths are three numbers at the top of `paper.css`, in % of the text block: `--main: 55`, `--gutter: 4`, `--side: 32`. The page box is Tufte Project Pages': `body` 87.5% wide with 12.5% left padding, at most 1400px.

- From 1100px: the proportions above. In a 1440px window the main column is about 690px and the margin column about 400px.
- 900–1099px: 4% padding each side, main column 58%, margin column 36%, slightly smaller text.
- Below 900px: one column. Captions, affiliations and sidenotes move under their figure, authors or line, and are always shown.

Body text is 17.25px (the 15px root × 1.15) with a line height of 1.7. Century Gothic is a geometric sans and runs much wider than Tufte's ET Book, so the size is a little below upstream's 18px and the leading goes up from about 1.42 to 1.7; the main column sets about 70–85 characters a line. Captions and sidenotes are 14.25px / 1.55. The title is 33px at regular weight, `h2` 24px and `h3` about 19px, all upright.

### Videos

Use H.264 mp4, at most 720p, no audio track, and a poster frame for each clip:

```sh
ffmpeg -ss 5 -t 8 -i input.mov -an -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart assets/videos/clip.mp4
ffmpeg -ss 1 -i assets/videos/clip.mp4 -frames:v 1 -q:v 3 assets/videos/clip.jpg
```

### Light and dark mode

The small toggle at the top right cycles system → light → dark and follows the system by default. The choice is stored in `localStorage` (`theme`) and applied by a small inline script in `<head>` before the stylesheet loads, so there is no flash; keep that script above the stylesheet. Dark mode uses a `#111113` background, light text and a `#ff7b72` accent, and puts a white backing behind images so figures drawn for a white page stay readable. With reduced motion enabled, videos do not autoplay and show controls instead.

### Colours

The colours are custom properties in the Tokens part at the top of `assets/stylesheets/paper.css`: `:root` holds the light set, and `:root[data-theme="dark"]` plus the `prefers-color-scheme: dark` block hold the dark set (the same values twice; change both). Light mode is a plain white page (`--bg: #ffffff`, not Tufte's off-white `#fffff8`) with near-black text (`--text`), ink-navy headings and venue (`--heading: #16233f`), a deep-red accent for links, the "ours" method name and sidenote numbers (`--accent: #b4161b`), hairlines (`--rule`) and table rules (`--rule-strong`). Save and reload; there is nothing to compile.

### Fonts

The whole page, code aside, uses one typeface: Century Gothic. Two custom properties set it: `--font-text` (the page) and `--font-mono` (code and BibTeX, the system monospace font).

Century Gothic is a commercial Monotype font, so **it is not included** and cannot be. Instead:

- Visitors who have Century Gothic installed (common on Windows with Microsoft Office) see their own copy: the `"Page Gothic Local"` family refers to it with `local()`, and nothing is downloaded.
- Everyone else sees the bundled free look-alike [Didact Gothic](https://github.com/ossobuffo/didact-gothic) (SIL Open Font License 1.1, the `"Page Gothic"` family). It has a regular weight only; the browser synthesizes bold and italic. Its `@font-face` rules carry `size-adjust: 115%` and `ascent-override` / `descent-override` so its size, width and line metrics match Century Gothic, and text sets and wraps almost the same either way.
- On a Mac, the fonts that come with Office are private to Office, and Safari may not expose user-installed fonts to web pages, so Mac visitors usually see Didact Gothic.

To change the typeface, put the files in `assets/fonts/`, declare them with `@font-face` at the top of `paper.css` and point `--font-text` at the new family; for a system font, just change the property. Update the font `preload` links in the `<head>` of both HTML files to match.

### Files

```
index.html                 live demo (Sky-Drive); replace it with starter.html
starter.html               blank starting point, every block commented
assets/stylesheets/paper.css   the whole stylesheet (adapted from Tufte Project Pages' tufte.css; changes listed at the top)
assets/scripts/paper.js        theme toggle, copy buttons, lazy videos
assets/scripts/img-comparison-slider.js   before/after slider (only needed if used)
assets/fonts/DidactGothic/     Didact Gothic (free Century Gothic look-alike; 400, latin and latin-ext)
assets/figures/                images, favicon.svg, og.png, placeholder-*.svg
.nojekyll                      publish as-is on GitHub Pages, without Jekyll
LICENSE                        MIT licence
NOTICE                         credits and third-party notices
```

### Credits and licence

Layout and stylesheet from [Tufte Project Pages](https://github.com/tansh-kwa/tufte-project-pages) by Amritansh Kwatra (MIT), based on [Tufte CSS](https://github.com/edwardtufte/tufte-css) by Dave Liepmann (MIT); please keep the template credit line in the footer. [Didact Gothic](https://github.com/ossobuffo/didact-gothic) by Daniel Johnson, SIL Open Font License 1.1 (files from @fontsource/didact-gothic). Century Gothic is a commercial Monotype font and is not distributed with the template. [img-comparison-slider](https://github.com/sneas/img-comparison-slider) by Dmytro Snisarenko, MIT licence. This template is released under the MIT licence; see `LICENSE` for the full text and `NOTICE` for third-party notices. The Sky-Drive figures and text in the demo belong to the paper's authors and are not covered by the template licence.

History: earlier versions of this template were built on Clarity by Shikun Liu (CC BY-SA 4.0); that version is kept at the git tag `clarity-version`. The current version contains no Clarity code.
