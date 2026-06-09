"use client";

import { useState } from "react";

// Formspree placeholder — replace with a real form ID, or repoint to a mailto.
const FORMSPREE = "https://formspree.io/f/your-form-id";

export function Newsletter() {
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      await fetch(FORMSPREE, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
    } catch {
      /* placeholder endpoint */
    }
    setSent(true);
    form.reset();
  }

  if (sent) {
    return (
      <p className="font-display text-2xl italic text-laurel">
        Gratias tibi. Te escribiremos sin prisa.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto flex w-full max-w-sm flex-col items-center gap-4">
      <input
        type="email"
        name="email"
        required
        placeholder="tu@correo.com"
        className="w-full border-b border-carbon/30 bg-transparent pb-2 text-center font-serif text-lg text-carbon placeholder:text-carbon/35 outline-none transition-colors focus:border-oro"
      />
      <button
        type="submit"
        className="font-mono text-xs uppercase tracking-wide2 text-carbon underline decoration-oro decoration-1 underline-offset-[6px] transition-colors hover:text-oro"
      >
        Reclaim the cultivated hour
      </button>
    </form>
  );
}
