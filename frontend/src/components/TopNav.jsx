import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useContent } from "@/lib/i18n";
import LangToggle from "./LangToggle";
import { Menu, X } from "lucide-react";

export default function TopNav({ tone = "dark" }) {
  const c = useContent();
  const loc = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [loc.pathname]);

  const dark = tone === "dark";
  const wrapper = dark
    ? "bg-ink-9/85 text-ink-0 border-b border-white/10"
    : "bg-ink-0/85 text-ink-9 border-b border-ink-9/10";

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md ${wrapper}`}>
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-16 flex items-center gap-6">
        <Link to="/" className="font-display text-xl tracking-tight">
          {c.shared.brand}
          <span className="ms-2 align-middle inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
        </Link>

        <nav className="hidden md:flex items-center gap-1 ms-auto">
          {c.nav.keys.map((n) => (
            <NavLink
              key={n.id}
              to={n.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-[12px] font-mono uppercase tracking-widest transition-colors ${
                  isActive ? (dark ? "bg-accent text-ink-9" : "bg-ink-9 text-ink-0") : "opacity-70 hover:opacity-100"
                }`
              }
            >
              {c.nav.labels[n.id] || n.id}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LangToggle tone={tone} />
          <Link to="/learn" className="btn-pill btn-accent">
            {c.nav.primary}
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden ms-auto"
          onClick={() => setOpen((v) => !v)}
          aria-label="menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className={`md:hidden px-5 pb-5 ${dark ? "bg-ink-9 text-ink-0" : "bg-ink-0 text-ink-9"}`}>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {c.nav.keys.map((n) => (
              <NavLink
                key={n.id}
                to={n.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-[13px] border ${
                    dark ? "border-white/15" : "border-ink-9/15"
                  } ${
                    isActive ? (dark ? "bg-accent text-ink-9 border-accent" : "bg-ink-9 text-ink-0") : ""
                  }`
                }
              >
                {c.nav.labels[n.id] || n.id}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <LangToggle tone={tone} />
            <Link to="/learn" className="btn-pill btn-accent">
              {c.nav.primary}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
