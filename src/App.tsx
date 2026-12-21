import { useState } from 'react'
import { PackCard } from './features/supervision/PackCard'
import { SummaryTile } from './features/supervision/SummaryTile'
import { packs } from './features/supervision/packs'
import { STATUS, computeStatus, type Status } from './features/supervision/status'

export default function App() {
  const [selected, setSelected] = useState<Status | null>(null)
  const withStatus = packs.map((p) => ({ pack: p, status: computeStatus(p) }))
  const visible = selected ? withStatus.filter((x) => x.status === selected) : withStatus

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="flex items-center justify-between bg-[#0b1f3f] px-6 py-4 text-white">
        <h1 className="text-lg font-semibold tracking-tight">InfraTrack</h1>
        <button className="rounded-md bg-white px-3 py-2 text-sm font-medium text-[#0b1f3f] hover:bg-slate-200">Login</button>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">État des paquets</h2>
        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          {(Object.keys(STATUS) as Status[]).map((s) => (
            <SummaryTile
              key={s}
              status={s}
              count={withStatus.filter((x) => x.status === s).length}
              active={selected === s}
              onClick={() => setSelected(selected === s ? null : s)}
            />
          ))}
        </section>

        <section className="mt-8 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map(({ pack }) => (
            <PackCard key={pack.id} pack={pack} />
          ))}
          {visible.length === 0 && <p className="text-sm text-slate-500">Aucun paquet dans cet état.</p>}
        </section>
      </main>
    </div>
  )
}
