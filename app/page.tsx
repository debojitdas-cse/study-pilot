"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CSE_SEM3_SUBJECTS, LIVE_PACK, isLivePack } from "@/lib/data";
import { chapterById } from "@/lib/content";
import { getLastChapter, getProfile, getReadChapters, getSettings, getCardStates } from "@/lib/store";
import { cardStats } from "@/lib/srs";
import type { Profile } from "@/lib/types";
import { LoadingPaper, Stamp, daysUntil, todayLabel } from "@/components/ui";
import { IconArrow, IconBook, IconCards, IconFlame, IconPen, IconSigma, IconVault } from "@/components/icons";

export default function HomePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);
  const [due, setDue] = useState(0);
  const [mastered, setMastered] = useState(0);
  const [examDays, setExamDays] = useState<number | null>(null);
  const [examSet, setExamSet] = useState(false);
  const [lastChapter, setLastChapter] = useState<string | null>(null);
  const [readCount, setReadCount] = useState(0);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    const stats = cardStats(getCardStates());
    setDue(stats.due);
    setMastered(stats.mastered);
    const s = getSettings();
    setExamSet(Boolean(s.examDate));
    setExamDays(daysUntil(s.examDate));
    setLastChapter(getLastChapter());
    setReadCount(getReadChapters().length);
    setReady(true);
  }, []);

  if (!ready) return <LoadingPaper />;
  const last = lastChapter ? chapterById(lastChapter) : null;
  const live = profile ? isLivePack(profile.stream, profile.semester) : false;

  return (
    <div>
      <div className="hello-card">
        <p className="hello-date">{todayLabel()} · {profile ? `${profile.stream} · Semester ${profile.semester}` : ""}</p>
        <h1 className="hello-name">
          হ্যালো{profile ? `, ${profile.name.split(" ")[0]}` : ""}! আজকের <span className="hl">উড়ান</span> শুরু করি?
        </h1>
        <p style={{ color: "var(--ink-soft)", lineHeight: 1.7, maxWidth: "58ch", margin: "10px 0 0" }}>
          বই খোঁজা, খাতা খোঁজা, PYQ খোঁজা — সব ঝামেলা শেষ। আজ যা পড়তে হবে, সব তোমার এই এক খাতাতেই সাজানো।
        </p>
        <div className="btn-row">
          <Link href="/revision" className="btn">
            <IconCards size={18} /> আজকের Revision শুরু করো
            {due > 0 ? <span className="count-chip">{due}টা কার্ড</span> : null}
          </Link>
          <Link href="/subjects" className="btn ghost">
            <IconBook size={18} /> Subjects দেখো
          </Link>
        </div>
      </div>

      <div className="grid-3" style={{ marginTop: 16 }}>
        <div className="sheet">
          <div className="stat-num">{due}</div>
          <div className="stat-label">আজকের revision queue-তে কার্ড বাকি</div>
          <div className="progress" style={{ marginTop: 12 }} aria-hidden>
            <span style={{ width: `${Math.min(100, (mastered / 24) * 100)}%` }} />
          </div>
          <p style={{ margin: "8px 0 0", fontSize: "0.85rem", color: "var(--pencil)" }}>{mastered}টা কার্ড পুরোপুরি মুখস্থ (level 3)</p>
        </div>
        <div className="sheet">
          {examSet && examDays !== null ? (
            <>
              <div className="stat-num" style={{ color: examDays <= 30 ? "var(--red)" : undefined }}>
                {examDays >= 0 ? `${examDays} দিন` : "শেষ!"}
              </div>
              <div className="stat-label">পরীক্ষার বাকি — {examDays <= 30 && examDays >= 0 ? "War Room খোলার সময় হয়েছে" : "পরিকল্পনা করে এগোও"}</div>
              <div className="btn-row">
                <Link href="/war-room" className="btn red small"><IconFlame size={16} /> War Room</Link>
              </div>
            </>
          ) : (
            <>
              <div className="stat-num">?</div>
              <div className="stat-label">পরীক্ষার তারিখ এখনো বসানো হয়নি</div>
              <div className="btn-row">
                <Link href="/settings" className="btn ghost small">তারিখ বসাও</Link>
              </div>
            </>
          )}
        </div>
        <div className="sheet">
          <div className="stat-num">{readCount}/9</div>
          <div className="stat-label">অধ্যায় পড়া শেষ (CSE Sem 3 pack)</div>
          {last ? (
            <div className="btn-row">
              <Link href={`/read/${last.id}`} className="btn ghost small">
                যেখানে ছিলে: {last.title} <IconArrow size={15} />
              </Link>
            </div>
          ) : (
            <div className="btn-row">
              <Link href="/subjects" className="btn ghost small">প্রথম অধ্যায় শুরু করো</Link>
            </div>
          )}
        </div>
      </div>

      <h2 className="section-title">তোমার Subject-গুলো {live ? <Stamp tone="green" tilt={-3}>Pack Live</Stamp> : null}</h2>
      {live ? (
        <div className="shelf">
          {CSE_SEM3_SUBJECTS.map((s) => (
            <Link key={s.id} href={`/subjects/${s.id}`} className="cover" style={{ background: s.cover }}>
              <span className="cover-code">{s.code}</span>
              <span className="cover-name">{s.name}</span>
              <span className="cover-tag">{s.tagline}</span>
              <span className="cover-foot">
                <span className="cover-count">{s.chapters.length} অধ্যায়</span>
                <IconArrow size={18} />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="sheet">
          <p style={{ margin: 0, lineHeight: 1.75 }}>
            তোমার {profile?.stream} Semester {profile?.semester}-এর পূর্ণ notes-pack এখনো তৈরি হয়নি — এই মুহূর্তে live pack শুধু{" "}
            <b>{LIVE_PACK.stream} Semester {LIVE_PACK.semester}</b>-এর। সেটা demo হিসেবে দেখতে পারো, আর তোমার নিজের Notebook ও নিচের
            tools গুলো সব stream-এর জন্যই কাজ করে।
          </p>
          <div className="btn-row">
            <Link href="/subjects" className="btn ghost small">Demo pack দেখো</Link>
          </div>
        </div>
      )}

      <h2 className="section-title">সব যন্ত্রপাতি এক জায়গায়</h2>
      <div className="quick-grid">
        <Link href="/formulas" className="quick-tile"><IconSigma size={24} /><b>Formula Universe</b><small>সব formula, কখন use হয় + example সহ</small></Link>
        <Link href="/pyq" className="quick-tile"><IconVault size={24} /><b>PYQ Vault</b><small>কোন প্রশ্ন কতবার এসেছে — stamp সহ</small></Link>
        <Link href="/doubt" className="quick-tile"><IconPen size={24} /><b>Snap-a-Doubt</b><small>প্রশ্ন লেখো, আগে নিজের খাতাতেই খুঁজি</small></Link>
        <Link href="/notebook" className="quick-tile"><IconBook size={24} /><b>আমার Notebook</b><small>নিজের notes — হারানোর ভয় নেই</small></Link>
      </div>

      <div className="sticky-note" style={{ marginTop: 26, maxWidth: 520 }}>
        <b>পাইলটের টিপ:</b> রোজ মাত্র 10 মিনিট revision queue টা শেষ করো। ভুলে যাওয়ার আগেই কার্ডগুলো
        ঠিক সময়ে ফিরে আসে — এটাই spaced repetition-এর জাদু।
      </div>

      <p className="footer-note">
        Study Pilot Phase 1 — starter content pack (CSE Semester 3) সম্পূর্ণ অরিজিনাল ও পরীক্ষা-কেন্দ্রিক।
        PYQ Vault-এর প্রশ্নগুলো sample/starter pack — আসল university paper যোগ হলে এখানেই জানানো হবে।
      </p>
    </div>
  );
}
