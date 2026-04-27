import { configureStore, type Middleware } from '@reduxjs/toolkit'
import tasksReducer from './tasksSlice'

const localStorageMiddleware: Middleware = store => next => action => {
  const result = next(action)
  if (typeof (action as { type?: string }).type === 'string' &&
      (action as { type: string }).type.startsWith('tasks/')) {
    try {
      localStorage.setItem(
        'taskflow_tasks',
        JSON.stringify((store.getState() as RootState).tasks)
      )
    } catch {
      // localStorage quota exceeded — silently skip
    }
  }
  return result
}

export const store = configureStore({
  reducer: { tasks: tasksReducer },
  middleware: getDefault => getDefault().concat(localStorageMiddleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
