"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { subjectById } from "@/lib/data";
import { chapterById } from "@/lib/content";
import { getReadChapters } from "@/lib/store";
import { EmptyState, LoadingPaper, Stamp } from "@/components/ui";
import { IconArrow, IconCheck, IconClock } from "@/components/icons";

export default function SubjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const subject = subjectById(id);
  const [read, setRead] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setRead(getReadChapters());
    setReady(true);
  }, []);

  if (!subject) {
    return (
      <EmptyState title="এই subject-টা তাকে নেই" body="CSE Semester 3 pack-এর বাইরের subject-এর অধ্যায় এখনো লেখা হয়নি। তাকে ফিরে যাও।">
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link href="/subjects" className="btn ghost small">Subject Shelf</Link>
        </div>
      </EmptyState>
    );
  }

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
