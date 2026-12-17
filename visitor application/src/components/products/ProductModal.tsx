"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, ArrowRight } from "lucide-react";
import type { CollectionItem } from "@/data/collection";
import MagneticButton from "@/components/ui/MagneticButton";

const WHATSAPP_NUMBER = "971501234567";

function buildInquiryUrl(itemName: string) {
  const text = encodeURIComponent(
    `Hi Ishah Henna! I'd love to learn more about the ${itemName}.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

type ProductModalProps = {
  item: CollectionItem | null;
  onClose: () => void;
};

export default function ProductModal({ item, onClose }: ProductModalProps) {
  if (!item) return null;

  const inquiryUrl = buildInquiryUrl(item.name);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-end justify-center bg-dark-forest/80 backdrop-blur-md md:items-center md:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-dark relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl p-8 md:rounded-3xl"
          data-lenis-prevent
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 rounded-full p-2 text-white-smoke/50 transition-colors hover:text-white-smoke"
            data-cursor="pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-col gap-8 md:flex-row">
            <div className="flex h-48 flex-shrink-0 items-center justify-center md:h-auto md:w-48">
              <div
                className="h-40 w-16"
                style={{
                  background: `linear-gradient(180deg, ${item.accent}88, ${item.accent})`,
                  clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                }}
              />
            </div>

            <div className="flex-1">
              <span className="font-sans text-[10px] tracking-[0.3em] text-olive-gold uppercase">
                {item.category}
              </span>
              <h2 className="mt-2 font-serif text-3xl text-white-smoke">
                {item.name}
              </h2>
              <p className="mt-2 font-sans text-sm text-white-smoke/50">
                {item.tagline}
              </p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-white-smoke/60">
                {item.description}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { title: "Ingredients", items: item.ingredients },
              { title: "Benefits", items: item.benefits },
              { title: "Usage", items: item.usage },
            ].map((section) => (
              <div key={section.title}>
                <h4 className="mb-3 font-serif text-lg text-olive-gold">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.items.map((entry) => (
                    <li
                      key={entry}
                      className="font-sans text-xs leading-relaxed text-white-smoke/50"
                    >
                      · {entry}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href={inquiryUrl} variant="primary" className="flex-1">
              <MessageCircle className="mr-2 h-4 w-4" />
              Inquire About {item.name}
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline" onClick={onClose}>
              Contact Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
