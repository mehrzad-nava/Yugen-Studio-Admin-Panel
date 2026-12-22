# Yugen Studio — Admin Panel

Administrative dashboard and back-office application for **Yugen Studio (Bahr Academy)**, built with **React 18**, **Vite**, **Redux Toolkit**, and **CASL** role-based access control. Designed to manage users, roles, analytics, schedules, and operational workflows alongside the main [Yugen-Studio](https://github.com/mehrzad-nava/Yugen-Studio) platform.

> Developed collaboratively by **Mehrzad Navaeyan** & **Alireza Marzban** under the mentorship of **Mohamad Sheykhi** ([upstream organization repo](https://github.com/react-summer-1405/Yugen-Studio-Admin-Panel)).

---

## Key Capabilities

* **Role-Based Access Control (RBAC):** Permission and ability management powered by `@casl/ability` and `@casl/react`.
* **User & Account Management:** User directories, profile/detail views, and CRUD/moderation workflows (`src/pages/users`, `src/pages/userDetails`).
* **Analytics & Data Visualization:** Interactive charts, KPIs, and reporting widgets using **ApexCharts**, **Recharts**, and **Chart.js**.
* **Data Tables & Exports:** Paginated, sortable tables with **Excel/XLSX** (`xlsx`) and file export support (`file-saver`).
* **Scheduling & Calendar:** Multi-view calendars (`@fullcalendar/*`) and date pickers (`flatpickr`).
* **Rich Content & Navigation:** Draft.js editor support, dual vertical/horizontal navigation layouts, RTL/LTR styling (`postcss-rtl`, Sass), and `i18next` localization.

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Core & Routing** | React 18, Vite 3, React Router v6 |
| **State & Data** | Redux Toolkit, TanStack Query v5, Axios, `axios-mock-adapter` |
| **Auth & Permissions** | `@casl/ability`, `@casl/react`, `jsonwebtoken` |
| **UI & Styling** | Bootstrap 5, Reactstrap, Sass, `postcss-rtl`, `react-feather`, Animate.css |
| **Charts & Tables** | ApexCharts, Recharts, Chart.js, `react-data-table-component`, `xlsx` |
| **Forms & Editors** | React Hook Form, Formik, Yup, Draft.js (`react-draft-wysiwyg`) |

---

## Project Structure

```text
src/
├── @core/                 # Template core layouts, components, hooks & SCSS system
├── assets/                # Fonts, images, mock/static datasets & stylesheets
├── configs/               # Theme & app configuration
├── core/                  # API client & service modules
├── hooks/ & utility/      # Custom hooks, context providers & helpers
├── layouts/               # Vertical, horizontal & blank application layouts
├── navigation/            # Vertical & horizontal menu definitions
├── pages/                 # Admin views (including users & userDetails management)
├── redux/                 # Redux store & slices
└── router/                # Route definitions & guards
```

---

## Getting Started

### Prerequisites
* **Node.js** (LTS recommended)
* **npm**

### Setup & Run

```bash
# 1. Clone the repository
git clone https://github.com/mehrzad-nava/Yugen-Studio-Admin-Panel.git
cd Yugen-Studio-Admin-Panel

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Starts the Vite development server |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint on `src/**/*.js` |
| `npm run lint:fix` | Auto-fixes lint issues where possible |
| `npm run format` | Formats `src/**/*.js` with Prettier |

---

## Repository Hygiene Note

This repository currently contains some legacy archive/system artifacts from the original upload (`__MACOSX` and `.DS_Store` entries). Cleaning those up in a follow-up commit is recommended before sharing publicly.

---

## Team & Credits

* **Developers:** [Mehrzad Navaeyan](https://github.com/mehrzad-nava) & Alireza Marzban
* **Mentor:** Mohamad Sheykhi
* **Companion App:** [mehrzad-nava/Yugen-Studio](https://github.com/mehrzad-nava/Yugen-Studio)
