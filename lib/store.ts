"use client";

import { useEffect, useState } from "react";
import type { AIConfig, CardState, Doubt, Profile, Settings, UserNote } from "./types";

const KEYS = {
  profile: "sp_profile",
  settings: "sp_settings",
  read: "sp_read_chapters",
  last: "sp_last_chapter",
  cards: "sp_card_states",
  notes: "sp_user_notes",
  doubts: "sp_doubts",
  examMode: "sp_exam_mode",
} as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full — caller features guard their own size */
  }
}

/** Hydration-safe hook: value is null until mounted on the client. */
export function useStored<T>(key: keyof typeof KEYS, fallback: T) {
  const [value, setValue] = useState<T | null>(null);
  useEffect(() => {
    setValue(read<T>(KEYS[key], fallback));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const set = (v: T) => {
    setValue(v);
    write(KEYS[key], v);
  };
  return [value, set] as const;
}

export const defaultSettings: Settings = {
  examDate: "",
  ai: { url: "", model: "" },
};

export function getProfile(): Profile | null {
  return read<Profile | null>(KEYS.profile, null);
}
export function saveProfile(p: Profile) {
  write(KEYS.profile, p);
}
export function getSettings(): Settings {
  const s = read<Settings>(KEYS.settings, defaultSettings);
  return { ...defaultSettings, ...s, ai: { ...defaultSettings.ai, ...(s.ai || {}) } };
}
export function saveSettings(s: Settings) {
  write(KEYS.settings, s);
}

export function getReadChapters(): string[] {
  return read<string[]>(KEYS.read, []);
}
export function markChapterRead(id: string, done: boolean) {
  const cur = new Set(getReadChapters());
  if (done) cur.add(id);
  else cur.delete(id);
  write(KEYS.read, [...cur]);
}
export function setLastChapter(id: string) {
  write(KEYS.last, { id, at: Date.now() });
}
export function getLastChapter(): string | null {
  const v = read<{ id: string } | null>(KEYS.last, null);
  return v?.id ?? null;
}

export function getCardStates(): Record<string, CardState> {
  return read<Record<string, CardState>>(KEYS.cards, {});
}
export function saveCardStates(s: Record<string, CardState>) {
  write(KEYS.cards, s);
}

export function getNotes(): UserNote[] {
  return read<UserNote[]>(KEYS.notes, []);
}
export function saveNotes(n: UserNote[]) {
  write(KEYS.notes, n);
}

export function getDoubts(): Doubt[] {
  return read<Doubt[]>(KEYS.doubts, []);
}
export function saveDoubts(d: Doubt[]) {
  write(KEYS.doubts, d);
}

export function getExamMode(): boolean {
  return read<boolean>(KEYS.examMode, false);
}
export function setExamMode(on: boolean) {
  write(KEYS.examMode, on);
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("exam-mode", on);
  }
}

export function resetAllData() {
  if (typeof window === "undefined") return;
  Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
}

export function aiConfigured(ai: AIConfig): boolean {
  return Boolean(ai.url.trim() && ai.model.trim());
}
