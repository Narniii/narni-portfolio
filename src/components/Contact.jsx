"use client";

import { motion } from "motion/react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 px-6 py-24 sm:px-10 md:py-32"
    >
      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-400/5 blur-[120px]" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{
          // once: true,
          amount: 0.3,
        }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
          Contact
        </p>
        <h2 className="mt-5 text-4xl font-bold sm:text-6xl">
          Let's build something
          <br />
          <span className="bg-gradient-to-r from-white via-lime-200 to-lime-400 bg-clip-text text-transparent">
            together.
          </span>
        </h2>{" "}
        <p className="mx-auto mt-6 max-w-xl text-zinc-400">
          Have a project in mind or just want to say hello? Feel free to get in
          touch.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <motion.a
            href="mailto:your@email.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-lime-400 px-7 py-3 text-center text-sm font-medium text-black hover:bg-lime-300"
          >
            Email me
          </motion.a>

          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-zinc-700 px-7 py-3 text-sm font-medium hover:border-zinc-400 hover:bg-zinc-900"
          >
            Back to top ↑
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
