"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { useId, useState } from "react";
import { pdfToImages, shrinkImage, upload } from "@/lib/admin";
import type { Field } from "./sections";
import { message } from "./util";

/** Several pictures in order: add many at once, drag or use the arrows to sort. */
export function PagesField({
  db,
  folder,
  field,
  pages,
  onChange,
  onUploading,
}: {
  db: SupabaseClient;
  folder: string;
  field: Field;
  pages: string[];
  onChange: (pages: string[]) => void;
  onUploading: (busy: boolean) => void;
}) {
  const id = useId();
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [dragged, setDragged] = useState<string | null>(null);
  const busy = Boolean(progress);

  const add = async (event: React.ChangeEvent<HTMLInputElement>) => {
    // By name, so "page 2" comes before "page 10" whatever order they were picked in.
    const files = Array.from(event.target.files ?? []).sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { numeric: true }),
    );
    event.target.value = "";
    if (files.length === 0) return;
    onUploading(true);
    setError("");

    const added: string[] = [];
    try {
      for (const [index, file] of files.entries()) {
        setProgress(`Uploading ${index + 1} of ${files.length}`);
        const images =
          file.type === "application/pdf"
            ? await pdfToImages(file)
            : [await shrinkImage(file)];
        for (const image of images) added.push(await upload(db, folder, image, file.name));
      }
    } catch (problem) {
      setError(message(problem));
    }
    // Pages that made it are kept, even if a later one failed.
    if (added.length) onChange([...pages, ...added]);
    setProgress("");
    onUploading(false);
  };

  const move = (page: string, to: number) => {
    const next = pages.filter((item) => item !== page);
    next.splice(to, 0, page);
    onChange(next);
  };

  return (
    <div className="admin-field">
      <label htmlFor={id}>{field.label}</label>
      {field.hint && <small id={`${id}-hint`}>{field.hint}</small>}
      {pages.length > 0 && (
        <ol className="admin-pages">
          {pages.map((page, index) => (
            <li
              key={page}
              draggable={!busy}
              className={page === dragged ? "dragged" : undefined}
              onDragStart={(event) => {
                event.dataTransfer.effectAllowed = "move";
                setDragged(page);
              }}
              onDragEnd={() => setDragged(null)}
              onDragOver={(event) => {
                if (dragged) event.preventDefault();
              }}
              onDrop={(event) => {
                if (!dragged) return;
                event.preventDefault();
                move(dragged, index);
                setDragged(null);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page} alt={`Page ${index + 1}`} draggable={false} loading="lazy" />
              <strong>{index === 0 ? "1 (cover)" : index + 1}</strong>
              <div>
                <button
                  type="button"
                  className="admin-move"
                  aria-label={`Move page ${index + 1} earlier`}
                  disabled={busy || index === 0}
                  onClick={() => move(page, index - 1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="admin-move"
                  aria-label={`Move page ${index + 1} later`}
                  disabled={busy || index === pages.length - 1}
                  onClick={() => move(page, index + 1)}
                >
                  →
                </button>
                <button
                  type="button"
                  className="admin-move"
                  aria-label={`Remove page ${index + 1}`}
                  disabled={busy}
                  onClick={() => onChange(pages.filter((item) => item !== page))}
                >
                  ×
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}
      <input
        id={id}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,application/pdf"
        aria-describedby={field.hint ? `${id}-hint` : undefined}
        onChange={add}
        disabled={busy}
      />
      {busy && <p role="status">{progress}</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}
    </div>
  );
}
