import { Link } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'

function HomePage() {
  const recentEntries = useAppSelector((state) => state.contact.entries)

  return (
    <section className="space-y-8 text-center text-slate-100">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-400">
          Welcome
        </p>
        <h1 className="text-4xl font-bold tracking-tight">
          Build your next idea faster.
        </h1>
        <p className="mx-auto max-w-xl text-sm text-slate-400">
          Foundation React is a lightweight starter pairing Vite, React, TypeScript,
          Tailwind CSS, React Router, and Redux Toolkit. Everything you need to ship
          a polished single-page experience without the boilerplate.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/about"
          className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          Learn more
        </Link>
        <Link
          to="/contact"
          className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
        >
          Contact us
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-800/60 bg-slate-950/40 p-6 text-left shadow-inner shadow-slate-950/70">
        <h2 className="text-lg font-semibold text-slate-200">
          Recent contact entries
        </h2>
        {recentEntries.length === 0 ? (
          <p className="mt-2 text-sm text-slate-400">
            No messages yet. Be the first to say hi from the Contact page.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {recentEntries.map((entry) => (
              <li
                key={entry.id}
                className="rounded-xl border border-slate-800/60 bg-slate-900/60 p-4 text-sm text-slate-300"
              >
                <p className="font-semibold text-slate-100">
                  {entry.name}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    {new Date(entry.submittedAt).toLocaleString()}
                  </span>
                </p>
                <p className="text-xs text-slate-400">{entry.email}</p>
                <p className="mt-2 leading-relaxed">{entry.message}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default HomePage
