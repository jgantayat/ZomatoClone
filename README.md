# 🍽️ Zomato Clone — NGXS Mastery Roadmap (10 Days)

A complete, day-by-day learning plan to master **NGXS state management** by building a Zomato-like food delivery app.

---

## 🎯 Tech Stack

- **Angular 21** (standalone components, signals, zoneless)
- **NGXS v21** (state management)
- **NG-ZORRO v21** (UI components)
- **TypeScript 5+**
- **json-server** (fake REST API)
- **HTML5 / CSS3 / LESS**

---

## 🚀 Getting Started

```bash
npm install
npm run api        # mock REST API via json-server at http://localhost:3000
npm start          # dev server at http://localhost:4200
npm test           # run unit tests with Vitest
npm run build      # production build → dist/
```

> The dev server proxies `/api/*` to `http://localhost:3000` — start json-server first.

---

## 🗺️ The 10-Day Roadmap

| Day | Focus | File |
|-----|-------|------|
| 1 | Foundation: project setup, json-server, NG-ZORRO, first `@State` | [day-01-foundation.md](./day-01-foundation.md) |
| 2 | Actions, Dispatch, StateContext, async API calls | [day-02-actions-dispatch.md](./day-02-actions-dispatch.md) |
| 3 | Selectors deep-dive: `@Selector`, Signals, memoization, joining | [day-03-selectors.md](./day-03-selectors.md) |
| 4 | State Operators: `patch`, `append`, `updateItem`, `removeItem`, `compose` | [day-04-state-operators.md](./day-04-state-operators.md) |
| 5 | Plugins Part 1: Logger + Devtools + Storage | [day-05-plugins-part1.md](./day-05-plugins-part1.md) |
| 6 | Plugins Part 2: Router plugin + Forms plugin | [day-06-plugins-part2.md](./day-06-plugins-part2.md) |
| 7 | Action Life Cycle: cancellation, Actions Stream, side effects | [day-07-action-lifecycle.md](./day-07-action-lifecycle.md) |
| 8 | Life-cycle hooks, lazy loading, feature states | [day-08-lifecycle-lazy.md](./day-08-lifecycle-lazy.md) |
| 9 | Advanced: Meta selectors, custom plugins, error handling | [day-09-advanced.md](./day-09-advanced.md) |
| 10 | Unit testing, optimisation, production polish | [day-10-testing-polish.md](./day-10-testing-polish.md) |

---

## 📂 Current Project Structure

```
zomato-clone/
├── db.json                                    # json-server database (6 restaurants)
├── proxy.config.json                          # /api → localhost:3000 rewrite
├── src/app/
│   ├── core/
│   │   ├── models/                            # Legacy types (being migrated to store/)
│   │   └── services/                          # RestaurantService (HttpClient)
│   ├── store/
│   │   └── restaurant/
│   │       ├── restaurant.model.ts            # Restaurant interface + StateModel
│   │       ├── restaurants.actions.ts         # LoadAll, LoadOne, LoadAllSucceeded, LoadFailed
│   │       ├── restaurants.state.ts           # @State + @Selector methods + @Action handlers
│   │       └── restaurant-queries.ts          # createSelector() dynamic queries
│   ├── features/
│   │   └── restaurants/
│   │       ├── restaurant-list/               # Main listing page (Days 1–3)
│   │       └── restaurant-dashboard/          # Scaffolded (future)
│   ├── app.routes.ts                          # Lazy-loaded routes
│   └── app.config.ts                          # provideStore, provideHttpClient, NG-ZORRO
```

---

## 🧠 NGXS Concepts Covered So Far

| Day | Concept | Where |
|-----|---------|-------|
| 1 | `@State`, `@Injectable`, state defaults | `restaurants.state.ts` |
| 1 | `provideStore([...states])` | `app.config.ts` |
| 2 | `@Action`, `StateContext.patchState` | `restaurants.state.ts` |
| 2 | `store.dispatch()`, async actions with RxJS | `restaurant-list.ts` |
| 3 | `@Selector()` — primitive & joined selectors | `restaurants.state.ts` |
| 3 | `store.selectSignal()` — reactive signal from selector | `restaurant-list.ts` |
| 3 | `createSelector()` — per-argument memoised factory | `restaurant-queries.ts` |
| 3 | `computed()` — Angular signal bridging lazy selector | `restaurant-list.ts` |

---

## ✅ How to use these files

1. Open **one file per day** — each is self-contained.
2. Tick the **checkboxes** as you complete each task.
3. Copy the code blocks into your project.
4. Use the **Reflection** section at the bottom to lock in learning.
5. Don't skip days — concepts build on each other.

---

## 🆘 Reference Links

- NGXS Docs → https://www.ngxs.io/
- NG-ZORRO Docs → https://ng.ant.design/docs/introduce/en
- Angular Docs → https://angular.dev/
- json-server → https://github.com/typicode/json-server

---

## 📊 Progress Tracker

- [x] Day 1 — Foundation
- [x] Day 2 — Actions & Dispatch
- [x] Day 3 — Selectors
- [ ] Day 4 — State Operators
- [ ] Day 5 — Plugins Part 1
- [ ] Day 6 — Plugins Part 2
- [ ] Day 7 — Action Life Cycle
- [ ] Day 8 — Life-cycle & Lazy Loading
- [ ] Day 9 — Advanced Concepts
- [ ] Day 10 — Testing & Polish

Happy learning! 🚀
