'use client'
import React from 'react'
import { Terminal, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import {cn} from '@/lib/utils'

const navLinks = [
  {label: "About", href: "#about"},
  {label: "Skills", href: "#skills"},
  {label: "Projects", href: "#projects"},
  {label: "Research", href: "#research"},
  {label: "Contact", href: "#contact"}
]
const Navbar = () => {

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const ids = navLinks.map(link => link.href.replace("#", ""));
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          current = id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // Call onScroll initially to set the active link based on the current scroll position
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={cn(
        "fixed flex items-center justify-between top-0 transition-all duration-300 md:px-10 inset-x-0 z-50 h-15 px-6",
        scrolled ? "bg-background/90 backdrop-blur-xl border-b border-border" : "border-b border-transparent bg-background/30 backdrop-blur-xl"
      )}
    >
      {/* Logo */ }
      <a href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
            <Terminal size={24} className="text-primary" />
          </span>
          <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            HP <span className="text-primary">.</span>
          </span>
      </a>

      {/* Desktop Links */ }
      <ul className="hidden items-center gap-7 md:flex">
        {navLinks.map((link) => {
          const id = link.href.replace("#", "");
          const isActive = active === id;
          return (
            <li key={link.label}>
              <a
                href={link.href}
                className={cn(
                  "relative font-body text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-secondary-foreground"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px rounded-full bg-linear-to-r from-primary to-accent" />
                )}
              </a>
            </li>
          );
        })}
      </ul>
      
      {/* Hire Me CTA */}
      <a 
        href="#contact"
        className="hidden items-center gap-2 rounded-lg bg-linear-to-r from-primary to-accent py-2 px-4 text-xs font-display font-semibold tracking-[0.04em] text-primary-foreground shadow-[0_0_18px_rgba(109, 255, 231, 0.18)] transition-all duration-200 hover:shadow-[0_0_30px_rgba(109, 255, 231, 0.35)] md:inline-flex"
      >
        Hire Me
      </a>

      {/* Mobile toggle */ }
      <button 
        className="text-muted-foreground md:hidden"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle Menu"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile Menu */ }
      {open && (
        <div className="absolute left-0 right-0 top-full flex flex-col gap-5 border-b border-border bg-background/95 px-6 py-5 backdrop-blur-xl md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-base font-medium text-muted-foreground hover:text-secondary-foreground"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-primary to-accent py-2.5 text-xs font-display font-semibold tracking-[0.04em] text-primary-foreground"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar