import { useState } from 'react'

function PlaygroundPage() {
  const [count, setCount] = useState(0)

  return (
    <section className="space-y-6 text-center text-slate-100">
      <header className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">
          Tailwind Playground
        </h2>
        <p className="text-sm text-slate-400">
          Experiment with utility classes and component ideas here.
        </p>
      </header>

      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setCount((value) => value + 1)}
          className="w-full rounded-2xl bg-sky-500 px-4 py-3 text-lg font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:w-auto"
        >
          count is {count}
        </button>
        <p className="text-sm text-slate-400">
          Try composing new UI blocks, adjusting spacing tokens, or duplicating
          this section to suit your needs.
        </p>
      </div>
    </section>
  )
}

export default PlaygroundPage
