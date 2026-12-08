<p align="center">
  <img src="assets/banner.png" alt="freemotion: make videos with React. Preview live, render anywhere." width="100%">
</p>

<p align="center">
  Example videos and a scroll-driven page made with <a href="https://github.com/douglasjunior/freemotion"><b>freemotion</b></a>, the MIT-licensed way to make videos with React.
  Every picture on this page, including the banner above, is a freemotion composition from this repository.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/douglasjunior/freemotion-examples?style=flat-square&color=FF4F7B" alt="MIT License"></a>
  <a href="https://github.com/douglasjunior/freemotion"><img src="https://img.shields.io/badge/made_with-freemotion-FFB547?style=flat-square" alt="Made with freemotion"></a>
</p>

---

## 🚀 Run it

```bash
git clone https://github.com/douglasjunior/freemotion-examples.git
cd freemotion-examples
npm install
npm run studio        # browse every composition with hot reload
npm run render        # render all of them to out/
npm run web           # the scroll-driven page
```

You only need **Node.js 20.19+**. ffmpeg comes from the `ffmpeg-static` dependency and the headless Chromium is downloaded on the first render.

## 🎬 The examples

### Showcase · `src/showcase`

<img src="assets/showcase.gif" alt="The freemotion logo springs in, code is typed in an editor while a preview plays it, and a terminal renders the video." width="800">

The video at the top of the freemotion README. Scenes play one after the other with `<Series>`, the code is revealed character by character from the frame number, and the preview on the right runs the very `interpolate()` call being typed.

```bash
npx freemotion render Showcase                 # out/Showcase.mp4
```

### Data story · `src/data-story`

<img src="assets/data-story.png" alt="A bar chart titled Monthly downloads, with the last bar highlighted and a 5.8x growth badge." width="400">

A square bar chart for social media. The data comes from [`public/data.json`](public/data.json) through `fetch()`, and `delayRender()` holds the renderer until it arrives, so no frame is captured with an empty chart. Bars grow with staggered springs and the labels count up with `interpolate()`.

```bash
npx freemotion render DataStory --format gif
```

### Hello World · `src/hello`

<img src="assets/hello-world.png" alt="Hello, freemotion, with the subtitle Videos made with React." width="600">

The project that `npx freemotion init` creates. Its title and subtitle are props, so you can render variations without touching the code:

```bash
npx freemotion render HelloWorld --props '{"title":"Launch day","subtitle":"Version 2 is here."}'
```

### Audio & video · `src/media`

A six-second composition with a video clip and a separately mixed soundtrack. Both assets live in `public/`; `<Video>` renders the clip frame-accurately, and `<Audio>` fades the music in and out by frame.

```bash
npx freemotion render MediaDemo                 # out/MediaDemo.mp4
npx freemotion render MediaDemo --format mov   # out/MediaDemo.mov
```

### 3D · `src/three`

<img src="assets/three-scene.png" alt="A pink torus knot surrounded by a ring of colored cubes, with the caption React Three Fiber, driven by the frame." width="640">

A React Three Fiber scene inside a composition, through [`@free-motion/three`](https://www.npmjs.com/package/@free-motion/three). `<ThreeCanvas>` advances the scene from the composition frame and holds each frame until it is drawn, so the knot, the ring of cubes and the camera move with `spring()` and `interpolate()` just like the DOM. The caption over it is regular HTML.

```bash
npx freemotion render ThreeScene                # out/ThreeScene.mp4
npx freemotion render ThreeScene --gl swangle   # headless machines without a GPU
```

### Output formats

The renderer in freemotion 0.2.3 supports these formats:

| Format | Encodings | Notes |
|---|---|---|
| `.mp4` | H.264 / H.265 video, AAC audio | H.264 by default. |
| `.webm` | VP9 video, Opus audio | Requires ffmpeg built with libvpx; supports transparency when encoded with alpha. |
| `.mov` | ProRes / H.264 video, AAC audio | ProRes HQ by default; ProRes 4444 supports transparency. |
| `.gif` | Animated GIF | Palette-based; use `--scale` or `--every-nth-frame` to reduce file size. |
| `.png` | Still image | Render a frame with `--frame`; no ffmpeg needed. |
| `.svg` | Animated SVG | No ffmpeg needed. |

### Banner · `src/banner`

<img src="assets/banner.gif" alt="The banner building itself: the logo pops, the name springs in letter by letter and a ball traces an ease-in-out curve, leaving copies of itself behind." width="640">

The banner of this README and of freemotion's, as a three-second intro. A ball travels an ease-in-out curve and leaves a copy of itself at evenly spaced frames, while an SVG clip path reveals the dotted curve behind it. Everything settles by the last frame, which is the still image at the top of this page.

```bash
npx freemotion render Banner                          # out/Banner.mp4
npx freemotion render Banner --frame 95 -o banner.png # the README still
npx freemotion render Banner -o banner.svg            # animated SVG, no ffmpeg needed
```

## 🌐 Scroll-driven page · `web/`

<a href="https://freemotion.douglasjunior.work/"><img src="assets/scroll-page.png" alt="A web page with the Showcase video in a sticky frame, halfway through, and a frame counter below it." width="800"></a>

**Live at [freemotion.douglasjunior.work](https://freemotion.douglasjunior.work/)**, published to GitHub Pages by the [`pages` workflow](.github/workflows/pages.yml) on every push to `main`.

freemotion's site: a regular Vite app that presents the library and plays the Showcase composition with freemotion's [`<ScrollPlayer>`](web/main.tsx). The player sticks to the viewport inside a section five screens tall, and the scroll position inside the section picks the frame. Scroll down and the video moves forward; scroll up and it rewinds. When the section ends, the video scrolls away with the page.

```bash
npm run web           # dev server
npm run web:build     # static build in web/dist
```

## 🔧 Scripts

| Script | What it does |
|---|---|
| `npm run studio` | Opens the freemotion studio with every composition |
| `npm run render` | Renders every composition to `out/` |
| `npm run readme-assets` | Regenerates the banner (PNG and GIF) and the showcase GIF in `assets/`, straight from `freemotion render` |
| `npm run web` / `npm run web:build` | Runs or builds the scroll-driven page |
| `npm run ts` / `npm run lint` | Type checks and lints |

## 📄 License

[MIT](LICENSE) © Douglas Nassif Roma Junior
