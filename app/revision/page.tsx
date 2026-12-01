"use client";

import React, { useEffect, useMemo, useState } from "react";
import { FLASHCARDS } from "@/lib/cards";
import { subjectById } from "@/lib/data";
import { getCardStates, saveCardStates } from "@/lib/store";
import { answerCard, cardStats, dueCards } from "@/lib/srs";
import type { CardState } from "@/lib/types";
import { EmptyState, LoadingPaper, PageHead, Stamp } from "@/components/ui";
import { IconCheck, IconX } from "@/components/icons";

export default function RevisionPage() {
  const [states, setStates] = useState<Record<string, CardState> | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);

  useEffect(() => {
    setStates(getCardStates());
  }, []);

  const queue = useMemo(() => (states ? dueCards(states) : []), [states]);
  const stats = useMemo(() => (states ? cardStats(states) : null), [states]);
  const current = queue[0];

  if (!states || !stats) return <LoadingPaper label="Flashcard সাজাচ্ছি…" />;

  const answer = (known: boolean) => {
    if (!current) return;
    const next = { ...states, [current.id]: answerCard(states[current.id], known) };
    setStates(next);
    saveCardStates(next);
    setFlipped(false);
    setSessionDone((d) => d + 1);
  };

  const levelLabel = (id: string) => {
    const s = states[id];
    if (!s || s.seen === 0) return "নতুন কার্ড";
    return `Level ${s.level} · ${s.known}/${s.seen} বার জানি`;
  };

  return (
    <div>
      <PageHead
        kicker="Revision Engine"
        title="আজকের Revision"
        sub="কার্ডে চাপ দিলে উত্তর উল্টে আসবে। সত্যি করে বলো — জানো, নাকি জানো না। যেটা জানো সেটা দেরিতে ফিরবে, যেটা জানো না সেটা তাড়াতাড়ি। এটাই spaced repetition।"
      />

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="sheet" style={{ textAlign: "center" }}>
          <div className="stat-num">{stats.due}</div>
          <div className="stat-label">আজ বাকি কার্ড</div>
        </div>
        <div className="sheet" style={{ textAlign: "center" }}>
          <div className="stat-num">{stats.seen}/{stats.total}</div>
          <div className="stat-label">এ পর্যন্ত দেখা কার্ড</div>
        </div>
        <div className="sheet" style={{ textAlign: "center" }}>
          <div className="stat-num" style={{ color: "var(--green)" }}>{stats.mastered}</div>
          <div className="stat-label">পুরোপুরি মুখস্থ (Level 3)</div>
        </div>
      </div>

      {current ? (
        <>
          <div className="flash-stage">
            <div
              className={`flashcard${flipped ? " flipped" : ""}`}
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              aria-label={flipped ? "উত্তর দেখছো — আবার চাপ দিলে প্রশ্ন" : "প্রশ্ন — চাপ দিলে উত্তর"}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
            >
              <div className="flash-face flash-front">
                <span className="fc-kind">{subjectById(current.subjectId)?.short} · প্রশ্ন · {levelLabel(current.id)}</span>
                <p className="fc-text">{current.front}</p>
                <span className="fc-kind">চাপ দিলে উত্তর ▸</span>
              </div>
              <div className="flash-face flash-back">
                <span className="fc-kind">উত্তর</span>
                <p className="fc-text">{current.back}</p>
                <span className="fc-kind">নিচে সত্যিটা বলো ▾</span>
              </div>
            </div>
          </div>
          <p className="flash-hint">কার্ডে চাপ দিয়ে উত্তর দেখো, তারপর —</p>
          <div className="fc-actions">
            <button type="button" className="btn red" onClick={() => answer(false)} disabled={!flipped}>
              <IconX size={17} /> জানি না
            </button>
            <button type="button" className="btn green" onClick={() => answer(true)} disabled={!flipped}>
              <IconCheck size={17} /> জানি
            </button>
          </div>
          {!flipped ? <p className="flash-hint">আগে উত্তরটা দেখে নাও, তারপরেই বাটন খুলবে — নিজেকে ঠকানো যাবে না।</p> : null}
          {sessionDone > 0 ? <p className="flash-hint">এই session-এ {sessionDone}টা কার্ড শেষ করলে।</p> : null}
        </>
      ) : (
        <EmptyState title="আজকের queue শেষ!" body="আজকের জন্য কোনো কার্ড বাকি নেই। যেগুলো 'জানি না' বলেছিলে সেগুলো একটু পরেই আবার আসবে, আর জানা গুলো 1–7 দিন পর ফিরবে। কাল আবার দেখা হবে।">
          <div style={{ marginTop: 12 }}>
            <Stamp tone="green" tilt={-4}>আজকের Revision Clear</Stamp>
          </div>
          <p style={{ marginTop: 16, color: "var(--pencil)", fontSize: "0.88rem" }}>
            মোট কার্ড {FLASHCARDS.length}টা — সবগুলো আবার দেখতে চাইলে Settings থেকে data reset করা যায় (progress মুছে যাবে)।
          </p>
        </EmptyState>
      )}
    </div>
  );
}
