"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Certifications", href: "#certifications" },
  { label: "Global Presence", href: "#global" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
]

function BioLoopLogo({ scrolled }: { scrolled: boolean }) {
  return (
    <a href="#" className="group flex items-center gap-3">
      {/* 3D-style layered logo mark */}
      <div className="relative h-10 w-10">
        {/* Shadow layer */}
        <div className="absolute inset-0 translate-x-[2px] translate-y-[2px] rounded-xl bg-[#1a3a0a] opacity-40" />
        {/* Middle layer */}
        <div className="absolute inset-0 translate-x-[1px] translate-y-[1px] rounded-xl bg-[#3a6b20]" />
        {/* Front layer */}
        <div className="relative flex h-full w-full items-center justify-center rounded-xl bg-primary shadow-lg group-hover:shadow-xl transition-shadow duration-300">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className="text-primary-foreground"
          >
            {/* Leaf / loop mark */}
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M12 8v8M8 12h8"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>
        </div>
      </div>
      {/* Text with overlapping letter style */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl tracking-tight transition-colors duration-300 ${
            scrolled ? "text-foreground" : "text-white"
          }`}
        >
          Bio Loop
        </span>
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.25em] transition-colors duration-300 ${
            scrolled ? "text-muted-foreground" : "text-white/60"
          }`}
        >
          Supply Pvt. Ltd.
        </span>
      </div>
    </a>
  )
}

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <BioLoopLogo scrolled={scrolled} />

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors duration-300 hover:opacity-100 ${
                scrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <Button
            asChild
            size="sm"
            className={`transition-all duration-300 ${
              scrolled
                ? ""
                : "bg-white/15 text-white border border-white/20 hover:bg-white/25 hover:text-white backdrop-blur-sm"
            }`}
          >
            <a href="#contact">Get a Quote</a>
          </Button>
        </div>

        <button
          className={`lg:hidden transition-colors duration-300 ${
            scrolled ? "text-foreground" : "text-white"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          className={`px-6 pb-6 pt-4 lg:hidden transition-colors duration-300 ${
            scrolled
              ? "bg-background border-t border-border"
              : "bg-black/40 backdrop-blur-md border-t border-white/10"
          }`}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  scrolled
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-white/70 hover:text-white"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button asChild size="sm" className="w-fit">
              <a href="#contact" onClick={() => setMobileOpen(false)}>
                Get a Quote
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
