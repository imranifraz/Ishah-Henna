"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const quickLinks = [
  { label: "Collection", href: "#products" },
  { label: "Our Story", href: "#story" },
  { label: "Stain Results", href: "#stains" },
  { label: "Reels", href: "#reels" },
  { label: "Reviews", href: "#reviews" },
];

const socials = [
  { icon: "instagram", href: "https://instagram.com/ishahhenna", label: "Instagram" },
  { icon: MessageCircle, href: "https://wa.me/971501234567", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer id="contact" className="noise-overlay relative overflow-hidden bg-dark-forest">
      <div className="border-b border-white-smoke/5 section-padding">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div>
            <h2 className="font-serif text-3xl font-light text-white-smoke md:text-4xl">
              Begin your <span className="italic text-gradient-gold">henna journey</span>
            </h2>
            <p className="mt-3 font-sans text-sm text-white-smoke/40">
              Reach out for collaborations, stockist inquiries, or bridal consultations
            </p>
          </div>
          <MagneticButton
            href="https://wa.me/971501234567?text=Hi%20Ishah%20Henna!%20I%27d%20love%20to%20learn%20more."
            variant="primary"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Get in Touch
          </MagneticButton>
        </div>
      </div>

      <div className="mx-auto max-w-7xl section-padding">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <Image
              src="/logo.png"
              alt="Ishah Henna"
              width={100}
              height={120}
              className="h-auto w-20"
            />
            <p className="mt-4 font-sans text-xs leading-relaxed text-white-smoke/30">
              A premium henna brand rooted in tradition, crafted for the modern world.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-sans text-[10px] tracking-[0.3em] text-olive-gold uppercase">
              Explore
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-white-smoke/40 transition-colors hover:text-white-smoke"
                    data-cursor="pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-sans text-[10px] tracking-[0.3em] text-olive-gold uppercase">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 font-sans text-sm text-white-smoke/40">
                <Mail className="h-3.5 w-3.5" />
                hello@ishahhenna.com
              </li>
              <li className="flex items-center gap-2 font-sans text-sm text-white-smoke/40">
                <MessageCircle className="h-3.5 w-3.5" />
                +971 50 123 4567
              </li>
              <li className="flex items-center gap-2 font-sans text-sm text-white-smoke/40">
                <MapPin className="h-3.5 w-3.5" />
                Dubai, UAE
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-sans text-[10px] tracking-[0.3em] text-olive-gold uppercase">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white-smoke/10 text-white-smoke/40 transition-colors hover:border-olive-gold/50 hover:text-olive-gold"
                  aria-label={social.label}
                  data-cursor="pointer"
                >
                  {social.icon === "instagram" ? (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                    </svg>
                  ) : (
                    <social.icon className="h-4 w-4" />
                  )}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white-smoke/5 pt-8 md:flex-row">
          <p className="font-sans text-[10px] tracking-wider text-white-smoke/20">
            © {new Date().getFullYear()} Ishah Henna. All rights reserved.
          </p>
          <p className="font-sans text-[10px] tracking-wider text-white-smoke/20">
            Crafted with care · Pure Henna · Pure Art
          </p>
        </div>
      </div>
    </footer>
  );
}
