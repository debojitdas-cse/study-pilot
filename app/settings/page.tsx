"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { STREAMS } from "@/lib/data";
import { getProfile, getSettings, resetAllData, saveProfile, saveSettings } from "@/lib/store";
import type { StreamId } from "@/lib/types";
import { LoadingPaper, PageHead } from "@/components/ui";

export default function SettingsPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [stream, setStream] = useState<StreamId>("CSE");
  const [semester, setSemester] = useState(3);
  const [examDate, setExamDate] = useState("");
  const [aiUrl, setAiUrl] = useState("");
  const [aiModel, setAiModel] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [testState, setTestState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [testMsg, setTestMsg] = useState("");
  const [armReset, setArmReset] = useState(false);

  useEffect(() => {
    const p = getProfile();
    if (p) {
      setName(p.name);
      setStream(p.stream);
      setSemester(p.semester);
    }
    const s = getSettings();
    setExamDate(s.examDate);
    setAiUrl(s.ai.url);
    setAiModel(s.ai.model);
    setReady(true);
  }, []);

  if (!ready) return <LoadingPaper label="Settings খুলছি…" />;

  const flash = (m: string) => {
    setSavedMsg(m);
    window.setTimeout(() => setSavedMsg(""), 2200);
  };

  const saveProfilePart = () => {
    if (name.trim().length < 2) {
      flash("নামটা অন্তত ২ অক্ষরের হতে হবে।");
      return;
    }
    saveProfile({ name: name.trim(), stream, semester });
    flash("প্রোফাইল save হয়েছে ✓");
  };

  const saveExam = () => {
    const s = getSettings();
    saveSettings({ ...s, examDate });
    flash("পরীক্ষার তারিখ save হয়েছে ✓");
  };

  const saveAI = () => {
    const s = getSettings();
    saveSettings({ ...s, ai: { url: aiUrl.trim(), model: aiModel.trim() } });
    flash("AI connection save হয়েছে ✓");
  };

  const testAI = async () => {
    const url = aiUrl.trim().replace(/\/$/, "");
    if (!url) {
      setTestState("err");
      setTestMsg("আগে Ollama URL টা লেখো।");
      return;
    }
    setTestState("busy");
    setTestMsg("Ollama-কে ডাকছি…");
    try {
      const res = await fetch(`${url}/api/tags`);
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { models?: { name: string }[] };
      const names = (data.models ?? []).map((m) => m.name);
      setTestState("ok");
      setTestMsg(
        names.length
          ? `যোগাযোগ হয়েছে ✓ — পাওয়া model: ${names.join(", ")}। এর মধ্যে একটা উপরে বসিয়ে save করো।`
          : "যোগাযোগ হয়েছে ✓ — তবে কোনো model download করা নেই। Ollama-তে আগে একটা model pull করো (যেমন: ollama pull llama3.1:8b)।"
      );
    } catch {
      setTestState("err");
      setTestMsg("যোগাযোগ হলো না। Ollama চলছে কিনা দেখো। Browser থেকে অন্য origin-এ ডাকতে Ollama-কে OLLAMA_ORIGINS=* দিয়ে চালাতে হয় — নাহলে CORS-এ আটকায়।");
    }
  };

  const doReset = () => {
    if (!armReset) {
      setArmReset(true);
      return;
    }
    resetAllData();
    router.push("/onboarding");
  };

  return (
    <div>
      <PageHead kicker="Settings" title="খাতার সেটিংস" sub="সব তথ্য তোমার এই device-এর browser-এই থাকে — কোনো server-এ যায় না।" />
      {savedMsg ? <p className="msg ok" role="status" style={{ marginBottom: 14 }}>{savedMsg}</p> : null}

      <section className="sheet">
        <h3 style={{ marginBottom: 14 }}>প্রোফাইল</h3>
        <div className="field">
          <label htmlFor="st-name">নাম</label>
          <input id="st-name" className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label>Stream</label>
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
          <p className="hint">মনে রেখো: পূর্ণ notes-pack এখন শুধু CSE Semester 3-এর জন্য live।</p>
        </div>
        <button type="button" className="btn" onClick={saveProfilePart}>প্রোফাইল Save করো</button>
      </section>

      <section className="sheet">
        <h3 style={{ marginBottom: 6 }}>পরীক্ষার তারিখ</h3>
        <p style={{ color: "var(--ink-soft)", lineHeight: 1.65, margin: "0 0 12px", fontSize: "0.95rem" }}>
          এই তারিখ দিয়েই Home-এর countdown আর War Room-এর দিন-ভিত্তিক plan তৈরি হয়।
        </p>
        <div className="field">
          <label htmlFor="st-exam">তারিখ</label>
          <input id="st-exam" type="date" className="input" style={{ maxWidth: 240 }} value={examDate} onChange={(e) => setExamDate(e.target.value)} />
        </div>
        <button type="button" className="btn" onClick={saveExam}>তারিখ Save করো</button>
      </section>

      <section className="sheet">
        <h3 style={{ marginBottom: 6 }}>AI Connection (Ollama)</h3>
        <p style={{ color: "var(--ink-soft)", lineHeight: 1.65, margin: "0 0 12px", fontSize: "0.95rem" }}>
          Snap-a-Doubt-এর AI শিক্ষক তোমার নিজের Ollama server থেকে চলে — <b>টাকা লাগে না, API key লাগে না</b>।
          খালি রাখলে AI অংশটা বন্ধ থাকবে (মিথ্যে উত্তর বানানো হবে না), বাকি সব feature চলবে।
        </p>
        <div className="field">
          <label htmlFor="st-aiurl">Ollama URL</label>
          <input id="st-aiurl" className="input" style={{ fontFamily: "var(--font-mono)", fontSize: "0.92rem" }} value={aiUrl} onChange={(e) => setAiUrl(e.target.value)} placeholder="http://localhost:11434" />
        </div>
        <div className="field">
          <label htmlFor="st-aimodel">Model-এর নাম</label>
          <input id="st-aimodel" className="input" style={{ fontFamily: "var(--font-mono)", fontSize: "0.92rem" }} value={aiModel} onChange={(e) => setAiModel(e.target.value)} placeholder="llama3.1:8b" />
        </div>
        <div className="btn-row" style={{ marginTop: 4 }}>
          <button type="button" className="btn" onClick={saveAI}>Connection Save করো</button>
          <button type="button" className="btn ghost" onClick={testAI} disabled={testState === "busy"}>
            {testState === "busy" ? "পরীক্ষা চলছে…" : "Connection Test করো"}
          </button>
        </div>
        {testMsg ? (
          <p className={`msg ${testState === "ok" ? "ok" : testState === "err" ? "err" : "info"}`} role="status">{testMsg}</p>
        ) : null}
      </section>

      <section className="sheet" style={{ borderColor: "var(--red)" }}>
        <h3 style={{ marginBottom: 6, color: "var(--red)" }}>সব Data মুছে ফেলো</h3>
        <p style={{ color: "var(--ink-soft)", lineHeight: 1.65, margin: "0 0 12px", fontSize: "0.95rem" }}>
          প্রোফাইল, পড়া অধ্যায়ের হিসাব, flashcard progress, নিজের notes আর doubt history — সব মুছে যাবে। ফেরানো যাবে না।
        </p>
        <button type="button" className="btn red" onClick={doReset}>
          {armReset ? "নিশ্চিত তো? আবার চাপ দিলেই সব মুছে যাবে" : "সব মুছে ফেলো"}
        </button>
        {armReset ? (
          <button type="button" className="btn ghost" style={{ marginLeft: 10 }} onClick={() => setArmReset(false)}>থাক, বাদ দাও</button>
        ) : null}
      </section>
    </div>
  );
}
