"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { CollectionItem } from "@/data/collection";
import clsx from "clsx";

type ProductCardProps = {
  item: CollectionItem;
  index: number;
  onSelect: (item: CollectionItem) => void;
};

export default function ProductCard({ item, index, onSelect }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(item)}
      className="group relative cursor-pointer"
      data-cursor="pointer"
    >
      <div
        className={clsx(
          "glass-dark relative overflow-hidden rounded-3xl p-8 transition-all duration-700",
          hovered && "shadow-2xl"
        )}
        style={{
          boxShadow: hovered
            ? `0 30px 60px -15px ${item.accent}33`
            : "none",
        }}
      >
        <div className="relative mb-8 flex h-56 items-center justify-center">
          <motion.div
            animate={{
              rotateY: hovered ? 15 : 0,
              rotateX: hovered ? -8 : 0,
              scale: hovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="relative"
          >
            <div
              className="relative h-44 w-20"
              style={{
                background: `linear-gradient(180deg, ${item.accent}88, ${item.accent})`,
                clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                borderRadius: "2px",
              }}
            >
              <div
                className="absolute right-0 bottom-0 left-0 h-3"
                style={{ background: "#8A8E4B" }}
              />
            </div>

            <div
              className="absolute -bottom-4 left-1/2 h-8 w-24 -translate-x-1/2 rounded-full blur-md transition-opacity duration-500"
              style={{
                background: item.accent,
                opacity: hovered ? 0.5 : 0.2,
              }}
            />
          </motion.div>

          {item.featured && (
            <span className="absolute top-0 right-0 rounded-full bg-olive-gold/20 px-3 py-1 font-sans text-[10px] tracking-wider text-olive-gold uppercase">
              Signature
            </span>
          )}
        </div>

        <span className="font-sans text-[10px] tracking-[0.3em] text-olive-gold/70 uppercase">
          {item.category}
        </span>
        <h3 className="mt-2 font-serif text-2xl text-white-smoke">{item.name}</h3>
        <p className="mt-2 font-sans text-sm text-white-smoke/40">{item.tagline}</p>

        <div className="mt-6 flex items-center justify-between">
          <span className="font-sans text-[10px] tracking-[0.2em] text-white-smoke/30 uppercase transition-colors group-hover:text-olive-gold">
            Learn More
          </span>
          <motion.div
            animate={{ x: hovered ? 4 : 0, y: hovered ? -4 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight className="h-4 w-4 text-olive-gold/60 group-hover:text-olive-gold" />
          </motion.div>
        </div>

        <motion.div className="mt-4 h-px w-0 bg-olive-gold/50 transition-all duration-500 group-hover:w-full" />
      </div>
    </motion.div>
  );
}
