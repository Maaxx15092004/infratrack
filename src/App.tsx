import { useState } from 'react'

type Status = 'ok' | 'degraded' | 'ko'
type Sub = { name: string; status: Status }
type Service = { name: string; detail: string; subs: Sub[] }

const STATUS: Record<Status, { label: string; dot: string; badge: string; bar: string; ring: string }> = {
  ok: { label: 'OK', dot: 'bg-green-500', badge: 'bg-green-50 text-green-700 ring-green-200', bar: 'bg-green-500', ring: 'ring-green-500' },
  degraded: { label: 'Dégradé', dot: 'bg-orange-500', badge: 'bg-orange-50 text-orange-700 ring-orange-200', bar: 'bg-orange-500', ring: 'ring-orange-500' },
  ko: { label: 'KO', dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 ring-red-200', bar: 'bg-red-500', ring: 'ring-red-500' },
}

const services: Service[] = [
  {
    name: 'Tabatta',
    detail: 'Application métier',
    subs: [
      { name: 'Interface web', status: 'ok' },
      { name: 'Moteur de calcul', status: 'ko' },
      { name: 'Export PDF', status: 'ok' },
    ],
  },
  {
    name: 'API principale',
    detail: 'Passerelle des requêtes',
    subs: [
      { name: 'Routage', status: 'ok' },
      { name: 'Cache', status: 'ok' },
    ],
  },
  {
    name: 'Base de données',
    detail: 'Stockage principal',
    subs: [
      { name: 'Instance primaire', status: 'ok' },
      { name: 'Réplica', status: 'degraded' },
    ],
  },
  {
    name: 'Service de paiement',
    detail: 'Encaissements',
    subs: [
      { name: 'Passerelle bancaire', status: 'ko' },
      { name: 'Facturation', status: 'ko' },
    ],
  },
  {
    name: 'Envoi d’e-mails',
    detail: 'Notifications',
    subs: [
      { name: 'File d’attente', status: 'degraded' },
      { name: 'Fournisseur SMTP', status: 'ok' },
    ],
  },
  { name: 'Stockage fichiers', detail: 'Documents', subs: [] },
]

// Les services sans sous-service sont considérés OK.
// Règle : tous OK -> OK ; tous KO -> KO ; sinon -> Dégradé.
function computeStatus(s: Service): Status {
  if (s.subs.length === 0) return 'ok'
  if (s.subs.every((x) => x.status === 'ok')) return 'ok'
  if (s.subs.every((x) => x.status === 'ko')) return 'ko'
  return 'degraded'
}

function Badge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${STATUS[status].badge}`}>
      <span className={`size-2 rounded-full ${STATUS[status].dot}`} />
      {STATUS[status].label}
    </span>
  )
}

export default function App() {
  const [selected, setSelected] = useState<Status | null>(null)
  const withStatus = services.map((s) => ({ ...s, status: computeStatus(s) }))
  const visible = selected ? withStatus.filter((s) => s.status === selected) : []

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
        <h1 className="text-lg font-semibold tracking-tight">Gestion</h1>
        <nav className="flex items-center gap-2">
          <button className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
            Paramétrage
          </button>
          <button className="rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700">
            Login
          </button>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">État des services</h2>
        <p className="mt-1 text-sm text-slate-500">Cliquez sur un indicateur pour afficher les services concernés.</p>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          {(Object.keys(STATUS) as Status[]).map((s) => (
            <button
              key={s}
              onClick={() => setSelected(selected === s ? null : s)}
              aria-pressed={selected === s}
              className={`overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition hover:shadow-md ${
                selected === s ? `ring-2 ${STATUS[s].ring}` : ''
              }`}
            >
              <div className={`h-1.5 ${STATUS[s].bar}`} />
              <div className="flex items-center justify-between p-5">
                <div className="flex items-center gap-2">
                  <span className={`size-3 rounded-full ${STATUS[s].dot}`} />
                  <span className="font-medium">{STATUS[s].label}</span>
                </div>
                <span className="text-3xl font-semibold tabular-nums">
                  {withStatus.filter((x) => x.status === s).length}
                </span>
              </div>
            </button>
          ))}
        </section>

        {selected && (
          <section className="mt-8 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {visible.length === 0 && (
              <p className="px-5 py-6 text-sm text-slate-500">Aucun service dans cet état.</p>
            )}
            {visible.map((svc) => (
              <div key={svc.name} className="px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium">{svc.name}</p>
                    <p className="text-sm text-slate-500">{svc.detail}</p>
                  </div>
                  <Badge status={svc.status} />
                </div>
                {svc.subs.length > 0 && (
                  <ul className="mt-3 space-y-2 border-l-2 border-slate-100 pl-4">
                    {svc.subs.map((sub) => (
                      <li key={sub.name} className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">{sub.name}</span>
                        <Badge status={sub.status} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  )
}
