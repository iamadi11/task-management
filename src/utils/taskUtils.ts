import type { Task, TaskStatus, FilterState } from '@/types'

export const STATUS_LABELS: Record<TaskStatus, string> = {
  'Pending': 'Pending',
  'In Progress': 'In Progress',
  'Completed': 'Completed',
}

export const STATUS_COLORS: Record<TaskStatus, string> = {
  'Pending': 'bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30',
  'In Progress': 'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30',
  'Completed': 'bg-green-500/15 text-green-400 ring-1 ring-green-500/30',
}

export const STATUS_DOT: Record<TaskStatus, string> = {
  'Pending': 'bg-amber-400',
  'In Progress': 'bg-blue-400',
  'Completed': 'bg-green-400',
}

export function filterAndSort(tasks: Task[], filter: FilterState): Task[] {
  let result = tasks

  if (filter.status !== 'All') {
    result = result.filter(t => t.status === filter.status)
  }

  return [...result].sort((a, b) => {
    const cmp = a.dueDate.localeCompare(b.dueDate)
    return filter.sortDirection === 'asc' ? cmp : -cmp
  })
}

export function isOverdue(task: Task): boolean {
  const today = new Date().toISOString().slice(0, 10)
  return task.dueDate < today && task.status !== 'Completed'
}

export function formatDueDate(isoDate: string): string {
  // Parse as local date to avoid UTC offset shifting the day
  const [year, month, day] = isoDate.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}
