# paper-page-template

[中文](#中文说明) | [English](#english)

在线示例 / Live demo: https://www.zhengyangwan.com/paper-page-template/

---

## 中文说明

一个论文项目主页的静态模板：纯 HTML + CSS + 少量 JavaScript，没有构建步骤，放进 GitHub 仓库、打开 GitHub Pages 就能用。

页面结构来自 [Nerfies 模板](https://github.com/nerfies/nerfies.github.io)（基于 Bulma），视觉设计参考 [OmniRe 项目主页](https://ziyc.github.io/omnire/)：

- 页头是浅天蓝到浅粉红的渐变背景，正文区白色和渐变交替；
- 方法名用会流动的红、藏青、蓝渐变字，标题其余部分在下一行；
- 链接是红、蓝、深灰渐变的胶囊按钮；
- 图和视频居中、宽幅、圆角；正文左对齐。

配色保持 OmniRe 的明亮风格，融入了麦迪逊和 Sky Lab 的红、蓝，标题用藏青，见[修改颜色](#修改颜色)。

在线示例用的是我们的论文 Sky-Drive（arXiv:2504.18010）。

### 快速开始

1. 在本仓库页面点 **Use this template → Create a new repository**，建一个自己的仓库。
2. 编辑 `starter.html`，每个区块上方都有注释，说明填什么、能不能删。
3. 写完后把 `starter.html` 重命名为 `index.html`，覆盖示例页；再删掉示例图片 `assets/figures/skydrive-*.webp`，把 `og.png` 换成自己的。
4. 仓库 **Settings → Pages**：Source 选 **Deploy from a branch**，Branch 选 `main`，目录选 `/ (root)`。一两分钟后页面出现在 `https://<用户名>.github.io/<仓库名>/`。

本地预览：在仓库根目录运行 `python3 -m http.server 8000`，打开 http://localhost:8000/starter.html 。直接双击 HTML 文件时，前后对比滑块不会加载。

### 按区块填写 `starter.html`

| 区块 | 位置 | 说明 |
|---|---|---|
| 元数据 | `<head>` | `canonical`、`og:url`、`og:image`、`twitter:image` 必须是 `https://` 开头的完整地址，否则分享时没有预览图；`og.png` 建议 1200×630。`citation_*` 供 Google Scholar 识别，每位作者一条，格式 "Last, First" |
| 右上角链接 | `nav.corner-links` | 可选，例如实验室主页 |
| 标题 | `h1.publication-title` | 方法名放 `title-name`（渐变色），其余放 `title-rest`；没有方法名就只留 `title-rest`。不想在连字符处换行的词，用 `<span class="keep">` 包起来 |
| 作者 | `div.author-list` | 每人一个 `span.author-block`，逗号自动添加；`*` 共同一作，信封图标 `i-mail` 通讯作者，写法见下方 |
| 单位、脚注 | `div.affiliation-list` | 编号与作者上标对应 |
| 会议/期刊 | `p.publication-venue` | 可删 |
| 链接按钮 | `div.publication-links` | 见下方 |
| 深红色大标语 | `p.tagline-title` | 可选，一句话 |
| 两个并排视频 | `div.columns.figure-pair` | 可选，手机上自动上下排列；放图片也可以 |
| 预览图或视频 | `figure.teaser-figure` | 可选，最宽 720px，让摘要离首屏更近；想要更宽，去掉 `teaser-figure`（860px）或换成 `is-wide`（1100px）。默认是视频，图片写法在注释里 |
| 正文 | `<section class="hero">` 或 `<section class="hero is-gradient">` | 前者白底，后者渐变底，交替使用 |
| 表格 | `table.results-table` | 自己的方法那一行加 `class="ours"`，最好的数值用 `<b>`；表头的上下箭头是图标 `i-up`、`i-down`（自带字体里没有箭头），照抄即可 |
| 前后对比滑块 | `<img-comparison-slider>` | 不用时连同 `<head>` 里对应的 `<script>` 一起删掉 |
| BibTeX | `pre.bibtex > code` | 复制按钮自动添加 |

**通讯作者。** 自带字体里没有 ✉，所以用图标。作者名后面带一段隐藏文字，供读屏软件和复制粘贴使用；脚注里只放图标：

```html
<span class="author-block"><a href="https://example.com">Last Author</a><sup>1,<svg class="mail-icon" aria-hidden="true"><use href="#i-mail"/></svg><span class="visually-hidden">corresponding author</span></sup></span>
<span class="author-block"><svg class="mail-icon" aria-hidden="true"><use href="#i-mail"/></svg>Corresponding author</span>
```

**链接按钮。** `pill-warm`（红）、`pill-cool`（蓝到藏青）、`pill-dark`（深灰）决定底色；`pulse` 是呼吸光圈，只给最想让人点的那一个。还没准备好的链接用灰色按钮：

```html
<a class="pill pill-cool pulse" href="https://github.com/..."><svg class="icon" aria-hidden="true"><use href="#i-code"/></svg><span>Code</span></a>
<a class="pill" role="link" aria-disabled="true"><svg class="icon" aria-hidden="true"><use href="#i-data"/></svg><span>Data (coming soon)</span></a>
```

可用图标：`i-paper` `i-arxiv` `i-code` `i-video` `i-data` `i-poster` `i-slides` `i-cite` `i-globe` `i-mail` `i-up` `i-down`。

**图。** `paper-figure` 最宽 860px，密集的大图加 `is-wide`（1100px）。渐变底上的论文插图用 `figure-card` 包一层，变成白色圆角卡片；照片和视频用 `is-rounded` 加圆角：

```html
<figure class="paper-figure is-wide">
  <div class="figure-card"><img src="assets/figures/overview.webp" width="1600" height="900" alt="..."></div>
  <figcaption><b>Figure 1.</b> ...</figcaption>
</figure>
```

**视频。** 文件放 `assets/videos/`（自己新建）。`data-src` 让视频快滚动到时才下载，`data-autoplay` 让它只在可见时播放：

```html
<video muted loop playsinline preload="none" poster="assets/videos/clip.jpg" data-src="assets/videos/clip.mp4" data-autoplay></video>
```

用 ffmpeg 压缩并截取封面：

```bash
ffmpeg -i input.mov -an -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart assets/videos/clip.mp4
ffmpeg -ss 1 -i assets/videos/clip.mp4 -frames:v 1 -q:v 3 assets/videos/clip.jpg
```

### 修改颜色

默认配色沿用 OmniRe 的明亮风格（淡彩渐变底、多色渐变标题、鲜艳的药丸按钮），色相取自三处：威斯康星大学麦迪逊分校和 Sky Lab 的红、Sky Lab 的蓝、作者个人主页的藏青 `#16233f`。渐变底从天蓝过渡到奶油黄；方法名在亮红、橙、青、蓝之间流动；Paper、arXiv 按钮是红到橙，Code、Video 按钮是青到蓝。

颜色都是 `assets/stylesheets/paper.css` 开头的 CSS 变量：

| 变量 | 用途 |
|---|---|
| `--ink` | 标题、表格线、加粗标签（藏青） |
| `--venue` | 会议/期刊名 |
| `--link` `--link-hover` | 链接（蓝） |
| `--band-1` `--band-2` `--band-3` | 渐变背景（页头和 `is-gradient` 区块） |
| `--name-1` 到 `--name-4` | 方法名的渐变（亮红、橙、青、蓝） |
| `--pill-warm-1/2` `--pill-cool-1/2` `--pill-dark-1/2` | 三种按钮的起止颜色；字是白色粗体，浅的一端对比度不要低于 3 |
| `--pill-pulse` | 呼吸光圈 |
| `--tagline` | 大标语（红） |
| `--row-ours` | 表格中高亮的一行 |
| `--caption` `--radius` | 图注颜色、圆角大小 |

页面只有浅色模式。系统开启“减弱动态效果”时，标题和按钮的动画会停止，视频也不自动播放。

### 字体

标题用 Roboto，其余用 Noto Sans，都是可变字体，随仓库一起提供。页面不使用 CDN，也不向第三方服务器发请求（除非自己启用 `<head>` 里注释掉的 MathJax）。

### 文件结构

```
index.html                      示例页（Sky-Drive）
starter.html                    空白模板，从这里开始
assets/stylesheets/
  bulma.min.css                 Bulma 0.9.1，未修改
  index.css                     Nerfies 的样式，未修改
  paper.css                     本模板的样式，改这个文件
assets/scripts/
  paper.js                      BibTeX 复制按钮、视频懒加载
  img-comparison-slider.js      前后对比滑块
assets/fonts/                   Roboto、Noto Sans
assets/figures/                 图片、favicon.svg、og.png、占位图
```

### 许可

模板采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，与 Nerfies 模板相同：可以自由使用和修改，请保留页脚的来源链接，改动后的模板用同样的许可发布。你自己的论文文字和图片不受影响。Bulma 和 img-comparison-slider 是 MIT，Roboto 和 Noto Sans 是 SIL OFL 1.1，声明见 `NOTICE`。示例页中 Sky-Drive 的文字和图片归论文作者所有，不在本许可范围内。

早期的设计保留在 git 标签里，例如 `clarity-version`（基于 Clarity）和 `tufte-version`；全部见仓库的 Tags 页面。

---

## English

A static template for paper project pages: plain HTML, CSS and a little JavaScript, with no build step. Put it in a GitHub repository, turn on GitHub Pages and it works.

The page structure comes from the [Nerfies template](https://github.com/nerfies/nerfies.github.io) (built on Bulma); the visual design follows the [OmniRe project page](https://ziyc.github.io/omnire/):

- a pale sky-to-blush gradient behind the header, then white and gradient sections in turn;
- the method name in a moving red, navy and blue gradient, with the rest of the title below it;
- links as red, blue and slate pill buttons;
- wide, centred, rounded figures and videos, with left-aligned body text.

The colours keep OmniRe's brightness and blend in the reds and blues of UW–Madison and Sky Lab, with navy headings; see [Changing the colours](#changing-the-colours).

The live demo is our paper Sky-Drive (arXiv:2504.18010).

### Quick start

1. Click **Use this template → Create a new repository**.
2. Edit `starter.html`. A comment above each block says what goes there and whether you can delete it.
3. Rename `starter.html` to `index.html`, replacing the demo. Delete `assets/figures/skydrive-*.webp` and replace `og.png` with your own.
4. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`. The page appears at `https://<user>.github.io/<repo>/` within a couple of minutes.

To preview locally, run `python3 -m http.server 8000` in the repository root and open http://localhost:8000/starter.html. The before/after slider does not load when you open the HTML file directly.

### Filling in `starter.html`

| Block | Where | Notes |
|---|---|---|
| Metadata | `<head>` | `canonical`, `og:url`, `og:image` and `twitter:image` must be full `https://` addresses, or shared links show no preview. Make `og.png` 1200×630. `citation_*` is for Google Scholar: one `citation_author` per author, as "Last, First" |
| Corner links | `nav.corner-links` | Optional, e.g. your lab |
| Title | `h1.publication-title` | Method name in `title-name` (gradient colours), the rest in `title-rest`. No method name? Keep only `title-rest`. Wrap a hyphenated term in `<span class="keep">` to stop it breaking across lines |
| Authors | `div.author-list` | One `span.author-block` each; commas are added for you. `*` equal contribution, envelope icon `i-mail` corresponding author (markup below) |
| Affiliations, notes | `div.affiliation-list` | Numbered to match the superscripts |
| Venue | `p.publication-venue` | Optional |
| Link pills | `div.publication-links` | See below |
| Dark red tagline | `p.tagline-title` | Optional, one line |
| Two videos side by side | `div.columns.figure-pair` | Optional; stacks on phones. Images work too |
| Teaser | `figure.teaser-figure` | Optional. Up to 720px wide, so the abstract stays close to the first screen; to widen it, drop `teaser-figure` (860px) or use `is-wide` instead (1100px). A video by default; the image version is in the comment |
| Body | `<section class="hero">` or `<section class="hero is-gradient">` | White or gradient background; alternate them |
| Table | `table.results-table` | `class="ours"` on your row, `<b>` on the best values. The header arrows are icons, `i-up` and `i-down`, because the bundled fonts have none; copy them as they are |
| Before/after slider | `<img-comparison-slider>` | If you delete it, also delete its `<script>` in `<head>` |
| BibTeX | `pre.bibtex > code` | The Copy button is added for you |

**Corresponding author.** The bundled fonts have no ✉, so the mark is an icon. After the author's name it carries hidden text for screen readers and copy-paste; the note needs only the icon:

```html
<span class="author-block"><a href="https://example.com">Last Author</a><sup>1,<svg class="mail-icon" aria-hidden="true"><use href="#i-mail"/></svg><span class="visually-hidden">corresponding author</span></sup></span>
<span class="author-block"><svg class="mail-icon" aria-hidden="true"><use href="#i-mail"/></svg>Corresponding author</span>
```

**Link pills.** `pill-warm` (red), `pill-cool` (blue to navy) and `pill-dark` (slate) set the fill. `pulse` adds a pulsing ring; use it on the one link you most want people to click. A link that is not ready yet gets a grey pill:

```html
<a class="pill pill-cool pulse" href="https://github.com/..."><svg class="icon" aria-hidden="true"><use href="#i-code"/></svg><span>Code</span></a>
<a class="pill" role="link" aria-disabled="true"><svg class="icon" aria-hidden="true"><use href="#i-data"/></svg><span>Data (coming soon)</span></a>
```

Icons: `i-paper` `i-arxiv` `i-code` `i-video` `i-data` `i-poster` `i-slides` `i-cite` `i-globe` `i-mail` `i-up` `i-down`.

**Figures.** `paper-figure` is up to 860px wide; add `is-wide` (1100px) for dense diagrams. On a gradient section, wrap a paper figure in `figure-card` to put it on a white rounded card. Use `is-rounded` to round the corners of photos and videos:

```html
<figure class="paper-figure is-wide">
  <div class="figure-card"><img src="assets/figures/overview.webp" width="1600" height="900" alt="..."></div>
  <figcaption><b>Figure 1.</b> ...</figcaption>
</figure>
```

**Videos.** Put files in `assets/videos/` (create the folder). `data-src` downloads a clip only when it is about to scroll into view, and `data-autoplay` plays it only while it is visible:

```html
<video muted loop playsinline preload="none" poster="assets/videos/clip.jpg" data-src="assets/videos/clip.mp4" data-autoplay></video>
```

Compress a clip and grab its poster with ffmpeg:

```bash
ffmpeg -i input.mov -an -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart assets/videos/clip.mp4
ffmpeg -ss 1 -i assets/videos/clip.mp4 -frames:v 1 -q:v 3 assets/videos/clip.jpg
```

### Changing the colours

The default palette follows OmniRe's bright style (pastel gradient band, multi-colour gradient title, vivid pill buttons) with hues from three places: the red of UW–Madison and Sky Lab, Sky Lab's blue, and the navy `#16233f` of the author's homepage. The band runs from sky blue to cream yellow; the method name drifts through bright red, orange, cyan and blue; the Paper and arXiv pills are red to orange, the Code and Video pills cyan to blue.

The colours are CSS custom properties at the top of `assets/stylesheets/paper.css`:

| Property | Used for |
|---|---|
| `--ink` | Headings, table rules, bold labels (navy) |
| `--venue` | Conference or journal name |
| `--link` `--link-hover` | Links (blue) |
| `--band-1` `--band-2` `--band-3` | Gradient background (header and `is-gradient` sections) |
| `--name-1` to `--name-4` | Gradient on the method name (bright red, orange, cyan, blue) |
| `--pill-warm-1/2` `--pill-cool-1/2` `--pill-dark-1/2` | Start and end colour of the three pill fills; the text is white and bold, so keep a contrast of at least 3 on the lighter end |
| `--pill-pulse` | Pulsing ring |
| `--tagline` | Tagline (red) |
| `--row-ours` | Highlighted table row |
| `--caption` `--radius` | Caption colour, corner radius |

The page has a light theme only. For visitors who ask their system for reduced motion, the title and pill animations stop and videos do not autoplay.

### Fonts

Roboto for the title and Noto Sans for everything else, both variable fonts stored in the repository. The page uses no CDN and sends no requests to third parties, unless you enable the commented-out MathJax line in `<head>`.

### Files

```
index.html                      demo page (Sky-Drive)
starter.html                    blank template, start here
assets/stylesheets/
  bulma.min.css                 Bulma 0.9.1, unmodified
  index.css                     Nerfies styles, unmodified
  paper.css                     this template's styles; edit this one
assets/scripts/
  paper.js                      BibTeX copy button, lazy videos
  img-comparison-slider.js      before/after slider
assets/fonts/                   Roboto, Noto Sans
assets/figures/                 images, favicon.svg, og.png, placeholders
```

### Licence

The template is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), like the Nerfies template: use and change it freely, keep the credit links in the footer, and share changed versions of the template under the same licence. Your own paper's text and figures are not affected. Bulma and img-comparison-slider are MIT, Roboto and Noto Sans are SIL OFL 1.1; the notices are in `NOTICE`. The Sky-Drive text and figures on the demo page belong to the paper's authors and are not covered.

Earlier designs are kept as git tags, for example `clarity-version` (based on Clarity) and `tufte-version`; the repository's Tags page lists them all.
