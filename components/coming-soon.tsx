"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const reveal = {
  initial: { opacity: 0, y: 6 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.55 },
};

export function ComingSoon() {
  return (
    <section className="coming-soon full-page-image" data-header-mode="logo-only" aria-labelledby="coming-soon-title">
      <motion.div
        className="coming-soon-visual"
        role="img"
        aria-label="Ombre projetée de la future tablette APG sur un mur minéral beige"
        initial={{ opacity: 0.45, scale: 1.015 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src="/images/tablet-shadow-silhouette.webp" alt="" fill className="object-cover" sizes="100vw" />
      </motion.div>
      <div className="coming-soon-copy">
        <motion.h2 id="coming-soon-title" {...reveal} transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          COMING SOON
        </motion.h2>
        <motion.p {...reveal} transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}>
          01.01.2027
        </motion.p>
      </div>
    </section>
  );
}
