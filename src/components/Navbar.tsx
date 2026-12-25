import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#academics', label: 'Academics' },
  { href: '#campus', label: 'Campus' },
  { href: '#admissions', label: 'Admissions' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 optic-header-frost">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#BAE6FD] transition-colors"
        >
          {COLLEGE_INFO.shortName}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9FB0C8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#38BDF8] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#admissions"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#03060D] bg-white hover:bg-[#BAE6FD] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Apply Now
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 text-white hover:border-[#38BDF8]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-white/10 bg-[#050913]/98 px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-medium text-[#CBD5E1] hover:text-white border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#admissions"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex items-center justify-center py-2.5 px-4 text-sm font-semibold text-[#03060D] bg-white rounded-md"
          >
            Apply Now
          </a>
        </nav>
      )}
    </header>
  );
}
