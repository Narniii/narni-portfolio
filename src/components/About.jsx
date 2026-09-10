"use client";

import { motion } from "motion/react";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-white/5 px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{
            // once: true,
            amount: 0.3,
          }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
            About me
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Building things
            <br />
            <span className="text-zinc-500">with purpose.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{
            // once: true,
            amount: 0.3,
          }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="space-y-5 text-zinc-400 leading-7"
        >
          <p>
            I'm a frontend developer who enjoys turning ideas into clean,
            functional and engaging interfaces.
          </p>

          <p>
            I have experience working with React, Redux, HTML and CSS, and I'm
            currently expanding my skills with Next.js and modern frontend
            technologies.
          </p>

          <p>
            I care about responsive design, user experience and writing
            maintainable code.
          </p>
          <p>
            Beyond coding I'm also an English teacher, working with children and
            teenagers and helping them build their confidence in communication.
            Teaching has strengthened my communication, creativity, and ability
            to explain complex ideas in a simple way — skills that I bring into
            my work as a developer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
