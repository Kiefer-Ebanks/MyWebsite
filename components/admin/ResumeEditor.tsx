"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { useState } from "react";
import { pdfToImages, publish, removeFiles, upload } from "@/lib/admin";
import { RESUME_PATH } from "@/lib/site";
import type { Settings } from "@/lib/types";
import { message } from "./util";

export function ResumeEditor({
  db,
  settings,
  onSaved,
}: {
  db: SupabaseClient;
  settings: Settings;
  onSaved: (settings: Settings) => void;
}) {
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const choose = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setNotice("");
    setError("");
    try {
      setBusy("Reading the PDF");
      const pages = await pdfToImages(file);
      setBusy("Uploading");
      const [resume_pdf, ...resume_pages] = await Promise.all(
        [file, ...pages].map((blob) => upload(db, "resume", blob, file.name)),
      );
      const result = await db
        .from("settings")
        .update({ resume_pdf, resume_pages })
        .eq("id", 1)
        .select()
        .single();
      if (result.error) throw new Error(result.error.message);
      onSaved(result.data);
      setNotice(await publish(db));
      await removeFiles(db, [settings.resume_pdf, ...settings.resume_pages]);
    } catch (problem) {
      setError(message(problem));
    }
    setBusy("");
  };

  return (
    <div className="admin-form">
      <h1>Resume</h1>
      <div className="admin-field">
        <label htmlFor="resume-file">Upload a new PDF</label>
        <small>
          It replaces the one on your site right away. The link {RESUME_PATH} always
          opens the newest one.
        </small>
        <input
          id="resume-file"
          type="file"
          accept="application/pdf"
          disabled={Boolean(busy)}
          onChange={choose}
        />
      </div>
      {busy && <p role="status">{busy}</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      {settings.resume_pages.map((page, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={page} className="admin-resume" src={page} alt={`Resume page ${i + 1}`} />
      ))}
    </div>
  );
}
