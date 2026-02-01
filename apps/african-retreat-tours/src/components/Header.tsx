"use client";

import Link from "next/link";
import { useState } from "react";

type NavLinkWithHref = { href: string; label: string };
type NavLinkWithChildren = {
  label: string;
  children: { href: string; label: string }[];
};
type NavLink = NavLinkWithHref | NavLinkWithChildren;

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    label: "Services",
    children: [
      { href: "/services", label: "All Services" },
      { href: "/kenya-safaris", label: "Wildlife Safaris" },
      { href: "/mission-trips", label: "Mission Trips" },
    ],
  },
  { href: "/destinations", label: "Destinations" },
  { href: "/faq", label: "Travel Info" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contacts" },
  { href: "/enquire", label: "Enquire" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <>
      {/* Top bar - Phoenix style: subtle primary background */}
      <div className="bg-primary-subtle py-2 border-b border-primary-subtle">
        <div className="container-medium flex flex-wrap items-center justify-between gap-2">
          <Link href="/enquire" className="text-[#31374a] hover:text-primary text-sm font-semibold flex items-center gap-2">
            <span className="text-primary">→</span> Quick Trip Request
          </Link>
          <ul className="hidden md:flex list-none gap-6 mb-0 text-sm font-semibold text-[#6e7891]">
            <li><Link href="/about" className="hover:text-[#31374a]">About</Link></li>
            <li><Link href="/faq" className="hover:text-[#31374a]">FAQ</Link></li>
            <li><a href="mailto:info@africanretreattours.com" className="hover:text-[#31374a]">Support</a></li>
            <li><a href="tel:+254712884773" className="hover:text-[#31374a]">+254 712 884 773</a></li>
          </ul>
        </div>
      </div>

      {/* Main nav - Phoenix style: white/body background, sticky */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#e3e6ed] shadow-sm">
        <nav className="container-medium py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl font-bold text-[#31374a]">African Retreat Tours</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-8 list-none mb-0">
            {navLinks.map((item) =>
              "children" in item && item.children ? (
                <li
                  key={item.label}
                  className="relative py-2 border-b border-transparent lg:border-0"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button type="button" className="text-[#31374a] hover:text-primary font-medium text-[15px]">
                    {item.label} ▾
                  </button>
                  {servicesOpen && (
                    <div className="absolute top-full left-0 mt-0 w-52 bg-white rounded-lg shadow-lg border border-[#e3e6ed] py-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-[#6e7891] hover:bg-primary-subtle hover:text-primary text-sm"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ) : (
                <li key={(item as NavLinkWithHref).href} className="border-b border-transparent lg:border-0 py-2">
                  <Link
                    href={(item as NavLinkWithHref).href}
                    className="text-[#31374a] hover:text-primary font-medium text-[15px]"
                  >
                    {(item as NavLinkWithHref).label}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/enquire"
              className="hidden sm:inline-flex items-center justify-center bg-primary hover:bg-[#003cc7] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              ENQUIRE
            </Link>
            <button
              type="button"
              className="lg:hidden p-2 text-[#31374a]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu - Phoenix style: border under each item */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#e3e6ed] bg-white">
            <div className="container-medium py-4 flex flex-col gap-0">
              {navLinks.map((item) =>
                "children" in item && item.children ? (
                  <div key={item.label} className="border-b border-[#e3e6ed] py-3">
                    <span className="block text-[#6e7891] text-sm font-medium mb-2">{item.label}</span>
                    <div className="pl-4 flex flex-col gap-1">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="py-2 text-[#31374a] text-sm" onClick={() => setMobileOpen(false)}>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={(item as NavLinkWithHref).href}
                    href={(item as NavLinkWithHref).href}
                    className="border-b border-[#e3e6ed] py-3 text-[#31374a] font-medium text-sm"
                    onClick={() => setMobileOpen(false)}
                  >
                    {(item as NavLinkWithHref).label}
                  </Link>
                )
              )}
              <Link href="/enquire" className="mt-4 inline-flex justify-center bg-primary text-white font-semibold px-5 py-3 rounded-lg" onClick={() => setMobileOpen(false)}>
                ENQUIRE
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
