// Windows Terminal color scheme export (JSON snippet)

GutterExports.wt = function(p, COLORS, MODE) {
  const obj = {
    name:          MODE === 'light' ? 'Gutter Light' : 'Gutter',
    background:    p.bg_dark,
    foreground:    p.fg,
    black:         COLORS.normal[0].hex,
    red:           COLORS.normal[1].hex,
    green:         COLORS.normal[2].hex,
    yellow:        COLORS.normal[3].hex,
    blue:          COLORS.normal[4].hex,
    purple:        COLORS.normal[5].hex,
    cyan:          COLORS.normal[6].hex,
    white:         COLORS.normal[7].hex,
    brightBlack:   COLORS.bright[0].hex,
    brightRed:     COLORS.bright[1].hex,
    brightGreen:   COLORS.bright[2].hex,
    brightYellow:  COLORS.bright[3].hex,
    brightBlue:    COLORS.bright[4].hex,
    brightPurple:  COLORS.bright[5].hex,
    brightCyan:    COLORS.bright[6].hex,
    brightWhite:   COLORS.bright[7].hex,
    cursorColor:         p.yellow,
    selectionBackground: p.sel_bg,
  };
  return "// Windows Terminal — settings.json\n// Add inside the \"schemes\" array:\n\n" +
    JSON.stringify(obj, null, 4);
}
