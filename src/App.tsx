type Status = 'ok' | 'degraded' | 'ko'

const STATUS: Record<Status, { label: string; dot: string; badge: string; bar: string }> = {
  ok: { label: 'OK', dot: 'bg-green-500', badge: 'bg-green-50 text-green-700 ring-green-200', bar: 'bg-green-500' },
  degraded: { label: 'Dégradé', dot: 'bg-orange-500', badge: 'bg-orange-50 text-orange-700 ring-orange-200', bar: 'bg-orange-500' },
  ko: { label: 'KO', dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 ring-red-200', bar: 'bg-red-500' },
}

const services: { name: string; detail: string; status: Status }[] = [
  { name: 'API principale', detail: 'Temps de réponse 120 ms', status: 'ok' },
  { name: 'Base de données', detail: 'Réplication en retard de 45 s', status: 'degraded' },
  { name: 'Service de paiement', detail: 'Aucune réponse depuis 12 min', status: 'ko' },
  { name: 'Authentification', detail: 'Temps de réponse 80 ms', status: 'ok' },
  { name: 'Envoi d’e-mails', detail: 'File d’attente : 340 messages', status: 'degraded' },
  { name: 'Stockage fichiers', detail: 'Disponibilité 99,98 %', status: 'ok' },
]

export default function App() {
  const count = (s: Status) => services.filter((x) => x.status === s).length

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
        <p className="mt-1 text-sm text-slate-500">Vue d’ensemble de l’état actuel.</p>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          {(Object.keys(STATUS) as Status[]).map((s) => (
            <div key={s} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className={`h-1.5 ${STATUS[s].bar}`} />
              <div className="flex items-center justify-between p-5">
                <div className="flex items-center gap-2">
                  <span className={`size-3 rounded-full ${STATUS[s].dot}`} />
                  <span className="font-medium">{STATUS[s].label}</span>
                </div>
                <span className="text-3xl font-semibold tabular-nums">{count(s)}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-8 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {services.map((svc) => (
            <div key={svc.name} className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-medium">{svc.name}</p>
                <p className="text-sm text-slate-500">{svc.detail}</p>
              </div>
              <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${STATUS[svc.status].badge}`}>
                <span className={`size-2 rounded-full ${STATUS[svc.status].dot}`} />
                {STATUS[svc.status].label}
              </span>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
