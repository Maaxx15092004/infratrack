import { STATUS, type Status } from './status'

type Props = { status: Status; count: number; active: boolean; onClick: () => void }

export function SummaryTile({ status, count, active, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition hover:shadow-md ${active ? `ring-2 ${STATUS[status].ring}` : ''}`}
    >
      <div className={`h-1.5 ${STATUS[status].bar}`} />
      <div className="flex items-center justify-between p-5">
        <div className="flex items-center gap-2">
          <span className={`size-3 rounded-full ${STATUS[status].dot}`} />
          <span className="font-medium">{STATUS[status].label}</span>
        </div>
        <span className="text-3xl font-semibold tabular-nums">{count}</span>
      </div>
    </button>
  )
}
