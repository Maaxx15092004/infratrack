import { useState } from 'react'
import { Header } from './components/Header'
import { PackCard } from './features/supervision/PackCard'
import { packs } from './features/supervision/packs'
import { computeStatus, type Status } from './features/supervision/status'

export default function App() {
  // Un seul paquet déplié à la fois.
  const [openId, setOpenId] = useState<string | null>(null)
  const withStatus = packs.map((p) => ({ pack: p, status: computeStatus(p) }))
  const severity: Record<Status, number> = { ko: 0, degraded: 1, ok: 2 }
  // Tri stable : KO, puis Dégradé, puis OK ; l'ordre d'origine est conservé à gravité égale.
  const sorted = [...withStatus].sort((a, b) => severity[a.status] - severity[b.status])
  const visible = sorted

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">État des paquets</h2>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map(({ pack }) => (
            <PackCard key={pack.id} pack={pack} open={openId === pack.id} onToggle={() => setOpenId(openId === pack.id ? null : pack.id)} />
          ))}
          {visible.length === 0 && <p className="text-sm text-slate-500">Aucun paquet dans cet état.</p>}
        </section>
      </main>
    </div>
  )
}
