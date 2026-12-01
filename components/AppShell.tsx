"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getExamMode, getProfile, setExamMode } from "@/lib/store";
import { IconBook, IconCards, IconFlame, IconGear, IconHome, IconPen, IconPlane, IconSigma, IconVault } from "./icons";

const NAV = [
  { href: "/", label: "হ্যাঙ্গার", sub: "Home", Icon: IconHome },
  { href: "/subjects", label: "Subjects", sub: "বইয়ের তাক", Icon: IconBook },
  { href: "/formulas", label: "Formulas", sub: "Formula Universe", Icon: IconSigma },
  { href: "/revision", label: "Revision", sub: "Flashcards", Icon: IconCards },
  { href: "/pyq", label: "PYQ Vault", sub: "আগের প্রশ্ন", Icon: IconVault },
  { href: "/notebook", label: "Notebook", sub: "আমার খাতা", Icon: IconPen },
  { href: "/war-room", label: "Exam Mode", sub: "War Room", Icon: IconFlame },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [exam, setExam] = useState(false);
  const isOnboarding = pathname === "/onboarding";

  useEffect(() => {
    // Service worker (offline shell)
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const on = getExamMode();
    setExam(on);
    document.documentElement.classList.toggle("exam-mode", on);
    const profile = getProfile();
    if (!profile && pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const toggleExam = (on: boolean) => {
    setExam(on);
    setExamMode(on);
  };

  if (isOnboarding) {
    return <div className="onboarding-wrap">{children}</div>;
  }

  return (
    <div className="shell">
      <aside className="rail" aria-label="প্রধান মেনু">
        <Link href="/" className="brand">
          <span className="brand-mark"><IconPlane size={20} /></span>
          <span className="brand-text">
            <strong>Study Pilot</strong>
            <small>বই + খাতা, এক app-এ</small>
          </span>
        </Link>
        <nav className="rail-nav">
          {NAV.map(({ href, label, sub, Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/subjects" && pathname.startsWith("/read"));
            return (
              <Link key={href} href={href} className={`rail-link${active ? " active" : ""}`} aria-current={active ? "page" : undefined}>
                <Icon size={20} />
                <span>
                  <b>{label}</b>
                  <small>{sub}</small>
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="rail-foot">
          <button
            type="button"
            className={`exam-toggle${exam ? " on" : ""}`}
            onClick={() => toggleExam(!exam)}
            aria-pressed={exam}
          >
            <IconFlame size={18} />
            <span>Exam Mode {exam ? "ON" : "OFF"}</span>
            <span className="switch" aria-hidden><span className="knob" /></span>
          </button>
          <Link href="/settings" className={`rail-link${pathname === "/settings" ? " active" : ""}`}>
            <IconGear size={20} />
            <span><b>Settings</b><small>প্রোফাইল ও AI</small></span>
          </Link>
        </div>
      </aside>

      <div className="shell-main">
        <header className="topbar">
          <Link href="/" className="brand brand-mobile">
            <span className="brand-mark"><IconPlane size={18} /></span>
            <strong>Study Pilot</strong>
          </Link>
          <div className="topbar-actions">
            <button type="button" className={`exam-toggle small${exam ? " on" : ""}`} onClick={() => toggleExam(!exam)} aria-pressed={exam}>
              <IconFlame size={16} /><span>Exam {exam ? "ON" : "OFF"}</span>
            </button>
            <Link href="/settings" className="icon-btn" aria-label="Settings"><IconGear size={20} /></Link>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>

      <nav className="tabbar" aria-label="মোবাইল মেনু">
        {NAV.slice(0, 5).map(({ href, label, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/subjects" && pathname.startsWith("/read"));
          return (
            <Link key={href} href={href} className={`tab${active ? " active" : ""}`} aria-current={active ? "page" : undefined}>
              <Icon size={21} />
              <span>{label}</span>
            </Link>
          );
        })}
        <Link href="/war-room" className={`tab tab-exam${pathname.startsWith("/war-room") ? " active" : ""}`}>
          <IconFlame size={21} />
          <span>Exam</span>
        </Link>
      </nav>
    </div>
  );
}
