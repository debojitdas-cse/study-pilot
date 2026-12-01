"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CSE_SEM3_SUBJECTS, isLivePack, subjectNamesFor } from "@/lib/data";
import { getProfile, getReadChapters } from "@/lib/store";
import type { Profile } from "@/lib/types";
import { EmptyState, LoadingPaper, PageHead } from "@/components/ui";
import { IconArrow } from "@/components/icons";

export default function SubjectsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [read, setRead] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProfile(getProfile());
    setRead(getReadChapters());
    setReady(true);
  }, []);

  if (!ready) return <LoadingPaper label="বইয়ের তাক সাজাচ্ছি…" />;
  const live = profile ? isLivePack(profile.stream, profile.semester) : false;
  const names = profile ? subjectNamesFor(profile.stream, profile.semester) : [];

  return (
    <div>
      <PageHead
        kicker="Subject Shelf"
        title="তোমার বইয়ের তাক"
        sub={live ? "প্রতিটা subject একটা করে খাতা। কভারে চাপ দিলেই অধ্যায়ের পাতা খুলবে।" : undefined}
      />
      {live ? (
        <div className="shelf">
          {CSE_SEM3_SUBJECTS.map((s) => {
            const done = s.chapters.filter((c) => read.includes(c)).length;
            const pct = Math.round((done / s.chapters.length) * 100);
            return (
              <Link key={s.id} href={`/subjects/${s.id}`} className="cover" style={{ background: s.cover }}>
                <span className="cover-code">{s.code}</span>
                <span className="cover-name">{s.name}</span>
                <span className="cover-tag">{s.tagline}</span>
                <span className="cover-foot" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
                  <span className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                    <span style={{ width: `${pct}%` }} />
                  </span>
                  <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="cover-count">{done}/{s.chapters.length} অধ্যায় পড়া</span>
                    <IconArrow size={17} />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      ) : (
        <>
          <EmptyState
            title={`${profile?.stream ?? ""} Sem ${profile?.semester ?? ""}-এর পূর্ণ pack আসছে শীঘ্রই`}
            body="এখন পর্যন্ত অধ্যায়ভিত্তিক notes, formulas, flashcards ও PYQ সহ পূর্ণ pack তৈরি শুধু CSE Semester 3-এর জন্য। নিচে তোমার semester-এর subject তালিকা দেওয়া হলো — pack এলে ঠিক এই subject গুলোর জন্যই আসবে।"
          >
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <Link href="/subjects/dsa" className="btn ghost small">CSE Sem 3 demo pack ঘুরে দেখো</Link>
            </div>
          </EmptyState>
          {names.length ? (
            <div className="sheet" style={{ marginTop: 16 }}>
              <h3 style={{ marginBottom: 10 }}>তোমার semester-এর subjects</h3>
              <div className="chip-row">
                {names.map((n) => (
                  <span key={n} className="chip">{n}</span>
                ))}
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
