"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Lock, TreePine } from "lucide-react";
import { cn } from "@/lib/utils";
import { isAuthenticated } from "@/lib/auth";

const publicLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/tree", label: "Family Tree" },
  { href: "/timeline", label: "Timeline" },
  { href: "/memorials", label: "Memorials" },
];

const privateLinks = [
  { href: "/private/gallery", label: "Gallery" },
  { href: "/private/blog", label: "Blog" },
  { href: "/private/recipes", label: "Recipes" },
  { href: "/private/calendar", label: "Calendar" },
  { href: "/private/chat", label: "Chat" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setAuthed(isAuthenticated());
  }, []);

  return (
    <nav className="fixed top-0 z-50 w-full bg-background-deep/80 backdrop-blur-lg border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <TreePine className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-text-primary">Sesay Family</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-primary bg-primary/10"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
            {authed && (
              <>
                <div className="mx-2 h-4 w-px bg-border" />
                <Lock className="h-3 w-3 text-text-muted" />
                {privateLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      pathname.startsWith(link.href)
                        ? "text-secondary bg-secondary/10"
                        : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </>
            )}
            {!authed && (
              <Link
                href="/private/gallery"
                className="ml-2 flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-text-muted hover:text-text-secondary transition-colors"
              >
                <Lock className="h-3 w-3" />
                Private
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-text-primary"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background-deep/95 backdrop-blur-lg">
          <div className="px-4 py-3 space-y-1">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                  pathname === link.href
                    ? "text-primary bg-primary/10"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 border-t border-border" />
            {authed ? (
              privateLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                    pathname.startsWith(link.href)
                      ? "text-secondary bg-secondary/10"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              ))
            ) : (
              <Link
                href="/private/gallery"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-text-muted hover:text-text-secondary"
              >
                <Lock className="h-4 w-4" />
                Private Area
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
