import { useEffect, useId, useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import RichTextField from "../../ui/RichTextField";
import Input from "../../ui/Input";

import type { FaqItem } from "../../../types/faq";

interface FAQEditorModalProps {
  open: boolean;

  item: FaqItem | null;
  categories: string[];

  onClose: () => void;

  onSave: (
    values: Partial<FaqItem>
  ) => Promise<void>;
}

export default function FAQEditorModal({
  open,
  item,
  categories,
  onClose,
  onSave,
}: FAQEditorModalProps) {
  const [question, setQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const [category, setCategory] =
    useState("");
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const categoryId = useId();

  const [isPublished, setIsPublished] =
    useState(true);

  useEffect(() => {
    setAddingCategory(false);
    setNewCategory("");
    setCategoryError("");
    if (item) {
      setQuestion(item.question);
      setAnswer(item.answer);
      setCategory(item.category || "");
      setIsPublished(item.is_published);
    } else {
      setQuestion("");
      setAnswer("");
      setCategory("");
      setIsPublished(true);
    }
  }, [item, open]);

  async function handleSubmit() {
    let savedCategory = category || item?.category;
    if (addingCategory) {
      const name = newCategory.trim().replace(/\s+/g, " ");
      const normalize = (value: string) =>
        value.trim().replace(/\s+/g, " ").normalize("NFC").toLocaleLowerCase("cs");
      savedCategory = categories.find((existing) => normalize(existing) === normalize(name)) ?? name;
    }

    if ((addingCategory || !item) && !savedCategory?.trim()) {
      setCategoryError(addingCategory ? "Zadejte název nové kategorie." : "Vyberte kategorii.");
      return;
    }

    await onSave({
      question,
      answer,
      category: savedCategory,
      is_published: isPublished,
    });
  }

  return (
    <Modal
      open={open}
      title={
        item ? "Upravit FAQ" : "Nové FAQ"
      }
      onClose={onClose}
    >
      <div className="faq-form">
        <Input
          label="Otázka"
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
        />

        <RichTextField key={item?.id ?? "new"} label="Odpověď" value={answer} onChange={setAnswer} variant="faq" />

        <div className="input-group">
          <label className="input-label" htmlFor={categoryId}>Kategorie</label>
          <select
            id={categoryId}
            className={`input${categoryError && !addingCategory ? " error" : ""}`}
            value={addingCategory ? "new" : category ? `existing:${category}` : ""}
            aria-invalid={Boolean(categoryError) && !addingCategory}
            aria-describedby={categoryError && !addingCategory ? `${categoryId}-error` : undefined}
            onChange={(event) => {
              const value = event.target.value;
              setAddingCategory(value === "new");
              setCategoryError("");
              if (value !== "new") setCategory(value.slice("existing:".length));
            }}
          >
            <option value="" disabled>{item ? "Bez kategorie" : "Vyberte kategorii"}</option>
            {category && !categories.includes(category) && (
              <option value={`existing:${category}`}>{category.trim() || "Bez kategorie"}</option>
            )}
            {categories.map((name) => <option key={name} value={`existing:${name}`}>{name}</option>)}
            <option value="new">+ Nová kategorie…</option>
          </select>
          {categoryError && !addingCategory && <p id={`${categoryId}-error`} className="input-error" role="alert">{categoryError}</p>}
        </div>
        {addingCategory && (
          <div className="input-group">
            <label className="input-label" htmlFor={`${categoryId}-new`}>Název nové kategorie</label>
            <input
              id={`${categoryId}-new`}
              className={`input${categoryError ? " error" : ""}`}
              value={newCategory}
              aria-invalid={Boolean(categoryError)}
              aria-describedby={categoryError ? `${categoryId}-error` : undefined}
              onChange={(event) => {
                setNewCategory(event.target.value);
                setCategoryError("");
              }}
            />
            {categoryError && <p id={`${categoryId}-error`} className="input-error" role="alert">{categoryError}</p>}
          </div>
        )}

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) =>
              setIsPublished(e.target.checked)
            }
          />

          Publikováno
        </label>

        <div className="faq-form-actions">
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Zrušit
          </Button>

          <Button onClick={handleSubmit}>
            Uložit
          </Button>
        </div>
      </div>
    </Modal>
  );
}
