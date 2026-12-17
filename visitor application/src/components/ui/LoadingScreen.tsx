"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type LoadingScreenProps = {
  onComplete: () => void;
};

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2800;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(eased * 100);
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 400);
      }
    };

    requestAnimationFrame(tick);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-dark-forest"
        exit={{ opacity: 0 }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="noise-overlay absolute inset-0" />

        <motion.div
          initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col items-center"
        >
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image
              src="/logo.png"
              alt="Ishah Henna"
              width={180}
              height={220}
              priority
              className="h-auto w-36 md:w-44"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-8 font-serif text-sm tracking-[0.4em] text-olive-gold uppercase"
          >
            Pure Henna · Pure Art
          </motion.p>
        </motion.div>

        <div className="absolute bottom-16 left-1/2 w-48 -translate-x-1/2">
          <div className="h-px w-full overflow-hidden bg-white-smoke/10">
            <motion.div
              className="h-full origin-left bg-olive-gold"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-center font-sans text-[10px] tracking-[0.3em] text-white-smoke/40 uppercase">
            {Math.round(progress)}%
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
