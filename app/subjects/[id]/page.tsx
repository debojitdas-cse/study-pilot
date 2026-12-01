"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { subjectById } from "@/lib/data";
import { curriculumById } from "@/lib/curriculum";
import { chapterById } from "@/lib/content";
import { getNotes, getReadChapters } from "@/lib/store";
import type { UserNote } from "@/lib/types";
import { EmptyState, Stamp } from "@/components/ui";
import { IconArrow, IconBook, IconCheck, IconClock, IconPen, IconSigma, IconVault } from "@/components/icons";

export default function SubjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const subject = subjectById(id);
  const entry = subject ? undefined : curriculumById(id);
  const [read, setRead] = useState<string[]>([]);
  const [notes, setNotes] = useState<UserNote[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setRead(getReadChapters());
    setNotes(getNotes().filter((n) => n.subjectId === id));
    setReady(true);
  }, [id]);

  /* ---------- Case 1: authored content pack (chapters + reader) ---------- */
  if (subject) {
    const done = subject.chapters.filter((c) => read.includes(c)).length;
    return (
      <div>
        <div className="cover" style={{ background: subject.cover, minHeight: 0, marginBottom: 22 }}>
          <span className="cover-code">{subject.code}</span>
          <span className="cover-name" style={{ fontSize: "1.7rem" }}>{subject.name}</span>
          <span className="cover-tag">{subject.tagline}</span>
          <span className="cover-foot">
            <span className="cover-count">{ready ? `${done}/${subject.chapters.length}` : "…"} অধ্যায় পড়া শেষ</span>
            {done === subject.chapters.length && ready ? <Stamp tone="green" tilt={-5}>সব পড়া শেষ</Stamp> : null}
          </span>
        </div>

        <h2 className="section-title" style={{ marginTop: 0 }}>অধ্যায়সমূহ</h2>
        <div>
          {subject.chapters.map((cid, i) => {
            const ch = chapterById(cid);
            if (!ch) return null;
            const isRead = read.includes(cid);
            return (
              <Link key={cid} href={`/read/${cid}`} className="chapter-row">
                <span className="chapter-num">{i + 1}</span>
                <span>
                  <h3>{ch.title}</h3>
                  <p style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <IconClock size={13} /> আনুমানিক {ch.minutes} মিনিট · {ch.sections.length}টি অংশ
                  </p>
                </span>
                <span className="read-badge">
                  {isRead ? (
                    <Stamp tone="green" tilt={-4}><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><IconCheck size={12} /> পড়া হয়েছে</span></Stamp>
                  ) : (
                    <IconArrow size={18} />
                  )}
                </span>
              </Link>
            );
          })}
        </div>
        <p className="footer-note">প্রতিটা অধ্যায়ের শেষে নিজে পড়ে "পড়া শেষ" mark করো — progress তোমার device-এই save থাকে।</p>
      </div>
    );
  }

  /* ---------- Case 2: curriculum subject, pack not written yet ---------- */
  if (entry) {
    return (
      <div>
        <div className="cover" style={{ background: entry.cover, minHeight: 0, marginBottom: 22 }}>
          <span className="cover-code">{entry.stream} · SEM {entry.semester}</span>
          <span className="cover-name" style={{ fontSize: "1.7rem" }}>{entry.name}</span>
          <span className="cover-tag">{entry.tagline}</span>
          <span className="cover-foot">
            <span className="cover-count">Notes-pack তৈরি হচ্ছে</span>
            <Stamp tone="red" tilt={-5}>Content pack আসছে</Stamp>
          </span>
        </div>

        <EmptyState
          title="এই subject-এর notes-pack এখনো লেখা হয়নি"
          body={`${entry.name}-এর অধ্যায়ভিত্তিক notes, formula আর PYQ pack ধাপে ধাপে তৈরি হচ্ছে। ভুয়া বা আধা-লেখা content দেখানোর বদলে সত্যিটাই বললাম — pack এলে ঠিক এই পাতাতেই অধ্যায়ের তালিকা খুলবে। এই মুহূর্তে পূর্ণ pack live শুধু CSE Semester 3-এর 4টি subject-এ।`}
        >
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/subjects" className="btn ghost small">তাকে ফিরে যাও</Link>
            <Link href="/subjects/dsa" className="btn small">Live pack-এর একটা subject দেখো</Link>
          </div>
        </EmptyState>

        <h2 className="section-title"><IconBook size={20} /> এই subject-এ তোমার Notebook</h2>
        <div className="sheet">
          <p style={{ margin: "0 0 6px", lineHeight: 1.7, color: "var(--ink-soft)" }}>
            Pack আসার অপেক্ষা না করে ক্লাসের note নিজেই লিখে রাখো — <b>{entry.short}</b> নামেই সাজানো থাকবে, হারাবে না।
          </p>
          {ready && notes.length ? (
            <div style={{ marginTop: 10 }}>
              {notes.map((n) => (
                <div key={n.id} className="note-row" style={{ padding: "10px 0", borderBottom: "1px dashed var(--sheet-edge)" }}>
                  <div style={{ minWidth: 0 }}>
                    <h3 style={{ fontSize: "1rem" }}>{n.title}</h3>
                    <p style={{ color: "var(--pencil)", fontSize: "0.8rem", margin: "2px 0 0" }}>
                      {new Date(n.updatedAt).toLocaleDateString("bn-IN", { day: "numeric", month: "short" })}
                    </p>
                  </div>
                  <div className="note-actions">
                    <Link href={`/notebook?subject=${entry.id}`} className="mini-btn">খোলো</Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ margin: "8px 0 0", color: "var(--pencil)", fontSize: "0.92rem" }}>
              {ready ? "এই subject-এ এখনো কোনো note লেখোনি।" : "তোমার notes আনছি…"}
            </p>
          )}
          <div className="btn-row">
            <Link href={`/notebook?subject=${entry.id}`} className="btn green small">
              <IconPen size={16} /> {entry.short}-এ note লেখো
            </Link>
            <Link href="/notebook" className="btn ghost small">সব notes দেখো</Link>
          </div>
        </div>

        <h2 className="section-title">Formula ও PYQ — এই subject-এর অবস্থা</h2>
        <div className="grid-2">
          <div className="sheet">
            <p style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 6px", fontWeight: 700 }}>
              <IconSigma size={18} /> Formula Universe
            </p>
            <p style={{ margin: 0, lineHeight: 1.65, color: "var(--ink-soft)", fontSize: "0.94rem" }}>
              {entry.short}-এর formula এখনো যোগ হয়নি — Formula Universe-এ আপাতত CSE Sem 3 pack-এর formula গুলোই আছে।
            </p>
            <div className="btn-row">
              <Link href="/formulas" className="btn ghost small">Formula Universe খোলো</Link>
            </div>
          </div>
          <div className="sheet">
            <p style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 6px", fontWeight: 700 }}>
              <IconVault size={18} /> PYQ Vault
            </p>
            <p style={{ margin: 0, lineHeight: 1.65, color: "var(--ink-soft)", fontSize: "0.94rem" }}>
              {entry.short}-এর আগের বছরের প্রশ্ন এখনো Vault-এ ওঠেনি। CSE Sem 3 pack-এর sample PYQ গুলো দেখে pattern টা বুঝে নিতে পারো।
            </p>
            <div className="btn-row">
              <Link href="/pyq" className="btn ghost small">PYQ Vault খোলো</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Case 3: unknown id ---------- */
  return (
    <EmptyState title="এই subject-টা তাকে নেই" body="এই নামে কোনো subject curriculum-এ পাওয়া গেল না। তাকে ফিরে গিয়ে stream ও semester বেছে আবার দেখো।">
      <div className="btn-row" style={{ justifyContent: "center" }}>
        <Link href="/subjects" className="btn ghost small">Subject Shelf</Link>
      </div>
    </EmptyState>
  );
}
