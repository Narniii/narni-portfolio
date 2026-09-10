"use client";

import { motion } from "motion/react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/5 px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-zinc-500">
            <span className="h-2 w-2 rounded-full bg-lime-400" />
            Experience
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            What I've done.
          </h2>
        </motion.div>

        {/* Experience cards */}
        <div className="mt-12 space-y-6">
          {/* Frontend Developer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="group rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-lime-400/30 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <h3 className="text-xl font-semibold">Frontend Developer</h3>

                <p className="mt-2 text-sm text-lime-400">
                  React · Redux · JavaScript
                </p>
              </div>

              <span className="text-sm text-zinc-600">Previous experience</span>
            </div>

            <p className="mt-5 max-w-3xl leading-7 text-zinc-400">
              Worked on frontend development using React, Redux, JavaScript,
              HTML and CSS, with a focus on responsive and user-friendly
              interfaces.
            </p>
          </motion.div>

          {/* English Teacher */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="group rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-lime-400/30 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <h3 className="text-xl font-semibold">English Teacher</h3>

                <p className="mt-2 text-sm text-zinc-500">
                  Communication · Presentation · Creativity
                </p>
              </div>

              <span className="text-sm text-zinc-600">Current</span>
            </div>

            <p className="mt-5 max-w-3xl leading-7 text-zinc-400">
              Teaching English to children and teenagers, helping students
              develop their communication skills and confidence.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
