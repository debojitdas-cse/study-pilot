"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CHAPTERS, chapterById } from "@/lib/content";
import { PYQS } from "@/lib/cards";
import { FORMULAS } from "@/lib/formulas";
import { subjectById } from "@/lib/data";
import { getSettings, saveSettings, setExamMode } from "@/lib/store";
import { LoadingPaper, Stamp, daysUntil } from "@/components/ui";
import { IconFlame } from "@/components/icons";

const ONE_NIGHT_FORMULA_ORDER = ["f-bayes", "f-binom", "f-poisson", "f-var", "f-z", "f-merge", "f-bst", "f-binsearch", "f-speedup", "f-cputime", "f-2scomp", "f-fulladder", "f-jk", "f-modcounter", "f-demorgan"];

interface PlanDay {
  label: string;
  date: Date;
  items: string[];
}

function buildPlan(daysLeft: number): PlanDay[] {
  const chapters = CHAPTERS.map((c) => c.title);
  const today = new Date();
  const plan: PlanDay[] = [];
  if (daysLeft <= 0) {
    return [{ label: "আজই পরীক্ষা", date: today, items: ["One-Night Sheet টা একবার চোখ বুলাও", "Formula গুলো মনে মনে আওড়াও", "ঘুম আর পানি — দুটোই নম্বর বাড়ায়"] }];
  }
  const studyDays = Math.min(daysLeft, 14);
  for (let d = 0; d < studyDays; d++) {
    const date = new Date(today);
    date.setDate(today.getDate() + d);
    const isLast = d === studyDays - 1;
    if (isLast && daysLeft > 1) {
      plan.push({ label: d === 0 ? "আজ" : `দিন ${d + 1}`, date, items: ["শুধু One-Night Sheet + সব PYQ outline revision", "নতুন কিছু নয় — শুধু flashcard queue শেষ করো"] });
    } else {
      const picks: string[] = [];
      const perDay = Math.max(1, Math.ceil(chapters.length / Math.max(1, studyDays - (daysLeft > 1 ? 1 : 0))));
      for (let k = 0; k < perDay; k++) {
        const ch = chapters[(d * perDay + k) % chapters.length];
        const round = Math.floor((d * perDay + k) / chapters.length);
        picks.push(round > 0 ? `${ch} (revision ${round + 1})` : ch);
      }
      picks.push("Flashcard queue শেষ করো (15 মিনিট)");
      plan.push({ label: d === 0 ? "আজ" : `দিন ${d + 1}`, date, items: picks });
    }
  }
  return plan;
}

