function HomePage() {
  return (
    <section className="space-y-6 text-center text-slate-100">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-400">
          Welcome to
        </p>
        <h1 className="text-3xl font-bold tracking-tight">
          Foundation React
        </h1>
        <p className="text-sm text-slate-400">
          This starter uses Vite, React, TypeScript, Tailwind CSS, and React
          Router — ready for rapid iteration.
        </p>
      </header>

      <div className="space-y-3 text-sm text-slate-300">
        <p>
          Kick things off by editing{' '}
          <code className="rounded bg-slate-800 px-2 py-1 font-mono text-xs">
            src/pages/HomePage.tsx
          </code>{' '}
          to make this landing view your own.
        </p>
        <p>
          Need a sandbox to play with Tailwind utilities? Hop over to the
          Playground page via the navigation.
        </p>
      </div>
    </section>
  )
}

export default HomePage
