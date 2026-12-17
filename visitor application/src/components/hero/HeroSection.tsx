"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import MagneticButton from "@/components/ui/MagneticButton";
import ParticleField from "@/components/hero/ParticleField";
import { useHeroVisible } from "@/components/hero/HennaCone3D";

const HennaCone3D = dynamic(() => import("@/components/hero/HennaCone3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-32 w-32 animate-pulse rounded-full bg-emerald/20" />
    </div>
  ),
});

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const coneRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const parallaxRaf = useRef<number | null>(null);
  const heroVisible = useHeroVisible(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const cone = coneRef.current;
    const rays = raysRef.current;
    if (!section || !content || !cone) return;

    gsap.set([cone, content], { force3D: true });

    const ctx = gsap.context(() => {
      gsap.to(cone, {
        y: -100,
        scale: 0.88,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to(content, {
        y: -60,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "55% top",
          scrub: 0.5,
        },
      });

      if (rays) {
        gsap.to(rays, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "45% top",
            scrub: 0.5,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (parallaxRaf.current) return;

    const x = e.clientX;
    const y = e.clientY;

    parallaxRaf.current = requestAnimationFrame(() => {
      parallaxRaf.current = null;
      const section = sectionRef.current;
      if (!section || !coneRef.current || !contentRef.current) return;

      const rect = section.getBoundingClientRect();
      const px = (x - rect.left) / rect.width - 0.5;
      const py = (y - rect.top) / rect.height - 0.5;

      const parallax = document.getElementById("cone-parallax");
      if (parallax) {
        parallax.style.transform = `translate3d(${px * 14}px, ${py * 8}px, 0)`;
      }
      contentRef.current.style.transform = `translate3d(${px * -6}px, ${py * -4}px, 0)`;
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="noise-overlay relative flex min-h-screen items-center justify-center overflow-hidden bg-dark-forest"
      onMouseMove={handleMouseMove}
    >
      <ParticleField active={heroVisible} />

      <div ref={raysRef} className="pointer-events-none absolute inset-0 z-[2]">
        <div
          className="absolute top-0 left-1/2 h-[80vh] w-[60vw] -translate-x-1/2 opacity-20"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent, #8A8E4B33, transparent, #0E5B5233, transparent)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[2]">
        <div
          className="absolute bottom-0 left-0 h-1/2 w-full opacity-20"
          style={{
            background: "linear-gradient(to top, #16342F88, transparent)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 pt-24 pb-16 lg:grid-cols-2 lg:gap-4 lg:px-10">
        <div
          ref={contentRef}
          className="order-2 text-center will-change-transform lg:order-1 lg:text-left"
        >
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="mb-8 flex justify-center lg:justify-start"
          >
            <Image
              src="/logo.png"
              alt="Ishah Henna"
              width={140}
              height={170}
              className="h-auto w-28 md:w-32"
              priority
            />
          </motion.div>

          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl leading-[1.1] font-light tracking-tight text-white-smoke md:text-6xl lg:text-7xl"
          >
            The Art of
            <br />
            <span className="text-gradient-gold italic">Pure Henna</span>
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-6 font-sans text-sm tracking-[0.15em] text-white-smoke/50 md:text-base"
          >
            Crafted naturally. Designed beautifully.
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <MagneticButton href="#story" variant="primary">
              Our Story
            </MagneticButton>
            <MagneticButton href="#products" variant="outline">
              Explore Collection
            </MagneticButton>
          </motion.div>
        </div>

        <div
          ref={coneRef}
          className="order-1 flex h-[50vh] items-center justify-center will-change-transform lg:order-2 lg:h-[70vh]"
        >
          <div id="cone-parallax" className="h-full w-full max-w-lg will-change-transform">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <HennaCone3D className="h-full w-full" active={heroVisible} />
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] text-white-smoke/30 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="h-8 w-px bg-gradient-to-b from-olive-gold/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
