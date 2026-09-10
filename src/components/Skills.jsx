"use client";

import { motion } from "motion/react";

const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Redux", "Next.js"],
  },
  {
    title: "Styling",
    skills: ["Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Other",
    skills: ["English Teaching", "Communication", "Presentation"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/5 px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-lime-400">
            Skills
          </p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            What I work with.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 backdrop-blur-sm hover:border-lime-400/30"
            >
              <h3 className="text-lg font-semibold">{group.title}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/5 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400 transition hover:border-lime-400/40 hover:text-lime-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
