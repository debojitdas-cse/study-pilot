"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LIVE_PACK } from "@/lib/data";
import { subjectsFor } from "@/lib/curriculum";
import { getProfile, getReadChapters, saveProfile } from "@/lib/store";
import type { Profile, StreamId } from "@/lib/types";
import { PageHead, Stamp } from "@/components/ui";
import { SubjectCover } from "@/components/SubjectCover";
import { ShelfSwitcher } from "@/components/ShelfSwitcher";

export default function SubjectsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [read, setRead] = useState<string[]>([]);
  // Browse state starts at the live pack so the shelf renders immediately;
  // once the saved profile loads, the shelf jumps to the student's own
  // stream + semester. Browsing NEVER overwrites the saved profile —
  // only the explicit "এটাই আমার stream করো" button does.
  const [browseStream, setBrowseStream] = useState<StreamId>(LIVE_PACK.stream);
  const [browseSemester, setBrowseSemester] = useState<number>(LIVE_PACK.semester);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    if (p) {
      setBrowseStream(p.stream);
      setBrowseSemester(p.semester);
    }
    setRead(getReadChapters());
  }, []);

  const subjects = subjectsFor(browseStream, browseSemester);
  const isOwn = profile !== null && profile.stream === browseStream && profile.semester === browseSemester;
  const liveCount = subjects.filter((s) => s.hasContent).length;

  const makeMine = () => {
    if (!profile) return;
    const next = { ...profile, stream: browseStream, semester: browseSemester };
    saveProfile(next);
    setProfile(next);
    setSavedMsg(`হয়ে গেছে ✓ — এখন থেকে তোমার তাক ${browseStream} Semester ${browseSemester}-এর।`);
    window.setTimeout(() => setSavedMsg(""), 2600);
  };

  return (
    <div>
      <PageHead
        kicker="Subject Shelf"
        title="তোমার বইয়ের তাক"
        sub="প্রথমে stream, তারপর semester — সেই semester-এর সব subject খাতার কভার হয়ে তাকে সাজানো। কভারে চাপ দিলেই subject-এর পাতা খুলবে।"
      />

      <ShelfSwitcher stream={browseStream} semester={browseSemester} onStream={setBrowseStream} onSemester={setBrowseSemester}>
        {profile ? (
          isOwn ? (
            <span className="switcher-note">এটাই তোমার নিজের তাক — {profile.stream} · Semester {profile.semester}</span>
          ) : (
            <>
              <span className="switcher-note">
                তুমি এখন {browseStream} · Semester {browseSemester}-এর তাক দেখছ (তোমার profile: {profile.stream} · Sem {profile.semester})।
              </span>
              <button type="button" className="btn ghost small" onClick={makeMine}>
                এটাই আমার stream করো
              </button>
            </>
          )
        ) : (
          <>
            <span className="switcher-note">এখনো profile তৈরি হয়নি — তাক ঘুরে দেখো, পছন্দ হলে নিজেরটা সাজিয়ে নাও।</span>
            <Link href="/onboarding" className="btn ghost small">Profile বানাও</Link>
          </>
        )}
        {savedMsg ? <p className="msg ok" role="status" style={{ width: "100%" }}>{savedMsg}</p> : null}
      </ShelfSwitcher>

      <h2 className="section-title">
        {browseStream} · Semester {browseSemester}-এর subjects
        {liveCount > 0 ? <Stamp tone="green" tilt={-3}>{liveCount}টা Pack Live</Stamp> : <Stamp tone="red" tilt={-3}>Pack আসছে</Stamp>}
      </h2>

      <div className="shelf">
        {subjects.map((entry) => (
          <SubjectCover key={entry.id} entry={entry} readChapters={read} />
        ))}
      </div>

      {liveCount === 0 ? (
        <p className="sample-note">
          সত্যি কথা: এই semester-এর subject গুলোর অধ্যায়ভিত্তিক notes-pack এখনো লেখা হয়নি — তাই কোনো ভুয়া notes দেখানো হচ্ছে না।
          প্রতিটা subject-এর নিজের পাতা আছে, আর নিজের <b>Notebook</b>-এ এই subject গুলোর নামে note লিখে রাখা এখনই যায়।
          পূর্ণ notes-pack এই মুহূর্তে live শুধু <b>CSE Semester 3</b>-তে — উপরের switcher-এ CSE + Sem 3 বেছে দেখে নাও।
        </p>
      ) : (
        <p className="footer-note">
          যেসব কভারে <b>“Notes আছে”</b> badge আছে, সেগুলোর অধ্যায়ভিত্তিক notes এখনই পড়া যাবে। বাকিগুলোর pack ধাপে ধাপে আসছে।
        </p>
      )}
    </div>
  );
}
