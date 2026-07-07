import sanitizeHtml from "sanitize-html";

import {
  type Heading,
  extractHeadings,
  renderMarkdown,
  slugify,
} from "~/libs/markdown";

// Tiptap emits a known set of tags. We still sanitize on render because the
// stored value is user-authored HTML: only these tags/attributes survive, and
// iframes are limited to YouTube embeds.
const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "p",
    "strong",
    "em",
    "u",
    "s",
    "del",
    "code",
    "pre",
    "blockquote",
    "ul",
    "ol",
    "li",
    "a",
    "hr",
    "br",
    "img",
    "mark",
    "span",
    "div",
    "label",
    "input",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "iframe",
  ],
  allowedAttributes: {
    "*": ["class", "style", "id", "data-*"],
    a: ["href", "target", "rel"],
    img: ["src", "alt", "title", "width", "height"],
    iframe: [
      "src",
      "width",
      "height",
      "allow",
      "allowfullscreen",
      "frameborder",
    ],
    input: ["type", "checked", "disabled"],
    th: ["colspan", "rowspan"],
    td: ["colspan", "rowspan"],
  },
  allowedStyles: {
    "*": {
      "text-align": [/^(left|right|center|justify)$/],
      "background-color": [/^#(0x)?[0-9a-f]+$/i, /^rgb\(/, /^[a-z-]+$/],
      color: [/^#(0x)?[0-9a-f]+$/i, /^rgb\(/, /^[a-z-]+$/],
    },
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedIframeHostnames: [
    "www.youtube.com",
    "youtube.com",
    "www.youtube-nocookie.com",
  ],
};

// Add stable ids to h2/h3 headings and collect them for the table of contents.
function injectHeadingIds(html: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const withIds = html.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g,
    (_match, tag: string, attrs: string, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, "").trim();
      const id = slugify(text) || `section-${headings.length + 1}`;
      headings.push({ id, title: text, depth: tag === "h2" ? 2 : 3 });
      const attrsWithoutId = attrs.replace(/\sid="[^"]*"/g, "");
      return `<${tag}${attrsWithoutId} id="${id}">${inner}</${tag}>`;
    },
  );
  return { html: withIds, headings };
}

/**
 * Render stored note content to safe HTML plus a heading outline.
 *
 * Content authored in the Tiptap editor is stored as HTML; older/seeded notes
 * may be markdown. We detect HTML by a leading tag and fall back to the
 * markdown renderer otherwise, so both formats render consistently.
 */
export function renderContent(content: string): {
  html: string;
  headings: Heading[];
} {
  const trimmed = content.trimStart();
  const looksLikeHtml = trimmed.startsWith("<");

  if (!looksLikeHtml) {
    return {
      html: renderMarkdown(content),
      headings: extractHeadings(content),
    };
  }

  const clean = sanitizeHtml(content, sanitizeOptions);
  return injectHeadingIds(clean);
}
