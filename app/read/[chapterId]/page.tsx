"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { chapterById, CHAPTERS } from "@/lib/content";
import { subjectById } from "@/lib/data";
import { getReadChapters, markChapterRead, setLastChapter } from "@/lib/store";
import { EmptyState, Stamp } from "@/components/ui";
import { IconArrow, IconCheck } from "@/components/icons";

export default function ReaderPage({ params }: { params: Promise<{ chapterId: string }> }) {
  const { chapterId } = use(params);
  const chapter = chapterById(chapterId);
  const [isRead, setIsRead] = useState(false);

  useEffect(() => {
    if (chapter) {
      setLastChapter(chapter.id);
      setIsRead(getReadChapters().includes(chapter.id));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId]);

  if (!chapter) {
    return (
      <EmptyState title="এই অধ্যায়টা খুঁজে পেলাম না" body="লিংকটা হয়তো পুরনো। Subject Shelf থেকে আবার ঢোকো।">
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link href="/subjects" className="btn ghost small">Subject Shelf</Link>
        </div>
      </EmptyState>
    );
  }

  const subject = subjectById(chapter.subjectId);
  const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const next = CHAPTERS[idx + 1] && CHAPTERS[idx + 1].subjectId === chapter.subjectId ? CHAPTERS[idx + 1] : null;

  const toggleRead = () => {
    const nextState = !isRead;
    setIsRead(nextState);
    markChapterRead(chapter.id, nextState);
  };

  return (
    <div>
      <p style={{ margin: "0 0 10px" }}>
        <Link href={`/subjects/${chapter.subjectId}`} className="chip" style={{ textDecoration: "none" }}>
          ← {subject?.name ?? "Subjects"}
        </Link>
      </p>
      <article className="sheet reader-sheet">
        <p className="kicker">{subject?.short} · অধ্যায়</p>
        <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", marginBottom: 6 }}>{chapter.title}</h1>
        <p style={{ color: "var(--pencil)", margin: "0 0 8px", fontSize: "0.9rem" }}>
          আনুমানিক পড়ার সময় {chapter.minutes} মিনিট · প্রতিটা অংশের শেষে <b>Easy ভাষায়</b> খুললেই সহজ ব্যাখ্যা পাবে
        </p>
        <p style={{ color: "var(--ink-soft)", margin: "0 0 4px", fontSize: "0.94rem", lineHeight: 1.65 }}>
          এই notes <b>পুরো বইয়ের copy নয়</b> — শুধু সেই topic গুলোই আছে যেগুলো পরীক্ষায় বারবার আসে, গুরুত্ব অনুযায়ী সাজানো।
          যেই অংশে <Stamp tone="red" tilt={-3}>পরীক্ষায় বারবার আসে</Stamp> stamp দেখবে, সেটা সবচেয়ে বেশি গুরুত্ব দিয়ে পড়ো।
        </p>
        {chapter.sections.map((sec, i) => (
          <section key={i}>
            <h2>
              {sec.heading}{" "}
              {sec.hot ? <Stamp tone="red" tilt={-3}>পরীক্ষায় বারবার আসে</Stamp> : null}
            </h2>
            {sec.body.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
            {sec.points ? (
              <div className="key-points">
                <h4>মনে রাখার মতো পয়েন্ট</h4>
                <ul>
                  {sec.points.map((pt, k) => (
                    <li key={k}>{pt}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <details className="easy-box">
              <summary>Easy ভাষায় বুঝি ▸</summary>
              <p>{sec.easy}</p>
            </details>
            {i < chapter.sections.length - 1 ? <div className="torn-divider" aria-hidden /> : null}
          </section>
        ))}
        <div className="torn-divider" aria-hidden />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginTop: 14 }}>
          <button type="button" className={`btn ${isRead ? "ghost" : "green"}`} onClick={toggleRead} aria-pressed={isRead}>
            <IconCheck size={17} /> {isRead ? "পড়া হয়েছে — undo করো" : "পড়া শেষ mark করো"}
          </button>
          {isRead ? <Stamp tone="green" tilt={-4}>Chapter Clear</Stamp> : null}
          {next ? (
            <Link href={`/read/${next.id}`} className="btn ghost">
              পরের অধ্যায়: {next.title} <IconArrow size={16} />
            </Link>
          ) : (
            <Link href={`/subjects/${chapter.subjectId}`} className="btn ghost">Subject-এ ফিরে যাও</Link>
          )}
        </div>
      </article>
    </div>
  );
}
