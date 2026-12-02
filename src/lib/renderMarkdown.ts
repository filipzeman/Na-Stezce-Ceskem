import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

export function renderMarkdown(value: string | null | undefined, { breaks = false } = {}): string {
  const html = marked.parse(value ?? "", { async: false, breaks });
  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, "img", "del"],
    allowedAttributes: {
      a: ["href", "title"],
      img: ["src", "alt", "title", "width", "height"],
      code: ["class"],
      th: ["align"],
      td: ["align"],
      ol: ["start"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
  });
}
