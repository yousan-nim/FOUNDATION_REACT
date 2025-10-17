import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { submitEntry } from '../store/contactSlice'

type FormState = {
  name: string
  email: string
  message: string
}

const initialFormState: FormState = {
  name: '',
  email: '',
  message: '',
}

function ContactPage() {
  const dispatch = useAppDispatch()
  const [formState, setFormState] = useState<FormState>(initialFormState)
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')
  const recentEntries = useAppSelector((state) => state.contact.entries)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormState((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      message: formState.message.trim(),
    }

    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setStatus('error')
      return
    }

    dispatch(submitEntry(trimmed))
    setFormState(initialFormState)
    setStatus('success')
  }

  return (
    <section className="space-y-8 text-left text-slate-100">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Contact</h1>
        <p className="text-sm text-slate-400">
          Share your project idea and we'll reach out with next steps.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-800/60 bg-slate-950/40 p-6 shadow-inner shadow-slate-950/70"
        >
          <div className="grid gap-1.5">
            <label htmlFor="name" className="text-sm font-semibold text-slate-200">
              Name
            </label>
            <input
              id="name"
              name="name"
              value={formState.name}
              onChange={handleChange}
              className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 transition placeholder:text-slate-600 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              placeholder="Ada Lovelace"
            />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="email" className="text-sm font-semibold text-slate-200">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formState.email}
              onChange={handleChange}
              className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 transition placeholder:text-slate-600 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              placeholder="ada@lovelace.dev"
            />
          </div>
          <div className="grid gap-1.5">
            <label
              htmlFor="message"
              className="text-sm font-semibold text-slate-200"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formState.message}
              onChange={handleChange}
              rows={5}
              className="resize-none rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 transition placeholder:text-slate-600 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              placeholder="Tell us a little about what you're building..."
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:w-auto"
          >
            Send message
          </button>

          {status === 'error' && (
            <p className="text-sm font-semibold text-rose-400">
              Please complete every field before submitting.
            </p>
          )}
          {status === 'success' && (
            <p className="text-sm font-semibold text-emerald-400">
              Thanks! We received your message.
            </p>
          )}
        </form>

        <aside className="space-y-4 rounded-2xl border border-slate-800/60 bg-slate-950/40 p-6 text-sm text-slate-300 shadow-inner shadow-slate-950/70">
          <h2 className="text-lg font-semibold text-slate-100">Latest notes</h2>
          {recentEntries.length === 0 ? (
            <p className="text-slate-400">
              Messages you send will appear here, so you can verify everything
              is wired correctly.
            </p>
          ) : (
            <ul className="space-y-3">
              {recentEntries.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-4 text-xs text-slate-300"
                >
                  <p className="font-semibold text-slate-100">
                    {entry.name}{' '}
                    <span className="text-[10px] font-normal uppercase tracking-wide text-slate-500">
                      {new Date(entry.submittedAt).toLocaleString()}
                    </span>
                  </p>
                  <p className="text-[10px] uppercase tracking-wide text-slate-500">
                    {entry.email}
                  </p>
                  <p className="mt-2 leading-relaxed">{entry.message}</p>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </section>
  )
}

export default ContactPage
