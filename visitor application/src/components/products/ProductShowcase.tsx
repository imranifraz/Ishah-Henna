"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { collection } from "@/data/collection";
import type { CollectionItem } from "@/data/collection";
import ProductCard from "@/components/products/ProductCard";
import ProductModal from "@/components/products/ProductModal";

const categories = ["All", ...new Set(collection.map((item) => item.category))];

export default function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? collection
      : collection.filter((item) => item.category === activeCategory);

  return (
    <section id="products" className="noise-overlay relative bg-dark-forest section-padding">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div
          className="absolute top-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2"
          style={{
            background: "radial-gradient(ellipse, #0E5B5222, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans text-[11px] tracking-[0.4em] text-olive-gold uppercase"
          >
            Our Range
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 font-serif text-4xl font-light text-white-smoke md:text-5xl lg:text-6xl"
          >
            Four formulas, one <span className="italic text-gradient-gold">philosophy</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-xl font-sans text-sm text-white-smoke/40 md:text-base"
          >
            Explore our handcrafted range — each cone born from tradition, refined for
            the modern artist.
          </motion.p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-6 py-2 font-sans text-[11px] tracking-[0.15em] uppercase transition-all duration-500 ${
                activeCategory === category
                  ? "bg-emerald text-white-smoke"
                  : "border border-white-smoke/10 text-white-smoke/40 hover:border-olive-gold/40 hover:text-olive-gold"
              }`}
              data-cursor="pointer"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, i) => (
            <ProductCard
              key={item.id}
              item={item}
              index={i}
              onSelect={setSelectedItem}
            />
          ))}
        </div>
      </div>

      <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
