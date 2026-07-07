// iTerm2 color preset export (XML plist)

GutterExports.iterm = function(p, COLORS, MODE, hexToRgb) {
  function dictFor(label, hex) {
    const [r, g, b] = hexToRgb(hex);
    return [
      `\t<key>${label}</key>`,
      `\t<dict>`,
      `\t\t<key>Red Component</key><real>${(r / 255).toFixed(6)}</real>`,
      `\t\t<key>Green Component</key><real>${(g / 255).toFixed(6)}</real>`,
      `\t\t<key>Blue Component</key><real>${(b / 255).toFixed(6)}</real>`,
      `\t\t<key>Alpha Component</key><real>1</real>`,
      `\t\t<key>Color Space</key><string>sRGB</string>`,
      `\t</dict>`,
    ];
  }

  const allAnsi = [...COLORS.normal, ...COLORS.bright];
  return [
    `<!-- GUTTER (${MODE === 'light' ? 'Light' : 'Dark'}) — iTerm2 Color Preset XML -->`,
    "<!-- Import via: iTerm2 → Preferences → Profiles → Colors → Presets → Import -->",
    "",
    "<?xml version=\"1.0\" encoding=\"UTF-8\"?>",
    "<!DOCTYPE plist PUBLIC \"-//Apple//DTD PLIST 1.0//EN\" \"http://www.apple.com/DTDs/PropertyList-1.0.dtd\">",
    "<plist version=\"1.0\">",
    "<dict>",
    ...allAnsi.flatMap((c, i) => dictFor(`Ansi ${i} Color`, c.hex)),
    ...dictFor("Background Color", p.bg_dark),
    ...dictFor("Foreground Color", p.fg),
    ...dictFor("Cursor Color", p.yellow),
    ...dictFor("Selection Color", p.sel_bg),
    "</dict>",
    "</plist>",
  ].join("\n");
}
