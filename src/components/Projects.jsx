"use client";

import { motion } from "motion/react";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/5 px-6 py-24 sm:px-10 md:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.3 }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="mx-auto max-w-6xl"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-lime-400">
          Projects
        </p>

        <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Selected work.</h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2 }}
          transition={{
            duration: 0.5,
            delay: 0.1,
            ease: "easeOut",
          }}
          className="mt-12 rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/30 p-10 text-center sm:p-16 backdrop-blur-sm hover:border-lime-400/30"
        >
          <p className="text-lg text-zinc-400">New projects are coming soon.</p>

          <p className="mt-2 text-sm text-zinc-600">
            I'm currently working on some new things.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
