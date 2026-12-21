import { STATUS, type Status } from './status'

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${STATUS[status].badge}`}>
      <span className={`size-2 rounded-full ${STATUS[status].dot}`} />
      {STATUS[status].label}
    </span>
  )
}
