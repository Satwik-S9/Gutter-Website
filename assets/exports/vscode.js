// VS Code theme JSON strings
// Dark variant: assets/vscode-dark.json  (also usable as a standalone theme file)
// Light variant: assets/vscode-light.json

const DARK = `{
  "name": "Gutter Dark",
  "type": "dark",
  "semanticHighlighting": true,
  "colors": {
    "focusBorder": "#85990066",
    "foreground": "#d8d0aa",
    "disabledForeground": "#565640",
    "descriptionForeground": "#7c7a50",
    "errorForeground": "#e86050",
    "icon.foreground": "#b0a880",
    "widget.shadow": "#00000066",
    "selection.background": "#85990044",
    "sash.hoverBorder": "#859900",
    "window.activeBorder": "#242914",
    "window.inactiveBorder": "#242914",
    "textLink.foreground": "#33bbaa",
    "textLink.activeForeground": "#99cc22",
    "textCodeBlock.background": "#14160b",
    "textBlockQuote.background": "#14160b",
    "textBlockQuote.border": "#859900",
    "textPreformat.foreground": "#c8a820",
    "textSeparator.foreground": "#30381c",
    "editor.background": "#1c2010",
    "editor.foreground": "#d8d0aa",
    "editorLineNumber.foreground": "#565640",
    "editorLineNumber.activeForeground": "#859900",
    "editorCursor.foreground": "#859900",
    "editorCursor.background": "#14160b",
    "editor.selectionBackground": "#85990033",
    "editor.inactiveSelectionBackground": "#8599001f",
    "editor.selectionHighlightBackground": "#99cc2222",
    "editor.selectionHighlightBorder": "#00000000",
    "editor.wordHighlightBackground": "#5a8fd422",
    "editor.wordHighlightStrongBackground": "#99cc2226",
    "editor.findMatchBackground": "#c8a82055",
    "editor.findMatchHighlightBackground": "#c8a82033",
    "editor.findRangeHighlightBackground": "#85990011",
    "editor.hoverHighlightBackground": "#5a8fd422",
    "editor.lineHighlightBackground": "#242914",
    "editor.lineHighlightBorder": "#00000000",
    "editor.rangeHighlightBackground": "#85990011",
    "editorLink.activeForeground": "#33bbaa",
    "editorWhitespace.foreground": "#30381c",
    "editorIndentGuide.background1": "#30381c",
    "editorIndentGuide.activeBackground1": "#565640",
    "editorRuler.foreground": "#30381c",
    "editorCodeLens.foreground": "#7c7a50",
    "editorBracketMatch.background": "#99cc2222",
    "editorBracketMatch.border": "#99cc22",
    "editorBracketHighlight.foreground1": "#859900",
    "editorBracketHighlight.foreground2": "#5a8fd4",
    "editorBracketHighlight.foreground3": "#c080dd",
    "editorBracketHighlight.foreground4": "#99cc22",
    "editorBracketHighlight.foreground5": "#33bbaa",
    "editorBracketHighlight.foreground6": "#e86050",
    "editorBracketHighlight.unexpectedBracket.foreground": "#e86050",
    "editorGutter.background": "#1c2010",
    "editorGutter.modifiedBackground": "#c8a820",
    "editorGutter.addedBackground": "#99cc22",
    "editorGutter.deletedBackground": "#e86050",
    "editorGutter.commentRangeForeground": "#565640",
    "editorError.foreground": "#e86050",
    "editorWarning.foreground": "#c8a820",
    "editorInfo.foreground": "#5a8fd4",
    "editorHint.foreground": "#33bbaa",
    "problemsErrorIcon.foreground": "#e86050",
    "problemsWarningIcon.foreground": "#c8a820",
    "problemsInfoIcon.foreground": "#5a8fd4",
    "editorLightBulb.foreground": "#c8a820",
    "editorLightBulbAutoFix.foreground": "#99cc22",
    "editorOverviewRuler.border": "#00000000",
    "editorOverviewRuler.findMatchForeground": "#c8a82099",
    "editorOverviewRuler.errorForeground": "#e86050",
    "editorOverviewRuler.warningForeground": "#c8a820",
    "editorOverviewRuler.infoForeground": "#5a8fd4",
    "editorOverviewRuler.addedForeground": "#6aaa00",
    "editorOverviewRuler.modifiedForeground": "#c8a820",
    "editorOverviewRuler.deletedForeground": "#c94535",
    "editorOverviewRuler.bracketMatchForeground": "#99cc22",
    "editorInlayHint.foreground": "#7c7a50",
    "editorInlayHint.background": "#242914",
    "editorInlayHint.typeForeground": "#565640",
    "editorInlayHint.parameterForeground": "#565640",
    "editorGhostText.foreground": "#7c7a50",
    "editorWidget.background": "#14160b",
    "editorWidget.foreground": "#d8d0aa",
    "editorWidget.border": "#30381c",
    "editorSuggestWidget.background": "#14160b",
    "editorSuggestWidget.border": "#30381c",
    "editorSuggestWidget.foreground": "#d8d0aa",
    "editorSuggestWidget.highlightForeground": "#859900",
    "editorSuggestWidget.focusHighlightForeground": "#c8a820",
    "editorSuggestWidget.selectedBackground": "#30381c",
    "editorSuggestWidget.selectedForeground": "#859900",
    "editorHoverWidget.background": "#14160b",
    "editorHoverWidget.foreground": "#d8d0aa",
    "editorHoverWidget.border": "#30381c",
    "peekView.border": "#859900",
    "peekViewEditor.background": "#14160b",
    "peekViewEditor.matchHighlightBackground": "#c8a82044",
    "peekViewResult.background": "#14160b",
    "peekViewResult.selectionBackground": "#30381c",
    "peekViewResult.matchHighlightBackground": "#c8a82044",
    "peekViewResult.fileForeground": "#d8d0aa",
    "peekViewResult.lineForeground": "#7c7a50",
    "peekViewTitle.background": "#14160b",
    "peekViewTitleLabel.foreground": "#d8d0aa",
    "peekViewTitleDescription.foreground": "#7c7a50",
    "editorGroup.border": "#242914",
    "editorGroupHeader.tabsBackground": "#14160b",
    "editorGroupHeader.tabsBorder": "#242914",
    "editorGroupHeader.noTabsBackground": "#14160b",
    "editorGroup.dropBackground": "#85990022",
    "tab.activeBackground": "#1c2010",
    "tab.inactiveBackground": "#14160b",
    "tab.activeForeground": "#d8d0aa",
    "tab.inactiveForeground": "#7c7a50",
    "tab.border": "#14160b",
    "tab.activeBorder": "#00000000",
    "tab.activeBorderTop": "#859900",
    "tab.hoverBackground": "#242914",
    "tab.unfocusedActiveForeground": "#b0a880",
    "tab.activeModifiedBorder": "#c8a820",
    "tab.inactiveModifiedBorder": "#565640",
    "tab.lastPinnedBorder": "#30381c",
    "titleBar.activeBackground": "#14160b",
    "titleBar.activeForeground": "#b0a880",
    "titleBar.inactiveBackground": "#14160b",
    "titleBar.inactiveForeground": "#7c7a50",
    "titleBar.border": "#242914",
    "activityBar.background": "#14160b",
    "activityBar.foreground": "#859900",
    "activityBar.inactiveForeground": "#565640",
    "activityBar.border": "#242914",
    "activityBar.activeBorder": "#859900",
    "activityBar.activeBackground": "#85990011",
    "activityBarBadge.background": "#859900",
    "activityBarBadge.foreground": "#14160b",
    "sideBar.background": "#14160b",
    "sideBar.foreground": "#b0a880",
    "sideBar.border": "#242914",
    "sideBarTitle.foreground": "#7c7a50",
    "sideBarSectionHeader.background": "#14160b",
    "sideBarSectionHeader.foreground": "#b0a880",
    "sideBarSectionHeader.border": "#242914",
    "list.activeSelectionBackground": "#30381c",
    "list.activeSelectionForeground": "#859900",
    "list.inactiveSelectionBackground": "#242914",
    "list.inactiveSelectionForeground": "#d8d0aa",
    "list.hoverBackground": "#242914",
    "list.hoverForeground": "#d8d0aa",
    "list.focusBackground": "#30381c",
    "list.focusForeground": "#d8d0aa",
    "list.highlightForeground": "#859900",
    "list.errorForeground": "#e86050",
    "list.warningForeground": "#c8a820",
    "list.dropBackground": "#85990022",
    "listFilterWidget.background": "#14160b",
    "listFilterWidget.outline": "#859900",
    "listFilterWidget.noMatchesOutline": "#e86050",
    "tree.indentGuidesStroke": "#30381c",
    "statusBar.background": "#14160b",
    "statusBar.foreground": "#b0a880",
    "statusBar.border": "#242914",
    "statusBar.debuggingBackground": "#e86050",
    "statusBar.debuggingForeground": "#14160b",
    "statusBar.noFolderBackground": "#14160b",
    "statusBar.noFolderForeground": "#b0a880",
    "statusBarItem.remoteBackground": "#859900",
    "statusBarItem.remoteForeground": "#14160b",
    "statusBarItem.hoverBackground": "#d8d0aa14",
    "statusBarItem.prominentBackground": "#30381c",
    "statusBarItem.prominentForeground": "#859900",
    "statusBarItem.errorBackground": "#c94535",
    "statusBarItem.errorForeground": "#f0ead8",
    "statusBarItem.warningBackground": "#c8a820",
    "statusBarItem.warningForeground": "#14160b",
    "button.background": "#859900",
    "button.foreground": "#14160b",
    "button.hoverBackground": "#99cc22",
    "button.secondaryBackground": "#30381c",
    "button.secondaryForeground": "#d8d0aa",
    "button.secondaryHoverBackground": "#242914",
    "input.background": "#14160b",
    "input.foreground": "#d8d0aa",
    "input.border": "#30381c",
    "input.placeholderForeground": "#565640",
    "inputOption.activeBorder": "#859900",
    "inputOption.activeBackground": "#85990022",
    "inputOption.activeForeground": "#859900",
    "inputValidation.errorBackground": "#14160b",
    "inputValidation.errorBorder": "#e86050",
    "inputValidation.warningBackground": "#14160b",
    "inputValidation.warningBorder": "#c8a820",
    "inputValidation.infoBackground": "#14160b",
    "inputValidation.infoBorder": "#5a8fd4",
    "dropdown.background": "#14160b",
    "dropdown.foreground": "#d8d0aa",
    "dropdown.border": "#30381c",
    "dropdown.listBackground": "#14160b",
    "checkbox.background": "#14160b",
    "checkbox.foreground": "#d8d0aa",
    "checkbox.border": "#30381c",
    "badge.background": "#859900",
    "badge.foreground": "#14160b",
    "progressBar.background": "#859900",
    "scrollbar.shadow": "#00000066",
    "scrollbarSlider.background": "#d8d0aa22",
    "scrollbarSlider.hoverBackground": "#d8d0aa33",
    "scrollbarSlider.activeBackground": "#d8d0aa44",
    "minimap.background": "#1c2010",
    "minimap.selectionHighlight": "#85990044",
    "minimap.errorHighlight": "#e86050",
    "minimap.warningHighlight": "#c8a820",
    "minimap.findMatchHighlight": "#c8a820",
    "minimapSlider.background": "#d8d0aa18",
    "minimapSlider.hoverBackground": "#d8d0aa28",
    "minimapSlider.activeBackground": "#d8d0aa38",
    "minimapGutter.addedBackground": "#6aaa00",
    "minimapGutter.modifiedBackground": "#c8a820",
    "minimapGutter.deletedBackground": "#c94535",
    "panel.background": "#14160b",
    "panel.border": "#242914",
    "panelTitle.activeForeground": "#859900",
    "panelTitle.inactiveForeground": "#7c7a50",
    "panelTitle.activeBorder": "#859900",
    "panelInput.border": "#30381c",
    "panelSectionHeader.background": "#14160b",
    "terminal.background": "#14160b",
    "terminal.foreground": "#d8d0aa",
    "terminal.selectionBackground": "#85990033",
    "terminalCursor.foreground": "#859900",
    "terminalCursor.background": "#14160b",
    "terminal.border": "#242914",
    "terminal.tab.activeBorder": "#859900",
    "terminal.ansiBlack": "#1c2010",
    "terminal.ansiRed": "#c94535",
    "terminal.ansiGreen": "#6aaa00",
    "terminal.ansiYellow": "#859900",
    "terminal.ansiBlue": "#3d6db5",
    "terminal.ansiMagenta": "#8855b5",
    "terminal.ansiCyan": "#1f9977",
    "terminal.ansiWhite": "#c4bc94",
    "terminal.ansiBrightBlack": "#565640",
    "terminal.ansiBrightRed": "#e86050",
    "terminal.ansiBrightGreen": "#99cc22",
    "terminal.ansiBrightYellow": "#c8a820",
    "terminal.ansiBrightBlue": "#5a8fd4",
    "terminal.ansiBrightMagenta": "#c080dd",
    "terminal.ansiBrightCyan": "#33bbaa",
    "terminal.ansiBrightWhite": "#f0ead8",
    "gitDecoration.modifiedResourceForeground": "#c8a820",
    "gitDecoration.deletedResourceForeground": "#e86050",
    "gitDecoration.untrackedResourceForeground": "#99cc22",
    "gitDecoration.ignoredResourceForeground": "#565640",
    "gitDecoration.conflictingResourceForeground": "#c080dd",
    "gitDecoration.addedResourceForeground": "#6aaa00",
    "gitDecoration.stageModifiedResourceForeground": "#c8a820",
    "gitDecoration.stageDeletedResourceForeground": "#e86050",
    "gitDecoration.submoduleResourceForeground": "#33bbaa",
    "diffEditor.insertedTextBackground": "#99cc221f",
    "diffEditor.removedTextBackground": "#e860501f",
    "diffEditor.insertedLineBackground": "#99cc2215",
    "diffEditor.removedLineBackground": "#e8605015",
    "diffEditor.border": "#242914",
    "diffEditor.diagonalFill": "#30381c",
    "notifications.background": "#14160b",
    "notifications.foreground": "#d8d0aa",
    "notifications.border": "#30381c",
    "notificationCenterHeader.background": "#14160b",
    "notificationCenterHeader.foreground": "#b0a880",
    "notificationsErrorIcon.foreground": "#e86050",
    "notificationsWarningIcon.foreground": "#c8a820",
    "notificationsInfoIcon.foreground": "#5a8fd4",
    "notificationLink.foreground": "#33bbaa",
    "extensionButton.prominentBackground": "#859900",
    "extensionButton.prominentForeground": "#14160b",
    "extensionButton.prominentHoverBackground": "#99cc22",
    "extensionBadge.remoteBackground": "#859900",
    "extensionBadge.remoteForeground": "#14160b",
    "extensionIcon.starForeground": "#c8a820",
    "extensionIcon.verifiedForeground": "#99cc22",
    "breadcrumb.foreground": "#7c7a50",
    "breadcrumb.focusForeground": "#d8d0aa",
    "breadcrumb.activeSelectionForeground": "#859900",
    "breadcrumb.background": "#1c2010",
    "breadcrumbPicker.background": "#14160b",
    "menu.background": "#14160b",
    "menu.foreground": "#d8d0aa",
    "menu.selectionBackground": "#30381c",
    "menu.selectionForeground": "#859900",
    "menu.separatorBackground": "#30381c",
    "menu.border": "#30381c",
    "menubar.selectionBackground": "#30381c",
    "menubar.selectionForeground": "#d8d0aa",
    "keybindingLabel.background": "#30381c",
    "keybindingLabel.foreground": "#d8d0aa",
    "keybindingLabel.border": "#30381c",
    "keybindingLabel.bottomBorder": "#242914",
    "welcomePage.tileBackground": "#14160b",
    "welcomePage.tileHoverBackground": "#242914",
    "welcomePage.progress.foreground": "#859900",
    "walkThrough.embeddedEditorBackground": "#14160b",
    "debugToolBar.background": "#14160b",
    "debugIcon.breakpointForeground": "#e86050",
    "debugConsole.infoForeground": "#5a8fd4",
    "debugConsole.errorForeground": "#e86050",
    "debugConsole.warningForeground": "#c8a820",
    "debugConsole.sourceForeground": "#7c7a50",
    "charts.foreground": "#d8d0aa",
    "charts.red": "#e86050",
    "charts.green": "#99cc22",
    "charts.yellow": "#c8a820",
    "charts.blue": "#5a8fd4",
    "charts.purple": "#c080dd",
    "charts.orange": "#e86050"
  },
  "semanticTokenColors": {
    "class": {
      "foreground": "#e86050"
    },
    "interface": {
      "foreground": "#e86050"
    },
    "enum": {
      "foreground": "#e86050"
    },
    "struct": {
      "foreground": "#e86050"
    },
    "enumMember": {
      "foreground": "#c080dd"
    },
    "typeParameter": {
      "foreground": "#e86050",
      "fontStyle": "italic"
    },
    "type": {
      "foreground": "#e86050"
    },
    "function": {
      "foreground": "#99cc22"
    },
    "method": {
      "foreground": "#99cc22"
    },
    "macro": {
      "foreground": "#33bbaa"
    },
    "variable": {
      "foreground": "#d8d0aa"
    },
    "variable.readonly": {
      "foreground": "#c080dd"
    },
    "variable.readonly.defaultLibrary": {
      "foreground": "#c080dd"
    },
    "parameter": {
      "foreground": "#b0a880",
      "fontStyle": "italic"
    },
    "property": {
      "foreground": "#d8d0aa"
    },
    "property.readonly": {
      "foreground": "#c080dd"
    },
    "namespace": {
      "foreground": "#d8d0aa"
    },
    "keyword": {
      "foreground": "#859900"
    },
    "string": {
      "foreground": "#c8a820"
    },
    "number": {
      "foreground": "#c080dd"
    },
    "regexp": {
      "foreground": "#33bbaa"
    },
    "operator": {
      "foreground": "#d8d0aa"
    },
    "decorator": {
      "foreground": "#33bbaa"
    },
    "*.declaration": {
      "foreground": null
    },
    "*.deprecated": {
      "foreground": null,
      "fontStyle": "strikethrough"
    }
  },
  "tokenColors": [
    {
      "scope": [
        "comment",
        "punctuation.definition.comment"
      ],
      "settings": {
        "foreground": "#7c7a50",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "string",
        "string.quoted",
        "string.template"
      ],
      "settings": {
        "foreground": "#c8a820"
      }
    },
    {
      "scope": [
        "punctuation.definition.string"
      ],
      "settings": {
        "foreground": "#c8a820"
      }
    },
    {
      "scope": [
        "constant.character.escape",
        "constant.other.placeholder"
      ],
      "settings": {
        "foreground": "#e86050"
      }
    },
    {
      "scope": [
        "string.regexp"
      ],
      "settings": {
        "foreground": "#33bbaa"
      }
    },
    {
      "scope": [
        "constant.numeric"
      ],
      "settings": {
        "foreground": "#c080dd"
      }
    },
    {
      "scope": [
        "constant.language",
        "constant.language.boolean",
        "constant.language.null"
      ],
      "settings": {
        "foreground": "#c080dd",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "constant.other",
        "variable.other.constant",
        "support.constant"
      ],
      "settings": {
        "foreground": "#c080dd"
      }
    },
    {
      "scope": [
        "keyword",
        "keyword.control",
        "keyword.other"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "storage",
        "storage.type",
        "storage.modifier"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "keyword.operator"
      ],
      "settings": {
        "foreground": "#d8d0aa"
      }
    },
    {
      "scope": [
        "keyword.operator.new",
        "keyword.control.new"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "entity.name.function",
        "support.function",
        "meta.function-call",
        "variable.function",
        "entity.name.method"
      ],
      "settings": {
        "foreground": "#99cc22"
      }
    },
    {
      "scope": [
        "variable.parameter"
      ],
      "settings": {
        "foreground": "#b0a880",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "entity.name.type",
        "entity.name.class",
        "support.class",
        "entity.name.type.class"
      ],
      "settings": {
        "foreground": "#e86050"
      }
    },
    {
      "scope": [
        "entity.name.type.interface",
        "entity.name.type.struct",
        "entity.name.type.enum"
      ],
      "settings": {
        "foreground": "#e86050"
      }
    },
    {
      "scope": [
        "entity.other.inherited-class"
      ],
      "settings": {
        "foreground": "#e86050",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "support.type.primitive",
        "storage.type.built-in",
        "support.type.builtin"
      ],
      "settings": {
        "foreground": "#5a8fd4",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "variable",
        "variable.other",
        "meta.definition.variable",
        "variable.other.readwrite"
      ],
      "settings": {
        "foreground": "#d8d0aa"
      }
    },
    {
      "scope": [
        "variable.language",
        "variable.language.this",
        "keyword.other.this"
      ],
      "settings": {
        "foreground": "#859900",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "entity.name.tag"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "entity.other.attribute-name"
      ],
      "settings": {
        "foreground": "#99cc22",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "punctuation.definition.tag",
        "meta.tag"
      ],
      "settings": {
        "foreground": "#7c7a50"
      }
    },
    {
      "scope": [
        "support.type.property-name",
        "support.type.property-name.json"
      ],
      "settings": {
        "foreground": "#5a8fd4"
      }
    },
    {
      "scope": [
        "variable.other.property",
        "meta.object-literal.key"
      ],
      "settings": {
        "foreground": "#d8d0aa"
      }
    },
    {
      "scope": [
        "support.type.property-name.css",
        "entity.other.attribute-name.css"
      ],
      "settings": {
        "foreground": "#33bbaa"
      }
    },
    {
      "scope": [
        "support.constant.property-value",
        "constant.numeric.css",
        "keyword.other.unit.css"
      ],
      "settings": {
        "foreground": "#c8a820"
      }
    },
    {
      "scope": [
        "entity.name.tag.css",
        "entity.name.tag.reference.scss"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "keyword.operator.logical",
        "keyword.operator.arithmetic",
        "keyword.operator.comparison"
      ],
      "settings": {
        "foreground": "#d8d0aa"
      }
    },
    {
      "scope": [
        "punctuation",
        "meta.brace",
        "punctuation.section"
      ],
      "settings": {
        "foreground": "#b0a880"
      }
    },
    {
      "scope": [
        "punctuation.separator",
        "punctuation.terminator",
        "punctuation.definition.parameters"
      ],
      "settings": {
        "foreground": "#7c7a50"
      }
    },
    {
      "scope": [
        "entity.name.function.decorator",
        "meta.decorator",
        "punctuation.decorator",
        "meta.decorator variable.other"
      ],
      "settings": {
        "foreground": "#33bbaa"
      }
    },
    {
      "scope": [
        "keyword.control.directive",
        "meta.preprocessor",
        "entity.name.function.preprocessor"
      ],
      "settings": {
        "foreground": "#33bbaa"
      }
    },
    {
      "scope": [
        "entity.name.namespace",
        "entity.name.module",
        "entity.name.type.namespace"
      ],
      "settings": {
        "foreground": "#d8d0aa"
      }
    },
    {
      "scope": [
        "entity.name.label"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "support.variable",
        "support.variable.property"
      ],
      "settings": {
        "foreground": "#33bbaa"
      }
    },
    {
      "scope": [
        "invalid",
        "invalid.illegal"
      ],
      "settings": {
        "foreground": "#e86050"
      }
    },
    {
      "scope": [
        "invalid.deprecated"
      ],
      "settings": {
        "foreground": "#565640",
        "fontStyle": "strikethrough"
      }
    },
    {
      "scope": [
        "markup.heading",
        "markup.heading entity.name",
        "entity.name.section"
      ],
      "settings": {
        "foreground": "#859900",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "markup.bold"
      ],
      "settings": {
        "foreground": "#d8d0aa",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "markup.italic"
      ],
      "settings": {
        "foreground": "#d8d0aa",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "markup.inline.raw",
        "markup.raw",
        "markup.fenced_code"
      ],
      "settings": {
        "foreground": "#c8a820"
      }
    },
    {
      "scope": [
        "markup.underline.link",
        "string.other.link",
        "markup.link"
      ],
      "settings": {
        "foreground": "#5a8fd4",
        "fontStyle": "underline"
      }
    },
    {
      "scope": [
        "markup.list",
        "punctuation.definition.list.begin"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "markup.quote"
      ],
      "settings": {
        "foreground": "#7c7a50",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "markup.inserted"
      ],
      "settings": {
        "foreground": "#99cc22"
      }
    },
    {
      "scope": [
        "markup.deleted"
      ],
      "settings": {
        "foreground": "#e86050"
      }
    },
    {
      "scope": [
        "markup.changed"
      ],
      "settings": {
        "foreground": "#c8a820"
      }
    },
    {
      "scope": [
        "meta.separator",
        "meta.diff.range"
      ],
      "settings": {
        "foreground": "#7c7a50"
      }
    },
    {
      "scope": [
        "meta.diff.header"
      ],
      "settings": {
        "foreground": "#5a8fd4"
      }
    },
    {
      "scope": [
        "punctuation.definition.inserted"
      ],
      "settings": {
        "foreground": "#99cc22"
      }
    },
    {
      "scope": [
        "punctuation.definition.deleted"
      ],
      "settings": {
        "foreground": "#e86050"
      }
    },
    {
      "scope": [
        "support.type.property-name.yaml",
        "entity.name.tag.yaml"
      ],
      "settings": {
        "foreground": "#859900"
      }
    }
  ]
}`;
const LIGHT = `{
  "name": "Gutter Light",
  "type": "light",
  "semanticHighlighting": true,
  "colors": {
    "focusBorder": "#85990066",
    "foreground": "#33331f",
    "disabledForeground": "#6b6850",
    "descriptionForeground": "#8f8a5e",
    "errorForeground": "#c2421a",
    "icon.foreground": "#5a583e",
    "widget.shadow": "#4a421f22",
    "selection.background": "#85990044",
    "sash.hoverBorder": "#859900",
    "window.activeBorder": "#e8dfc0",
    "window.inactiveBorder": "#e8dfc0",
    "textLink.foreground": "#1a9478",
    "textLink.activeForeground": "#5b7322",
    "textCodeBlock.background": "#faf6e8",
    "textBlockQuote.background": "#faf6e8",
    "textBlockQuote.border": "#859900",
    "textPreformat.foreground": "#9c7008",
    "textSeparator.foreground": "#dccf9f",
    "editor.background": "#f1ead2",
    "editor.foreground": "#33331f",
    "editorLineNumber.foreground": "#6b6850",
    "editorLineNumber.activeForeground": "#859900",
    "editorCursor.foreground": "#859900",
    "editorCursor.background": "#faf6e8",
    "editor.selectionBackground": "#85990033",
    "editor.inactiveSelectionBackground": "#8599001f",
    "editor.selectionHighlightBackground": "#5b732222",
    "editor.selectionHighlightBorder": "#00000000",
    "editor.wordHighlightBackground": "#3463b022",
    "editor.wordHighlightStrongBackground": "#5b732226",
    "editor.findMatchBackground": "#9c700855",
    "editor.findMatchHighlightBackground": "#9c700833",
    "editor.findRangeHighlightBackground": "#85990011",
    "editor.hoverHighlightBackground": "#3463b022",
    "editor.lineHighlightBackground": "#e8dfc0",
    "editor.lineHighlightBorder": "#00000000",
    "editor.rangeHighlightBackground": "#85990011",
    "editorLink.activeForeground": "#1a9478",
    "editorWhitespace.foreground": "#dccf9f",
    "editorIndentGuide.background1": "#dccf9f",
    "editorIndentGuide.activeBackground1": "#6b6850",
    "editorRuler.foreground": "#dccf9f",
    "editorCodeLens.foreground": "#8f8a5e",
    "editorBracketMatch.background": "#5b732222",
    "editorBracketMatch.border": "#5b7322",
    "editorBracketHighlight.foreground1": "#859900",
    "editorBracketHighlight.foreground2": "#3463b0",
    "editorBracketHighlight.foreground3": "#8a48b8",
    "editorBracketHighlight.foreground4": "#5b7322",
    "editorBracketHighlight.foreground5": "#1a9478",
    "editorBracketHighlight.foreground6": "#c2421a",
    "editorBracketHighlight.unexpectedBracket.foreground": "#c2421a",
    "editorGutter.background": "#f1ead2",
    "editorGutter.modifiedBackground": "#9c7008",
    "editorGutter.addedBackground": "#5b7322",
    "editorGutter.deletedBackground": "#c2421a",
    "editorGutter.commentRangeForeground": "#6b6850",
    "editorError.foreground": "#c2421a",
    "editorWarning.foreground": "#9c7008",
    "editorInfo.foreground": "#3463b0",
    "editorHint.foreground": "#1a9478",
    "problemsErrorIcon.foreground": "#c2421a",
    "problemsWarningIcon.foreground": "#9c7008",
    "problemsInfoIcon.foreground": "#3463b0",
    "editorLightBulb.foreground": "#9c7008",
    "editorLightBulbAutoFix.foreground": "#5b7322",
    "editorOverviewRuler.border": "#00000000",
    "editorOverviewRuler.findMatchForeground": "#9c700899",
    "editorOverviewRuler.errorForeground": "#c2421a",
    "editorOverviewRuler.warningForeground": "#9c7008",
    "editorOverviewRuler.infoForeground": "#3463b0",
    "editorOverviewRuler.addedForeground": "#506414",
    "editorOverviewRuler.modifiedForeground": "#9c7008",
    "editorOverviewRuler.deletedForeground": "#b53a22",
    "editorOverviewRuler.bracketMatchForeground": "#5b7322",
    "editorInlayHint.foreground": "#8f8a5e",
    "editorInlayHint.background": "#e8dfc0",
    "editorInlayHint.typeForeground": "#6b6850",
    "editorInlayHint.parameterForeground": "#6b6850",
    "editorGhostText.foreground": "#8f8a5e",
    "editorWidget.background": "#faf6e8",
    "editorWidget.foreground": "#33331f",
    "editorWidget.border": "#dccf9f",
    "editorSuggestWidget.background": "#faf6e8",
    "editorSuggestWidget.border": "#dccf9f",
    "editorSuggestWidget.foreground": "#33331f",
    "editorSuggestWidget.highlightForeground": "#859900",
    "editorSuggestWidget.focusHighlightForeground": "#9c7008",
    "editorSuggestWidget.selectedBackground": "#dccf9f",
    "editorSuggestWidget.selectedForeground": "#859900",
    "editorHoverWidget.background": "#faf6e8",
    "editorHoverWidget.foreground": "#33331f",
    "editorHoverWidget.border": "#dccf9f",
    "peekView.border": "#859900",
    "peekViewEditor.background": "#faf6e8",
    "peekViewEditor.matchHighlightBackground": "#9c700844",
    "peekViewResult.background": "#faf6e8",
    "peekViewResult.selectionBackground": "#dccf9f",
    "peekViewResult.matchHighlightBackground": "#9c700844",
    "peekViewResult.fileForeground": "#33331f",
    "peekViewResult.lineForeground": "#8f8a5e",
    "peekViewTitle.background": "#faf6e8",
    "peekViewTitleLabel.foreground": "#33331f",
    "peekViewTitleDescription.foreground": "#8f8a5e",
    "editorGroup.border": "#e8dfc0",
    "editorGroupHeader.tabsBackground": "#faf6e8",
    "editorGroupHeader.tabsBorder": "#e8dfc0",
    "editorGroupHeader.noTabsBackground": "#faf6e8",
    "editorGroup.dropBackground": "#85990022",
    "tab.activeBackground": "#f1ead2",
    "tab.inactiveBackground": "#faf6e8",
    "tab.activeForeground": "#33331f",
    "tab.inactiveForeground": "#8f8a5e",
    "tab.border": "#faf6e8",
    "tab.activeBorder": "#00000000",
    "tab.activeBorderTop": "#859900",
    "tab.hoverBackground": "#e8dfc0",
    "tab.unfocusedActiveForeground": "#5a583e",
    "tab.activeModifiedBorder": "#9c7008",
    "tab.inactiveModifiedBorder": "#6b6850",
    "tab.lastPinnedBorder": "#dccf9f",
    "titleBar.activeBackground": "#faf6e8",
    "titleBar.activeForeground": "#5a583e",
    "titleBar.inactiveBackground": "#faf6e8",
    "titleBar.inactiveForeground": "#8f8a5e",
    "titleBar.border": "#e8dfc0",
    "activityBar.background": "#faf6e8",
    "activityBar.foreground": "#859900",
    "activityBar.inactiveForeground": "#6b6850",
    "activityBar.border": "#e8dfc0",
    "activityBar.activeBorder": "#859900",
    "activityBar.activeBackground": "#85990011",
    "activityBarBadge.background": "#859900",
    "activityBarBadge.foreground": "#faf6e8",
    "sideBar.background": "#faf6e8",
    "sideBar.foreground": "#5a583e",
    "sideBar.border": "#e8dfc0",
    "sideBarTitle.foreground": "#8f8a5e",
    "sideBarSectionHeader.background": "#faf6e8",
    "sideBarSectionHeader.foreground": "#5a583e",
    "sideBarSectionHeader.border": "#e8dfc0",
    "list.activeSelectionBackground": "#dccf9f",
    "list.activeSelectionForeground": "#859900",
    "list.inactiveSelectionBackground": "#e8dfc0",
    "list.inactiveSelectionForeground": "#33331f",
    "list.hoverBackground": "#e8dfc0",
    "list.hoverForeground": "#33331f",
    "list.focusBackground": "#dccf9f",
    "list.focusForeground": "#33331f",
    "list.highlightForeground": "#859900",
    "list.errorForeground": "#c2421a",
    "list.warningForeground": "#9c7008",
    "list.dropBackground": "#85990022",
    "listFilterWidget.background": "#faf6e8",
    "listFilterWidget.outline": "#859900",
    "listFilterWidget.noMatchesOutline": "#c2421a",
    "tree.indentGuidesStroke": "#dccf9f",
    "statusBar.background": "#faf6e8",
    "statusBar.foreground": "#5a583e",
    "statusBar.border": "#e8dfc0",
    "statusBar.debuggingBackground": "#c2421a",
    "statusBar.debuggingForeground": "#faf6e8",
    "statusBar.noFolderBackground": "#faf6e8",
    "statusBar.noFolderForeground": "#5a583e",
    "statusBarItem.remoteBackground": "#859900",
    "statusBarItem.remoteForeground": "#faf6e8",
    "statusBarItem.hoverBackground": "#33331f14",
    "statusBarItem.prominentBackground": "#dccf9f",
    "statusBarItem.prominentForeground": "#859900",
    "statusBarItem.errorBackground": "#b53a22",
    "statusBarItem.errorForeground": "#fbf8ee",
    "statusBarItem.warningBackground": "#9c7008",
    "statusBarItem.warningForeground": "#faf6e8",
    "button.background": "#859900",
    "button.foreground": "#faf6e8",
    "button.hoverBackground": "#5b7322",
    "button.secondaryBackground": "#dccf9f",
    "button.secondaryForeground": "#33331f",
    "button.secondaryHoverBackground": "#e8dfc0",
    "input.background": "#faf6e8",
    "input.foreground": "#33331f",
    "input.border": "#dccf9f",
    "input.placeholderForeground": "#6b6850",
    "inputOption.activeBorder": "#859900",
    "inputOption.activeBackground": "#85990022",
    "inputOption.activeForeground": "#859900",
    "inputValidation.errorBackground": "#faf6e8",
    "inputValidation.errorBorder": "#c2421a",
    "inputValidation.warningBackground": "#faf6e8",
    "inputValidation.warningBorder": "#9c7008",
    "inputValidation.infoBackground": "#faf6e8",
    "inputValidation.infoBorder": "#3463b0",
    "dropdown.background": "#faf6e8",
    "dropdown.foreground": "#33331f",
    "dropdown.border": "#dccf9f",
    "dropdown.listBackground": "#faf6e8",
    "checkbox.background": "#faf6e8",
    "checkbox.foreground": "#33331f",
    "checkbox.border": "#dccf9f",
    "badge.background": "#859900",
    "badge.foreground": "#faf6e8",
    "progressBar.background": "#859900",
    "scrollbar.shadow": "#4a421f22",
    "scrollbarSlider.background": "#33331f22",
    "scrollbarSlider.hoverBackground": "#33331f33",
    "scrollbarSlider.activeBackground": "#33331f44",
    "minimap.background": "#f1ead2",
    "minimap.selectionHighlight": "#85990044",
    "minimap.errorHighlight": "#c2421a",
    "minimap.warningHighlight": "#9c7008",
    "minimap.findMatchHighlight": "#9c7008",
    "minimapSlider.background": "#33331f18",
    "minimapSlider.hoverBackground": "#33331f28",
    "minimapSlider.activeBackground": "#33331f38",
    "minimapGutter.addedBackground": "#506414",
    "minimapGutter.modifiedBackground": "#9c7008",
    "minimapGutter.deletedBackground": "#b53a22",
    "panel.background": "#faf6e8",
    "panel.border": "#e8dfc0",
    "panelTitle.activeForeground": "#859900",
    "panelTitle.inactiveForeground": "#8f8a5e",
    "panelTitle.activeBorder": "#859900",
    "panelInput.border": "#dccf9f",
    "panelSectionHeader.background": "#faf6e8",
    "terminal.background": "#faf6e8",
    "terminal.foreground": "#33331f",
    "terminal.selectionBackground": "#85990033",
    "terminalCursor.foreground": "#859900",
    "terminalCursor.background": "#faf6e8",
    "terminal.border": "#e8dfc0",
    "terminal.tab.activeBorder": "#859900",
    "terminal.ansiBlack": "#33331f",
    "terminal.ansiRed": "#b53a22",
    "terminal.ansiGreen": "#506414",
    "terminal.ansiYellow": "#859900",
    "terminal.ansiBlue": "#2f5fa8",
    "terminal.ansiMagenta": "#7a3fa8",
    "terminal.ansiCyan": "#178a6a",
    "terminal.ansiWhite": "#cabf95",
    "terminal.ansiBrightBlack": "#6b6850",
    "terminal.ansiBrightRed": "#c2421a",
    "terminal.ansiBrightGreen": "#5b7322",
    "terminal.ansiBrightYellow": "#9c7008",
    "terminal.ansiBrightBlue": "#3463b0",
    "terminal.ansiBrightMagenta": "#8a48b8",
    "terminal.ansiBrightCyan": "#1a9478",
    "terminal.ansiBrightWhite": "#fbf8ee",
    "gitDecoration.modifiedResourceForeground": "#9c7008",
    "gitDecoration.deletedResourceForeground": "#c2421a",
    "gitDecoration.untrackedResourceForeground": "#5b7322",
    "gitDecoration.ignoredResourceForeground": "#6b6850",
    "gitDecoration.conflictingResourceForeground": "#8a48b8",
    "gitDecoration.addedResourceForeground": "#506414",
    "gitDecoration.stageModifiedResourceForeground": "#9c7008",
    "gitDecoration.stageDeletedResourceForeground": "#c2421a",
    "gitDecoration.submoduleResourceForeground": "#1a9478",
    "diffEditor.insertedTextBackground": "#5b73221f",
    "diffEditor.removedTextBackground": "#c2421a1f",
    "diffEditor.insertedLineBackground": "#5b732215",
    "diffEditor.removedLineBackground": "#c2421a15",
    "diffEditor.border": "#e8dfc0",
    "diffEditor.diagonalFill": "#dccf9f",
    "notifications.background": "#faf6e8",
    "notifications.foreground": "#33331f",
    "notifications.border": "#dccf9f",
    "notificationCenterHeader.background": "#faf6e8",
    "notificationCenterHeader.foreground": "#5a583e",
    "notificationsErrorIcon.foreground": "#c2421a",
    "notificationsWarningIcon.foreground": "#9c7008",
    "notificationsInfoIcon.foreground": "#3463b0",
    "notificationLink.foreground": "#1a9478",
    "extensionButton.prominentBackground": "#859900",
    "extensionButton.prominentForeground": "#faf6e8",
    "extensionButton.prominentHoverBackground": "#5b7322",
    "extensionBadge.remoteBackground": "#859900",
    "extensionBadge.remoteForeground": "#faf6e8",
    "extensionIcon.starForeground": "#9c7008",
    "extensionIcon.verifiedForeground": "#5b7322",
    "breadcrumb.foreground": "#8f8a5e",
    "breadcrumb.focusForeground": "#33331f",
    "breadcrumb.activeSelectionForeground": "#859900",
    "breadcrumb.background": "#f1ead2",
    "breadcrumbPicker.background": "#faf6e8",
    "menu.background": "#faf6e8",
    "menu.foreground": "#33331f",
    "menu.selectionBackground": "#dccf9f",
    "menu.selectionForeground": "#859900",
    "menu.separatorBackground": "#dccf9f",
    "menu.border": "#dccf9f",
    "menubar.selectionBackground": "#dccf9f",
    "menubar.selectionForeground": "#33331f",
    "keybindingLabel.background": "#dccf9f",
    "keybindingLabel.foreground": "#33331f",
    "keybindingLabel.border": "#dccf9f",
    "keybindingLabel.bottomBorder": "#e8dfc0",
    "welcomePage.tileBackground": "#faf6e8",
    "welcomePage.tileHoverBackground": "#e8dfc0",
    "welcomePage.progress.foreground": "#859900",
    "walkThrough.embeddedEditorBackground": "#faf6e8",
    "debugToolBar.background": "#faf6e8",
    "debugIcon.breakpointForeground": "#c2421a",
    "debugConsole.infoForeground": "#3463b0",
    "debugConsole.errorForeground": "#c2421a",
    "debugConsole.warningForeground": "#9c7008",
    "debugConsole.sourceForeground": "#8f8a5e",
    "charts.foreground": "#33331f",
    "charts.red": "#c2421a",
    "charts.green": "#5b7322",
    "charts.yellow": "#9c7008",
    "charts.blue": "#3463b0",
    "charts.purple": "#8a48b8",
    "charts.orange": "#c2421a"
  },
  "semanticTokenColors": {
    "class": {
      "foreground": "#c2421a"
    },
    "interface": {
      "foreground": "#c2421a"
    },
    "enum": {
      "foreground": "#c2421a"
    },
    "struct": {
      "foreground": "#c2421a"
    },
    "enumMember": {
      "foreground": "#8a48b8"
    },
    "typeParameter": {
      "foreground": "#c2421a",
      "fontStyle": "italic"
    },
    "type": {
      "foreground": "#c2421a"
    },
    "function": {
      "foreground": "#5b7322"
    },
    "method": {
      "foreground": "#5b7322"
    },
    "macro": {
      "foreground": "#1a9478"
    },
    "variable": {
      "foreground": "#33331f"
    },
    "variable.readonly": {
      "foreground": "#8a48b8"
    },
    "variable.readonly.defaultLibrary": {
      "foreground": "#8a48b8"
    },
    "parameter": {
      "foreground": "#5a583e",
      "fontStyle": "italic"
    },
    "property": {
      "foreground": "#33331f"
    },
    "property.readonly": {
      "foreground": "#8a48b8"
    },
    "namespace": {
      "foreground": "#33331f"
    },
    "keyword": {
      "foreground": "#859900"
    },
    "string": {
      "foreground": "#9c7008"
    },
    "number": {
      "foreground": "#8a48b8"
    },
    "regexp": {
      "foreground": "#1a9478"
    },
    "operator": {
      "foreground": "#33331f"
    },
    "decorator": {
      "foreground": "#1a9478"
    },
    "*.declaration": {
      "foreground": null
    },
    "*.deprecated": {
      "foreground": null,
      "fontStyle": "strikethrough"
    }
  },
  "tokenColors": [
    {
      "scope": [
        "comment",
        "punctuation.definition.comment"
      ],
      "settings": {
        "foreground": "#8f8a5e",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "string",
        "string.quoted",
        "string.template"
      ],
      "settings": {
        "foreground": "#9c7008"
      }
    },
    {
      "scope": [
        "punctuation.definition.string"
      ],
      "settings": {
        "foreground": "#9c7008"
      }
    },
    {
      "scope": [
        "constant.character.escape",
        "constant.other.placeholder"
      ],
      "settings": {
        "foreground": "#c2421a"
      }
    },
    {
      "scope": [
        "string.regexp"
      ],
      "settings": {
        "foreground": "#1a9478"
      }
    },
    {
      "scope": [
        "constant.numeric"
      ],
      "settings": {
        "foreground": "#8a48b8"
      }
    },
    {
      "scope": [
        "constant.language",
        "constant.language.boolean",
        "constant.language.null"
      ],
      "settings": {
        "foreground": "#8a48b8",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "constant.other",
        "variable.other.constant",
        "support.constant"
      ],
      "settings": {
        "foreground": "#8a48b8"
      }
    },
    {
      "scope": [
        "keyword",
        "keyword.control",
        "keyword.other"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "storage",
        "storage.type",
        "storage.modifier"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "keyword.operator"
      ],
      "settings": {
        "foreground": "#33331f"
      }
    },
    {
      "scope": [
        "keyword.operator.new",
        "keyword.control.new"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "entity.name.function",
        "support.function",
        "meta.function-call",
        "variable.function",
        "entity.name.method"
      ],
      "settings": {
        "foreground": "#5b7322"
      }
    },
    {
      "scope": [
        "variable.parameter"
      ],
      "settings": {
        "foreground": "#5a583e",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "entity.name.type",
        "entity.name.class",
        "support.class",
        "entity.name.type.class"
      ],
      "settings": {
        "foreground": "#c2421a"
      }
    },
    {
      "scope": [
        "entity.name.type.interface",
        "entity.name.type.struct",
        "entity.name.type.enum"
      ],
      "settings": {
        "foreground": "#c2421a"
      }
    },
    {
      "scope": [
        "entity.other.inherited-class"
      ],
      "settings": {
        "foreground": "#c2421a",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "support.type.primitive",
        "storage.type.built-in",
        "support.type.builtin"
      ],
      "settings": {
        "foreground": "#3463b0",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "variable",
        "variable.other",
        "meta.definition.variable",
        "variable.other.readwrite"
      ],
      "settings": {
        "foreground": "#33331f"
      }
    },
    {
      "scope": [
        "variable.language",
        "variable.language.this",
        "keyword.other.this"
      ],
      "settings": {
        "foreground": "#859900",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "entity.name.tag"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "entity.other.attribute-name"
      ],
      "settings": {
        "foreground": "#5b7322",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "punctuation.definition.tag",
        "meta.tag"
      ],
      "settings": {
        "foreground": "#8f8a5e"
      }
    },
    {
      "scope": [
        "support.type.property-name",
        "support.type.property-name.json"
      ],
      "settings": {
        "foreground": "#3463b0"
      }
    },
    {
      "scope": [
        "variable.other.property",
        "meta.object-literal.key"
      ],
      "settings": {
        "foreground": "#33331f"
      }
    },
    {
      "scope": [
        "support.type.property-name.css",
        "entity.other.attribute-name.css"
      ],
      "settings": {
        "foreground": "#1a9478"
      }
    },
    {
      "scope": [
        "support.constant.property-value",
        "constant.numeric.css",
        "keyword.other.unit.css"
      ],
      "settings": {
        "foreground": "#9c7008"
      }
    },
    {
      "scope": [
        "entity.name.tag.css",
        "entity.name.tag.reference.scss"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "keyword.operator.logical",
        "keyword.operator.arithmetic",
        "keyword.operator.comparison"
      ],
      "settings": {
        "foreground": "#33331f"
      }
    },
    {
      "scope": [
        "punctuation",
        "meta.brace",
        "punctuation.section"
      ],
      "settings": {
        "foreground": "#5a583e"
      }
    },
    {
      "scope": [
        "punctuation.separator",
        "punctuation.terminator",
        "punctuation.definition.parameters"
      ],
      "settings": {
        "foreground": "#8f8a5e"
      }
    },
    {
      "scope": [
        "entity.name.function.decorator",
        "meta.decorator",
        "punctuation.decorator",
        "meta.decorator variable.other"
      ],
      "settings": {
        "foreground": "#1a9478"
      }
    },
    {
      "scope": [
        "keyword.control.directive",
        "meta.preprocessor",
        "entity.name.function.preprocessor"
      ],
      "settings": {
        "foreground": "#1a9478"
      }
    },
    {
      "scope": [
        "entity.name.namespace",
        "entity.name.module",
        "entity.name.type.namespace"
      ],
      "settings": {
        "foreground": "#33331f"
      }
    },
    {
      "scope": [
        "entity.name.label"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "support.variable",
        "support.variable.property"
      ],
      "settings": {
        "foreground": "#1a9478"
      }
    },
    {
      "scope": [
        "invalid",
        "invalid.illegal"
      ],
      "settings": {
        "foreground": "#c2421a"
      }
    },
    {
      "scope": [
        "invalid.deprecated"
      ],
      "settings": {
        "foreground": "#6b6850",
        "fontStyle": "strikethrough"
      }
    },
    {
      "scope": [
        "markup.heading",
        "markup.heading entity.name",
        "entity.name.section"
      ],
      "settings": {
        "foreground": "#859900",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "markup.bold"
      ],
      "settings": {
        "foreground": "#33331f",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "markup.italic"
      ],
      "settings": {
        "foreground": "#33331f",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "markup.inline.raw",
        "markup.raw",
        "markup.fenced_code"
      ],
      "settings": {
        "foreground": "#9c7008"
      }
    },
    {
      "scope": [
        "markup.underline.link",
        "string.other.link",
        "markup.link"
      ],
      "settings": {
        "foreground": "#3463b0",
        "fontStyle": "underline"
      }
    },
    {
      "scope": [
        "markup.list",
        "punctuation.definition.list.begin"
      ],
      "settings": {
        "foreground": "#859900"
      }
    },
    {
      "scope": [
        "markup.quote"
      ],
      "settings": {
        "foreground": "#8f8a5e",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "markup.inserted"
      ],
      "settings": {
        "foreground": "#5b7322"
      }
    },
    {
      "scope": [
        "markup.deleted"
      ],
      "settings": {
        "foreground": "#c2421a"
      }
    },
    {
      "scope": [
        "markup.changed"
      ],
      "settings": {
        "foreground": "#9c7008"
      }
    },
    {
      "scope": [
        "meta.separator",
        "meta.diff.range"
      ],
      "settings": {
        "foreground": "#8f8a5e"
      }
    },
    {
      "scope": [
        "meta.diff.header"
      ],
      "settings": {
        "foreground": "#3463b0"
      }
    },
    {
      "scope": [
        "punctuation.definition.inserted"
      ],
      "settings": {
        "foreground": "#5b7322"
      }
    },
    {
      "scope": [
        "punctuation.definition.deleted"
      ],
      "settings": {
        "foreground": "#c2421a"
      }
    },
    {
      "scope": [
        "support.type.property-name.yaml",
        "entity.name.tag.yaml"
      ],
      "settings": {
        "foreground": "#859900"
      }
    }
  ]
}`;

GutterExports.vscode = function(mode) {
  return mode === 'light' ? LIGHT : DARK;
};
