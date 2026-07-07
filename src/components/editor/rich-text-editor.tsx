"use client";

import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import {
  TableKit,
} from "@tiptap/extension-table";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import TextAlign from "@tiptap/extension-text-align";
import Youtube from "@tiptap/extension-youtube";
import { EditorContent, useEditor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";
import { common, createLowlight } from "lowlight";
import {
  BoldIcon,
  CodeIcon,
  HighlighterIcon,
  ItalicIcon,
  LinkIcon,
  StrikethroughIcon,
  UnderlineIcon,
} from "lucide-react";

import { Callout } from "./callout";
import { SlashCommand } from "./slash-command";
import { Toolbar } from "./toolbar";

const lowlight = createLowlight(common);

type RichTextEditorProps = {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
};

export function RichTextEditor({
  value,
  onChange,
  placeholder,
}: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        codeBlock: false,
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: { rel: "noreferrer nofollow", target: "_blank" },
        },
      }),
      Highlight,
      Image.configure({ inline: false, allowBase64: false }),
      Youtube.configure({ nocookie: true, width: 640, height: 360 }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({
        placeholder: placeholder ?? "Write the note. Type / for commands.",
      }),
      TableKit.configure({ table: { resizable: true } }),
      TaskList,
      TaskItem.configure({ nested: true }),
      CodeBlockLowlight.configure({ lowlight }),
      Callout,
      SlashCommand,
    ],
    content: value,
    editorProps: {
      attributes: {
        class: "prose dark:prose-invert tiptap max-w-none focus:outline-none",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  if (!editor) {
    return (
      <div className="border-border/65 bg-background/60 min-h-96 border p-4 text-sm text-muted-foreground">
        Loading editor...
      </div>
    );
  }

  const bubbleButtonClass =
    "grid size-8 place-items-center border border-transparent text-muted-foreground hover:text-foreground";

  return (
    <div className="border-border/65 bg-background/60 flex flex-col border">
      <Toolbar editor={editor} />

      <BubbleMenu
        editor={editor}
        className="border-border/70 bg-popover flex items-center gap-0.5 border p-1 shadow-lg"
      >
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={bubbleButtonClass}
          aria-label="Bold"
        >
          <BoldIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={bubbleButtonClass}
          aria-label="Italic"
        >
          <ItalicIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={bubbleButtonClass}
          aria-label="Underline"
        >
          <UnderlineIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={bubbleButtonClass}
          aria-label="Strikethrough"
        >
          <StrikethroughIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={bubbleButtonClass}
          aria-label="Inline code"
        >
          <CodeIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          className={bubbleButtonClass}
          aria-label="Highlight"
        >
          <HighlighterIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            const url = window.prompt("Link URL", "https://");
            if (url) editor.chain().focus().setLink({ href: url }).run();
          }}
          className={bubbleButtonClass}
          aria-label="Link"
        >
          <LinkIcon className="size-4" />
        </button>
      </BubbleMenu>

      <EditorContent editor={editor} />
    </div>
  );
}
