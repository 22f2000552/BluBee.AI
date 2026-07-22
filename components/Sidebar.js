"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { getName } from "@/lib/store";

const NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/analyzer", label: "Analyzer" },
  { href: "/planner", label: "Planner" },
  { href: "/coach", label: "Coach" },
  { href: "/resumer", label: "Resumer" },
  { href: "/how-it-works", label: "How it works" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [name, setName] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setName(getName());
  }, []);

  const navLinks = (
    <nav className="flex flex-col gap-1">
      {NAV.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
            className={`rounded-lg px-3 py-2 text-sm transition-colors ${
              active
                ? "bg-amber-50 text-amber font-medium"
                : "text-ink/70 hover:bg-white hover:text-ink"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <header className="md:hidden flex items-center justify-between border-b border-border bg-cream px-4 py-3 sticky top-0 z-40">
        <Logo size="sm" />
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg border border-border px-3 py-1.5 text-sm"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </header>

      {mobileOpen && (
        <div className="md:hidden border-b border-border bg-cream px-4 py-3">
          {navLinks}
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-[230px] md:shrink-0 md:border-r md:border-border md:bg-cream md:min-h-screen md:sticky md:top-0">
        <div className="px-5 py-6">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        <div className="flex-1 px-3">{navLinks}</div>
        <div className="border-t border-border px-5 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber text-white flex items-center justify-center text-sm font-medium shrink-0">
            {name ? name.charAt(0).toUpperCase() : "?"}
          </div>
          <span className="text-sm text-ink truncate">{name || "Guest"}</span>
        </div>
      </aside>
    </>
  );
}
