# TaskFlow — Task Management Dashboard

A production-quality task management app built with React 19, TypeScript, Redux Toolkit, and Tailwind CSS v4. Manage tasks with full CRUD, filtering, sorting, and localStorage persistence — no backend required.

**Live demo:** https://task-management-ten-nu-85.vercel.app

---

## Features

- **Add / Edit / Delete tasks** — modal form with inline validation
- **Task statuses** — Pending, In Progress, Completed with color-coded badges
- **Filter by status** — All, Pending, In Progress, Completed
- **Sort by due date** — ascending / descending toggle
- **Summary header** — live counts per status, sticky across scroll
- **Overdue highlight** — past-due tasks surface in red
- **Persistence** — tasks survive page refresh via localStorage
- **Routing** — `/` for all tasks, `/completed` for the completed view
- **Animations** — staggered card entrance, modal scale-in
- **Optimistic UI** — tasks disappear instantly on delete (React 19 `useOptimistic`)
- **Responsive** — single column on mobile, 2–3 column grid on desktop

---

## Tech Stack

| Layer | Choice |
|---|---|
| UI | React 19 |
| Language | TypeScript 5.7 (strict) |
| Bundler | Vite 6 |
| Styling | Tailwind CSS v4 (CSS-first `@theme`) |
| State | Redux Toolkit 2 |
| Routing | React Router v7 (`createBrowserRouter`) |
| Storage | `localStorage` via Redux middleware |
| Deploy | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Setup

```bash
git clone https://github.com/iamadi11/task-management.git
cd task-management
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run `tsc --noEmit` only |

---

## Project Structure

```
src/
├── types/
│   └── index.ts           # Task, FilterState, TaskFormData interfaces
├── store/
│   ├── index.ts           # configureStore + localStorage middleware
│   └── tasksSlice.ts      # RTK slice: addTask, updateTask, deleteTask
├── hooks/
│   └── useTasks.ts        # useSelector + useDispatch wrapper with filter/sort
├── utils/
│   └── taskUtils.ts       # filterAndSort, isOverdue, formatDueDate, STATUS_COLORS
├── components/
│   ├── Modal.tsx          # Portal-based modal, Escape-to-close, backdrop-click
│   ├── ConfirmDialog.tsx  # Delete confirmation wrapping Modal
│   ├── EmptyState.tsx     # Illustration + optional CTA
│   ├── SummaryHeader.tsx  # Sticky header with live counts and New Task CTA
│   ├── FilterBar.tsx      # Status filter pills + due-date sort toggle
│   ├── TaskCard.tsx       # Card with status badge, overdue highlight, hover actions
│   ├── TaskForm.tsx       # React 19 useActionState form, create + edit modes
│   └── TaskList.tsx       # Responsive grid with staggered animation
├── pages/
│   ├── AllTasksPage.tsx   # Filter state, optimistic delete, modal wiring
│   └── CompletedTasksPage.tsx
├── App.tsx                # React Router v7 createBrowserRouter + RootLayout
├── main.tsx               # Redux Provider + React 19 createRoot
└── index.css              # Tailwind v4 @import + @theme design tokens
```

---

## Design Decisions

**Redux Toolkit over Context API**
RTK gives a single, predictable store, middleware support (used for localStorage sync), and DevTools integration out of the box. For a task list that could grow, this is a better foundation than prop-drilling or context re-renders.

**Tailwind v4 CSS-first config**
No `tailwind.config.js`. All design tokens (colors, animations) live in `@theme {}` inside `index.css`. This co-locates the design system with the styles and removes a build-step indirection.

**React 19 `useActionState` for forms**
Replaces the manual `useState` + `handleSubmit` pattern with a single action function that returns errors. The form uses `<form action={fn}>` natively — validation runs on submit only, avoiding premature error messages.

**React 19 `useOptimistic` for delete**
Tasks disappear from the UI immediately on delete click, before the Redux dispatch completes. The confirmation dialog is still shown first — optimism applies after confirmation.

**localStorage via Redux middleware**
Writing to `localStorage` inside a Redux middleware (rather than a `useEffect`) guarantees the write happens synchronously after every `tasks/` action, with no window where state and storage diverge.

**React Router v7 `createBrowserRouter`**
The data-router API enables future use of loaders and actions without restructuring. `useOutletContext` passes the header's modal state into `AllTasksPage` without prop-drilling through the layout.

---

## Trade-offs

| Decision | Trade-off |
|---|---|
| localStorage only | No cross-device sync; data lost if storage is cleared |
| No test suite | Faster initial delivery; should add Vitest + Testing Library for a real product |
| Single Redux slice | Simple now; would split into feature slices as the app grows |
| No optimistic add | Add is fast enough that the spinner is imperceptible; kept simple |
