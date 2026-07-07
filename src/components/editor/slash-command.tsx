"use client";

import { Extension, type Range } from "@tiptap/core";
import { ReactRenderer } from "@tiptap/react";
import Suggestion from "@tiptap/suggestion";
import {
  CheckSquareIcon,
  Code2Icon,
  Heading2Icon,
  Heading3Icon,
  ImageIcon,
  InfoIcon,
  ListIcon,
  ListOrderedIcon,
  MinusIcon,
  QuoteIcon,
  TableIcon,
  TextIcon,
  YoutubeIcon,
  type LucideIcon,
} from "lucide-react";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import type { Editor } from "@tiptap/react";

type CommandProps = { editor: Editor; range: Range };

type SlashItem = {
  title: string;
  subtitle: string;
  Icon: LucideIcon;
  keywords: string;
  run: (props: CommandProps) => void;
};

const ITEMS: SlashItem[] = [
  {
    title: "Text",
    subtitle: "Plain paragraph",
    Icon: TextIcon,
    keywords: "paragraph text body",
    run: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setParagraph().run(),
  },
  {
    title: "Heading 2",
    subtitle: "Section heading",
    Icon: Heading2Icon,
    keywords: "h2 heading title section",
    run: ({ editor, range }) =>
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .toggleHeading({ level: 2 })
        .run(),
  },
  {
    title: "Heading 3",
    subtitle: "Sub-section heading",
    Icon: Heading3Icon,
    keywords: "h3 heading subsection",
    run: ({ editor, range }) =>
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .toggleHeading({ level: 3 })
        .run(),
  },
  {
    title: "Bullet list",
    subtitle: "Unordered list",
    Icon: ListIcon,
    keywords: "bullet unordered list ul",
    run: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleBulletList().run(),
  },
  {
    title: "Numbered list",
    subtitle: "Ordered list",
    Icon: ListOrderedIcon,
    keywords: "ordered numbered list ol",
    run: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleOrderedList().run(),
  },
  {
    title: "Task list",
    subtitle: "Checklist with checkboxes",
    Icon: CheckSquareIcon,
    keywords: "task todo checklist checkbox",
    run: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleTaskList().run(),
  },
  {
    title: "Quote",
    subtitle: "Blockquote",
    Icon: QuoteIcon,
    keywords: "quote blockquote citation",
    run: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleBlockquote().run(),
  },
  {
    title: "Code block",
    subtitle: "Syntax-highlighted code",
    Icon: Code2Icon,
    keywords: "code block pre snippet",
    run: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleCodeBlock().run(),
  },
  {
    title: "Callout",
    subtitle: "Highlighted note",
    Icon: InfoIcon,
    keywords: "callout note tip info admonition",
    run: ({ editor, range }) =>
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setCallout({ variant: "info" })
        .run(),
  },
  {
    title: "Divider",
    subtitle: "Horizontal rule",
    Icon: MinusIcon,
    keywords: "divider hr rule separator",
    run: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setHorizontalRule().run(),
  },
  {
    title: "Table",
    subtitle: "3x3 table with header",
    Icon: TableIcon,
    keywords: "table grid rows columns",
    run: ({ editor, range }) =>
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
        .run(),
  },
  {
    title: "Image",
    subtitle: "Embed an image by URL",
    Icon: ImageIcon,
    keywords: "image picture photo url",
    run: ({ editor, range }) => {
      const url = window.prompt("Image URL");
      const chain = editor.chain().focus().deleteRange(range);
      if (url) chain.setImage({ src: url }).run();
      else chain.run();
    },
  },
  {
    title: "YouTube",
    subtitle: "Embed a YouTube video",
    Icon: YoutubeIcon,
    keywords: "youtube video embed url",
    run: ({ editor, range }) => {
      const url = window.prompt("YouTube URL");
      const chain = editor.chain().focus().deleteRange(range);
      if (url) chain.setYoutubeVideo({ src: url }).run();
      else chain.run();
    },
  },
];

