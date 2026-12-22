"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Clock from "./Clock";

const LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/satellites", label: "Satellites" },
  { href: "/missions", label: "Missions" },
  { href: "/stations", label: "Ground stations" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="brand">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <ellipse cx="16" cy="16" rx="14" ry="6" transform="rotate(-35 16 16)" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="16" cy="16" r="5" fill="currentColor" />
            <circle cx="26.6" cy="6.6" r="3" fill="#ff7a2f" />
          </svg>
          Astra Nexus
        </Link>
        <nav aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Clock label="UTC" timeZone="UTC" />
        <button type="button" onClick={() => fetch("/api/login", { method: "DELETE" }).then(() => window.location.assign("/login"))}>
          🔒 Lock
        </button>
      </div>
    </header>
  );
}
