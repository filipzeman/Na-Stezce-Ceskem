import { useEffect, useId, useState, type ComponentType } from "react";
import type { MarkdownEditorProps } from "./MarkdownEditor";

interface RichTextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  variant: "faq" | "article";
}

function containsHtml(markdown: string) {
  return /<\/?[a-z][\w-]*(?:\s[^<>]*|\/)?>/i.test(markdown);
}

export default function RichTextField({ label, value, onChange, variant }: RichTextFieldProps) {
  const id = useId();
  const [Editor, setEditor] = useState<ComponentType<MarkdownEditorProps>>();
  const [error, setError] = useState("");
  const hasHtml = containsHtml(value);
  const unavailable = error || (hasHtml ? "Tento starší obsah nelze upravit ve vizuálním editoru. Zůstane uložený beze změny." : "");

  useEffect(() => {
    let current = true;
    import("./MarkdownEditor").then(({ default: component }) => {
      if (current) setEditor(() => component);
    }).catch(() => {
      if (current) setError("Editor se nepodařilo načíst. Zavřete formulář a zkuste to znovu.");
    });
    return () => { current = false; };
  }, []);

  return (
    <div className="input-group rich-text-field" role="group" aria-labelledby={`${id}-label`}>
      <span className="input-label" id={`${id}-label`}>{label}</span>
      {Editor && !unavailable ? (
        <Editor
          label={label}
          value={value}
          onChange={onChange}
          variant={variant}
          onError={() => setError("Tento obsah nelze upravit ve vizuálním editoru. Zůstane uložený beze změny.")}
        />
      ) : (
        <p className="rich-text-note" role="status">{unavailable || "Načítám editor…"}</p>
      )}
    </div>
  );
}