type SlashListHandle = { onKeyDown: (event: KeyboardEvent) => boolean };

const SlashList = forwardRef<
  SlashListHandle,
  { items: SlashItem[]; command: (item: SlashItem) => void }
>(function SlashList({ items, command }, ref) {
  const [selected, setSelected] = useState(0);

  useEffect(() => setSelected(0), [items]);

  useImperativeHandle(ref, () => ({
    onKeyDown: (event) => {
      if (event.key === "ArrowDown") {
        setSelected((current) => (current + 1) % items.length);
        return true;
      }
      if (event.key === "ArrowUp") {
        setSelected((current) => (current + items.length - 1) % items.length);
        return true;
      }
      if (event.key === "Enter") {
        const item = items[selected];
        if (item) command(item);
        return true;
      }
      return false;
    },
  }));

  if (items.length === 0) {
    return (
      <div className="border-border/70 bg-popover text-muted-foreground w-72 border p-3 text-sm shadow-lg">
        No matches
      </div>
    );
  }

  return (
    <div className="border-border/70 bg-popover max-h-72 w-72 overflow-y-auto border p-1 shadow-lg">
      {items.map((item, index) => {
        const Icon = item.Icon;
        return (
          <button
            key={item.title}
            type="button"
            onMouseEnter={() => setSelected(index)}
            onClick={() => command(item)}
            className={`grid w-full grid-cols-[2rem_1fr] items-center gap-3 border border-transparent px-2 py-1.5 text-left transition-colors ${
              index === selected ? "border-border/60 bg-card/70" : ""
            }`}
          >
            <span className="border-border/60 bg-background/60 text-muted-foreground grid size-8 place-items-center border">
              <Icon className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">
                {item.title}
              </span>
              <span className="text-muted-foreground block truncate text-xs">
                {item.subtitle}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
});

export const SlashCommand = Extension.create({
  name: "slashCommand",

  addProseMirrorPlugins() {
    return [
      Suggestion<SlashItem>({
        editor: this.editor,
        char: "/",
        startOfLine: false,
        allowSpaces: false,
        items: ({ query }) => {
          const q = query.toLowerCase();
          return ITEMS.filter((item) =>
            `${item.title} ${item.keywords}`.toLowerCase().includes(q),
          ).slice(0, 10);
        },
        command: ({ editor, range, props }) => {
          props.run({ editor, range });
        },
        render: () => {
          let component: ReactRenderer<SlashListHandle> | null = null;
          let popup: HTMLDivElement | null = null;

          const position = (clientRect: (() => DOMRect | null) | null) => {
            if (!popup || !clientRect) return;
            const rect = clientRect();
            if (!rect) return;
            popup.style.top = `${rect.bottom + window.scrollY + 6}px`;
            popup.style.left = `${rect.left + window.scrollX}px`;
          };

          return {
            onStart: (props) => {
              component = new ReactRenderer(SlashList, {
                props: {
                  items: props.items,
                  command: (item: SlashItem) => props.command(item),
                },
                editor: props.editor,
              });
              popup = document.createElement("div");
              popup.style.position = "absolute";
              popup.style.zIndex = "60";
              popup.appendChild(component.element);
              document.body.appendChild(popup);
              position(props.clientRect ?? null);
            },
            onUpdate: (props) => {
              component?.updateProps({
                items: props.items,
                command: (item: SlashItem) => props.command(item),
              });
              position(props.clientRect ?? null);
            },
            onKeyDown: (props) => {
              if (props.event.key === "Escape") {
                popup?.remove();
                component?.destroy();
                return true;
              }
              return component?.ref?.onKeyDown(props.event) ?? false;
            },
            onExit: () => {
              popup?.remove();
              component?.destroy();
              popup = null;
              component = null;
            },
          };
        },
      }),
    ];
  },
});
