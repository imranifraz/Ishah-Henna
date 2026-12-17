"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  ShieldCheck,
  Clock,
  Heart,
  Sparkles,
  Crown,
} from "lucide-react";

const features = [
  { icon: Leaf, title: "100% Natural", desc: "Pure henna, zero synthetics" },
  { icon: ShieldCheck, title: "Chemical Free", desc: "No PPD, ammonia, or dyes" },
  { icon: Clock, title: "Long Lasting", desc: "Stains that deepen for days" },
  { icon: Heart, title: "Skin Safe", desc: "Gentle on all skin types" },
  { icon: Sparkles, title: "Freshly Made", desc: "Small-batch, always fresh" },
  { icon: Crown, title: "Bridal Quality", desc: "Couture-grade stain depth" },
];

export default function WhyChooseUs() {
  return (
    <section className="noise-overlay relative overflow-hidden bg-soft-beige text-dark-forest section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="font-sans text-[11px] tracking-[0.4em] text-olive-gold uppercase">
            Why Ishah
          </span>
          <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">
            The difference is in the <span className="italic text-emerald">details</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                delay: i * 0.1,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group rounded-2xl p-6 text-center transition-shadow duration-500 hover:shadow-lg hover:shadow-emerald/5 md:p-8"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald/8 text-emerald transition-all duration-500 group-hover:bg-emerald group-hover:text-white-smoke group-hover:shadow-lg group-hover:shadow-emerald/20">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg md:text-xl">{feature.title}</h3>
              <p className="mt-2 font-sans text-xs text-dark-forest/50 md:text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
