import type { Task } from '@/types'
import { STATUS_COLORS, isOverdue, formatDueDate } from '@/utils/taskUtils'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  animationDelay?: number
}

export default function TaskCard({ task, onEdit, onDelete, animationDelay = 0 }: TaskCardProps) {
  const overdue = isOverdue(task)

  return (
    <article
      className="group relative flex flex-col gap-3 rounded-xl border border-surface-border bg-surface-card p-4 opacity-0 transition-colors hover:border-zinc-600 hover:bg-surface-hover animate-fade-in-up"
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Action buttons — visible on hover */}
      <div className="absolute right-3 top-3 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          onClick={() => onEdit(task)}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-surface-border hover:text-zinc-200"
          aria-label="Edit task"
          title="Edit"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M9.5 1.5l2 2L4 11H2V9l7.5-7.5z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-red-500/20 hover:text-red-400"
          aria-label="Delete task"
          title="Delete"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M2 3.5h9M5 3.5V2.5h3v1M4 3.5l.5 7h4l.5-7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Status badge */}
      <span
        className={`self-start rounded-md px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[task.status]}`}
      >
        {task.status}
      </span>

      {/* Title */}
      <h3
        className="line-clamp-1 pr-16 text-sm font-semibold text-zinc-100"
        title={task.title}
      >
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="line-clamp-2 text-xs leading-relaxed text-zinc-500">
          {task.description}
        </p>
      )}

      {/* Due date */}
      <div className="mt-auto flex items-center gap-1.5">
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className={overdue ? 'text-red-400' : 'text-zinc-600'}
        >
          <rect x="1" y="2" width="10" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M4 1v2M8 1v2M1 5h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        <span
          className={`text-xs font-medium ${overdue ? 'text-red-400' : 'text-zinc-500'}`}
          title={overdue ? 'Overdue' : undefined}
        >
          {formatDueDate(task.dueDate)}
          {overdue && ' · Overdue'}
        </span>
      </div>
    </article>
  )
}
