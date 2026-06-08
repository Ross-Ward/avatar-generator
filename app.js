/* FOUNDRY-BUILT · Avatar / Icon Generator — Foundry Tools (web). Uses AvatarCore.
   Deterministic identicons from any seed; live gallery, PNG/SVG download. */
(function () {
  "use strict";
  const { el, download, copy } = RW;
  const app = document.getElementById("app");

  function render() {
    app.replaceChildren(el("div.rw-card", null,
      el("div.rw-field", null, el("label.rw-label", null, "Seed (name, email, anything)"),
        el("input", { id: "seed", type: "text", value: "Ross Ward", oninput: run })),
      el("div.rw-row", null,
        el("button.rw-btn.ghost", { onclick: () => { document.getElementById("seed").value = Math.random().toString(36).slice(2); run(); } }, "🎲 Random"),
        el("label.rw-label", { style: { margin: 0 } }, "Size:"),
        el("input", { id: "size", type: "range", min: "64", max: "320", value: "160", oninput: run })),
      el("div", { id: "main", style: { textAlign: "center", margin: "1rem 0" } }),
      el("div.rw-row", { style: { justifyContent: "center" } },
        el("button.rw-btn", { onclick: () => save("png") }, "Download PNG"),
        el("button.rw-btn.ghost", { onclick: () => save("svg") }, "Download SVG"),
        el("button.rw-btn.ghost", { onclick: () => copy(AvatarCore.toSvg(seedVal(), +document.getElementById("size").value)) }, "Copy SVG")),
      el("label.rw-label", { style: { marginTop: "1rem" } }, "Variations"),
      el("div", { id: "gallery", style: { display: "flex", gap: ".5rem", flexWrap: "wrap" } })));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    run();
  }
  const seedVal = () => document.getElementById("seed").value || " ";

  function svgEl(seed, size) {
    const wrap = el("div"); wrap.innerHTML = AvatarCore.toSvg(seed, size);
    const s = wrap.firstChild; s.style.borderRadius = "12px"; s.style.border = "1px solid var(--rw-line)"; return s;
  }
  function run() {
    const size = +document.getElementById("size").value;
    document.getElementById("main").replaceChildren(svgEl(seedVal(), size));
    const g = document.getElementById("gallery"); g.replaceChildren();
    for (let i = 1; i <= 8; i++) {
      const s = seedVal() + "#" + i;
      const node = svgEl(s, 64); node.style.cursor = "pointer";
      node.onclick = () => { document.getElementById("seed").value = s; run(); };
      g.append(node);
    }
  }
  function save(kind) {
    const seed = seedVal(), size = +document.getElementById("size").value;
    if (kind === "svg") return download(AvatarCore.toSvg(seed, size), "avatar.svg", "image/svg+xml");
    const svg = AvatarCore.toSvg(seed, size);
    const img = new Image();
    img.onload = () => { const cv = document.createElement("canvas"); cv.width = cv.height = size; cv.getContext("2d").drawImage(img, 0, 0); cv.toBlob(b => download(b, "avatar.png"), "image/png"); };
    img.src = "data:image/svg+xml;base64," + btoa(svg);
  }
  render();
})();
