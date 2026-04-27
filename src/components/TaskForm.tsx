import { useActionState } from 'react'
import type { Task, TaskFormData, TaskStatus } from '@/types'
import { todayISO } from '@/utils/taskUtils'

interface TaskFormProps {
  initialTask?: Task
  onSubmit: (data: TaskFormData) => void
  onClose: () => void
}

interface FormErrors {
  title?: string
  dueDate?: string
}

const STATUS_OPTIONS: TaskStatus[] = ['Pending', 'In Progress', 'Completed']

export default function TaskForm({ initialTask, onSubmit, onClose }: TaskFormProps) {
  const isEdit = !!initialTask

  const [errors, formAction, isPending] = useActionState(
    async (_prev: FormErrors, formData: FormData): Promise<FormErrors> => {
      const title = (formData.get('title') as string | null)?.trim() ?? ''
      const description = (formData.get('description') as string | null) ?? ''
      const status = (formData.get('status') as TaskStatus | null) ?? 'Pending'
      const dueDate = (formData.get('dueDate') as string | null) ?? ''

      const newErrors: FormErrors = {}
      if (!title) newErrors.title = 'Title is required'
      if (!dueDate) newErrors.dueDate = 'Due date is required'

      if (Object.keys(newErrors).length > 0) return newErrors

      onSubmit({ title, description, status, dueDate })
      onClose()
      return {}
    },
    {}
  )

  const today = todayISO()

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      {/* Title */}
      <div>
        <label htmlFor="task-title" className="mb-1.5 block text-xs font-medium text-zinc-400">
          Title <span className="text-red-400">*</span>
        </label>
        <input
          id="task-title"
          name="title"
          type="text"
          defaultValue={initialTask?.title ?? ''}
          placeholder="What needs to be done?"
          className="w-full rounded-lg border border-surface-border bg-surface px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent/50"
        />
        {errors.title && (
          <p className="mt-1 text-xs text-red-400">{errors.title}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="task-desc" className="mb-1.5 block text-xs font-medium text-zinc-400">
          Description
        </label>
        <textarea
          id="task-desc"
          name="description"
          rows={3}
          defaultValue={initialTask?.description ?? ''}
          placeholder="Add more details (optional)"
          className="w-full resize-none rounded-lg border border-surface-border bg-surface px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent/50"
        />
      </div>

      {/* Status + Due Date row */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="task-status" className="mb-1.5 block text-xs font-medium text-zinc-400">
            Status
          </label>
          <select
            id="task-status"
            name="status"
            defaultValue={initialTask?.status ?? 'Pending'}
            className="w-full rounded-lg border border-surface-border bg-surface px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent/50"
          >
            {STATUS_OPTIONS.map(s => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="task-due" className="mb-1.5 block text-xs font-medium text-zinc-400">
            Due Date <span className="text-red-400">*</span>
          </label>
          <input
            id="task-due"
            name="dueDate"
            type="date"
            defaultValue={initialTask?.dueDate ?? ''}
            min={isEdit ? undefined : today}
            className="w-full rounded-lg border border-surface-border bg-surface px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent/50 [color-scheme:dark]"
          />
          {errors.dueDate && (
            <p className="mt-1 text-xs text-red-400">{errors.dueDate}</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-surface-hover hover:text-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-accent px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          {isPending ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Task'}
        </button>
      </div>
    </form>
  )
}
