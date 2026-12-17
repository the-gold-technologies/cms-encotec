"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough as StrikethroughIcon,
  Quote as QuoteIcon,
  ListOrdered,
  List as ListIcon,
  Link as LinkIcon,
  Image as ImageIcon,
  RemoveFormatting,
} from "lucide-react";
import toast from "react-hot-toast";
import { uploadFiles } from "@/lib/uploadHelpers";
import {
  ContentBlock,
  escapeHtml,
  hasVisibleText,
  nodeToInlineHtml,
  safeUrl,
  sanitizeInlineHtml,
} from "@/lib/richText";

export type { ContentBlock } from "@/lib/richText";

interface ContentBlocksEditorProps {
  label?: string;
  blocks: ContentBlock[];
  onChange: (blocks: ContentBlock[]) => void;
}

type BlockFormat = "p" | "h1" | "h2" | "h3" | "blockquote";

interface ToolbarState {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikeThrough: boolean;
  ul: boolean;
  ol: boolean;
  format: BlockFormat;
}

const EMPTY_TOOLBAR: ToolbarState = {
  bold: false,
  italic: false,
  underline: false,
  strikeThrough: false,
  ul: false,
  ol: false,
  format: "p",
};

// ---------------------------------------------------------------------------
// Blocks <-> HTML
// ---------------------------------------------------------------------------

function blockImageSrc(b: ContentBlock): string {
  return b.image || b.url || (b.type === "image" ? b.text : "") || "";
}

export function blocksToHtml(blocks: ContentBlock[]): string {
  if (!Array.isArray(blocks) || blocks.length === 0) return "<p><br></p>";

  const html = blocks
    .map((b) => {
      if (b.type === "heading") {
        const level = Math.min(Math.max(Number(b.level) || 2, 1), 3);
        return `<h${level}>${sanitizeInlineHtml(b.text) || "<br>"}</h${level}>`;
      }
      if (b.type === "quote") {
        return `<blockquote>${sanitizeInlineHtml(b.text) || "<br>"}</blockquote>`;
      }
      if (b.type === "list" && Array.isArray(b.items)) {
        const tag = b.ordered ? "ol" : "ul";
        const lis = b.items.map((item) => `<li>${sanitizeInlineHtml(item) || "<br>"}</li>`).join("");
        return `<${tag}>${lis}</${tag}>`;
      }
      if (b.type === "image") {
        const src = safeUrl(blockImageSrc(b));
        if (!src) return "";
        return `<p><img src="${escapeHtml(src)}" alt="${escapeHtml(b.alt || "")}"></p>`;
      }
      return `<p>${sanitizeInlineHtml(b.text) || "<br>"}</p>`;
    })
    .join("");

  return html || "<p><br></p>";
}

const BLOCK_TAGS = new Set(["P", "DIV", "SECTION", "ARTICLE", "H1", "H2", "H3", "H4", "H5", "H6", "BLOCKQUOTE", "UL", "OL", "TABLE", "FIGURE", "PRE", "HR"]);

function hasBlockChild(el: Element): boolean {
  return Array.from(el.children).some((c) => BLOCK_TAGS.has(c.tagName));
}

function imageBlock(img: HTMLImageElement): ContentBlock | null {
  const src = safeUrl(img.getAttribute("src"));
  if (!src) return null;
  const alt = img.getAttribute("alt") || "";
  return { type: "image", image: src, ...(alt ? { alt } : {}) };
}

/**
 * Splits an inline-content element at its images so text before/after keeps its order.
 * `make` builds the text block from a holder element.
 */
function pushInlineWithImages(
  el: Element,
  blocks: ContentBlock[],
  make: (html: string) => ContentBlock,
) {
  let holder = document.createElement("div");
  const flush = () => {
    const html = nodeToInlineHtml(holder);
    if (hasVisibleText(html)) blocks.push(make(html));
    holder = document.createElement("div");
  };

  Array.from(el.childNodes).forEach((child) => {
    if (child.nodeType === Node.ELEMENT_NODE) {
      const c = child as Element;
      const imgs: HTMLImageElement[] =
        c.tagName === "IMG" ? [c as HTMLImageElement] : Array.from(c.querySelectorAll("img"));
      if (imgs.length) {
        flush();
        imgs.forEach((img) => {
          const b = imageBlock(img);
          if (b) blocks.push(b);
        });
        // keep any text that shared the wrapper with the image
        const clone = c.cloneNode(true) as Element;
        clone.querySelectorAll("img").forEach((i) => i.remove());
        if (clone.tagName !== "IMG") holder.appendChild(clone);
        flush();
        return;
      }
    }
    holder.appendChild(child.cloneNode(true));
  });
  flush();
}

