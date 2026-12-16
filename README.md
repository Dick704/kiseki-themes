# Kiseki Themes Registry (`nerv-base/kiseki-themes`)

**English** · [简体中文](./README.zh.md)

Community theme index for **[Kiseki Terminal v2](https://github.com/nerv-base/kiseki-terminal)** (RFC-0006).

> **How it works**: Submit **one** minimal YAML file (`data/themes/<id>.yml`) via PR to list your theme. Once merged, every future release/commit you push to your own repository is automatically probed, validated with `kiseki theme validate`, and published to the Gallery index — **no follow-up PRs required**.

## Install Themes

```bash
# Search the community gallery
kiseki gallery search --sort trending

# Install any listed theme by flat short ID
kiseki theme install <id> && kiseki use <id>

# Update all installed gallery themes
kiseki theme update --all
```

Or press `Tab` inside `kiseki` (interactive TUI) to browse and install live.

## Submit Your Theme

1. Scaffold & validate locally:
   ```bash
   kiseki theme init my-theme --with-shader
   kiseki theme validate ./my-theme
   ```
2. Push your theme pack to a public GitHub repository (add `previews/preview.png` if your theme includes a wallpaper or shader so your storefront card looks great!).
3. Open a PR adding **only** `data/themes/<id>.yml` — see [CONTRIBUTING.md](./CONTRIBUTING.md).

## Listed Themes

<!-- BEGIN THEMES -->
- [**Li Hen Yan** (`@dick704/lihenyan`)](https://github.com/dick704/kiseki-theme-lihenyan/tree/HEAD/theme) (dick704/kiseki-theme-lihenyan) — Li Hen Yan — ink-wash terminal theme with a cinematic key visual, cool grey-green chrome, a dai-blue cursor and a restrained live ink-mist shader.
- [`@iris-change/haavk-babel`](https://github.com/Iris-change/haavk-babel/tree/HEAD/haavk-babel) (Iris-change/haavk-babel) — A cyan and magenta holographic tower on an OLED-dark palette, with an animated Luna recon arrow.
- [`@iris-change/haavk-relink-light`](https://github.com/Iris-change/haavk-babel/tree/HEAD/haavk-relink-light) (Iris-change/haavk-babel) — A titanium-white cleanroom palette with cobalt architectural blueprints and a moving Luna recon arrow.
- [**Neva · Into the Deep** (`@iris-change/neva-abyss`)](https://github.com/Iris-change/neva-themes/tree/HEAD/neva-abyss) (Iris-change/neva-themes) — A submarine beam grazes Neva’s face in the deep, with an ice-blue prompt and drifting marine snow.
- [**Neva · Sky Eye** (`@iris-change/neva-tianyan`)](https://github.com/Iris-change/neva-themes/tree/HEAD/neva-tianyan) (Iris-change/neva-themes) — Neva rests in a mountain radio telescope dish. A warm yellow prompt and silver text echo the still wallpaper.
- [**Neva · Sea of Clouds** (`@iris-change/neva`)](https://github.com/Iris-change/neva-themes/tree/HEAD/neva) (Iris-change/neva-themes) — Neva rises above the clouds, with a sunrise-gold prompt and olive-green strings.
- [**Asuka Langley** (`@zzstar101/asuka-langley`)](https://github.com/zzstar101/kiseki-theme-asuka-langley/tree/HEAD/theme) (zzstar101/kiseki-theme-asuka-langley) — Asuka Langley — crimson prism embers, sapphire gaze, 4K bottom-right wallpaper & EVA Mincho typography.
- [**Bocchi Winter** (`@zzstar101/bocchi-winter`)](https://github.com/zzstar101/kiseki-theme-bocchi-winter/tree/HEAD/theme) (zzstar101/kiseki-theme-bocchi-winter) — Hitori Gotoh — cozy winter rose blanket, falling window snow, cyan-gold gaze & universal Coding Agent support.
- [`@zzstar101/eva-unit01`](https://github.com/zzstar101/kiseki-theme-eva-unit01/tree/HEAD/theme) (zzstar101/kiseki-theme-eva-unit01) — EVANGELION TEST TYPE UNIT-01 — violet armour & neon lime HUD blueprint with AT-Field resonance shader.
- [**Frieren Blue-Moon** (`@zzstar101/frieren-bluemoon`)](https://github.com/zzstar101/kiseki-theme-frieren-bluemoon/tree/HEAD/theme) (zzstar101/kiseki-theme-frieren-bluemoon) — Frieren — clear daylight sky, drifting Blue-Moon Weed petals, ruby earring glint & crisp light UI.
- [**Makise Kurisu · Dusk** (`@zzstar101/makise-kurisu`)](https://github.com/zzstar101/kiseki-theme-makise-kurisu/tree/HEAD/theme) (zzstar101/kiseki-theme-makise-kurisu) — Makise Kurisu — Akihabara dusk glow, sunlit auburn hair, slate-blue gaze, 4K bottom-right wallpaper, cross-platform 3-tier live shaders & universal Coding Agent palette.
- [**Rei Ayanami** (`@zzstar101/rei-ayanami`)](https://github.com/zzstar101/kiseki-theme-rei-ayanami/tree/HEAD/theme) (zzstar101/kiseki-theme-rei-ayanami) — Rei Ayanami — porcelain cobalt line-art light theme, 4K AI-upscaled top-right wallpaper, live ink-confetti shaders & EVA Mincho (Universal).
- [**Seiya Noel** (`@zzstar101/seiya-noel`)](https://github.com/zzstar101/kiseki-theme-seiya-noel/tree/HEAD/theme) (zzstar101/kiseki-theme-seiya-noel) — Holy Night Noel — Aurora snowy alpine village, golden star lantern, emerald aurora & 3-tier snowfall shader universal theme.
- [**Yanami Anna** (`@zzstar101/yanami-anna`)](https://github.com/zzstar101/kiseki-theme-yanami-anna/tree/HEAD/theme) (zzstar101/kiseki-theme-yanami-anna) — Yanami Anna — deep cerulean summer, rising soda bubbles & 4K losing-heroine charm (Pi tuned).
<!-- END THEMES -->

## Disclaimer & Takedown

The registry automatically mirrors validated GitHub archives, including wallpapers, to Cloudflare R2. Downloads fall back to the same GitHub commit if the mirror fails. Authors remain responsible for their assets and licenses (`LICENSE` and `CREDITS.md`). Rights holders may request removal of the listing, mirrored archives and thumbnails via the [Takedown Issue Template](.github/ISSUE_TEMPLATE/takedown.yml).
