import { useState } from "react";

const navLinks = [
  { label: "Overview", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Analytics", href: "#analytics" },
  { label: "SQL", href: "#sql" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#faf6f1]/90 backdrop-blur-md border-b border-[#e8d5c0]">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-[#8b5e3c] flex items-center justify-center text-xs font-bold text-[#fdf8f3]">V</span>
          <span className="text-[#2c1a0e] font-semibold text-sm tracking-wider">Vedant Paranjape</span>
        </div>

        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-xs text-[#8b6a50] hover:text-[#2c1a0e] transition-colors tracking-wide font-medium">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn-primary hidden md:inline-block text-xs px-4 py-2">Hire Me</a>

        <button className="md:hidden text-[#8b5e3c] p-1" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#fdf8f3] border-t border-[#e8d5c0] px-6 py-4 flex flex-col gap-3">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-[#8b6a50] hover:text-[#2c1a0e]">{l.label}</a>
          ))}
          <a href="#contact" className="btn-primary text-center mt-1">Hire Me</a>
        </div>
      )}
    </nav>
  );
}
