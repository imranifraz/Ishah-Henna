"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import clsx from "clsx";

const links = [
  { label: "Story", href: "#story" },
  { label: "Collection", href: "#products" },
  { label: "Results", href: "#stains" },
  { label: "Reels", href: "#reels" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={clsx(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-700",
          scrolled ? "glass-dark py-3" : "bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          <a href="#" className="relative z-10" data-cursor="pointer">
            <Image
              src="/logo.png"
              alt="Ishah Henna"
              width={48}
              height={60}
              className="h-10 w-auto md:h-12"
            />
          </a>

          <nav className="hidden items-center gap-10 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-[11px] tracking-[0.25em] text-white-smoke/60 uppercase transition-colors hover:text-olive-gold"
                data-cursor="pointer"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full border border-olive-gold/30 px-5 py-2 font-sans text-[10px] tracking-[0.2em] text-olive-gold uppercase transition-colors hover:bg-olive-gold/10 md:flex"
              data-cursor="pointer"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Get in Touch
            </a>

            <button
              type="button"
              className="rounded-full p-2 md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-dark-forest/95 backdrop-blur-xl md:hidden"
        >
          {links.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-3xl text-white-smoke"
            >
              {link.label}
            </motion.a>
          ))}
        </motion.div>
      )}
    </>
  );
}
