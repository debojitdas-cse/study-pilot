"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { searchMaterial, type SearchHit } from "@/lib/search";
import { aiConfigured, getDoubts, getSettings, saveDoubts } from "@/lib/store";
import type { AIConfig, Doubt } from "@/lib/types";
import { EmptyState, LoadingPaper, PageHead } from "@/components/ui";
import { IconCamera, IconSearch, IconSpark } from "@/components/icons";

const KIND_LABEL: Record<SearchHit["kind"], string> = {
  note: "Notes থেকে",
  formula: "Formula",
  pyq: "PYQ Vault",
  card: "Flashcard",
};

async function downscalePhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = url;
    });
    const maxSide = 900;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas unavailable");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    let out = canvas.toDataURL("image/jpeg", 0.72);
    if (out.length > 900_000) out = canvas.toDataURL("image/jpeg", 0.5);
    return out;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function DoubtPage() {
  const [question, setQuestion] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoErr, setPhotoErr] = useState("");
  const [hits, setHits] = useState<SearchHit[] | null>(null);
  const [doubts, setDoubts] = useState<Doubt[] | null>(null);
  const [ai, setAi] = useState<AIConfig>({ url: "", model: "" });
  const [aiBusy, setAiBusy] = useState<string | null>(null); // doubt id or "new"
  const [aiError, setAiError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDoubts(getDoubts());
    setAi(getSettings().ai);
  }, []);

  const configured = aiConfigured(ai);

  const persist = (next: Doubt[]) => {
    setDoubts(next);
    saveDoubts(next);
  };

  const onPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setPhotoErr("");
    try {
      const data = await downscalePhoto(file);
      if (data.length > 1_200_000) {
        setPhotoErr("ছবিটা বড় হয়ে গেছে — আরেকটু ছোট/কাছ থেকে তোলা ছবি দাও।");
        return;
      }
      setPhoto(data);
    } catch {
      setPhotoErr("ছবিটা পড়া গেল না। আবার চেষ্টা করো।");
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if (!q && !photo) return;
    setHits(searchMaterial(q));
    const doubt: Doubt = { id: `d-${Date.now()}`, question: q || "(শুধু ছবির প্রশ্ন)", photo: photo ?? undefined, createdAt: Date.now() };
    persist([doubt, ...(doubts ?? [])]);
    setQuestion("");
    setPhoto(null);
    setAiError("");
  };

  const askAI = async (doubt: Doubt) => {
    if (!configured) return;
    setAiBusy(doubt.id);
    setAiError("");
    const context = searchMaterial(doubt.question)
      .slice(0, 4)
      .map((h) => `- ${h.title}: ${h.snippet}`)
      .join("\n");
    const prompt = `তুমি একজন engineering শিক্ষক। নিচের প্রশ্নটার উত্তর ধাপে ধাপে, সহজ Bangla-English মিশিয়ে বুঝিয়ে দাও। প্রয়োজনে দেওয়া খাতার অংশ ব্যবহার করো।\n\nপ্রশ্ন: ${doubt.question}\n\nখাতা থেকে পাওয়া অংশ:\n${context || "(কিছু পাওয়া যায়নি)"}`;
    try {
      const base = ai.url.replace(/\/$/, "");
      const res = await fetch(`${base}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: ai.model, prompt, stream: false }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { response?: string };
      const answer = (data.response || "").trim();
      if (!answer) throw new Error("খালি উত্তর");
      persist((doubts ?? []).map((d) => (d.id === doubt.id ? { ...d, answer } : d)));
    } catch {
      setAiError(
        "AI server-এর সঙ্গে যোগাযোগ হলো না। Ollama চলছে তো? অন্য device/port থেকে ডাকলে Ollama-কে OLLAMA_ORIGINS=* দিয়ে চালাতে হয় (CORS)। Settings-এ URL আর model আবার মিলিয়ে দেখো।"
      );
    } finally {
      setAiBusy(null);
    }
  };

  if (!doubts) return <LoadingPaper label="Doubt box খুলছি…" />;

  return (
    <div>
      <PageHead
        kicker="Snap-a-Doubt"
        title="আটকে গেছ? আগে নিজের খাতাতেই খুঁজি"
        sub="প্রশ্নটা লিখলেই Study Pilot আগে তোমার notes, formula আর PYQ ভান্ডার ঘেঁটে দেখে — বেশিরভাগ doubt-এর উত্তর সেখানেই থাকে। তারপর চাইলে AI শিক্ষককে জিজ্ঞেস করা যাবে।"
      />

      <form className="sheet" onSubmit={submit}>
        <div className="field" style={{ marginBottom: 10 }}>
          <label htmlFor="doubt-q">তোমার প্রশ্ন</label>
          <textarea
            id="doubt-q"
            className="textarea"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="যেমন: BST delete-এ দুই child থাকলে কী হয়? / Bayes theorem কখন লাগে?"
          />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <button type="submit" className="btn"><IconSearch size={17} /> খাতায় খোঁজো</button>
          <button type="button" className="btn ghost" onClick={() => fileRef.current?.click()}>
            <IconCamera size={17} /> প্রশ্নের ছবি দাও
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPhoto} />
          {photo ? <span className="chip">ছবি যোগ হয়েছে ✓</span> : null}
        </div>
        {photoErr ? <p className="msg err" role="alert">{photoErr}</p> : null}
        {photo ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt="তোমার প্রশ্নের ছবি" className="photo-preview" />
            <p className="hint" style={{ color: "var(--pencil)", fontSize: "0.83rem" }}>
              ছবিটা doubt-এর সঙ্গে save থাকবে। ছবি পড়ে উত্তর দেওয়ার কাজটা AI connection ছাড়া হয় না — নিচে দেখো।
            </p>
          </>
        ) : null}
      </form>

      {hits !== null ? (
        <section aria-live="polite">
          <h2 className="section-title">খাতায় যা পেলাম {hits.length ? `(${hits.length}টা)` : ""}</h2>
          {hits.length ? (
            <div>
              {hits.map((h, i) => (
                <Link key={i} href={h.href} className="hit">
                  <span className="hit-kind">{KIND_LABEL[h.kind]} · {h.subject}</span>
                  <h4>{h.title}</h4>
                  <p>{h.snippet}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>খাতায় সরাসরি মিল পেলাম না</h3>
              <p>প্রশ্নটা আরেকটু নির্দিষ্ট করে লেখো — মূল শব্দগুলো (যেমন "pipeline hazard", "variance") ব্যবহার করো। অথবা নিচে AI শিক্ষককে জিজ্ঞেস করো।</p>
            </div>
          )}
        </section>
      ) : null}

      <h2 className="section-title"><IconSpark size={20} /> AI শিক্ষক</h2>
      {!configured ? (
        <div className="sheet">
          <p style={{ margin: 0, lineHeight: 1.75 }}>
            <b>সত্যি কথা: AI এখন connect করা নেই</b> — তাই আমি ভুয়া উত্তর বানিয়ে দেব না। তোমার নিজের laptop/server-এ
            চলা <b>Ollama</b>-কে connect করলেই এই অংশটা জীবন্ত হবে: Settings-এ গিয়ে Ollama-র URL
            (যেমন <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.9em" }}>http://localhost:11434</span>) আর model-এর নাম
            (যেমন <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.9em" }}>llama3.1:8b</span>) বসালেই হবে। টাকা লাগে না, key লাগে না।
          </p>
          <div className="btn-row">
            <Link href="/settings" className="btn ghost small">Settings-এ connect করো</Link>
          </div>
        </div>
      ) : (
        <div className="sheet">
          <p style={{ margin: 0, lineHeight: 1.7 }}>
            AI connect করা আছে (<b>{ai.model}</b>)। নিচের doubt গুলোর পাশে "AI-কে জিজ্ঞেস করো" চাপলেই ধাপে ধাপে উত্তর আসবে।
          </p>
        </div>
      )}
      {aiError ? <p className="msg err" role="alert">{aiError}</p> : null}

      <h2 className="section-title">আমার আগের Doubt গুলো</h2>
      {doubts.length ? (
        <div>
          {doubts.map((d) => (
            <article key={d.id} className="sheet doubt-item" style={{ marginBottom: 12 }}>
              <p style={{ margin: "0 0 4px", fontWeight: 600, lineHeight: 1.6 }}>{d.question}</p>
              <p style={{ margin: "0 0 8px", color: "var(--pencil)", fontSize: "0.8rem" }}>
                {new Date(d.createdAt).toLocaleString("bn-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
              </p>
              {d.photo ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.photo} alt="Doubt-এর ছবি" />
                </>
              ) : null}
              {d.answer ? (
                <div className="ai-answer">{d.answer}</div>
              ) : (
                <div className="btn-row">
                  {configured ? (
                    <button type="button" className="btn small" onClick={() => askAI(d)} disabled={aiBusy === d.id}>
                      <IconSpark size={15} /> {aiBusy === d.id ? "AI ভাবছে…" : "AI-কে জিজ্ঞেস করো"}
                    </button>
                  ) : null}
                  <button type="button" className="mini-btn danger" onClick={() => persist(doubts.filter((x) => x.id !== d.id))}>
                    মুছে ফেলো
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="এখনো কোনো doubt জমা পড়েনি" body="প্রথম আটকানো প্রশ্নটা উপরে লিখে ফেলো। Doubt জমিয়ে রাখা মানেই পরীক্ষার আগের রাতে নিজের দুর্বল জায়গার তালিকা তৈরি।" />
      )}
    </div>
  );
}
