// Vietnamese for copy that never reaches tx(): label tables and messages written straight in the code. The catalogue
// (locales/vi.json) is the app's normal route; this only swaps a whole text (or title/placeholder/aria-label) that is
// still English on screen for its entry in vi-late.json, or in the catalogue. What a person types is never touched
// (inputs, editable text), nor is an <option> whose text is also its value. Display only: saved data and exports keep
// the original text.
import i18n from "./index.js";

const ATTRS = ["title", "placeholder", "aria-label"];
const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "CODE", "PRE", "KBD"]);

export function makeLookup(exact, patterns, catalogue) {
  const rules = patterns.map(([re, to]) => [new RegExp(re), to]);
  const word = (w) => (Object.hasOwn(exact, w) ? exact[w] : Object.hasOwn(catalogue, w) ? catalogue[w] : w);
  // "$1" is the matched words as they are; "{1}" is the same words, each item of a comma list looked up in turn
  const fill = (m, to) => to.replace(/\$(\d)|\{(\d)\}/g, (_, plain, looked) => (plain ? m[plain] || "" : (m[looked] || "").split(", ").map(word).join(", ")));
  return (raw) => {
    const text = raw.trim();
    if (text.length < 2 || !/[A-Za-z]{2}/.test(text)) return null;
    let out = Object.hasOwn(exact, text) ? exact[text] : Object.hasOwn(catalogue, text) ? catalogue[text] : null;
    if (out == null) for (const [re, to] of rules) { const m = re.exec(text); if (m) { out = fill(m, to); break; } }
    return out && out !== text ? raw.replace(text, () => out) : null;
  };
}

export async function startLateTranslation() {
  if (i18n.language !== "vi") return;
  const { exact, patterns } = (await import("./vi-late.json")).default;
  const lookup = makeLookup(exact, patterns, i18n.getResourceBundle("vi", "translation") || {});

  const textNode = (n) => {
    const p = n.parentElement;
    if (!p || SKIP.has(p.tagName) || p.isContentEditable || (p.tagName === "OPTION" && !p.hasAttribute("value"))) return;
    const out = lookup(n.nodeValue);
    if (out != null) n.nodeValue = out;
  };
  const attrs = (el) => {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      const out = v ? lookup(v) : null;
      if (out != null) el.setAttribute(a, out);
    }
  };
  const walk = (root) => {
    if (root.nodeType === Node.TEXT_NODE) { textNode(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    attrs(root);
    const w = document.createTreeWalker(root, window.NodeFilter.SHOW_TEXT | window.NodeFilter.SHOW_ELEMENT);
    for (let n = w.nextNode(); n; n = w.nextNode()) (n.nodeType === Node.TEXT_NODE ? textNode : attrs)(n);
  };
  new MutationObserver((changes) => {
    for (const c of changes) {
      if (c.type === "characterData") textNode(c.target);
      else if (c.type === "attributes") attrs(c.target);
      else c.addedNodes.forEach(walk);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  walk(document.body);
}
