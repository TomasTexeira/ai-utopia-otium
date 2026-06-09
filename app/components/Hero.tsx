"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Logo, OliveBranch } from "./Logo";

const ease = [0.2, 0.6, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex min-h-[96svh] flex-col">
      <header className="mx-auto flex w-full max-w-reading items-center justify-between px-6 py-8">
        <Logo className="text-lg" />
        <nav className="flex gap-7 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-carbon/55">
          <a href="#opus" className="transition-colors hover:text-oro">Opus</a>
          <a href="#academia" className="transition-colors hover:text-oro">Academia</a>
          <a href="#epilogo" className="transition-colors hover:text-oro">Epílogo</a>
        </nav>
      </header>

      <div className="mx-auto flex w-full max-w-reading flex-1 flex-col justify-center px-6 pb-24 pt-10 text-center">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease }}
          className="mb-12 flex justify-center"
        >
          <OliveBranch className="h-12 w-20 text-oro" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.5 }}
          className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-carbon/50"
        >
          ōtium · ōtiī · n.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease, delay: 0.65 }}
          className="mt-6 font-display text-[3.6rem] font-light italic leading-[0.95] text-carbon sm:text-[5rem]"
        >
          El ocio
          <br />
          que produce.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease, delay: 0.85 }}
          className="mx-auto mt-8 max-w-md text-lg leading-relaxed text-carbon/75"
        >
          Una inteligencia que hace el <em className="text-laurel">negotium</em>{" "}
          para devolverte el <em className="text-laurel">otium</em>. No promete
          hacerte más productivo. Promete devolverte lo que ya era tuyo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease, delay: 1.1 }}
          className="mt-10"
        >
          <a
            href="#manifiesto"
            className="font-mono text-xs uppercase tracking-wide2 text-carbon underline decoration-oro decoration-1 underline-offset-[6px] transition-colors hover:text-oro"
          >
            Leer ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}
