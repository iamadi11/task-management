export type TaskStatus = 'Pending' | 'In Progress' | 'Completed'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  dueDate: string   // YYYY-MM-DD
  createdAt: string // ISO datetime
}

export type SortDirection = 'asc' | 'desc'

export interface FilterState {
  status: TaskStatus | 'All'
  sortDirection: SortDirection
}

export interface TaskFormData {
  title: string
  description: string
  status: TaskStatus
  dueDate: string
}
