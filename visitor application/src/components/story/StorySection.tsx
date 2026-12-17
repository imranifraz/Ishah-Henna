"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Leaf, Flower2, Wind, Droplets } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ingredients = [
  {
    icon: Leaf,
    title: "Organic Leaves",
    desc: "Handpicked henna from Rajasthan's finest harvests",
  },
  {
    icon: Droplets,
    title: "Henna Powder",
    desc: "Triple-sifted for silky smooth application",
  },
  {
    icon: Flower2,
    title: "Natural Herbs",
    desc: "Eucalyptus, clove & rose for deeper stains",
  },
  {
    icon: Wind,
    title: "Cone Crafting",
    desc: "Hand-rolled with precision tips, one by one",
  },
];

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          y: -150,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      if (textRef.current) {
        gsap.from(textRef.current, {
          y: 80,
          opacity: 0,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            end: "top 50%",
            scrub: 0.6,
          },
        });
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll("[data-ingredient]");
        gsap.from(cards, {
          y: 100,
          opacity: 0,
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="noise-overlay relative overflow-hidden bg-soft-beige text-dark-forest section-padding"
    >
      {/* Parallax background layers */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-20 -left-20 h-96 w-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #0E5B52, transparent 70%)" }}
        />
        <div
          className="absolute right-0 bottom-20 h-80 w-80 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #8A8E4B, transparent 70%)" }}
        />
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 opacity-[0.03]">
          <svg viewBox="0 0 200 200" className="h-full w-full text-emerald">
            <pattern id="arabesque" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0 L20 40 M0 20 L40 20 M10 10 L30 30 M30 10 L10 30" stroke="currentColor" strokeWidth="0.5" fill="none" />
            </pattern>
            <rect width="200" height="200" fill="url(#arabesque)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div ref={textRef} className="mb-20 max-w-3xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-sans text-[11px] tracking-[0.4em] text-olive-gold uppercase"
          >
            Our Story
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-serif text-4xl leading-tight font-light md:text-5xl lg:text-6xl"
          >
            From earth to artistry,
            <br />
            <span className="italic text-emerald">every cone tells a story</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 font-sans text-base leading-relaxed text-dark-forest/60 md:text-lg"
          >
            Our henna is handcrafted from nature&apos;s finest ingredients to create
            rich, long-lasting stains. Each cone is a testament to centuries of
            tradition, refined for the modern connoisseur.
          </motion.p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ingredients.map((item, i) => (
            <motion.div
              key={item.title}
              data-ingredient
              whileHover={{ y: -8, transition: { duration: 0.4 } }}
              className="glass group rounded-2xl p-8 transition-shadow duration-500 hover:shadow-xl hover:shadow-emerald/10"
              style={{
                background: `color-mix(in srgb, ${i % 2 === 0 ? "#0E5B52" : "#8A8E4B"} 5%, #F5F0E8)`,
              }}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-emerald/10 text-emerald transition-colors group-hover:bg-emerald group-hover:text-white-smoke">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl text-dark-forest">{item.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-dark-forest/50">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
