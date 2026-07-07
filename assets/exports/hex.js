// Hex table export — plain text palette reference

GutterExports.hex = function(COLORS, MODE) {
  const tag = MODE === 'light' ? 'Light' : 'Dark';
  return [
    `GUTTER (${tag}) — Terminal Colorscheme`,
    "Anchor: #859900  (olive yellow-green, hue 64°)",
    "─".repeat(46),
    "",
    "NORMAL (0–7)",
    "┌─────┬────────────┬──────────┐",
    "│ ANSI│ Name       │ Hex      │",
    "├─────┼────────────┼──────────┤",
    ...COLORS.normal.map(c =>
      `│  ${String(c.ansi).padEnd(3)}│ ${c.name.padEnd(11)}│ ${c.hex}  │`
    ),
    "└─────┴────────────┴──────────┘",
    "",
    "BRIGHT (8–15)",
    "┌─────┬────────────┬──────────┐",
    "│ ANSI│ Name       │ Hex      │",
    "├─────┼────────────┼──────────┤",
    ...COLORS.bright.map(c =>
      `│  ${String(c.ansi).padEnd(3)}│ ${c.name.padEnd(11)}│ ${c.hex}  │`
    ),
    "└─────┴────────────┴──────────┘",
    "",
    "BASE TONES",
    "┌────────────┬──────────┐",
    "│ Name       │ Hex      │",
    "├────────────┼──────────┤",
    ...COLORS.base.map(c =>
      `│ ${c.name.padEnd(11)}│ ${c.hex}  │`
    ),
    "└────────────┴──────────┘",
  ].join("\n");
}
