import { useEffect, useMemo, useRef } from "react";
import {
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  CreateLink,
  ListsToggle,
  MDXEditor,
  Separator,
  UndoRedo,
  headingsPlugin,
  imagePlugin,
  linkDialogPlugin,
  linkPlugin,
  listsPlugin,
  quotePlugin,
  toolbarPlugin,
  type MDXEditorMethods,
} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";

export interface MarkdownEditorProps {
  label: string;
  value: string;
  variant: "faq" | "article";
  onChange: (value: string) => void;
  onError: () => void;
}

export default function MarkdownEditor({ label, value, variant, onChange, onError }: MarkdownEditorProps) {
  const editor = useRef<MDXEditorMethods>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const lastValue = useRef(value);
  const plugins = useMemo(() => [
    headingsPlugin({ allowedHeadingLevels: [2, 3, 4] }),
    listsPlugin(),
    quotePlugin(),
    linkPlugin(),
    linkDialogPlugin(),
    imagePlugin({ disableImageSettingsButton: true }),
    toolbarPlugin({
      toolbarContents: () => (
        <>
          <UndoRedo />
          <Separator />
          {variant === "article" && <BlockTypeSelect />}
          <BoldItalicUnderlineToggles options={["Bold", "Italic"]} />
          <ListsToggle options={["bullet", "number"]} />
          <CreateLink />
        </>
      ),
    }),
  ], [variant]);

  useEffect(() => {
    if (lastValue.current === value) return;
    lastValue.current = value;
    editor.current?.setMarkdown(value);
  }, [value]);

  useEffect(() => {
    wrapper.current?.querySelector('[contenteditable="true"]')?.setAttribute("aria-label", label);
  }, [label]);

  return (
    <div className={`admin-markdown admin-markdown-${variant}`} ref={wrapper}>
      <MDXEditor
        ref={editor}
        markdown={value}
        plugins={plugins}
        suppressHtmlProcessing
        onError={onError}
        onChange={(markdown, initialNormalize) => {
          if (initialNormalize) return;
          lastValue.current = markdown;
          onChange(markdown);
        }}
      />
    </div>
  );
}
