"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stains = [
  {
    day: "Day 1",
    label: "Fresh Application",
    color: "#C4A882",
    desc: "Warm amber tones emerge as the paste sets",
    gradient: "linear-gradient(135deg, #E8D5B5 0%, #C4A882 50%, #A89070 100%)",
  },
  {
    day: "Day 2",
    label: "Deepening",
    color: "#8B5E3C",
    desc: "Rich copper hues develop with natural oxidation",
    gradient: "linear-gradient(135deg, #B8845A 0%, #8B5E3C 50%, #6B4423 100%)",
  },
  {
    day: "Final",
    label: "Peak Stain",
    color: "#3D1F0F",
    desc: "Deep mahogany — the signature Ishah stain",
    gradient: "linear-gradient(135deg, #6B3A2A 0%, #3D1F0F 50%, #2A1208 100%)",
  },
];

export default function StainShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    const layers = layerRefs.current.filter(Boolean) as HTMLDivElement[];
    const steps = stepRefs.current.filter(Boolean) as HTMLDivElement[];

    gsap.set(layers, { opacity: 0, scale: 0.95, force3D: true });
    gsap.set(layers[0], { opacity: 1, scale: 1 });
    gsap.set(steps, { opacity: 0.35, x: -8, force3D: true });
    gsap.set(steps[0], { opacity: 1, x: 0 });

    let lastIndex = 0;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=120%",
        pin,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.4,
        onUpdate: (self) => {
          const idx = Math.min(
            Math.floor(self.progress * stains.length),
            stains.length - 1
          );
          if (idx === lastIndex) return;
          lastIndex = idx;

          layers.forEach((el, i) => {
            gsap.set(el, {
              opacity: i === idx ? 1 : 0,
              scale: i === idx ? 1 : 0.95,
            });
          });

          steps.forEach((el, i) => {
            gsap.set(el, {
              opacity: i === idx ? 1 : 0.35,
              x: i === idx ? 0 : -8,
            });
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="stains" className="relative bg-dark-forest">
      <div ref={pinRef} className="flex min-h-screen items-center section-padding">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative flex items-center justify-center">
            <div className="relative h-80 w-80 md:h-96 md:w-96">
              {stains.map((stain, i) => (
                <div
                  key={stain.day}
                  ref={(el) => {
                    layerRefs.current[i] = el;
                  }}
                  className="absolute inset-0 rounded-full will-change-transform"
                  style={{ background: stain.gradient }}
                />
              ))}

              <div className="absolute inset-4 rounded-full opacity-30 mix-blend-overlay">
                <svg viewBox="0 0 200 200" className="h-full w-full">
                  <pattern
                    id="henna-pattern"
                    x="0"
                    y="0"
                    width="30"
                    height="30"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="15" cy="15" r="8" fill="none" stroke="white" strokeWidth="0.5" />
                    <path
                      d="M15 7 Q20 15 15 23 Q10 15 15 7"
                      fill="none"
                      stroke="white"
                      strokeWidth="0.3"
                    />
                  </pattern>
                  <circle cx="100" cy="100" r="90" fill="url(#henna-pattern)" />
                </svg>
              </div>

              <div className="stain-ring absolute inset-0 rounded-full border border-white-smoke/10" />
            </div>
          </div>

          <div>
            <span className="font-sans text-[11px] tracking-[0.4em] text-olive-gold uppercase">
              Stain Journey
            </span>
            <h2 className="mt-4 font-serif text-4xl font-light text-white-smoke md:text-5xl">
              Watch the color
              <br />
              <span className="italic text-gradient-gold">come alive</span>
            </h2>

            <div className="mt-12 space-y-8">
              {stains.map((stain, i) => (
                <div
                  key={stain.day}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  className="flex items-start gap-6 will-change-transform"
                >
                  <div
                    className="stain-dot mt-1 h-10 w-10 flex-shrink-0 rounded-full border-2"
                    style={{ borderColor: stain.color }}
                    data-active={i === 0 ? "true" : "false"}
                  />
                  <div>
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-serif text-xl text-white-smoke">{stain.day}</h3>
                      <span className="font-sans text-xs tracking-wider text-white-smoke/30 uppercase">
                        {stain.label}
                      </span>
                    </div>
                    <p className="mt-2 font-sans text-sm text-white-smoke/40">{stain.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
