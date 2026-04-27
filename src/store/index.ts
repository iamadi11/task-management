import { configureStore, isAction, type Middleware } from '@reduxjs/toolkit'
import tasksReducer from './tasksSlice'

type TasksState = ReturnType<typeof tasksReducer>
type StoreState = { tasks: TasksState }

const localStorageMiddleware: Middleware<Record<string, never>, StoreState> =
  store => next => action => {
    const result = next(action)
    if (isAction(action) && action.type.startsWith('tasks/')) {
      try {
        localStorage.setItem('taskflow_tasks', JSON.stringify(store.getState().tasks))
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
