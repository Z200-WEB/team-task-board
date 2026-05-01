# Team Task Board 🗂

> A modern team task management board designed to improve collaboration, visibility, and workflow efficiency.
>
> EN: A React + TypeScript + Vite project demonstrating real-world frontend engineering practices including architecture, accessibility, testing, and CI/CD.  
> JP: チームの生産性向上を目的としたタスク管理アプリ。React + TypeScript + Viteで構築し、アクセシビリティ・テスト・CI/CDなど実務レベルの技術を取り入れています。

![CI](https://github.com/Z200-WEB/team-task-board/actions/workflows/ci.yml/badge.svg)

---

## 🎯 Motivation / 制作背景

Modern teams often face challenges such as lack of task visibility, miscommunication, and inefficient workflows.  
Without a clear and intuitive system, managing tasks across a team can quickly become complex and unproductive.

This project was built to address these challenges by designing a task management board that is simple, intuitive, and scalable.  
The goal is not just to build a UI, but to implement a system that reflects real-world frontend engineering practices.

Key focus areas include:
- Building a maintainable and scalable component architecture  
- Ensuring accessibility for all users (WCAG 2.1 AA)  
- Applying type-safe development with TypeScript  
- Writing reliable unit tests  
- Automating quality checks through CI/CD  

---

チーム開発においては、タスクの可視化不足やコミュニケーションのズレ、非効率なワークフローといった課題がよく発生します。  
これらの課題は、適切なツール設計がされていない場合、チーム全体の生産性低下につながります。

本プロジェクトでは、こうした課題を解決するために、シンプルで直感的かつ拡張性の高いタスク管理ボードを設計・実装しました。  
単なるUIの実装ではなく、実務を意識したフロントエンド開発のプロセスを重視しています。

主なポイント：
- 保守性と拡張性を考慮したコンポーネント設計  
- WCAG 2.1 AAに準拠したアクセシビリティ対応  
- TypeScriptによる型安全な開発  
- 単体テストによる品質担保  
- CI/CDによる自動化された品質管理  

---

## ✨ Features / 機能

- **Kanban-style task board**  
  Organize tasks into Todo / In Progress / Review / Done columns

- **Task management**  
  Create, edit, and manage tasks with title, description, assignee, priority, and due date

- **Drag-and-drop interaction**  
  Intuitive task movement between columns

- **Filter & search**  
  Quickly find tasks by assignee, priority, or keywords

- **Accessibility (WCAG 2.1 AA)**  
  Full keyboard navigation, ARIA labels, and screen reader support

- **Responsive design**  
  Optimized for desktop and tablet

- **Bilingual support**  
  English and Japanese UI

---

## 🛠 Tech Stack

| Category | Technology |
|---|---|
| Language | TypeScript 5 |
| Framework | React 18 (Hooks) |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS |
| Testing | Vitest + React Testing Library |
| CI/CD | GitHub Actions |
| Drag & Drop | @hello-pangea/dnd |

---

## 🏗 Architecture

The project follows a modular and scalable architecture:

- **Component-based design** → reusable UI components  
- **Custom hooks** → separation of logic and UI  
- **Type definitions** → maintain type safety  
- **Utility functions** → pure, testable logic  
- **Testing layer** → ensures reliability  

---

## 🧪 Testing

This project uses **Vitest** and **React Testing Library**.

Testing focuses on user behavior rather than implementation details.

### Covered areas:
- Task creation, update, and deletion  
- Column transitions (Todo → Done)  
- Filtering and search logic  
- Component rendering and accessibility  
- Keyboard interactions  

```bash
npm test
npm run test:coverage

on: [push, pull_request]
jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build

git clone https://github.com/Z200-WEB/team-task-board.git
cd team-task-board

npm install
npm run dev
