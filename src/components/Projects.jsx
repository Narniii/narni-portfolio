export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/5 px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
          Projects
        </p>

        <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Selected work.</h2>

        <div className="mt-12 rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/30 p-10 text-center sm:p-16">
          <p className="text-lg text-zinc-400">New projects are coming soon.</p>

          <p className="mt-2 text-sm text-zinc-600">
            I'm currently working on some new things.
          </p>
        </div>
      </div>
    </section>
  );
}
