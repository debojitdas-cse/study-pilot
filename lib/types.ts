export type StreamId = "CSE" | "IT" | "ECE" | "EE" | "ME" | "CE";

export interface Profile {
  name: string;
  stream: StreamId;
  semester: number; // 1-8
}

export interface AIConfig {
  url: string; // Ollama base URL, e.g. http://localhost:11434
  model: string; // e.g. llama3.1:8b
}

export interface Settings {
  examDate: string; // yyyy-mm-dd or ""
  ai: AIConfig;
}

export interface NoteSection {
  heading: string;
  hot?: boolean; // exam-repeat topic — reader shows a "পরীক্ষায় বারবার আসে" stamp
  body: string[];
  points?: string[];
  easy: string; // "Easy ভাষায়" simple explanation
}

export interface Chapter {
  id: string;
  subjectId: string;
  title: string;
  minutes: number; // estimated reading time
  sections: NoteSection[];
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  short: string;
  cover: string; // css colour for the notebook cover
  tagline: string;
  chapters: string[]; // chapter ids (only for the live content pack)
}

/**
 * One subject on the curriculum shelf (lib/curriculum.ts).
 * hasContent = true only when a full authored pack (chapters/reader)
 * exists for it — currently the 4 CSE Semester 3 subjects.
 */
export interface CurriculumSubject {
  id: string; // slug, unique across all streams/semesters
  name: string;
  short: string;
  stream: StreamId;
  semester: number;
  code?: string; // real syllabus code where known (content pack only)
  cover: string; // css colour for the notebook cover
  tagline: string;
  hasContent: boolean;
  contentId?: string; // id into data.ts Subject when hasContent
}

export interface Formula {
  id: string;
  subjectId: string;
  name: string;
  formula: string;
  when: string;
  example: string;
  result: string;
}

export interface Flashcard {
  id: string;
  subjectId: string;
  front: string;
  back: string;
}

export interface CardState {
  level: number; // 0..3 SRS level
  due: number; // epoch ms when due again
  seen: number;
  known: number;
}

export interface PYQ {
  id: string;
  subjectId: string;
  question: string;
  year: number;
  timesIn5: number; // frequency stamp
  marks: number;
  outline: string[]; // model answer outline (used by War Room / search)
  solution?: string[]; // full step-by-step model solution (PYQ dashboard)
}

export interface UserNote {
  id: string;
  subjectId: string; // subject id or "general"
  title: string;
  body: string;
  updatedAt: number;
}

export interface Doubt {
  id: string;
  question: string;
  photo?: string; // downscaled data URL
  answer?: string; // AI answer if asked
  createdAt: number;
}
