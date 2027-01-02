// QuickAdd user script, run on startup: shortens Advanced Metadata Cache's heading
// times ("created 2 minutes ago" -> icon + "2m"). The theme draws the icons
// (snippets/heading-times.css). Full times stay in the tooltip and unfolded rows.
module.exports = async ({ app }) => {
  const LINE = "advanced-metadata-cache-heading-times";
  const UNITS = { second: "s", minute: "m", hour: "h", day: "d", month: "mo", year: "y" };

  const short = (text) => {
    if (text === "a few seconds ago") return "now";
    if (text === "under a minute") return "<1m";
    const ago = /^(a|an|\d+) (second|minute|hour|day|month|year)s? ago$/.exec(text);
    if (ago) return (/^\d/.test(ago[1]) ? ago[1] : "1") + UNITS[ago[2]];
    if (text === "unknown") return "?";
    return text.replace(/ min\b/, "m").replace(/(\d) h\b/, "$1h");
  };

  const decorate = (line) => {
    const summary = line.querySelector("summary");
    const key = line.dataset.key;
    if (!summary || !key || summary.querySelector(".chz-obs-item")) return;
    let data;
    try { data = JSON.parse(key); } catch { return; }
    const parts = (data.timeTexts ?? []).map((t) => [t.name, t.relative]);
    if (data.spentText) parts.push(["spent", data.spentText]);

    summary.classList.add("chz-obs");
    summary.replaceChildren(...parts.map(([name, value]) => {
      const item = summary.ownerDocument.createElement("span");
      item.className = "chz-obs-item";
      item.dataset.time = name;
      item.setAttribute("role", "img");
      item.setAttribute("aria-label", `${name} ${value}`);
      item.textContent = short(value);
      return item;
    }));
  };

  // Running the script again replaces the earlier watchers.
  window.chzHeadingTimes?.();
  const stops = [];
  const watch = (doc) => {
    const run = () => doc.querySelectorAll(`.${LINE}`).forEach(decorate);
    const observer = new MutationObserver(run);
    observer.observe(doc.body, { childList: true, subtree: true });
    stops.push(() => observer.disconnect());
    run();
  };
  watch(document);
  app.workspace.onLayoutReady(() => {
    app.workspace.iterateAllLeaves((leaf) => {
      const doc = leaf.view.containerEl.ownerDocument;
      if (doc !== document) watch(doc);
    });
  });
  const ref = app.workspace.on("window-open", (_, win) => watch(win.document));
  window.chzHeadingTimes = () => {
    stops.forEach((stop) => stop());
    app.workspace.offref(ref);
  };
};
