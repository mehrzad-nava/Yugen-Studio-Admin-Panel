# Yugen Studio — Admin Panel

Administrative dashboard for **Yugen Studio / Bahr Academy**, built on **React 18**, **Vite**, **Redux Toolkit**, **CASL** (`@casl/ability`), and **Bootstrap / Reactstrap** (Vuexy React Admin template foundation).

> Collaborative team repository by **Mehrzad Navaeyan** & **Alireza Marzban**, mentored by **Mohamad Sheykhi**. Companion frontend: [Yugen-Studio](https://github.com/mehrzad-nava/Yugen-Studio).

---

## Overview

This repository houses the admin-side dashboard interface for managing Bahr Academy operations, permissions, and analytics alongside the main learning platform.

* **Access Control (RBAC):** Ability-based permissions via `@casl/ability` and `@casl/react`.
* **State & Data:** Redux Toolkit + Redux Thunk, Axios (with mock adapter support), and TanStack Query.
* **Data Visualization & Forms:** ApexCharts, Chart.js, Recharts, FullCalendar, React Hook Form, Formik, and Yup.
* **Rich Content & Localization:** Draft.js / `react-draft-wysiwyg`, `i18next`, RTL PostCSS support, and Sass styling.

---

## Project Structure

```text
src/
├── @core/          # Core template layout, theme system, components & utilities
├── configs/        # App & theme configuration
├── core/           # Core project modules
├── hooks/          # Custom React hooks
├── layouts/        # Vertical/horizontal/blank layout wrappers
├── navigation/     # Sidebar & route navigation definitions
├── pages/          # Admin views & management screens
├── redux/          # Store & slices
├── router/         # Route definitions & auth guards
└── utility/        # Shared helpers
```

> Note: The repository currently includes legacy archive folders (`__MACOSX/`) from the initial template import.

---

## Getting Started

```bash
git clone https://github.com/mehrzad-nava/Yugen-Studio-Admin-Panel.git
cd Yugen-Studio-Admin-Panel
npm install
npm start
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Runs the Vite dev server |
| `npm run build` | Builds the production bundle |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint |
| `npm run format` | Formats source files with Prettier |

---

## Team & Mentorship

* **Developers:** [Mehrzad Navaeyan](https://github.com/mehrzad-nava) & Alireza Marzban
* **Mentor:** Mohamad Sheykhi
