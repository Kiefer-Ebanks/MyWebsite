"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { useId, useState } from "react";
import { shrinkImage, upload } from "@/lib/admin";
import { PagesField } from "./PagesField";
import type { Field } from "./sections";
import { message } from "./util";

type Values = Record<string, unknown>;
type Change = (changes: Values) => void;

export function Fields({
  db,
  folder,
  fields,
  values,
  onChange,
  onUploading,
}: {
  db: SupabaseClient;
  folder: string;
  fields: Field[];
  values: Values;
  onChange: Change;
  onUploading: (busy: boolean) => void;
}) {
  return fields.map((field) =>
    field.type === "image" ? (
      <ImageField
        key={field.key}
        {...{ db, folder, field, values, onChange, onUploading }}
      />
    ) : field.type === "pages" ? (
      <PagesField
        key={field.key}
        {...{ db, folder, field, onUploading }}
        pages={values[field.key] as string[]}
        onChange={(pages) => onChange({ [field.key]: pages })}
      />
    ) : (
      <SimpleField
        key={field.key}
        field={field}
        value={values[field.key]}
        onChange={(value) => onChange({ [field.key]: value })}
      />
    ),
  );
}

function SimpleField({
  field,
  value,
  onChange,
}: {
  field: Exclude<Field, { type: "image" | "pages" }>;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  const id = useId();
  const hint = field.type === "list" ? (field.hint ?? "One per line.") : field.hint;
  const shared = {
    id,
    required: field.required,
    "aria-describedby": hint ? `${id}-hint` : undefined,
  };

  if (field.type === "checkbox") {
    return (
      <label className="admin-check">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
        {field.label}
      </label>
    );
  }

  return (
    <div className="admin-field">
      <label htmlFor={id}>{field.label}</label>
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {field.type === "text" && (
        <input
          {...shared}
          value={value as string}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {field.type === "textarea" && (
        <textarea
          {...shared}
          value={value as string}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {field.type === "list" && (
        <textarea
          {...shared}
          value={(value as string[]).join("\n")}
          onChange={(event) => onChange(event.target.value.split("\n"))}
        />
      )}
      {field.type === "select" && (
        <select
          {...shared}
          value={value as string}
          onChange={(event) => onChange(event.target.value)}
        >
          {field.options.map(([option, label]) => (
            <option key={option} value={option}>
              {label}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

function ImageField({
  db,
  folder,
  field,
  values,
  onChange,
  onUploading,
}: {
  db: SupabaseClient;
  folder: string;
  field: Extract<Field, { type: "image" }>;
  values: Values;
  onChange: Change;
  onUploading: (busy: boolean) => void;
}) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const url = values[field.key] as string;
  const { focusKey } = field;
  const [x, y] = focusKey ? (values[focusKey] as string).split(" ") : [];

  const choose = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    onUploading(true);
    setError("");
    try {
      const image = await shrinkImage(file);
      onChange({ [field.key]: await upload(db, folder, image, file.name) });
    } catch (problem) {
      setError(message(problem));
    }
    setBusy(false);
    onUploading(false);
  };

  // eslint-disable-next-line @next/next/no-img-element
  const picture = <img src={url} alt="" />;

  return (
    <div className="admin-field">
      <label htmlFor={id}>{field.label}</label>
      {field.hint && <small>{field.hint}</small>}
      {url && focusKey && (
        <>
          <small>Click the part of the picture that should always stay in view.</small>
          <button
            type="button"
            className="admin-focus"
            aria-label="Choose the part to keep in view"
            onClick={(event) => {
              const box = event.currentTarget.getBoundingClientRect();
              const percent = (at: number, size: number) =>
                `${Math.round(Math.min(1, Math.max(0, at / size)) * 100)}%`;
              // A key press has no position, so leave the point where it is.
              if (event.detail === 0) return;
              onChange({
                [focusKey]: `${percent(event.clientX - box.left, box.width)} ${percent(event.clientY - box.top, box.height)}`,
              });
            }}
          >
            {picture}
            <span style={{ left: x, top: y }} />
          </button>
        </>
      )}
      {url && !focusKey && (
        <div className={field.icon ? "admin-icon" : "admin-preview"}>{picture}</div>
      )}
      <div className="admin-actions">
        <input
          id={id}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml"
          onChange={choose}
          disabled={busy}
        />
        {url && !field.required && (
          <button type="button" className="admin-link" onClick={() => onChange({ [field.key]: "" })}>
            Remove
          </button>
        )}
      </div>
      {busy && <p role="status">Uploading</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}
    </div>
  );
}
