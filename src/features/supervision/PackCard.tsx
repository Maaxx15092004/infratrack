import { useState } from 'react'
import { STATUS, computeStatus, type Pack } from './status'
import { StatusBadge } from './StatusBadge'

export function PackCard({ pack }: { pack: Pack }) {
  const [open, setOpen] = useState(false)
  const status = computeStatus(pack)
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="block w-full p-5 text-left hover:bg-slate-50"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug">{pack.title}</h3>
          <StatusBadge status={status} />
        </div>
        <div className="mt-4 flex gap-1" aria-hidden>
          {pack.items.map((i) => (
            <span key={i.name} title={`${i.name} : ${STATUS[i.status].label}`} className={`h-1.5 flex-1 rounded-full ${STATUS[i.status].bar}`} />
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">{pack.items.length} élément{pack.items.length > 1 ? 's' : ''} · {open ? 'Masquer' : 'Voir'} le détail</p>
      </button>
      {open && (
        <ul className="space-y-2 border-t border-slate-100 px-5 py-4">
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
