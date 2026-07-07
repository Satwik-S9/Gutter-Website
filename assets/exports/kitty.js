// Kitty terminal theme export

GutterExports.kitty = function(p, COLORS, MODE) {
  const variant = MODE === 'light' ? '-light' : '';
  const names = ["black","red","green","yellow","blue","magenta","cyan","white"];
  return [
    `# GUTTER${variant ? ' (light)' : ''} — Kitty terminal theme`,
    `# Place in ~/.config/kitty/gutter${variant}.conf`,
    `# Then add:  include gutter${variant}.conf  to kitty.conf`,
    "",
    `background              ${p.bg_dark}`,
    `foreground              ${p.fg}`,
    `cursor                  ${p.yellow}`,
    `cursor_text_color       ${p.bg_dark}`,
    `selection_background    ${p.sel_bg}`,
    `selection_foreground    ${p.sel_fg}`,
    `url_color               ${p.url}`,
    "",
    "# normal",
    ...COLORS.normal.map((c, i) => `color${String(c.ansi).padEnd(2)} ${c.hex}   # ${names[i]}${c.anchor ? '  ★ anchor' : ''}`),
    "",
    "# bright",
    ...COLORS.bright.map((c, i) => `color${String(c.ansi).padEnd(2)} ${c.hex}   # bright ${names[i]}`),
    "",
    "# Tab bar",
    `active_tab_background   ${p.bg_hi}`,
    `active_tab_foreground   ${p.yellow}`,
    `inactive_tab_background ${p.bg}`,
    `inactive_tab_foreground ${p.comment}`,
  ].join("\n");
}
