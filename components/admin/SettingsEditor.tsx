"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { useState } from "react";
import { publish } from "@/lib/admin";
import type { Settings } from "@/lib/types";
import { Fields } from "./Fields";
import { SETTINGS_FIELDS } from "./sections";
import { tidy } from "./util";

export function SettingsEditor({
  db,
  settings,
  onSaved,
  onDirty,
}: {
  db: SupabaseClient;
  settings: Settings;
  onSaved: (settings: Settings) => void;
  onDirty: (dirty: boolean) => void;
}) {
  const [values, setValues] = useState<Record<string, unknown>>(settings);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    // Only these fields, so an open form can't undo a newer resume upload.
    const changes = tidy(
      Object.fromEntries(SETTINGS_FIELDS.map(({ key }) => [key, values[key]])),
    );
    const result = await db.from("settings").update(changes).eq("id", 1).select().single();
    if (result.error) {
      setError(result.error.message);
    } else {
      setError("");
      onSaved(result.data);
      onDirty(false);
      setNotice(await publish(db));
    }
    setBusy(false);
  };

  return (
    <form className="admin-form" onSubmit={save}>
      <h1>Contact and site</h1>
      <Fields
        db={db}
        folder="settings"
        fields={SETTINGS_FIELDS}
        values={values}
        onUploading={setBusy}
        onChange={(changes) => {
          setValues((now) => ({ ...now, ...changes }));
          setNotice("");
          onDirty(true);
        }}
      />
      {error && <p className="admin-error" role="alert">{error}</p>}
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      <div className="admin-actions">
        <button className="button" disabled={busy}>
          {busy ? "Saving" : "Save"}
        </button>
      </div>
    </form>
  );
}
