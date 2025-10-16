import { NavLink, Outlet } from 'react-router-dom'

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-100">
      <section className="w-full max-w-2xl space-y-8 rounded-3xl border border-slate-800/60 bg-slate-900/60 p-8 shadow-2xl shadow-slate-950/50 backdrop-blur">
        <header className="space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-400">
            Foundation React
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Vite • React • Tailwind • Router
          </h1>
          <p className="text-sm text-slate-400">
            Use the navigation below to explore the starter pages and begin
            shaping your app.
          </p>
        </header>

        <nav className="flex flex-wrap items-center justify-center gap-3 text-sm font-semibold">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              [
                'rounded-full px-5 py-2 transition',
                isActive
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-slate-100',
              ].join(' ')
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/playground"
            className={({ isActive }) =>
              [
                'rounded-full px-5 py-2 transition',
                isActive
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-slate-100',
              ].join(' ')
            }
          >
            Playground
          </NavLink>
        </nav>

        <div className="border border-slate-800/60 bg-slate-950/40 p-6 shadow-inner shadow-slate-950/60">
          <Outlet />
        </div>

        <footer className="flex items-center justify-center gap-4 text-xs text-slate-500">
          <a
            className="transition hover:text-sky-400"
            href="https://vite.dev"
            target="_blank"
            rel="noreferrer"
          >
            Vite Docs
          </a>
          <span aria-hidden="true">•</span>
          <a
            className="transition hover:text-sky-400"
            href="https://react.dev"
            target="_blank"
            rel="noreferrer"
          >
            React Docs
          </a>
          <span aria-hidden="true">•</span>
          <a
            className="transition hover:text-sky-400"
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noreferrer"
          >
            Tailwind Docs
          </a>
        </footer>
      </section>
    </main>
  )
}

export default App
