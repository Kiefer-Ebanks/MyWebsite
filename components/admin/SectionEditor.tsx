"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { publish, removeFiles } from "@/lib/admin";
import { Fields } from "./Fields";
import type { Row, Section } from "./sections";
import { message, slugify, tidy } from "./util";

export function SectionEditor({
  db,
  section,
  onDirty,
}: {
  db: SupabaseClient;
  section: Section;
  onDirty: (dirty: boolean) => void;
}) {
  const { table, noun } = section;
  const [rows, setRows] = useState<Row[]>();
  const [draft, setDraft] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    db.from(table)
      .select("*")
      .order("position")
      .then((result) => {
        if (!active) return;
        if (result.error) setError(result.error.message);
        else setRows(result.data);
      });
    return () => {
      active = false;
    };
  }, [db, table]);

  /** Runs a change, then refreshes the public site and says how it went. */
  const run = async (change: () => Promise<void>) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await change();
      setNotice(await publish(db));
    } catch (problem) {
      setError(message(problem));
    }
    setBusy(false);
  };

  const close = () => {
    setDraft(null);
    onDirty(false);
  };

  const images = (row?: Row) =>
    row && section.imageKey ? [row[section.imageKey] as string] : [];

  const save = (values: Row) =>
    run(async () => {
      const row = tidy(values) as Row;
      if (table === "projects") row.slug = slugify((row.slug || row.title) as string);
      const missing = section.fields.find((field) => field.required && !row[field.key]);
      if (missing) throw new Error(`${missing.label} is missing.`);

      const query = row.id
        ? db.from(table).update(row).eq("id", row.id)
        : db.from(table).insert(row);
      const { data, error: failed } = await query.select().single();
      if (failed) {
        throw new Error(
          failed.code === "23505"
            ? "Another project already uses this page address."
            : failed.message,
        );
      }

      const before = rows!.find((item) => item.id === row.id);
      setRows(
        [...rows!.filter((item) => item !== before), data as Row].sort(
          (a, b) => a.position - b.position,
        ),
      );
      close();
      const kept = images(data as Row);
      await removeFiles(db, images(before).filter((url) => !kept.includes(url)));
    });

  const remove = (row: Row) =>
    run(async () => {
      const { error: failed } = await db.from(table).delete().eq("id", row.id!);
      if (failed) throw new Error(failed.message);
      setRows(rows!.filter((item) => item.id !== row.id));
      close();
      await removeFiles(db, images(row));
    });

  /** The nearest item in the given direction that this one can trade places with. */
  const neighbor = (index: number, step: 1 | -1) => {
    const key = section.groupKey;
    for (let i = index + step; rows![i]; i += step) {
      if (!key || rows![i][key] === rows![index][key]) return i;
    }
    return -1;
  };

  const move = (index: number, to: number) =>
    run(async () => {
      const next = [...rows!];
      [next[index], next[to]] = [next[to], next[index]];
      const ordered = next.map((row, position) => ({ ...row, position }));
      const changed = ordered.filter((row, i) => row.position !== next[i].position);
      const results = await Promise.all(
        changed.map((row) =>
          db.from(table).update({ position: row.position }).eq("id", row.id!),
        ),
      );
      const failed = results.find((result) => result.error);
      if (failed) throw new Error(failed.error!.message);
      setRows(ordered);
    });

  const add = () => {
    const positions = rows!.map((row) => row.position);
    setNotice("");
    setError("");
    setDraft({
      ...section.empty,
      position: section.newestFirst
        ? Math.min(1, ...positions) - 1
        : Math.max(-1, ...positions) + 1,
    });
  };

  if (!rows) return <p role="status">{error || "Loading"}</p>;

  const status = (
    <>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {notice && <p className="admin-notice" role="status">{notice}</p>}
    </>
  );

  if (draft) {
    return (
      <Editor
        db={db}
        section={section}
        start={draft}
        busy={busy}
        status={status}
        onDirty={onDirty}
        onSave={save}
        onDelete={remove}
        onCancel={close}
      />
    );
  }

  return (
    <>
      <div className="admin-title">
        <h1>{section.label}</h1>
        <button type="button" className="button" onClick={add}>
          Add {noun}
        </button>
      </div>
      {status}
      <ul className="admin-list">
        {rows.map((row, index) => {
          const title = row[section.titleKey] as string;
          const up = neighbor(index, -1);
          const down = neighbor(index, 1);
          const image = section.imageKey && (row[section.imageKey] as string);
          return (
            <li key={row.id}>
              {section.imageKey && (
                <div className={section.groupKey ? "admin-thumb icon" : "admin-thumb"}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {image && <img src={image} alt="" loading="lazy" />}
                </div>
              )}
              <button
                type="button"
                className="admin-row"
                onClick={() => {
                  setNotice("");
                  setError("");
                  setDraft(row);
                }}
              >
                <strong>{title}</strong>
                {section.subtitleKey && <span>{row[section.subtitleKey] as string}</span>}
                {row.featured === true && <span>On the home page</span>}
              </button>
              <button
                type="button"
                className="admin-move"
                aria-label={`Move ${title} up`}
                disabled={busy || up === -1}
                onClick={() => move(index, up)}
              >
                ↑
              </button>
              <button
                type="button"
                className="admin-move"
                aria-label={`Move ${title} down`}
                disabled={busy || down === -1}
                onClick={() => move(index, down)}
              >
                ↓
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Editor({
  db,
  section,
  start,
  busy,
  status,
  onDirty,
  onSave,
  onDelete,
  onCancel,
}: {
  db: SupabaseClient;
  section: Section;
  start: Row;
  busy: boolean;
  status: React.ReactNode;
  onDirty: (dirty: boolean) => void;
  onSave: (row: Row) => void;
  onDelete: (row: Row) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState(start);
  const [uploading, setUploading] = useState(false);
  const [confirming, setConfirming] = useState(false);

  return (
    <form
      className="admin-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(values);
      }}
    >
      <h1>
        {start.id ? "Edit" : "Add"} {section.noun}
      </h1>
      <Fields
        db={db}
        folder={section.table}
        fields={section.fields}
        values={values}
        onUploading={setUploading}
        onChange={(changes) => {
          setValues((now) => ({ ...now, ...changes }));
          onDirty(true);
        }}
      />
      {status}
      <div className="admin-actions">
        <button className="button" disabled={busy || uploading}>
          {busy ? "Saving" : "Save"}
        </button>
        <button type="button" className="button outline" disabled={busy} onClick={onCancel}>
          Cancel
        </button>
        {start.id && (
          <button
            type="button"
            className="admin-link danger"
            disabled={busy}
            onClick={() => (confirming ? onDelete(start) : setConfirming(true))}
          >
            {confirming ? `Yes, delete this ${section.noun}` : "Delete"}
          </button>
        )}
      </div>
    </form>
  );
}
