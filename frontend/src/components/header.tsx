//frontend/src/components/header.tsx

"use client";

import { asset } from "@/lib/utils";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site"; // <-- Import wieder hinzugefügt

const nav = [
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-navy-900/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        
        {/* Logo-Bereich mit dynamischen Werten aus site */}
        <Link href="/" className="flex items-center gap-2">
          <img 
            src={asset(site.logo)} 
            alt={`${site.name} Logo`} 
            className="h-16 w-auto object-contain brightness-0 invert"
          />
          {/* Unsichtbarer Text für Screenreader (Barrierefreiheit) */}
          <span className="sr-only">{site.name} Startseite</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-navy-900 transition hover:bg-accent/90"
          >
            Request a Quote
          </Link>
        </nav>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menü umschalten"
        >
          {open ? <X className="text-white" /> : <Menu className="text-white" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-900 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-white/80"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-md bg-accent px-4 py-2 text-center text-sm font-semibold text-navy-900"
            >
              Request a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}