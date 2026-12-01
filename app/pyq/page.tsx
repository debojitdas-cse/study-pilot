"use client";

import React, { useMemo, useState } from "react";
import { PYQS } from "@/lib/cards";
import { CSE_SEM3_SUBJECTS, subjectById } from "@/lib/data";
import { PageHead, Stamp } from "@/components/ui";

export default function PyqPage() {
  const [subject, setSubject] = useState<string>("all");
  const [open, setOpen] = useState<string | null>(null);

  const list = useMemo(() => {
    const arr = subject === "all" ? [...PYQS] : PYQS.filter((q) => q.subjectId === subject);
    return arr.sort((a, b) => b.timesIn5 - a.timesIn5 || b.year - a.year);
  }, [subject]);

  return (
    <div>
      <PageHead
        kicker="PYQ Vault"
        title="আগের বছরের প্রশ্ন ভান্ডার"
        sub="প্রতিটা প্রশ্নে লাল stamp — গত 5 বছরে কতবার এসেছে। যেটা বারবার আসে, সেটাই আগে পড়ো। প্রশ্নে চাপ দিলে model-answer-এর outline খুলবে।"
      />
      <div className="chip-row" style={{ marginBottom: 18 }}>
        <button type="button" className={`chip${subject === "all" ? " selected" : ""}`} onClick={() => setSubject("all")}>সব Subject</button>
        {CSE_SEM3_SUBJECTS.map((s) => (
          <button type="button" key={s.id} className={`chip${subject === s.id ? " selected" : ""}`} onClick={() => setSubject(s.id)}>
            {s.short}
          </button>
        ))}
      </div>

      <div>
        {list.map((q) => {
          const isOpen = open === q.id;
          return (
            <article key={q.id} className="sheet pyq-card" style={{ marginBottom: 14 }}>
              <div className="pyq-meta">
                <span className="pyq-year">PYQ {q.year}</span>
                <span className="pyq-marks">{subjectById(q.subjectId)?.short} · {q.marks} marks</span>
                <span style={{ marginLeft: "auto" }}>
                  <Stamp tone={q.timesIn5 >= 4 ? "red" : "blue"} tilt={-4}>{q.timesIn5} বার এসেছে</Stamp>
                </span>
              </div>
              <p className="pyq-q">{q.question}</p>
              <div className="btn-row">
                <button type="button" className="btn ghost small" onClick={() => setOpen(isOpen ? null : q.id)} aria-expanded={isOpen}>
                  {isOpen ? "Outline লুকাও" : "উত্তরের Outline দেখো"}
                </button>
              </div>
              {isOpen ? (
                <div className="pyq-outline">
                  <h4>এভাবে উত্তর সাজাবে:</h4>
                  <ol>
                    {q.outline.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <div className="sample-note">
        <b>সত্যি কথা (Sample Pack):</b> এই Vault-এর প্রশ্নগুলো MAKAUT-ধাঁচের semester paper-এর pattern-এ সাজানো
        <b> starter/sample প্রশ্ন</b> — frequency stamp গুলোও এই sample pack-এর মধ্যেই দেওয়া হিসাব। আসল university
        question paper যাচাই করে যোগ করা হলে এই note সরিয়ে সেখানে source লেখা থাকবে। ততদিন এগুলো দিয়ে
        practice আর pattern-বোঝা — দুটোই চলবে।
      </div>
    </div>
  );
}
