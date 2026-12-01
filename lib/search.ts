import { CHAPTERS } from "./content";
import { FORMULAS } from "./formulas";
import { FLASHCARDS, PYQS } from "./cards";
import { subjectById } from "./data";

export interface SearchHit {
  kind: "note" | "formula" | "pyq" | "card";
  title: string;
  snippet: string;
  href: string;
  subject: string;
  score: number;
}

function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function scoreText(text: string, tokens: string[]): number {
  const hay = text.toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (hay.includes(t)) score += t.length >= 4 ? 3 : 1;
  }
  return score;
}

/** Search the app's own study material — notes, formulas, PYQs, flashcards. */
export function searchMaterial(query: string, limit = 8): SearchHit[] {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const hits: SearchHit[] = [];

  for (const ch of CHAPTERS) {
    const subj = subjectById(ch.subjectId)?.short ?? "";
    for (const sec of ch.sections) {
      const text = [sec.heading, ...sec.body, ...(sec.points ?? []), sec.easy].join(" ");
      const score = scoreText(text, tokens) + scoreText(ch.title, tokens) * 2;
      if (score >= 3) {
        const firstBody = sec.body[0] ?? sec.easy;
        hits.push({
          kind: "note",
          title: `${ch.title} — ${sec.heading}`,
          snippet: firstBody.slice(0, 160) + (firstBody.length > 160 ? "…" : ""),
          href: `/read/${ch.id}`,
          subject: subj,
          score,
        });
      }
    }
  }
  for (const f of FORMULAS) {
    const score = scoreText(`${f.name} ${f.formula} ${f.when}`, tokens);
    if (score >= 2) {
      hits.push({
        kind: "formula",
        title: f.name,
        snippet: `${f.formula} — ${f.when}`,
        href: "/formulas",
        subject: subjectById(f.subjectId)?.short ?? "",
        score: score + 1,
      });
    }
  }
  for (const q of PYQS) {
    const score = scoreText(`${q.question} ${q.outline.join(" ")}`, tokens);
    if (score >= 3) {
      hits.push({
        kind: "pyq",
        title: q.question.slice(0, 90) + (q.question.length > 90 ? "…" : ""),
        snippet: `PYQ ${q.year} · ${q.marks} marks · উত্তর outline সহ`,
        href: "/pyq",
        subject: subjectById(q.subjectId)?.short ?? "",
        score,
      });
    }
  }
  for (const c of FLASHCARDS) {
    const score = scoreText(`${c.front} ${c.back}`, tokens);
    if (score >= 3) {
      hits.push({
        kind: "card",
        title: c.front,
        snippet: c.back.slice(0, 140) + (c.back.length > 140 ? "…" : ""),
        href: "/revision",
        subject: subjectById(c.subjectId)?.short ?? "",
        score: score - 1,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
