# TyreLoop — Turning Waste Into Opportunity

An intelligent circular-economy platform prototype built with **React**, **TypeScript**, **Vite**, **Framer Motion**, and **Lucide React**.

## Folder Structure

```text
tyreloop/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── assets/
│       └── images/              # Industrial & environmental photography
│           ├── hero-facility.jpg
│           ├── how-collect.jpg
│           ├── how-inspect.jpg
│           ├── how-recover.jpg
│           ├── how-reuse.jpg
│           └── trace-qr.jpg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles/
    │   └── global.css           # Design tokens, homepage & dashboard styles
    ├── types/
    │   └── index.ts             # TypeScript interfaces
    ├── data/
    │   └── initialState.ts      # Demo batches, lots, reports & collection points
    ├── utils/
    │   └── inspection.ts        # Simulated tyre detection canvas helpers
    ├── components/
    │   ├── AnimatedCounter.tsx
    │   ├── DashboardLayout.tsx
    │   ├── Footer.tsx
    │   ├── Logo.tsx
    │   ├── Modal.tsx
    │   ├── Navbar.tsx
    │   ├── QrCode.tsx
    │   └── Toasts.tsx
    ├── pages/
    │   └── HomePage.tsx         # 9-section TyreLoop homepage
    └── modules/
        ├── OverviewModule.tsx
        ├── StockyardModule.tsx
        ├── TyreMarketplaceModule.tsx
        ├── MaterialsMarketplaceModule.tsx
        ├── RecyclerModule.tsx
        ├── LogisticsModule.tsx
        ├── CitizenReportsModule.tsx
        ├── TyreGuardModule.tsx
        ├── TraceabilityModule.tsx
        └── SettingsModule.tsx
```

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
