// Shared helpers for the rich-text content blocks stored by ContentBlocksEditor.
//
// Block `text` and list `items` hold a small, sanitized subset of inline HTML:
// <strong>, <em>, <u>, <s>, <a href> and <br>. Everything else is unwrapped to its text.
// Old blocks that hold plain text keep working: plain text is valid input here.

export interface ContentBlock {
  type: "paragraph" | "heading" | "quote" | "list" | "image" | string;
  text?: string;
  items?: string[];
  image?: string;
  url?: string;
  alt?: string;
  /** Heading level (1-3). Missing means 2. */
  level?: number;
  /** Numbered list when true, bullet list otherwise. */
  ordered?: boolean;
}

const INLINE_TAGS: Record<string, string> = {
  B: "strong",
  STRONG: "strong",
  I: "em",
  EM: "em",
  U: "u",
  S: "s",
  STRIKE: "s",
  DEL: "s",
};

// Elements whose content is a separate line when flattened into inline HTML.
const BLOCK_LIKE = new Set([
  "P",
  "DIV",
  "LI",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "BLOCKQUOTE",
  "SECTION",
  "ARTICLE",
  "TR",
]);

const DROP_TAGS = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "NOSCRIPT", "TEMPLATE", "META", "LINK", "IMG"]);

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Returns a safe href, or null for javascript:/data: and other unsafe schemes. */
export function safeUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const url = raw.trim();
  if (!url) return null;
  if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
  if (/^(\/|#|\?)/.test(url)) return url;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return null; // any other scheme
  return `https://${url}`;
}

function styleWrappers(el: HTMLElement): string[] {
  const style = el.style;
  if (!style) return [];
  const tags: string[] = [];
  const weight = style.fontWeight;
  if (weight === "bold" || weight === "bolder" || Number(weight) >= 600) tags.push("strong");
  if (style.fontStyle === "italic") tags.push("em");
  const deco = `${style.textDecoration} ${style.textDecorationLine}`;
  if (deco.includes("underline")) tags.push("u");
  if (deco.includes("line-through")) tags.push("s");
  return tags;
}

function serializeChildren(node: Node): string {
  const parts: string[] = [];
  const children = Array.from(node.childNodes);
  children.forEach((child, i) => {
    parts.push(serializeNode(child));
    if (
      child.nodeType === Node.ELEMENT_NODE &&
      BLOCK_LIKE.has((child as HTMLElement).tagName) &&
      i < children.length - 1
    ) {
      parts.push("<br>");
    }
  });
  return parts.join("");
}

function serializeNode(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return escapeHtml((node.textContent || "").replace(/\u00a0/g, " "));
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return "";

  const el = node as HTMLElement;
  const tag = el.tagName.toUpperCase();
  if (DROP_TAGS.has(tag)) return "";
  if (tag === "BR") return "<br>";

  const inner = serializeChildren(el);
  if (!inner) return "";

  if (tag === "A") {
    const href = safeUrl(el.getAttribute("href"));
    if (!href) return inner;
    const external = /^https?:/i.test(href);
    return `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${inner}</a>`;
  }

  const mapped = INLINE_TAGS[tag];
  // Google Docs wraps whole pastes in <b style="font-weight:normal">
  const w = el.style?.fontWeight;
  const notBold = mapped === "strong" && (w === "normal" || w === "400");
  if (mapped && !notBold) return `<${mapped}>${inner}</${mapped}>`;

  // <span style="font-weight:700"> etc. (Google Docs / Word paste, Safari execCommand)
  const wrappers = styleWrappers(el);
  return wrappers.reduceRight((acc, t) => `<${t}>${acc}</${t}>`, inner);
}

function cleanEdges(html: string): string {
  return html
    .replace(/^(\s|<br>)+/, "")
    .replace(/(\s|<br>)+$/, "")
    .trim();
}

/** Parses arbitrary HTML (or plain text) and returns only the allowed inline markup. */
export function sanitizeInlineHtml(input: string | null | undefined): string {
  if (!input) return "";
  if (typeof document === "undefined") return escapeHtml(input);
  const tpl = document.createElement("template");
  tpl.innerHTML = input;
  return cleanEdges(serializeChildren(tpl.content));
}

/** Serializes a live DOM node's children to sanitized inline HTML. */
export function nodeToInlineHtml(node: Node): string {
  return cleanEdges(serializeChildren(node));
}

export function hasVisibleText(html: string): boolean {
  return html.replace(/<[^>]*>/g, "").replace(/&nbsp;|\s/g, "").length > 0;
}
