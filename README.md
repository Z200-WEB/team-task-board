# Team Task Board 🗂

> A kintone-inspired team task management board — built to explore how groupware improves team collaboration.
>
> EN: A React + TypeScript + Vite project demonstrating real-world frontend engineering: component architecture, accessibility, unit testing, and CI/CD.
> JP: チームの業務改善を想定したタスクボードアプリ。React + TypeScript + Vite で構築し、アクセシビリティ・テスト・CI/CDまで実装しています。
>
> ![CI](https://github.com/Z200-WEB/team-task-board/actions/workflows/ci.yml/badge.svg)
>
> ---
>
> ## 🎯 Motivation / 制作背景
>
> This project was inspired by [kintone](https://kintone.cybozu.co.jp/) — Cybozu's no-code business app platform. I wanted to build a task board that demonstrates the kind of frontend engineering that makes groupware products usable and accessible to everyone on a team.
>
> このプロジェクトはサイボウズのkintoneに触発されて制作しました。チームの全員が使いやすいグループウェアを実現するためのフロントエンド技術（アクセシビリティ・型安全・テスト・CI/CD）を学ぶことを目的としています。
>
> ---
>
> ## ✨ Features / 機能
>
> - **Kanban-style task board** — Tasks organized in columns: Todo / In Progress / Review / Done
> - - **Create & edit tasks** — Add title, description, assignee, priority, and due date
>   - - **Drag-and-drop** — Move tasks between columns intuitively
>     - - **Filter & search** — Filter tasks by assignee, priority, or keyword
>       - - **Accessibility (WCAG 2.1 AA)** — Full keyboard navigation, ARIA labels, screen reader support
>         - - **Responsive design** — Works on desktop and tablet
>           - - **Bilingual UI** — Japanese and English support
>            
>             - ---
>
> ## 🛠 Tech Stack
>
> | Category | Technology |
> |---|---|
> | Language | **TypeScript 5** |
> | Framework | **React 18** (Functional Components + Hooks) |
> | Build Tool | **Vite 5** |
> | Styling | **Tailwind CSS 3** |
> | Testing | **Vitest** + **React Testing Library** |
> | CI/CD | **GitHub Actions** |
> | Icons | Lucide React |
> | Drag & Drop | @hello-pangea/dnd |
>
> ---
>
> ## 🏗 Architecture
>
> ```
> team-task-board/
> ├── .github/
> │   └── workflows/
> │       └── ci.yml              # GitHub Actions: lint + test + build
> ├── src/
> │   ├── components/
> │   │   ├── Board/
> │   │   │   ├── Board.tsx       # Main Kanban board
> │   │   │   ├── Column.tsx      # Task column component
> │   │   │   └── TaskCard.tsx    # Individual task card
> │   │   ├── TaskForm/
> │   │   │   └── TaskForm.tsx    # Create/edit task modal
> │   │   └── Filters/
> │   │       └── FilterBar.tsx   # Search & filter controls
> │   ├── hooks/
> │   │   ├── useTasks.ts         # Task state management hook
> │   │   └── useFilters.ts       # Filter logic hook
> │   ├── types/
> │   │   └── task.ts             # TypeScript interfaces
> │   ├── utils/
> │   │   └── taskUtils.ts        # Pure utility functions
> │   ├── __tests__/
> │   │   ├── TaskCard.test.tsx   # Component unit tests
> │   │   ├── useTasks.test.ts    # Hook unit tests
> │   │   └── taskUtils.test.ts  # Utility function tests
> │   ├── App.tsx
> │   └── main.tsx
> ├── package.json
> ├── tsconfig.json
> ├── vite.config.ts
> └── tailwind.config.ts
> ```
>
> ---
>
> ## 🧪 Testing
>
> Tests are written with **Vitest** and **React Testing Library**, following the testing principles of testing behavior, not implementation.
>
> ```bash
> # Run tests
> npm test
>
> # Run tests with coverage
> npm run test:coverage
> ```
>
> **Test coverage areas:**
> - Task creation, update, and deletion logic
> - - Column state transitions (Todo → In Progress → Done)
>   - - Filter logic for assignee, priority, and keyword search
>     - - TaskCard component rendering and accessibility attributes
>       - - Keyboard navigation in the task form
>        
>         - ---
>
> ## ♿ Accessibility
>
> This project is built with **WCAG 2.1 AA** compliance in mind:
>
> - Semantic HTML (`<main>`, `<section>`, `<article>`, `<button>`)
> - - ARIA labels on all interactive elements (`aria-label`, `aria-describedby`)
>   - - Keyboard-navigable drag-and-drop (keyboard alternative for mouse drag)
>     - - Focus management when modals open/close
>       - - Color contrast ratios meet AA standards
>         - - Screen reader-friendly status announcements (`aria-live`)
>          
>           - ---
>
> ## ⚙️ CI/CD (GitHub Actions)
>
> Every push and pull request triggers:
>
> 1. **ESLint** — TypeScript linting
> 2. 2. **Vitest** — All unit tests must pass
>    3. 3. **Build check** — Vite build must succeed
>      
>       4. ```yaml
>          # .github/workflows/ci.yml
>          on: [push, pull_request]
>          jobs:
>            ci:
>              runs-on: ubuntu-latest
>              steps:
>                - uses: actions/checkout@v4
>                - uses: actions/setup-node@v4
>                  with: { node-version: '20' }
>                - run: npm ci
>                - run: npm run lint
>                - run: npm test
>                - run: npm run build
>          ```
>
> ---
>
> ## 🚀 Getting Started
>
> ```bash
> # Clone
> git clone https://github.com/Z200-WEB/team-task-board.git
> cd team-task-board
>
> # Install dependencies
> npm install
>
> # Start dev server
> npm run dev
>
> # Run tests
> npm test
>
> # Build for production
> npm run build
> ```
>
> ---
>
> ## 📚 What I Learned
>
> Building this project deepened my understanding of:
>
> - **TypeScript in React** — Typing component props, custom hook return types, and event handlers
> - - **Accessibility-first development** — How ARIA attributes and keyboard navigation make UIs truly usable for everyone
>   - - **Testing React components** — The value of testing user behavior over internal implementation
>     - - **CI/CD integration** — How automated checks on every commit prevent regressions
>      
>       - These are the same principles that drive quality in products like kintone, where every user — regardless of technical background — needs to be able to use the tool effectively.
>      
>       - ---
>
> ## 🔮 Roadmap
>
> - [ ] Backend API (Node.js / Express)
> - [ ] - [ ] User authentication
> - [ ] - [ ] Real-time updates (WebSocket)
> - [ ] - [ ] Email notifications
> - [ ] - [ ] Japanese language toggle
>
> - [ ] ---
>
> - [ ] ## 📄 License
>
> - [ ] MIT License
>
> - [ ] ---
>
> - [ ] *Created by [Zawe Zaw Htet](https://z200-web.github.io/my-portofilo/) — Frontend Engineer, IT Student in Japan*
