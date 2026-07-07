# Gutter

**Olive warmth, forest depths.** Gutter is a dark (and light) color scheme with a `#859900` olive-yellow anchor, built for terminals, editors, and prompts.

A static site for browsing the palette, previewing it in a terminal/code mockup, exporting it to your favorite tools, and grabbing matching wallpapers.

## Features

- **Live palette viewer** — ANSI normal/bright colors plus base UI tones, with dark/light mode toggle.
- **Terminal & syntax preview** to see the palette in context before adopting it.
- **One-click exports** for:
  - VS Code (theme JSON)
  - Vim / Neovim
  - Alacritty, iTerm2, Kitty, WezTerm, Windows Terminal
  - lualine, DuckDuckGo (`!bang`) theme, and plain hex list
- **Wallpapers** — a set of matching desktop wallpapers ([wallpapers.html](wallpapers.html)).

## Getting started

This is a plain static site — no build step required.

1. Clone or download the repo.
2. Open [index.html](index.html) directly in a browser, or serve the folder locally:
   ```sh
   npx serve .
   ```
3. Open [wallpapers.html](wallpapers.html) to browse and download wallpapers.

## Project structure

```
index.html           Main palette/theme page
wallpapers.html       Wallpaper gallery
styles.css            Shared styles
script.js             Palette data, UI logic, mode toggle
assets/
  vscode-dark.json     Full VS Code dark theme
  vscode-light.json    Full VS Code light theme
  exports/             Per-tool export generators (registered on window.GutterExports)
  walls/               Wallpaper images
```

## Using the theme

- **VS Code**: use the exported theme JSON from the site, or copy [assets/vscode-dark.json](assets/vscode-dark.json) / [assets/vscode-light.json](assets/vscode-light.json) into a VS Code theme extension's `themes/` folder.
- **Terminals / editors**: use the corresponding export button on the site to generate a ready-to-use config snippet for Alacritty, iTerm2, Kitty, WezTerm, Windows Terminal, Vim/Neovim, or lualine.

## License

Licensed under the [GNU General Public License v3.0](LICENSE).
