import { useState } from 'react'
import { STATUS, computeStatus, type Pack } from './status'
import { StatusBadge } from './StatusBadge'

export function PackCard({ pack }: { pack: Pack }) {
  const [open, setOpen] = useState(false)
  const status = computeStatus(pack)
  return (
    <article className="relative h-40">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`flex h-full w-full flex-col justify-between rounded-xl border-2 bg-white p-5 text-left hover:bg-slate-50 ${STATUS[status].border}`}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug line-clamp-2">{pack.title}</h3>
          <StatusBadge status={status} />
        </div>
        <div className="flex gap-1" aria-hidden>
          {pack.items.map((i) => (
            <span key={i.name} title={`${i.name} : ${STATUS[i.status].label}`} className={`h-1.5 flex-1 rounded-full ${STATUS[i.status].bar}`} />
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">{pack.items.length} élément{pack.items.length > 1 ? 's' : ''} · {open ? 'Masquer' : 'Voir'} le détail</p>
      </button>
      {open && (
        <ul className={`absolute inset-x-0 top-full z-10 mt-1 space-y-2 rounded-xl border-2 bg-white px-5 py-4 shadow-lg ${STATUS[status].border}`}>
          {pack.items.map((i) => (
            <li key={i.name} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-slate-600">{i.name}</span>
              <StatusBadge status={i.status} />
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
