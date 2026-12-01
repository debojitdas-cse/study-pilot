"use client";

import React from "react";
import Link from "next/link";
import { contentSubjectOf } from "@/lib/curriculum";
import type { CurriculumSubject } from "@/lib/types";
import { IconArrow } from "./icons";

/**
 * One notebook-cover card on the Subject Shelf.
 * Content subjects show reading progress + a "Notes আছে" badge;
 * others honestly show a "Content pack আসছে" badge — no fake progress.
 */
export function SubjectCover({
  entry,
  readChapters,
  showProgress = true,
}: {
  entry: CurriculumSubject;
  readChapters: string[];
  showProgress?: boolean;
}) {
  const content = contentSubjectOf(entry);
  const codeLabel = entry.code ?? `${entry.stream} · SEM ${entry.semester}`;

  if (content) {
    const done = content.chapters.filter((c) => readChapters.includes(c)).length;
    const pct = Math.round((done / content.chapters.length) * 100);
    return (
      <Link href={`/subjects/${entry.id}`} className="cover" style={{ background: entry.cover }}>
        <span className="cover-code">{codeLabel}</span>
        <span className="cover-name">{entry.name}</span>
        <span className="cover-badge live">✓ Notes আছে</span>
        <span className="cover-tag">{entry.tagline}</span>
        <span className="cover-foot" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
          {showProgress ? (
            <span className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <span style={{ width: `${pct}%` }} />
            </span>
          ) : null}
          <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="cover-count">{done}/{content.chapters.length} অধ্যায় পড়া</span>
            <IconArrow size={17} />
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link href={`/subjects/${entry.id}`} className="cover" style={{ background: entry.cover }}>
      <span className="cover-code">{codeLabel}</span>
      <span className="cover-name">{entry.name}</span>
      <span className="cover-badge soon">Content pack আসছে</span>
      <span className="cover-tag">{entry.tagline}</span>
      <span className="cover-foot">
        <span className="cover-count">Notebook চালু আছে</span>
        <IconArrow size={17} />
      </span>
    </Link>
  );
}
