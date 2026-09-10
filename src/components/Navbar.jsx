"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const navItems = [
  "Home",
  "About",
  "Skills",
  // "Experience",
  "Projects",
  "Contact",
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-zinc-950/70 px-6 py-4 backdrop-blur-xl md:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-2xl font-bold tracking-tight transition-colors hover:text-lime-400"
        >
          N<span className="text-lime-400">.</span>
        </a>
        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="transition-colors hover:text-lime-400"
            >
              {item}
            </a>
          ))}
        </div>
        {/* CV */}
        <motion.a
          href="/cv.pdf"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="hidden rounded-full border border-zinc-700 px-4 py-2 text-sm transition-all hover:border-lime-400 hover:bg-lime-400 hover:text-black md:block"
        >
          Download CV
        </motion.a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative h-10 w-10 md:hidden"
          aria-label="Toggle menu"
        >
          <div className="absolute left-1/2 top-1/2 h-5 w-6 -translate-x-1/2 -translate-y-1/2">
            <motion.span
              animate={{
                rotate: isOpen ? 45 : 0,
                y: isOpen ? 0 : -6,
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              className="absolute left-0 top-1/2 h-0.5 w-6 origin-center bg-white"
            />

            <motion.span
              animate={{
                opacity: isOpen ? 0 : 1,
                scaleX: isOpen ? 0 : 1,
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              className="absolute left-0 top-1/2 h-0.5 w-6 origin-center bg-white"
            />

            <motion.span
              animate={{
                rotate: isOpen ? -45 : 0,
                y: isOpen ? 0 : 6,
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              className="absolute left-0 top-1/2 h-0.5 w-6 origin-center bg-white"
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.35,
              ease: "easeInOut",
            }}
            className="overflow-hidden md:hidden"
          >
            <div className="border-t border-white/5 pb-6 pt-6">
              <div className="flex flex-col gap-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.05,
                    }}
                    className="group flex items-center justify-between rounded-xl px-4 py-3 text-lg text-zinc-400 transition-colors hover:bg-white/[0.03] hover:text-white"
                  >
                    <span>{item}</span>

                    <span className="translate-x-0 text-lime-400 opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100">
                      →
                    </span>
                  </motion.a>
                ))}
              </div>

              {/* Mobile CV */}
              <motion.a
                href="/cv.pdf"
                download
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-5 block rounded-full bg-lime-400 px-5 py-3 text-center text-sm font-medium text-black transition-colors hover:bg-lime-300"
              >
                Download CV
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