export default function WarRoomPage() {
  const [ready, setReady] = useState(false);
  const [examDate, setExamDate] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setExamMode(true); // entering the War Room turns Exam Mode on
    setExamDate(getSettings().examDate);
    setReady(true);
  }, []);

  const days = daysUntil(examDate);
  const plan = useMemo(() => (days !== null ? buildPlan(days) : []), [days]);
  const topPyqs = useMemo(() => [...PYQS].sort((a, b) => b.timesIn5 - a.timesIn5 || b.year - a.year).slice(0, 6), []);
  const oneNightFormulas = useMemo(
    () => ONE_NIGHT_FORMULA_ORDER.map((id) => FORMULAS.find((f) => f.id === id)).filter(Boolean).slice(0, 12),
    []
  );

  if (!ready) return <LoadingPaper label="War Room সাজাচ্ছি…" />;

  const saveDate = (v: string) => {
    setExamDate(v);
    const s = getSettings();
    saveSettings({ ...s, examDate: v });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  };

  return (
    <div>
      <div className="war-hero">
        <p className="kicker" style={{ display: "flex", alignItems: "center", gap: 7 }}><IconFlame size={15} /> Exam War Room · Exam Mode ON</p>
        {days !== null ? (
          <>
            <div className="war-count">
              {days > 0 ? <>{days} <small>দিন বাকি</small></> : days === 0 ? <>আজই <small>পরীক্ষা</small></> : <>শেষ <small>হয়ে গেছে</small></>}
            </div>
            <p style={{ margin: "10px 0 0", lineHeight: 1.7, color: "#d8d2c2", maxWidth: "52ch" }}>
              {days > 0
                ? "ভয়ের কিছু নেই — পরিকল্পনা আছে। নিচের plan টা তোমার তারিখ অনুযায়ী নিজে নিজে তৈরি। একদিন করে এগোও।"
                : days === 0
                  ? "শুভকামনা, পাইলট। One-Night Sheet টা শেষবার দেখে নাও।"
                  : "এই তারিখটা পেরিয়ে গেছে — নতুন পরীক্ষার তারিখ বসাও।"}
            </p>
          </>
        ) : (
          <>
            <div className="war-count">? <small>দিন বাকি</small></div>
            <p style={{ margin: "10px 0 0", lineHeight: 1.7, color: "#d8d2c2" }}>আগে পরীক্ষার তারিখটা বসাও — countdown আর দিন-ভিত্তিক plan দুটোই সেটা থেকেই তৈরি হবে।</p>
          </>
        )}
        <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <input
            type="date"
            className="input"
            style={{ maxWidth: 220, background: "#fffdf7", color: "#1e2a38" }}
            value={examDate}
            onChange={(e) => saveDate(e.target.value)}
            aria-label="পরীক্ষার তারিখ"
          />
          {saved ? <span style={{ color: "#8fe3b6", fontWeight: 700 }}>Save হয়েছে ✓</span> : null}
        </div>
      </div>

      <h2 className="section-title">সবচেয়ে গুরুত্বপূর্ণ — PYQ frequency অনুযায়ী</h2>
      <div className="sheet" style={{ padding: "8px 20px" }}>
        {topPyqs.map((q, i) => (
          <div key={q.id} className="rank-row">
            <span className="rank-num">{i + 1}</span>
            <div style={{ minWidth: 0 }}>
              <b style={{ lineHeight: 1.5 }}>{q.question}</b>
              <p>{subjectById(q.subjectId)?.short} · PYQ {q.year} · {q.marks} marks</p>
            </div>
            <span style={{ marginLeft: "auto", flexShrink: 0 }}>
              <Stamp tone={q.timesIn5 >= 4 ? "red" : "blue"} tilt={-4}>{q.timesIn5} বার</Stamp>
            </span>
          </div>
        ))}
        <p style={{ fontSize: "0.82rem", color: "var(--pencil)", padding: "8px 0 12px", margin: 0 }}>
          * Sample PYQ pack-এর frequency অনুযায়ী সাজানো — বিস্তারিত outline PYQ Vault-এ।
        </p>
      </div>

      <h2 className="section-title">তোমার দিন-ভিত্তিক Plan</h2>
      {days !== null && days > 0 ? (
        <div className="sheet" style={{ overflowX: "auto" }}>
          <table className="plan-table">
            <thead>
              <tr><th style={{ width: 130 }}>দিন</th><th>যা যা শেষ করবে</th></tr>
            </thead>
            <tbody>
              {plan.map((d, i) => (
                <tr key={i}>
                  <td className="plan-day">
                    {d.label}
                    <br />
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--pencil)", fontWeight: 400 }}>
                      {d.date.toLocaleDateString("bn-IN", { day: "numeric", month: "short" })}
                    </span>
                  </td>
                  <td>{d.items.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {days > 14 ? <p style={{ fontSize: "0.85rem", color: "var(--pencil)" }}>Plan-টা প্রথম 14 দিনের — তারপর এই cycle টাই আবার ঘুরবে, প্রতিবার আরও দ্রুত।</p> : null}
        </div>
      ) : (
        <div className="sheet">
          <p style={{ margin: 0, lineHeight: 1.7 }}>তারিখ বসালেই এখানে দিন-ভিত্তিক plan তৈরি হয়ে যাবে — কোন দিন কোন অধ্যায়, শেষ দিনে শুধু revision।</p>
        </div>
      )}

      <h2 className="section-title">One-Night Sheet <Stamp tone="red" tilt={-3}>আগের রাতের জন্য</Stamp></h2>
      <div className="sheet reader-sheet" style={{ paddingTop: 24 }}>
        <h3 style={{ marginBottom: 4 }}>ঝটপট Formula</h3>
        <p style={{ color: "var(--pencil)", fontSize: "0.88rem", marginTop: 0 }}>সবচেয়ে কাজের {oneNightFormulas.length}টা — শুধু এগুলো দেখে গেলেও অর্ধেক যুদ্ধ জেতা।</p>
        <div className="formula-grid" style={{ marginTop: 14 }}>
          {oneNightFormulas.map((f) =>
            f ? (
              <div key={f.id} className="formula-card">
                <h3 style={{ fontSize: "0.98rem" }}>{f.name} <span style={{ color: "var(--pencil)", fontSize: "0.75rem", fontFamily: "var(--font-mono)" }}>{subjectById(f.subjectId)?.short}</span></h3>
                <div className="formula-block" style={{ fontSize: "0.85rem" }}>{f.formula}</div>
              </div>
            ) : null
          )}
        </div>
        <div className="torn-divider" aria-hidden />
        <h3 style={{ marginBottom: 10 }}>Top PYQ — উত্তরের কাঠামো</h3>
        {topPyqs.slice(0, 5).map((q) => (
          <div key={q.id} style={{ marginBottom: 14 }}>
            <p style={{ fontWeight: 600, lineHeight: 1.6, margin: "0 0 4px" }}>
              {q.question} <span style={{ color: "var(--pencil)", fontSize: "0.8rem" }}>({subjectById(q.subjectId)?.short}, {q.marks} marks)</span>
            </p>
            <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.92rem", lineHeight: 1.7 }}>{q.outline.join(" → ")}</p>
          </div>
        ))}
        <div className="btn-row">
          <button type="button" className="btn red" onClick={() => window.print()}>এই Sheet টা Print / PDF করো</button>
          <Link href="/pyq" className="btn ghost">PYQ Vault খোলো</Link>
        </div>
        <p style={{ fontSize: "0.83rem", color: "var(--pencil)", marginBottom: 0 }}>
          পড়া শেষ হলে Exam Mode বন্ধ করতে ডানদিকের (বা উপরের) toggle টা ব্যবহার করো — খাতা আবার শান্ত রঙে ফিরে যাবে।
          অধ্যায়গুলো: {CHAPTERS.map((c) => chapterById(c.id)?.title).filter(Boolean).length}টা এই pack-এ।
        </p>
      </div>
    </div>
  );
}
