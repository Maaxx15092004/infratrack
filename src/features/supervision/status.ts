export type Status = 'ok' | 'degraded' | 'ko'

export type Item = { name: string; status: Status }
export type Pack = { id: string; title: string; items: Item[]; forced?: Status }

export const STATUS: Record<Status, { label: string; dot: string; badge: string; bar: string; ring: string; border: string }> = {
  ok: { label: 'OK', dot: 'bg-green-500', badge: 'bg-green-50 text-green-700 ring-green-200', bar: 'bg-green-500', ring: 'ring-green-500', border: 'border-green-500' },
  degraded: { label: 'Dégradé', dot: 'bg-orange-500', badge: 'bg-orange-50 text-orange-700 ring-orange-200', bar: 'bg-orange-500', ring: 'ring-orange-500', border: 'border-orange-500' },
  ko: { label: 'KO', dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 ring-red-200', bar: 'bg-red-500', ring: 'ring-red-500', border: 'border-red-500' },
}

// Statut forcé prioritaire ; sans élément -> OK ; tous OK -> OK ; tous KO -> KO ; sinon Dégradé.
export function computeStatus(p: Pack): Status {
  if (p.forced) return p.forced
  if (p.items.length === 0 || p.items.every((i) => i.status === 'ok')) return 'ok'
  if (p.items.every((i) => i.status === 'ko')) return 'ko'
  return 'degraded'
}
