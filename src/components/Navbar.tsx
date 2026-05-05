"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Home } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Početna" },
    { href: "/apartments", label: "Apartmani" },
    { href: "/#about", label: "O nama" },
    { href: "/#contact", label: "Kontakt" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-[#8B4513]">
          <Home size={22} />
          <span>Apartmani LUX</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-gray-700 hover:text-[#8B4513] font-medium transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/apartments"
            className="bg-[#8B4513] text-white px-4 py-2 rounded-lg hover:bg-[#6B3410] transition-colors font-medium"
          >
            Rezerviši
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block py-3 text-gray-700 hover:text-[#8B4513] font-medium border-b border-gray-50"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/apartments"
            className="mt-3 block text-center bg-[#8B4513] text-white px-4 py-3 rounded-lg hover:bg-[#6B3410] transition-colors font-medium"
            onClick={() => setOpen(false)}
          >
            Rezerviši apartman
          </Link>
        </div>
      )}
    </header>
  );
}
