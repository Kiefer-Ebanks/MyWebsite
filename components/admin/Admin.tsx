"use client";

import type { Session } from "@supabase/supabase-js";
import Link from "next/link";
import { useEffect, useState } from "react";
import { importSeed, publish } from "@/lib/admin";
import { browserClient } from "@/lib/supabase";
import type { Settings } from "@/lib/types";
import { Login, NewPassword } from "./Login";
import { ResumeEditor } from "./ResumeEditor";
import { SECTIONS } from "./sections";
import { SectionEditor } from "./SectionEditor";
import { SettingsEditor } from "./SettingsEditor";
import { message } from "./util";

export function Admin() {
  const db = browserClient();
  const [session, setSession] = useState<Session | null>();
  const [recovering, setRecovering] = useState(false);

  useEffect(() => {
    if (!db) return;
    const { data } = db.auth.onAuthStateChange((event, next) => {
      setSession(next);
      if (event === "PASSWORD_RECOVERY") setRecovering(true);
    });
    return () => data.subscription.unsubscribe();
  }, [db]);

  if (!db) {
    return (
      <Notice title="Not connected yet">
        This page needs your Supabase project. Follow the setup steps in the
        repository&apos;s README, then come back.
      </Notice>
    );
  }
  if (session === undefined) return <Notice title="Loading" />;
  if (!session) return <Login db={db} />;
  if (recovering) return <NewPassword db={db} onDone={() => setRecovering(false)} />;
  return <Dashboard key={session.user.id} />;
}

function Notice({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <main className="admin-center">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </main>
  );
}

type Status = "loading" | "denied" | "empty" | "ready" | { error: string };

function Dashboard() {
  const db = browserClient()!;
  const [status, setStatus] = useState<Status>("loading");
  const [settings, setSettings] = useState<Settings>();
  const [tab, setTab] = useState("projects");
  const [dirty, setDirty] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [progress, setProgress] = useState("");
  const [importError, setImportError] = useState("");

  const load = async () => {
    const [admin, row] = await Promise.all([
      db.rpc("is_admin"),
      db.from("settings").select("*").maybeSingle(),
    ]);
    const error = admin.error ?? row.error;
    if (error) return setStatus({ error: error.message });
    setSettings(row.data ?? undefined);
    setStatus(!admin.data ? "denied" : row.data ? "ready" : "empty");
  };

  useEffect(() => {
    // Loads once, when the person signs in.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const signOut = (
    <button type="button" className="button outline" onClick={() => db.auth.signOut()}>
      Sign out
    </button>
  );

  if (status === "loading") return <Notice title="Loading" />;
  if (typeof status === "object") {
    return (
      <main className="admin-center">
        <h1>Supabase gave an error</h1>
        <p>{status.error}</p>
        <p>If you haven&apos;t run supabase/schema.sql yet, do that first.</p>
        {signOut}
      </main>
    );
  }
  if (status === "denied") {
    return (
      <main className="admin-center">
        <h1>This login can&apos;t edit</h1>
        <p>Sign in with the login you created before running supabase/schema.sql.</p>
        {signOut}
      </main>
    );
  }
  if (status === "empty") {
    return (
      <main className="admin-center">
        <h1>One last step</h1>
        <p>
          Your database is ready but empty. This copies everything on the site
          now, text and images, into it so you can edit it here.
        </p>
        <button
          type="button"
          className="button"
          disabled={Boolean(progress)}
          onClick={async () => {
            setImportError("");
            setProgress("Starting");
            try {
              await importSeed(db, setProgress);
              await publish(db);
              await load();
            } catch (error) {
              setImportError(message(error));
            }
            setProgress("");
          }}
        >
          {progress || "Import my content"}
        </button>
        {importError && <p className="admin-error" role="alert">{importError}</p>}
      </main>
    );
  }

  const tabs: [string, string][] = [
    ...SECTIONS.map((section): [string, string] => [section.table, section.label]),
    ["resume", "Resume"],
    ["settings", "Contact and site"],
  ];
  const section = SECTIONS.find((item) => item.table === tab);

  const changeDirty = (next: boolean) => {
    setDirty(next);
    setBlocked(false);
  };

  return (
    <div className="admin">
      <header className="admin-header">
        <strong>Edit your site</strong>
        <div>
          <Link href="/" target="_blank" className="button outline">
            View site
          </Link>
          {signOut}
        </div>
      </header>
      <nav className="admin-tabs" aria-label="Sections">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-current={id === tab ? "page" : undefined}
            onClick={() => (dirty && id !== tab ? setBlocked(true) : setTab(id))}
          >
            {label}
          </button>
        ))}
      </nav>
      <main className="admin-main">
        {blocked && (
          <p className="admin-error" role="alert">
            Save or cancel your changes first.
          </p>
        )}
        {section && <SectionEditor key={tab} db={db} section={section} onDirty={changeDirty} />}
        {tab === "resume" && (
          <ResumeEditor db={db} settings={settings!} onSaved={setSettings} />
        )}
        {tab === "settings" && (
          <SettingsEditor
            db={db}
            settings={settings!}
            onSaved={setSettings}
            onDirty={changeDirty}
          />
        )}
      </main>
    </div>
  );
}
