"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        <button
          onClick={() => go("#hero")}
          className="flex items-center gap-2.5"
        >
          <div className="w-8 h-8 bg-orange-600 rounded-md flex items-center justify-center">
            <span className="font-[family-name:var(--font-heading)] text-white text-sm font-bold">
              CG
            </span>
          </div>
          <span
            className={`font-[family-name:var(--font-heading)] text-sm font-bold tracking-wide transition-colors ${
              scrolled ? "text-stone-800" : "text-white"
            }`}
          >
            CG REMODELING
          </span>
        </button>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? "text-stone-600 hover:text-orange-600"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {l.label}
            </button>
          ))}
          <a
            href="tel:8158227586"
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <FontAwesomeIcon icon={faPhone} className="w-3 h-3" />
            815-822-7586
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 transition-colors ${
            scrolled ? "text-stone-700" : "text-white"
          }`}
        >
          <FontAwesomeIcon icon={open ? faXmark : faBars} className="w-5 h-5" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-stone-100 overflow-hidden"
          >
            <div className="px-5 py-3 space-y-1">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="block w-full text-left py-2.5 text-stone-700 font-medium text-sm"
                >
                  {l.label}
                </button>
              ))}
              <a
                href="tel:8158227586"
                className="flex items-center justify-center gap-2 bg-orange-600 text-white py-2.5 rounded-lg font-semibold text-sm mt-2"
              >
                <FontAwesomeIcon icon={faPhone} className="w-3 h-3" />
                815-822-7586
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
