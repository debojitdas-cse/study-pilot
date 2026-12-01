"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { STREAMS, isLivePack } from "@/lib/data";
import { curriculumNamesFor } from "@/lib/curriculum";
import { getProfile, saveProfile } from "@/lib/store";
import type { StreamId } from "@/lib/types";
import { IconPlane } from "@/components/icons";

export default function OnboardingPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [stream, setStream] = useState<StreamId>("CSE");
  const [semester, setSemester] = useState(3);
  const [error, setError] = useState("");

  useEffect(() => {
    const p = getProfile();
    if (p) {
      setName(p.name);
      setStream(p.stream);
      setSemester(p.semester);
    }
  }, []);

  const subjects = curriculumNamesFor(stream, semester);
  const live = isLivePack(stream, semester);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("তোমার নামটা অন্তত ২ অক্ষরের লিখো — app-টা তোমাকে নাম ধরে ডাকবে।");
      return;
    }
    saveProfile({ name: name.trim(), stream, semester });
    router.push("/");
  };

  return (
    <div className="sheet onboarding-card" style={{ padding: "clamp(22px, 4vw, 38px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
        <span className="brand-mark" style={{ width: 48, height: 48 }}><IconPlane size={24} /></span>
        <div>
          <h1 style={{ fontSize: "1.7rem" }}>Study Pilot-এ স্বাগতম</h1>
          <p style={{ margin: 0, color: "var(--pencil)", fontSize: "0.92rem" }}>বই, খাতা, PYQ গাইড, formula sheet — সব এক app-এ।</p>
        </div>
      </div>
      <p style={{ lineHeight: 1.75, color: "var(--ink-soft)" }}>
        ত্রিশ সেকেন্ডে সেটআপ শেষ করো। তোমার stream আর semester অনুযায়ী পুরো খাতাটা সেজে যাবে —
        <span className="hl"> কোন subject পড়বে, কোন formula লাগবে, কোন PYQ বারবার আসে</span> — সব এক জায়গায়।
      </p>

      <form onSubmit={submit}>
        <div className="field">
          <label htmlFor="ob-name">তোমার নাম</label>
          <input id="ob-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="যেমন: Debojit Das" autoComplete="name" />
        </div>

        <div className="field">
          <label>তোমার stream</label>
          <div className="option-grid">
            {STREAMS.map((s) => (
              <button type="button" key={s.id} className={`option-card${stream === s.id ? " selected" : ""}`} onClick={() => setStream(s.id)} aria-pressed={stream === s.id}>
                <b>{s.id}</b>
                <small>{s.bn}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Semester</label>
          <div className="chip-row">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button type="button" key={n} className={`chip${semester === n ? " selected" : ""}`} onClick={() => setSemester(n)} aria-pressed={semester === n}>
                Sem {n}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>{stream} · Semester {semester}-এর subjects</label>
          {subjects.length ? (
            <div className="chip-row" aria-live="polite">
              {subjects.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
          ) : (
            <p className="hint">এই semester-এর subject তালিকা এখনো যোগ হয়নি।</p>
          )}
          {live ? (
            <p className="msg ok" style={{ marginTop: 12 }}>
              এই pack-টা পুরোপুরি live — অধ্যায়ভিত্তিক notes, formulas, flashcards আর PYQ সব তৈরি। উড়ান শুরু করা যাক!
            </p>
          ) : (
            <p className="msg info" style={{ marginTop: 12 }}>
              সত্যি কথা: উপরের সব subject-ই তোমার তাকে নিজের পাতা নিয়ে সেজে যাবে, আর প্রতিটার নামে নিজের Notebook-এ
              note লেখা যাবে। তবে অধ্যায়ভিত্তিক পূর্ণ notes-pack এখন পর্যন্ত তৈরি শুধু <b>CSE Semester 3</b>-এর জন্য —
              তোমার pack টা ধাপে ধাপে আসছে, ততদিন CSE Sem 3-এর pack-টা demo হিসেবে ঘুরে দেখতে পারো।
            </p>
          )}
        </div>

        {error ? <p className="msg err" role="alert">{error}</p> : null}
        <button type="submit" className="btn" style={{ width: "100%", justifyContent: "center", marginTop: 6 }}>
          আমার খাতা সাজিয়ে দাও
        </button>
      </form>
    </div>
  );
}
