/** Story keys whose string values are visible copy. Ids, urls, media are ignored. */
const TEXT_KEYS = new Set([
  "text", "heading", "eyebrow", "body", "caption", "overlayHeading", "label", "value", "note",
  "attribution", "statement", "copy", "question", "title", "alt", "description",
]);

/** Collects the visible copy (headings, paragraphs, captions, rich text…) from story sections. */
export function collectStoryText(node: unknown, out: string[], depth = 0): void {
  if (!node || depth > 12) return;
  if (Array.isArray(node)) {
    for (const n of node) collectStoryText(n, out, depth + 1);
    return;
  }
  if (typeof node !== "object") return;
  for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
    if (typeof v === "string") {
      if (TEXT_KEYS.has(k) && v.trim() && !/^https?:\/\//.test(v)) out.push(v);
    } else if (v && typeof v === "object") {
      collectStoryText(v, out, depth + 1);
    }
  }
}
