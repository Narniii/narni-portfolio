"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 sm:px-10"
    >
      {" "}
      {/* Background glow */}
      <motion.div
        className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[130px]"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* Small glow */}
      <motion.div
        className="absolute right-10 top-40 -z-10 h-40 w-40 rounded-full bg-blue-500/10 blur-[100px]"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div className="mx-auto w-full max-w-6xl">
        {" "}
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.3em] text-zinc-500"
        >
          <span className="h-2 w-2 rounded-full bg-lime-400" />
          Frontend Developer
        </motion.p>
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex w-full max-w-5xl flex-wrap items-center gap-x-2 gap-y-3 text-5xl font-bold leading-[1.05] tracking-tight text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] xl:text-8xl"
        >
          {/* CODE */}
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              opacity: { duration: 0.6, delay: 0.2, ease: "easeOut" },
              y: { duration: 0.6, delay: 0.2, ease: "easeOut" },
            }}
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.2,
                delay: 0.2,
                ease: "easeOut",
              },
            }}
            className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent"
          >
            code
          </motion.span>

          {/* Arrow */}
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              opacity: { duration: 0.4, delay: 0.4, ease: "easeOut" },
              y: { duration: 0.4, delay: 0.4, ease: "easeOut" },
            }}
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.2,
                delay: 0.2,
                ease: "easeOut",
              },
            }}
            className="text-4xl font-normal text-lime-400 sm:text-5xl md:text-6xl"
          >
            →
          </motion.span>

          {/* TEACH */}
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              opacity: { duration: 0.6, delay: 0.5, ease: "easeOut" },
              y: { duration: 0.6, delay: 0.5, ease: "easeOut" },
            }}
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.2,
                delay: 0.2,
                ease: "easeOut",
              },
            }}
            className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent"
          >
            teach
          </motion.span>

          {/* Arrow */}
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              opacity: { duration: 0.4, delay: 0.7, ease: "easeOut" },
              y: { duration: 0.4, delay: 0.7, ease: "easeOut" },
            }}
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.2,
                delay: 0.2,
                ease: "easeOut",
              },
            }}
            className="text-4xl font-normal text-lime-400 sm:text-5xl md:text-6xl"
          >
            →
          </motion.span>

          {/* LEARN */}
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              opacity: { duration: 0.6, delay: 0.8, ease: "easeOut" },
              y: { duration: 0.6, delay: 0.8, ease: "easeOut" },
            }}
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.2,
                delay: 0.2,
                ease: "easeOut",
              },
            }}
            className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent"
          >
            learn
          </motion.span>

          {/* Arrow */}
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            // transition={{ duration: 0.4, delay: 1, ease: "easeOut" }}
            transition={{
              opacity: { duration: 0.4, delay: 1, ease: "easeOut" },
              y: { duration: 0.4, delay: 1, ease: "easeOut" },
            }}
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.2,
                delay: 0.2,
                ease: "easeOut",
              },
            }}
            className="text-4xl font-normal text-lime-400 sm:text-5xl md:text-6xl"
          >
            →
          </motion.span>

          {/* REPEAT */}
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            // transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
            transition={{
              opacity: { duration: 0.6, delay: 1.1, ease: "easeOut" },
              y: { duration: 0.6, delay: 1.1, ease: "easeOut" },
            }}
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.2,
                delay: 0.2,
                ease: "easeOut",
              },
            }}
            className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent"
          >
            repeat
          </motion.span>
        </motion.h1>{" "}
        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.5,
          }}
          className="mt-8 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg"
        >
          I'm Narin, I build modern web experiences and teach English, combining
          my passion for technology, communication, and continuous learning.
        </motion.p>
        {/* Badges */}
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full border border-zinc-400/20 bg-white-400/5 px-4 py-2 text-xs text-zinc-400 hover:text-lime-300 hover:border-lime-400/20">
            ✦ Frontend Developer
          </span>

          <span className="rounded-full border border-zinc-400/20 bg-white-400/5 px-4 py-2 text-xs text-zinc-400 hover:text-lime-300 hover:border-lime-400/20">
            ✦ English Teacher
          </span>

          <span className="rounded-full border border-zinc-400/20 bg-white-400/5 px-4 py-2 text-xs text-zinc-400 hover:text-lime-300 hover:border-lime-400/20">
            ✦ Always Learning
          </span>
        </div>{" "}
        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.7,
          }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-lime-400 px-7 py-3 text-center text-sm font-medium text-black hover:bg-lime-300"
          >
            Let's talk
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{
              scale: 1.05,
              borderColor: "#71717a",
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="rounded-full border border-zinc-700 px-7 py-3 text-center text-sm font-medium text-white"
          >
            More about me
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
