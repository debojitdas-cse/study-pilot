"use client";

import React from "react";

/** Red-pen stamp badge — the Living Notebook's signature marker. */
export function Stamp({ children, tone = "red", tilt = -4 }: { children: React.ReactNode; tone?: "red" | "green" | "blue"; tilt?: number }) {
  return (
    <span className={`stamp stamp-${tone}`} style={{ transform: `rotate(${tilt}deg)` }}>
      {children}
    </span>
  );
}

export function PageHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <header className="page-head">
      <p className="kicker">{kicker}</p>
      <h1 className="page-title">{title}</h1>
      {sub ? <p className="page-sub">{sub}</p> : null}
    </header>
  );
}

export function LoadingPaper({ label = "খাতা খুলছি…" }: { label?: string }) {
  return (
    <div className="loading-paper" role="status">
      <div className="loading-lines">
        <span /><span /><span />
      </div>
      <p>{label}</p>
    </div>
  );
}

export function EmptyState({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <div className="empty-state">
      <div className="empty-doodle" aria-hidden>
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M5 3.5h13A1.5 1.5 0 0 1 19.5 5v14A1.5 1.5 0 0 1 18 20.5H5z" />
          <path d="M5 3.5v17" />
          <path d="M9 9.5c1.5-1.2 3.5-1.2 5 .5M9.5 14.5c2-1 4-1 5.5.5" strokeDasharray="2.5 2.5" />
        </svg>
      </div>
      <h3>{title}</h3>
      <p>{body}</p>
      {children}
    </div>
  );
}

/** Days between today and a yyyy-mm-dd date (negative if passed). */
export function daysUntil(dateStr: string): number | null {
  if (!dateStr) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(dateStr + "T00:00:00");
  if (isNaN(target.getTime())) return null;
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

export function todayLabel(): string {
  try {
    return new Date().toLocaleDateString("bn-IN", { weekday: "long", day: "numeric", month: "long" });
  } catch {
    return new Date().toDateString();
  }
}
