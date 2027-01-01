// QuickAdd user script: hide or show both sidebars and toggle focus mode.
module.exports = async ({ app }) => {
  const { leftSplit, rightSplit, containerEl } = app.workspace;
  const anyOpen = !leftSplit.collapsed || !rightSplit.collapsed;

  for (const side of [leftSplit, rightSplit]) {
    anyOpen ? side.collapse() : side.expand();
  }

  // Styled by the theme's focus mode (hides tab bar, status bar and header).
  containerEl.ownerDocument.body.classList.toggle("chz-focus-cmd", anyOpen);
};
