// A small, dependency-free markdown renderer.
//
// Content is authored only by the seeded admin (public signup is disabled), so
// the trust boundary is narrow. Even so, we escape all raw HTML and only emit a
// known set of tags, so stored markdown can never inject markup. The goal is
// stability over feature completeness: headings, fenced code, lists, blockquote,
// horizontal rules, and inline bold/italic/code/links.

export type Heading = { id: string; title: string; depth: number };

// Control-character sentinels that cannot appear in authored text, used to
// stash inline-code spans while bold/italic/link rules run.
const CODE_OPEN = "\u0000";
const CODE_CLOSE = "\u0001";
const CODE_SPAN = new RegExp(`${CODE_OPEN}(\\d+)${CODE_CLOSE}`, "g");

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHref(href: string): string {
  const trimmed = href.trim();
  if (/^(https?:\/\/|\/|#|mailto:)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return "#";
}

// Inline formatting on an already trusted-but-escaped string.
function inline(text: string): string {
  let out = escapeHtml(text);

  // Pull inline code out first so bold/italic/link rules never touch it.
  const codeSpans: string[] = [];
  out = out.replace(/`([^`]+)`/g, (_, code: string) => {
    codeSpans.push(code);
    return `${CODE_OPEN}${codeSpans.length - 1}${CODE_CLOSE}`;
  });

  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (_, label: string, href: string) =>
      `<a href="${safeHref(href)}" rel="noreferrer">${label}</a>`,
  );

  out = out.replace(
    CODE_SPAN,
    (_, index: string) => `<code>${codeSpans[Number(index)]}</code>`,
  );

  return out;
}

const BLOCK_START = /^(#{1,4}\s|>|\s*[-*]\s|\s*\d+\.\s|```)/;
const HR = /^(-{3,}|\*{3,}|_{3,})$/;

export function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  let inFence = false;

  for (const raw of markdown.replace(/\r\n/g, "\n").split("\n")) {
    if (/^```/.test(raw.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.*)$/.exec(raw);
    if (match) {
      const title = match[2]!.trim();
      headings.push({ id: slugify(title), title, depth: match[1]!.length });
    }
  }

  return headings;
}

export function renderMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;
  const at = (n: number) => lines[n] ?? "";

  while (i < lines.length) {
    const line = at(i);

    // Fenced code block.
    if (/^```/.test(line.trim())) {
      const lang = line.trim().slice(3).trim();
      i += 1;
      const buffer: string[] = [];
      while (i < lines.length && !/^```/.test(at(i).trim())) {
        buffer.push(at(i));
        i += 1;
      }
      i += 1; // skip closing fence
      out.push(
        `<pre data-lang="${escapeHtml(lang)}"><code>${escapeHtml(
          buffer.join("\n"),
        )}</code></pre>`,
      );
      continue;
    }

    // Heading.
    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      const depth = heading[1]!.length;
      const title = heading[2]!.trim();
      out.push(
        `<h${depth} id="${slugify(title)}">${inline(title)}</h${depth}>`,
      );
      i += 1;
      continue;
    }

    // Horizontal rule.
    if (HR.test(line.trim())) {
      out.push("<hr />");
      i += 1;
      continue;
    }

    // Blockquote.
    if (/^>\s?/.test(line)) {
      const buffer: string[] = [];
      while (i < lines.length && /^>\s?/.test(at(i))) {
        buffer.push(at(i).replace(/^>\s?/, ""));
        i += 1;
      }
      out.push(`<blockquote><p>${inline(buffer.join(" "))}</p></blockquote>`);
      continue;
    }

    // Unordered list.
    if (/^\s*[-*]\s+/.test(line)) {
      const buffer: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(at(i))) {
        buffer.push(at(i).replace(/^\s*[-*]\s+/, ""));
        i += 1;
      }
      out.push(
        `<ul>${buffer.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`,
      );
      continue;
    }

    // Ordered list.
    if (/^\s*\d+\.\s+/.test(line)) {
      const buffer: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(at(i))) {
        buffer.push(at(i).replace(/^\s*\d+\.\s+/, ""));
        i += 1;
      }
      out.push(
        `<ol>${buffer.map((item) => `<li>${inline(item)}</li>`).join("")}</ol>`,
      );
      continue;
    }

    // Blank line.
    if (line.trim() === "") {
      i += 1;
      continue;
    }

    // Paragraph: gather lines until a blank line or a new block starts.
    const buffer = [line];
    i += 1;
    while (
      i < lines.length &&
      at(i).trim() !== "" &&
      !BLOCK_START.test(at(i)) &&
      !HR.test(at(i).trim())
    ) {
      buffer.push(at(i));
      i += 1;
    }
    out.push(`<p>${inline(buffer.join(" "))}</p>`);
  }

  return out.join("\n");
}

export function readingTime(content: string): string {
  // Works for markdown or HTML: strip tags before counting words.
  const text = content.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/gi, " ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min`;
}
