"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LIVE_PACK } from "@/lib/data";
import { subjectsFor } from "@/lib/curriculum";
import { pyqBySubject } from "@/lib/cards";
import { getProfile } from "@/lib/store";
import type { Profile, StreamId } from "@/lib/types";
import { PageHead, Stamp } from "@/components/ui";
import { ShelfSwitcher } from "@/components/ShelfSwitcher";
import { IconArrow } from "@/components/icons";

export default function PyqDashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  // Same flow as the Subject Shelf: stream → semester → subjects.
  // Starts at the live pack; jumps to the student's own stream/semester
  // once the saved profile loads. Browsing never changes the profile.
  const [browseStream, setBrowseStream] = useState<StreamId>(LIVE_PACK.stream);
  const [browseSemester, setBrowseSemester] = useState<number>(LIVE_PACK.semester);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    if (p) {
      setBrowseStream(p.stream);
      setBrowseSemester(p.semester);
    }
  }, []);

  const subjects = subjectsFor(browseStream, browseSemester);
  const solvedTotal = subjects.reduce(
    (sum, e) => sum + (e.hasContent ? pyqBySubject(e.id).length : 0),
    0
  );

  return (
    <div>
      <PageHead
        kicker="PYQ Dashboard"
        title="আগের বছরের প্রশ্ন — সমাধানসহ"
        sub="ইঞ্জিনিয়ারিং পরীক্ষায় সবচেয়ে কাজের জিনিস হলো আগের বছরের প্রশ্ন: কোন topic বারবার আসে, জানলেই প্রস্তুতির অর্ধেক ঠিক হয়ে যায়। প্রথমে stream, তারপর semester বাছো — তারপর subject ধরে ধরে পুরো সমাধানসহ প্রশ্ন পড়ো।"
      />

      <ShelfSwitcher stream={browseStream} semester={browseSemester} onStream={setBrowseStream} onSemester={setBrowseSemester}>
        <span className="switcher-note">
          {profile
            ? `তোমার profile: ${profile.stream} · Sem ${profile.semester} — অন্য stream/semester-এর PYQ-ও এখান থেকে ঘুরে দেখতে পারো, profile বদলাবে না।`
            : "নিজের stream/semester বাছলেই সেই semester-এর সব subject-এর PYQ তালিকা খুলবে।"}
        </span>
      </ShelfSwitcher>

      <h2 className="section-title">
        {browseStream} · Semester {browseSemester}-এর subjects
        {solvedTotal > 0 ? (
          <Stamp tone="green" tilt={-3}>{solvedTotal}টা Solved PYQ</Stamp>
        ) : (
          <Stamp tone="red" tilt={-3}>PYQ Pack আসছে</Stamp>
        )}
      </h2>

      <div>
        {subjects.map((entry) => {
          const count = entry.hasContent ? pyqBySubject(entry.id).length : 0;
          return (
            <Link key={entry.id} href={`/pyq/${entry.id}`} className="chapter-row">
              <span className="pyq-badge">{entry.short}</span>
              <span>
                <h3>{entry.name}</h3>
                <p>
                  {count > 0
                    ? `${count}টা প্রশ্ন — পূর্ণ model solution সহ (sample pack)`
                    : "এই subject-এর PYQ pack এখনো আসেনি"}
                </p>
              </span>
              <span className="read-badge">
                {count > 0 ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <Stamp tone="green" tilt={-4}>Solved আছে</Stamp>
                    <IconArrow size={18} />
                  </span>
                ) : (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <Stamp tone="red" tilt={-4}>আসছে</Stamp>
                    <IconArrow size={18} />
                  </span>
                )}
              </span>
            </Link>
          );
        })}
      </div>

      {solvedTotal === 0 ? (
        <p className="sample-note">
          সত্যি কথা: এই semester-এর কোনো subject-এর solved PYQ pack এখনো তৈরি হয়নি — ভুয়া প্রশ্ন বা ভুয়া সমাধান
          দেখানো হবে না। এই মুহূর্তে solved PYQ live শুধু <b>CSE Semester 3</b>-এর 4টি subject-এ — উপরের switcher-এ
          CSE + Sem 3 বেছে যেকোনো subject খুললেই পূর্ণ সমাধান পাবে।
        </p>
      ) : (
        <div className="sample-note">
          <b>সত্যি কথা (Sample Pack):</b> solved প্রশ্নগুলো MAKAUT-ধাঁচের semester paper-এর pattern-এ সাজানো
          <b> starter/sample প্রশ্ন ও সমাধান</b> — frequency stamp গুলোও এই sample pack-এর মধ্যেই দেওয়া হিসাব।
          আসল university question paper যাচাই করে যোগ করা হলে এই note সরিয়ে সেখানে source লেখা থাকবে।
        </div>
      )}
    </div>
  );
}
