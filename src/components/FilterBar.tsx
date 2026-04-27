import type { FilterState, TaskStatus } from '@/types'

interface FilterBarProps {
  filter: FilterState
  onChange: (filter: FilterState) => void
  totalCount: number
}

const STATUS_OPTIONS: Array<{ value: FilterState['status']; label: string }> = [
  { value: 'All', label: 'All Tasks' },
  { value: 'Pending', label: 'Pending' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed', label: 'Completed' },
]

export default function FilterBar({ filter, onChange, totalCount }: FilterBarProps) {
  const setStatus = (status: FilterState['status']) =>
    onChange({ ...filter, status })

  const toggleSort = () =>
    onChange({ ...filter, sortDirection: filter.sortDirection === 'asc' ? 'desc' : 'asc' })

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      {/* Status filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_OPTIONS.map(opt => (
          <button
            key={opt.value}
            onClick={() => setStatus(opt.value as TaskStatus | 'All')}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              filter.status === opt.value
                ? 'bg-accent text-white'
                : 'border border-surface-border bg-surface-card text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Right side: count + sort */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-zinc-500">
          {totalCount} {totalCount === 1 ? 'task' : 'tasks'}
        </span>

        <button
          onClick={toggleSort}
          className="flex items-center gap-1.5 rounded-lg border border-surface-border bg-surface-card px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-200"
          title={filter.sortDirection === 'asc' ? 'Sorted: earliest first' : 'Sorted: latest first'}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M2 4h10M4 7h6M6 10h2"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          Due date
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className={`transition-transform duration-200 ${filter.sortDirection === 'desc' ? 'rotate-180' : ''}`}
          >
            <path
              d="M2 4l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
