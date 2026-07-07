// DuckDuckGo custom theme export (human-readable instructions)

GutterExports.ddg = function(p, MODE) {
  const tag = MODE === 'light' ? 'Light' : 'Dark';
  const rows = [
    ["Header Color",               p.bg_alt,  "bg_alt — header bar"],
    ["Background Color",           p.bg_dark, "bg_dark — page background"],
    ["Result Title Color",         p.yellow,  "★ anchor — unvisited link"],
    ["Result Visited Title Color", p.comment, "comment — muted/faded"],
    ["Result Description Color",   p.fg,      "fg — snippet text"],
    ["Result URL Color",           p.url,     "link path"],
    ["Result Highlight Color",     p.bg_hi,   "bg_hi — hover background"],
  ];
  const w1 = Math.max(...rows.map(r => r[0].length));
  return [
    `GUTTER (${tag}) — DuckDuckGo Custom Theme`,
    "",
    "Go to: duckduckgo.com/settings → Appearance → Theme → Custom",
    "Then paste each hex value into its matching field below.",
    "─".repeat(60),
    "",
    ...rows.map(r => `${r[0].padEnd(w1 + 2)}${r[1].padEnd(11)}# ${r[2]}`),
    "",
    "─".repeat(60),
    "Optional toggles (not colors, set to taste):",
    "  Result Title Underline   →  Off",
    "  Result Full URLs         →  On",
    "",
    "Note: DuckDuckGo occasionally renames these fields slightly.",
    "If a label doesn't match exactly, match by its description",
    "above (e.g. 'header bar', 'hover background') instead.",
  ].join("\n");
}
