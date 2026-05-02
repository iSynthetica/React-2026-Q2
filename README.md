# React. Week #1 — React project setup. Class components. Error boundary

A React application built with Vite, TypeScript, and class components.

## Stack

- React 18
- TypeScript
- Vite
- ESLint + Prettier
- Husky (pre-commit hooks)

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run format:fix` | Run Prettier |

### Functional requirements (100 pts)

| Feature | Pts | Task expectation | Your implementation | Match |
|--------|-----|------------------|----------------------|--------|
| **1** Layout | 5 | Search area on top, results below; visually distinct | `Header` (search) + `Main` (results); styled sections | **Full** |
| **2** LS on load | 15 | Last term from **local storage** in the **search input** | `App` reads `localStorage`, trims, passes `initialTerm`; `Search` seeds `inputValue` from props | **Full** (strict wording “Search reads LS itself” → **partial** if mentor is literal; behavior matches) |
| **3** Results display | 10 | Each item: **name** + **description**, readable | `Card`: name + UID line + composed description from STAPI fields | **Full** |
| **4** Initial load | 10 | First request uses term from input **or** browse-all logic; show matching list | `componentDidMount` → `fetchData(searchTerm)`; empty → `GET` page 0; non-empty → `POST` with `name` | **Full** (“all items” = **first page** per FAQ; you use `pageSize` 20) |
| **5** Search execution | 20 | Trim; no request if unchanged; **first page**; term **in request**; update list | Trim in `Search` + `App` + `api`; skip `onSearch` when trimmed === `initialTerm`; `pageNumber=0`; term in **POST body** / GET when empty | **Full** |
| **6** Persistence | 5 | On Search: save trimmed term; if unchanged, nothing | `handleSearch` only runs when term changed → LS updated with trimmed value; unchanged → no `handleSearch` | **Full** |
| **7** Loading | 10 | Spinner until load finishes | `loading` + `Spinner` in `Main`; cleared after success/error | **Full** |
| **8** API errors | 10 | Clear message on **4xx/5xx**; clean console for API path | `fetch` throws → `catch` sets `error`; no extra logging in App | **Full** (`ErrorBoundary`’s `console.error` is for Feature **9**, not failed fetch) |
| **9** Error boundary | 15 | Test button; throw logged; fallback UI | `ErrorTrigger` inside `ErrorBoundary`; `componentDidCatch` + `console.error`; fallback + Try again | **Full** |

**Functional total (if all rows counted Full):** **100 / 100**

---

### Technical requirements (pass / risk)

| Requirement | Your project |
|-------------|----------------|
| Branch `class-components` | Confirm locally (`git branch`); required for **no -100** |
| Vite + react-ts | Matches setup expectation |
| REST API + search + pagination | STAPI `character/search`, `pageNumber` / `pageSize` |
| Decomposition (Header, Main, Search, CardList, Card, …) | Present |
| Class components + no hooks for state/lifecycle | `App` / UI are classes; `main.tsx` only mounts root |
| No Redux / UI kit penalties | Assumed ok |
