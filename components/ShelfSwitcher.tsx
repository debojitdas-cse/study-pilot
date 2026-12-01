"use client";

import React from "react";
import { STREAMS } from "@/lib/data";
import type { StreamId } from "@/lib/types";

/**
 * The one selection flow used across the app:
 *   ১ · STREAM বাছো → ২ · SEMESTER বাছো → সেই semester-এর সব subject।
 * Used by the Subject Shelf and the PYQ Dashboard so the flow is identical
 * everywhere. Purely controlled — it never touches the saved profile;
 * pages pass their own footer (e.g. the "এটাই আমার stream করো" action).
 */
export function ShelfSwitcher({
  stream,
  semester,
  onStream,
  onSemester,
  children,
}: {
  stream: StreamId;
  semester: number;
  onStream: (s: StreamId) => void;
  onSemester: (n: number) => void;
  children?: React.ReactNode;
}) {
  return (
    <div className="sheet switcher" aria-label="Stream ও semester বেছে নাও">
      <div className="field" style={{ marginBottom: 12 }}>
        <label>১ · তোমার stream</label>
        <div className="option-grid">
          {STREAMS.map((s) => (
            <button
              type="button"
              key={s.id}
              className={`option-card${stream === s.id ? " selected" : ""}`}
              onClick={() => onStream(s.id)}
              aria-pressed={stream === s.id}
            >
              <b>{s.id}</b>
              <small>{s.bn}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="field" style={{ marginBottom: 4 }}>
        <label>২ · Semester</label>
        <div className="chip-row">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              type="button"
              key={n}
              className={`chip${semester === n ? " selected" : ""}`}
              onClick={() => onSemester(n)}
              aria-pressed={semester === n}
            >
              Sem {n}
            </button>
          ))}
        </div>
      </div>
      {children ? <div className="switcher-foot">{children}</div> : null}
    </div>
  );
}
