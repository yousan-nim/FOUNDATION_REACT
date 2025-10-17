function AboutPage() {
  return (
    <section className="space-y-6 text-left text-slate-100">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">About Foundation</h1>
        <p className="text-sm text-slate-400">
          A pragmatic starter for teams who want modern tooling without the
          heavy lifting.
        </p>
      </header>

      <div className="space-y-4 text-sm leading-relaxed text-slate-300">
        <p>
          We combined a curated stack—Vite for lightning-fast builds, React with
          TypeScript for reliability, Tailwind CSS for expressiveness, and Redux
          Toolkit for state management—so you can focus on product thinking
          instead of setup scripts.
        </p>
        <p>
          Foundation keeps opinions light. Swap pieces as your project grows,
          or extend what's here with component libraries, testing frameworks,
          and API clients. The goal is to get you to your first meaningful
          commit with as little friction as possible.
        </p>
        <p>
          This template also doubles as documentation: the codebase illustrates
          sensible patterns for organizing routes, styling with Tailwind, and
          structuring Redux state for predictable behavior.
        </p>
      </div>
    </section>
  )
}

export default AboutPage
