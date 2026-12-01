"use client";

import React, { useMemo, useState } from "react";
import { FORMULAS } from "@/lib/formulas";
import { CSE_SEM3_SUBJECTS, subjectById } from "@/lib/data";
import { PageHead } from "@/components/ui";
import { IconCheck, IconCopy, IconSearch } from "@/components/icons";

export default function FormulasPage() {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState<string>("all");
  const [copied, setCopied] = useState<string | null>(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (subject !== "all" && f.subjectId !== subject) return false;
      if (!q) return true;
      return `${f.name} ${f.formula} ${f.when}`.toLowerCase().includes(q);
    });
  }, [query, subject]);

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(id);
    window.setTimeout(() => setCopied((c) => (c === id ? null : c)), 1600);
  };

  return (
    <div>
      <PageHead
        kicker="Formula Universe"
        title="সব Formula, এক মহাবিশ্বে"
        sub="শুধু সূত্র মুখস্থ নয় — কখন use হয় আর একটা ছোট example সহ। Exam-এর আগের রাতে এই পেজটাই তোমার chart।"
      />
      <div className="searchbar">
        <div className="search-input">
          <IconSearch size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Formula খোঁজো — যেমন: Bayes, pipeline, variance…" aria-label="Formula খোঁজো" />
        </div>
      </div>
      <div className="chip-row" style={{ marginBottom: 18 }}>
        <button type="button" className={`chip${subject === "all" ? " selected" : ""}`} onClick={() => setSubject("all")}>সব Subject</button>
        {CSE_SEM3_SUBJECTS.map((s) => (
          <button type="button" key={s.id} className={`chip${subject === s.id ? " selected" : ""}`} onClick={() => setSubject(s.id)}>
            {s.short}
          </button>
        ))}
      </div>

      {list.length ? (
        <div className="formula-grid">
          {list.map((f) => (
            <article key={f.id} className="sheet formula-card">
              <button
                type="button"
                className={`copy-btn${copied === f.id ? " copied" : ""}`}
                onClick={() => copy(f.id, `${f.name}: ${f.formula}`)}
                aria-label={`${f.name} copy করো`}
                title="Copy করো"
              >
                {copied === f.id ? <IconCheck size={16} /> : <IconCopy size={16} />}
              </button>
              <p className="hit-kind" style={{ margin: 0 }}>{subjectById(f.subjectId)?.short} · Formula</p>
              <h3>{f.name}</h3>
              <div className="formula-block">{f.formula}</div>
              <p><b>কখন use হয়:</b> {f.when}</p>
              <div className="example-box">
                <b>Example:</b> {f.example}
                <br />
                <b>উত্তর:</b> {f.result}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>এই নামে কোনো formula পেলাম না</h3>
          <p>বানান বদলে আবার খোঁজো, অথবা subject filter টা "সব Subject" করে দাও।</p>
        </div>
      )}
      <p className="footer-note">মোট {FORMULAS.length}টা formula — CSE Semester 3 pack। নতুন subject যোগ হলে এই মহাবিশ্ব আরও বড় হবে।</p>
    </div>
  );
}
