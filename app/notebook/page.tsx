"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CSE_SEM3_SUBJECTS, subjectById } from "@/lib/data";
import { getNotes, saveNotes } from "@/lib/store";
import type { UserNote } from "@/lib/types";
import { EmptyState, LoadingPaper, PageHead } from "@/components/ui";
import { IconSearch } from "@/components/icons";

interface Draft {
  id?: string;
  subjectId: string;
  title: string;
  body: string;
}

const EMPTY: Draft = { subjectId: "general", title: "", body: "" };

export default function NotebookPage() {
  const [notes, setNotes] = useState<UserNote[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setNotes(getNotes());
  }, []);

  const filtered = useMemo(() => {
    if (!notes) return [];
    const q = query.trim().toLowerCase();
    const arr = [...notes].sort((a, b) => b.updatedAt - a.updatedAt);
    if (!q) return arr;
    return arr.filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(q));
  }, [notes, query]);

  if (!notes) return <LoadingPaper label="তোমার খাতা আনছি…" />;

  const persist = (next: UserNote[]) => {
    setNotes(next);
    saveNotes(next);
  };

  const saveDraft = () => {
    if (!draft) return;
    if (!draft.title.trim()) {
      setError("Note-এর একটা শিরোনাম দাও — পরে খুঁজে পেতে সুবিধা হবে।");
      return;
    }
    setError("");
    if (draft.id) {
      persist(notes.map((n) => (n.id === draft.id ? { ...n, subjectId: draft.subjectId, title: draft.title.trim(), body: draft.body, updatedAt: Date.now() } : n)));
    } else {
      persist([{ id: `n-${Date.now()}`, subjectId: draft.subjectId, title: draft.title.trim(), body: draft.body, updatedAt: Date.now() }, ...notes]);
    }
    setDraft(null);
  };

  const remove = (id: string) => {
    persist(notes.filter((n) => n.id !== id));
    if (draft?.id === id) setDraft(null);
  };

  return (
    <div>
      <PageHead
        kicker="Infinite Notebook"
        title="আমার নিজের খাতা"
        sub="ক্লাসে, বাসে, রাত 2টোয় — যখন যা মনে পড়ল লিখে রাখো। হারানোর ভয় নেই, এই device-এই save থাকে।"
      />

      <div className="searchbar">
        <div className="search-input">
          <IconSearch size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="নিজের note খোঁজো…" aria-label="Note খোঁজো" />
        </div>
        <button type="button" className="btn" onClick={() => { setDraft(EMPTY); setError(""); }}>+ নতুন Note</button>
      </div>

      {draft ? (
        <div className="sheet" style={{ marginBottom: 18 }}>
          <h3 style={{ marginBottom: 12 }}>{draft.id ? "Note Edit করো" : "নতুন Note"}</h3>
          <div className="field">
            <label htmlFor="nb-subject">Subject</label>
            <select id="nb-subject" className="select" value={draft.subjectId} onChange={(e) => setDraft({ ...draft, subjectId: e.target.value })}>
              <option value="general">সাধারণ (General)</option>
              {CSE_SEM3_SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="nb-title">শিরোনাম</label>
            <input id="nb-title" className="input" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="যেমন: BST delete-এর 3 case" />
          </div>
          <div className="field">
            <label htmlFor="nb-body">Note</label>
            <textarea id="nb-body" className="textarea" style={{ minHeight: 150 }} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} placeholder="এখানে নিজের ভাষায় লেখো — অগোছালো হলেও চলবে, পড়াটা তোমার নিজের জন্য।" />
          </div>
          {error ? <p className="msg err" role="alert">{error}</p> : null}
          <div className="btn-row">
            <button type="button" className="btn green" onClick={saveDraft}>Save করো</button>
            <button type="button" className="btn ghost" onClick={() => setDraft(null)}>বাদ দাও</button>
          </div>
        </div>
      ) : null}

      {filtered.length ? (
        <div>
          {filtered.map((n) => (
            <div key={n.id} className="sheet note-row" style={{ marginBottom: 12 }}>
              <div style={{ minWidth: 0 }}>
                <h3>{n.title}</h3>
                <p style={{ color: "var(--pencil)", fontSize: "0.8rem", margin: "2px 0 6px" }}>
                  {n.subjectId === "general" ? "সাধারণ" : subjectById(n.subjectId)?.short ?? n.subjectId} ·{" "}
                  {new Date(n.updatedAt).toLocaleDateString("bn-IN", { day: "numeric", month: "short" })}
                </p>
                <p>{n.body || <i style={{ color: "var(--pencil)" }}>(খালি note)</i>}</p>
              </div>
              <div className="note-actions">
                <button type="button" className="mini-btn" onClick={() => { setDraft({ id: n.id, subjectId: n.subjectId, title: n.title, body: n.body }); setError(""); }}>Edit</button>
                <button type="button" className="mini-btn danger" onClick={() => remove(n.id)}>মুছো</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title={query ? "এই নামে কোনো note নেই" : "খাতাটা এখনো ফাঁকা"}
          body={query ? "অন্য শব্দ দিয়ে খোঁজো, অথবা নতুন note লিখে ফেলো।" : "প্রথম note-টা লিখে ফেলো — ক্লাসের একটা কঠিন point নিজের ভাষায়। নিজের হাতে লেখা note-ই পরীক্ষার আগের রাতে সবচেয়ে বেশি কাজে দেয়।"}
        >
          {!query ? (
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <button type="button" className="btn small" onClick={() => setDraft(EMPTY)}>প্রথম Note লিখি</button>
            </div>
          ) : null}
        </EmptyState>
      )}
    </div>
  );
}
