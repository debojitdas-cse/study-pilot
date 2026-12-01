"use client";

import React, { use } from "react";
import Link from "next/link";
import { subjectById } from "@/lib/data";
import { curriculumById } from "@/lib/curriculum";
import { pyqBySubject } from "@/lib/cards";
import { EmptyState, Stamp } from "@/components/ui";

export default function SubjectPyqPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = use(params);
  const subject = subjectById(subjectId);
  const entry = subject ? undefined : curriculumById(subjectId);

  /* ---------- Subject with an authored solved-PYQ pack ---------- */
  if (subject) {
    const list = [...pyqBySubject(subject.id)].sort((a, b) => b.timesIn5 - a.timesIn5 || b.year - a.year);
    return (
      <div>
        <p style={{ margin: "0 0 10px" }}>
          <Link href="/pyq" className="chip" style={{ textDecoration: "none" }}>
            ← PYQ Dashboard
          </Link>
        </p>
        <div className="cover" style={{ background: subject.cover, minHeight: 0, marginBottom: 22 }}>
          <span className="cover-code">{subject.code} · SOLVED PYQ</span>
          <span className="cover-name" style={{ fontSize: "1.6rem" }}>{subject.name}</span>
          <span className="cover-tag">প্রতিটা প্রশ্নের পূর্ণ model solution — ধাপে ধাপে</span>
          <span className="cover-foot">
            <span className="cover-count">{list.length}টা solved প্রশ্ন</span>
            <Stamp tone="green" tilt={-4}>Sample Pack</Stamp>
          </span>
        </div>

        <div>
          {list.map((q) => (
            <article key={q.id} className="sheet pyq-card" style={{ marginBottom: 14 }}>
              <div className="pyq-meta">
                <span className="pyq-year">PYQ {q.year}</span>
                <span className="pyq-marks">{subject.short} · {q.marks} marks</span>
                <span style={{ marginLeft: "auto" }}>
                  <Stamp tone={q.timesIn5 >= 4 ? "red" : "blue"} tilt={-4}>{q.timesIn5} বার এসেছে</Stamp>
                </span>
              </div>
              <p className="pyq-q">{q.question}</p>
              <details className="solution-box">
                <summary>Full Model Solution — ধাপে ধাপে দেখো ▸</summary>
                <ol>
                  {(q.solution ?? []).map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </details>
            </article>
          ))}
        </div>

        <div className="sample-note">
          <b>সত্যি কথা (Sample Pack):</b> এই প্রশ্ন ও সমাধানগুলো MAKAUT-ধাঁচের semester paper-এর pattern-এ সাজানো
          <b> starter/sample pack</b> — আসল university paper-এর যাচাইকৃত copy নয়। আসল paper source সহ যোগ হলে
          এই note সরিয়ে সেখানে source লেখা থাকবে। ততদিন এগুলো দিয়ে practice আর pattern-বোঝা — দুটোই চলবে।
        </div>
      </div>
    );
  }

  /* ---------- Curriculum subject whose PYQ pack is not written yet ---------- */
  if (entry) {
    return (
      <div>
        <p style={{ margin: "0 0 10px" }}>
          <Link href="/pyq" className="chip" style={{ textDecoration: "none" }}>
            ← PYQ Dashboard
          </Link>
        </p>
        <EmptyState
          title={`${entry.name}-এর PYQ pack এখনো আসেনি`}
          body={`${entry.stream} Semester ${entry.semester}-এর এই subject-এর আগের বছরের প্রশ্ন ও সমাধান এখনো Vault-এ ওঠেনি। ভুয়া প্রশ্ন বানিয়ে দেওয়ার বদলে সত্যিটাই বললাম — pack এলে ঠিক এই পাতাতেই solved PYQ খুলবে। এই মুহূর্তে solved PYQ live শুধু CSE Semester 3-এর 4টি subject-এ।`}
        >
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/pyq/dsa" className="btn small">Live pack-এর solved PYQ দেখো</Link>
            <Link href={`/notebook?subject=${entry.id}`} className="btn ghost small">{entry.short}-এ নিজের note লেখো</Link>
          </div>
        </EmptyState>
      </div>
    );
  }

  /* ---------- Unknown id ---------- */
  return (
    <EmptyState title="এই subject-টা পেলাম না" body="এই নামে কোনো subject curriculum-এ নেই। PYQ Dashboard থেকে stream ও semester বেছে আবার ঢোকো।">
      <div className="btn-row" style={{ justifyContent: "center" }}>
        <Link href="/pyq" className="btn ghost small">PYQ Dashboard</Link>
      </div>
    </EmptyState>
  );
}