export function domToBlocks(container: Element): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  // loose inline nodes directly under the container (no <p> around them)
  let loose = document.createElement("div");

  const flushLoose = () => {
    if (loose.childNodes.length) {
      pushInlineWithImages(loose, blocks, (text) => ({ type: "paragraph", text }));
      loose = document.createElement("div");
    }
  };

  Array.from(container.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      loose.appendChild(node.cloneNode(true));
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const el = node as HTMLElement;
    const tag = el.tagName.toUpperCase();

    if (!BLOCK_TAGS.has(tag) && tag !== "IMG" && !hasBlockChild(el)) {
      if (tag === "BR") {
        flushLoose();
        return;
      }
      loose.appendChild(el.cloneNode(true));
      return;
    }

    flushLoose();

    if (tag === "IMG") {
      const b = imageBlock(el as HTMLImageElement);
      if (b) blocks.push(b);
      return;
    }

    if (/^H[1-6]$/.test(tag)) {
      const level = Math.min(Number(tag[1]), 3);
      pushInlineWithImages(el, blocks, (text) => ({ type: "heading", level, text }));
      return;
    }

    if (tag === "BLOCKQUOTE") {
      pushInlineWithImages(el, blocks, (text) => ({ type: "quote", text }));
      return;
    }

    if (tag === "UL" || tag === "OL") {
      const items = Array.from(el.children)
        .filter((li) => li.tagName === "LI")
        .map((li) => nodeToInlineHtml(li))
        .filter(hasVisibleText);
      if (items.length) {
        blocks.push({ type: "list", items, ...(tag === "OL" ? { ordered: true } : {}) });
      }
      el.querySelectorAll("img").forEach((img) => {
        const b = imageBlock(img);
        if (b) blocks.push(b);
      });
      return;
    }

    if (tag === "HR") return;

    if (!/^(P|PRE|TABLE)$/.test(tag) && hasBlockChild(el)) {
      blocks.push(...domToBlocks(el));
      return;
    }

    // P, DIV without block children, PRE, TABLE ...
    pushInlineWithImages(el, blocks, (text) => ({ type: "paragraph", text }));
  });

  flushLoose();
  return blocks;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function ContentBlocksEditor({
  label = "FULL ARTICLE CONTENT *",
  blocks,
  onChange,
}: ContentBlocksEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const savedRange = useRef<Range | null>(null);
  // JSON of the blocks this editor last emitted (or rendered), to tell our own
  // updates apart from external ones (initial fetch, reorder) without resetting the caret.
  const lastSynced = useRef<string | null>(null);
  const onChangeRef = useRef(onChange);
  const [toolbar, setToolbar] = useState<ToolbarState>(EMPTY_TOOLBAR);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const currentBlocks = Array.isArray(blocks) ? blocks : [];

  // Render blocks into the editor when they change from outside.
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const json = JSON.stringify(currentBlocks);
    if (json === lastSynced.current) return;
    lastSynced.current = json;
    editor.innerHTML = blocksToHtml(currentBlocks);
    savedRange.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocks]);

  const emitChange = useCallback(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const parsed = domToBlocks(editor);
    const json = JSON.stringify(parsed);
    if (json === lastSynced.current) return;
    lastSynced.current = json;
    onChangeRef.current(parsed);
  }, []);

  const refreshToolbar = useCallback(() => {
    try {
      const raw = String(document.queryCommandValue("formatBlock") || "p").toLowerCase().replace(/[<>]/g, "");
      const format: BlockFormat = (["h1", "h2", "h3", "blockquote"] as const).includes(raw as never)
        ? (raw as BlockFormat)
        : "p";
      setToolbar({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        strikeThrough: document.queryCommandState("strikeThrough"),
        ul: document.queryCommandState("insertUnorderedList"),
        ol: document.queryCommandState("insertOrderedList"),
        format,
      });
    } catch {
      /* queryCommand* can throw in some browsers when nothing is selected */
    }
  }, []);

  // Remember the last selection inside the editor so toolbar actions, the format
  // dropdown and the (async) image upload apply where the user was typing.
  useEffect(() => {
    const onSelectionChange = () => {
      const editor = editorRef.current;
      const sel = window.getSelection();
      if (!editor || !sel || sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      if (editor.contains(range.commonAncestorContainer)) {
        savedRange.current = range.cloneRange();
        refreshToolbar();
      }
    };
    document.addEventListener("selectionchange", onSelectionChange);
    return () => document.removeEventListener("selectionchange", onSelectionChange);
  }, [refreshToolbar]);

  const restoreSelection = () => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus({ preventScroll: true });
    try {
      document.execCommand("defaultParagraphSeparator", false, "p");
    } catch {
      /* not supported everywhere */
    }
    const sel = window.getSelection();
    if (!sel) return;
    let range = savedRange.current;
    if (!range || !editor.contains(range.commonAncestorContainer)) {
      // No usable selection: put the caret at the end of the content.
      range = document.createRange();
      range.selectNodeContents(editor);
      range.collapse(false);
    }
    sel.removeAllRanges();
    sel.addRange(range);
  };

  const execCmd = (command: string, value?: string) => {
    restoreSelection();
    document.execCommand(command, false, value);
    emitChange();
    refreshToolbar();
  };

  const setBlockFormat = (format: BlockFormat) => {
    // Turn lists off first, formatBlock inside a <li> gives odd results.
    restoreSelection();
    if (document.queryCommandState("insertUnorderedList")) document.execCommand("insertUnorderedList");
    if (document.queryCommandState("insertOrderedList")) document.execCommand("insertOrderedList");
    execCmd("formatBlock", `<${format}>`);
  };

  const toggleQuote = () => setBlockFormat(toolbar.format === "blockquote" ? "p" : "blockquote");

  const handleLinkInsert = () => {
    const input = window.prompt("Enter link URL (e.g. https://example.com):");
    if (input === null) return;
    const url = safeUrl(input);
    if (!url) {
      toast.error("Please enter a valid http(s), mailto: or tel: link.");
      return;
    }
    restoreSelection();
    const sel = window.getSelection();
    if (sel && sel.rangeCount && !sel.getRangeAt(0).collapsed) {
      document.execCommand("createLink", false, url);
    } else {
      // Nothing selected: insert the URL itself as the link text.
      document.execCommand(
        "insertHTML",
        false,
        `<a href="${escapeHtml(url)}">${escapeHtml(input.trim())}</a>&nbsp;`,
      );
    }
    emitChange();
  };

  const clearFormatting = () => {
    restoreSelection();
    document.execCommand("removeFormat");
    document.execCommand("unlink");
    emitChange();
    refreshToolbar();
  };

  const handleImageFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    // Reset so picking the same file again still fires onChange.
    input.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading("Uploading image...");
    try {
      const urls = await uploadFiles([file]);
      const url = urls[0] ? safeUrl(urls[0]) : null;
      if (!url) throw new Error("Upload returned no URL");
      restoreSelection();
      document.execCommand("insertHTML", false, `<img src="${escapeHtml(url)}" alt=""><p><br></p>`);
      emitChange();
      // Re-render normalized blocks so the image sits on its own line.
      const editor = editorRef.current;
      if (editor) {
        editor.innerHTML = blocksToHtml(domToBlocks(editor));
        savedRange.current = null;
      }
      toast.success("Image inserted!", { id: toastId });
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Image upload failed.", { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  // Paste: keep structure and basic formatting, drop Word/Docs styles and scripts.
  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const html = e.clipboardData.getData("text/html");
    const text = e.clipboardData.getData("text/plain");
    e.preventDefault();
    if (html) {
      const tmp = document.createElement("div");
      tmp.innerHTML = html;
      const pasted = domToBlocks(tmp);
      // A single paragraph is pasted inline so it doesn't split the current line.
      const cleaned =
        pasted.length === 1 && pasted[0].type === "paragraph"
          ? sanitizeInlineHtml(pasted[0].text)
          : blocksToHtml(pasted);
      document.execCommand("insertHTML", false, cleaned);
    } else if (text) {
      document.execCommand("insertText", false, text);
    }
    emitChange();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!(e.metaKey || e.ctrlKey)) return;
    const key = e.key.toLowerCase();
    if (key === "k") {
      e.preventDefault();
      handleLinkInsert();
    }
    // Cmd/Ctrl+B/I/U are handled natively by contentEditable; input fires afterwards.
  };

  const btn = (active: boolean) =>
    `p-1.5 rounded cursor-pointer text-sm transition-colors ${
      active
        ? "bg-[#a0004f]/10 text-[#a0004f]"
        : "text-gray-700 hover:text-black hover:bg-gray-200/50"
    }`;

  // Keep focus (and the selection) in the editor when a toolbar button is pressed.
  const keepFocus = (e: React.MouseEvent) => e.preventDefault();

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
          {label}
        </label>
      )}

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageFileSelect}
        accept="image/*"
        className="hidden"
      />

      <div className="border border-gray-200 rounded-[20px] bg-white overflow-hidden shadow-2xs transition-all focus-within:border-[#a0004f] focus-within:ring-1 focus-within:ring-[#a0004f]">
        <div className="bg-gray-50/80 border-b border-gray-200/70 px-4 py-2.5 flex flex-wrap items-center gap-1.5">
          <div className="relative flex items-center mr-1">
            <select
              value={toolbar.format}
              onChange={(e) => setBlockFormat(e.target.value as BlockFormat)}
              className="bg-transparent text-sm font-semibold text-gray-800 pr-5 py-1 focus:outline-none cursor-pointer appearance-none"
              title="Text style"
            >
              <option value="p">Normal</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
              <option value="blockquote">Quote</option>
            </select>
            <span className="pointer-events-none text-gray-400 text-xs ml-1">↕</span>
          </div>

          <div className="h-4 w-px bg-gray-200 mx-1" />

          <button type="button" onMouseDown={keepFocus} onClick={() => execCmd("bold")} className={btn(toolbar.bold)} title="Bold (Ctrl/⌘+B)">
            <Bold size={16} />
          </button>
          <button type="button" onMouseDown={keepFocus} onClick={() => execCmd("italic")} className={btn(toolbar.italic)} title="Italic (Ctrl/⌘+I)">
            <Italic size={16} />
          </button>
          <button type="button" onMouseDown={keepFocus} onClick={() => execCmd("underline")} className={btn(toolbar.underline)} title="Underline (Ctrl/⌘+U)">
            <UnderlineIcon size={16} />
          </button>
          <button type="button" onMouseDown={keepFocus} onClick={() => execCmd("strikeThrough")} className={btn(toolbar.strikeThrough)} title="Strikethrough">
            <StrikethroughIcon size={16} />
          </button>
          <button type="button" onMouseDown={keepFocus} onClick={toggleQuote} className={btn(toolbar.format === "blockquote")} title="Quote">
            <QuoteIcon size={16} />
          </button>

          <div className="h-4 w-px bg-gray-200 mx-1" />

          <button type="button" onMouseDown={keepFocus} onClick={() => execCmd("insertOrderedList")} className={btn(toolbar.ol)} title="Numbered List">
            <ListOrdered size={16} />
          </button>
          <button type="button" onMouseDown={keepFocus} onClick={() => execCmd("insertUnorderedList")} className={btn(toolbar.ul)} title="Bullet List">
            <ListIcon size={16} />
          </button>

          <div className="h-4 w-px bg-gray-200 mx-1" />

          <button type="button" onMouseDown={keepFocus} onClick={handleLinkInsert} className={btn(false)} title="Insert Link (Ctrl/⌘+K)">
            <LinkIcon size={16} />
          </button>
          <button
            type="button"
            onMouseDown={keepFocus}
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className={`${btn(false)} disabled:opacity-40 disabled:cursor-wait`}
            title="Upload Image"
          >
            <ImageIcon size={16} />
          </button>

          <button
            type="button"
            onMouseDown={keepFocus}
            onClick={clearFormatting}
            className="text-gray-500 hover:text-red-500 p-1.5 rounded hover:bg-gray-200/50 cursor-pointer text-sm transition-colors ml-auto"
            title="Clear Formatting"
          >
            <RemoveFormatting size={16} />
          </button>
        </div>

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitChange}
          onBlur={emitChange}
          onPaste={handlePaste}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            try {
              document.execCommand("defaultParagraphSeparator", false, "p");
            } catch {
              /* ignore */
            }
          }}
          className="cbe-content p-6 min-h-[220px] font-sans text-sm text-gray-800 outline-none leading-relaxed cursor-text max-w-none"
        />
      </div>
    </div>
  );
}
