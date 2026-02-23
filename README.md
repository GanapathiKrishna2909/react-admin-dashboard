# React Admin Dashboard

A modern, production-ready admin dashboard built with React 18, Redux Toolkit, and Tailwind CSS. Features real-time analytics, order management, product CRUD, user administration, and a comprehensive settings panel.

## Screenshots

| Dashboard | Analytics | Orders |
|-----------|-----------|--------|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Analytics](docs/screenshots/analytics.png) | ![Orders](docs/screenshots/orders.png) |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build Tool | Vite 5 |
| State Management | Redux Toolkit |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| Charts | Recharts |
| HTTP Client | Axios |
| Icons | Lucide React |
| Form Handling | React Hook Form |
| Date Handling | date-fns |

## Features

- **Dashboard Overview** — KPI cards with trend indicators, revenue chart, order distribution, recent activity feed
- **Order Management** — Full order table with status filters, date range picker, search, pagination, bulk actions
- **Product Catalog** — Grid/list toggle, category filters, inline editing, image upload, stock tracking
- **User Administration** — Role-based access, user CRUD, status management, avatar upload
- **Analytics Center** — Multi-chart analytics, date range comparison, CSV export, cohort analysis
- **Settings Panel** — Profile settings, notification preferences, security (2FA), API key management
- **Authentication** — JWT-based auth, refresh token rotation, protected routes, remember-me
- **Responsive Design** — Mobile-first, collapsible sidebar, adaptive layouts for all screen sizes
- **Dark Mode** — System-preference detection with manual override, persisted in localStorage

## Project Structure

```
src/
├── components/
│   ├── layout/          # Sidebar, Header, DashboardLayout
│   ├── charts/          # Recharts wrappers (Revenue, Orders, Pie)
│   └── common/          # Reusable UI primitives
├── pages/               # Route-level page components
├── store/               # Redux Toolkit store + slices
│   └── slices/          # authSlice, ordersSlice, productsSlice, dashboardSlice
├── hooks/               # Custom React hooks
├── services/            # Axios API service layer
└── utils/               # Formatters, constants, validators
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+ or pnpm 8+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/react-admin-dashboard.git
cd react-admin-dashboard

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

```env
VITE_API_BASE_URL=http://localhost:4000/api/v1
VITE_APP_NAME=AdminDash
VITE_ENABLE_MOCK_API=true
```

### Available Scripts

```bash
npm run dev        # Start dev server (http://localhost:5173)
npm run build      # Production build
npm run preview    # Preview production build
npm run lint       # Run ESLint
npm run lint:fix   # Auto-fix ESLint issues
npm run type-check # TypeScript type checking (if migrating)
```

## Architecture Decisions

### State Management
Redux Toolkit is used for global state (auth, orders, products). Local component state handles UI-only concerns (modal open/close, form values). React Query is recommended for future migration to server-state caching.

### API Layer
All HTTP calls go through a centralized Axios instance in `services/api.js`. Request/response interceptors handle JWT attachment, token refresh, and error normalization. Service files per domain (auth, orders, products) keep concerns separate.

### Routing
React Router v6 with nested routes. `DashboardLayout` wraps all authenticated routes. The auth guard in `App.jsx` redirects unauthenticated users to `/login`.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes following [Conventional Commits](https://conventionalcommits.org)
4. Push to the branch and open a Pull Request

## License

MIT — see [LICENSE](LICENSE) for details.

// Updated: 2023-09-14

// Updated: 2023-10-24

// Updated: 2023-10-30

// Updated: 2023-10-31

// Updated: 2024-02-06

// Updated: 2024-02-07

// Updated: 2024-02-12

// Updated: 2024-03-18

// Updated: 2024-06-25

// Updated: 2024-07-05

// Updated: 2024-07-14

// Updated: 2024-09-17

// Updated: 2024-09-25

// Updated: 2024-10-01

// Updated: 2024-10-23

// Updated: 2024-10-29

// Updated: 2024-11-01

// Updated: 2024-11-01

// Updated: 2025-03-04

// Updated: 2025-07-14

// Updated: 2025-08-18

// Updated: 2025-08-20

// Updated: 2025-10-03

// Updated: 2025-10-10

// Updated: 2025-10-21

// Updated: 2025-11-21

// Updated: 2026-02-17

// Updated: 2026-02-23
