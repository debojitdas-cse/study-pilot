import type { Subject, StreamId } from "./types";

export const STREAMS: { id: StreamId; label: string; bn: string }[] = [
  { id: "CSE", label: "Computer Science (CSE)", bn: "কম্পিউটার সায়েন্স" },
  { id: "IT", label: "Information Technology (IT)", bn: "ইনফরমেশন টেকনোলজি" },
  { id: "ECE", label: "Electronics & Communication (ECE)", bn: "ইলেকট্রনিক্স" },
  { id: "EE", label: "Electrical Engineering (EE)", bn: "ইলেকট্রিক্যাল" },
  { id: "ME", label: "Mechanical Engineering (ME)", bn: "মেকানিক্যাল" },
  { id: "CE", label: "Civil Engineering (CE)", bn: "সিভিল" },
];

/** The one fully live content pack in Phase 1. */
export const LIVE_PACK = { stream: "CSE" as StreamId, semester: 3 };

export const CSE_SEM3_SUBJECTS: Subject[] = [
  {
    id: "dsa",
    code: "PCC-CS-301",
    name: "Data Structures & Algorithms",
    short: "DSA",
    cover: "#2743A6",
    tagline: "Stack, tree, sorting — interview-er pran",
    chapters: ["stacks-queues", "trees-bst", "sorting-searching"],
  },
  {
    id: "coa",
    code: "PCC-CS-302",
    name: "Computer Organisation & Architecture",
    short: "COA",
    cover: "#7A4A12",
    tagline: "CPU bhetore asole ki ghote",
    chapters: ["number-systems", "cpu-pipelining"],
  },
  {
    id: "ade",
    code: "ESC-CS-301",
    name: "Analog & Digital Electronics",
    short: "ADE",
    cover: "#2E7D5B",
    tagline: "Gate theke flip-flop — digital duniya",
    chapters: ["logic-gates", "flip-flops"],
  },
  {
    id: "math3",
    code: "BSC-M-301",
    name: "Mathematics III — Probability & Statistics",
    short: "Math-III",
    cover: "#93355A",
    tagline: "সম্ভাবনা — exam-e nishchit number",
    chapters: ["probability-basics", "distributions"],
  },
];

export function subjectById(id: string): Subject | undefined {
  return CSE_SEM3_SUBJECTS.find((s) => s.id === id);
}

/**
 * The full subject map for every stream × semester lives in
 * lib/curriculum.ts (single source of truth for the shelf, onboarding,
 * subject pages and the notebook). This file keeps only the authored
 * content pack itself.
 */

export function isLivePack(stream: StreamId, semester: number): boolean {
  return stream === LIVE_PACK.stream && semester === LIVE_PACK.semester;
}
