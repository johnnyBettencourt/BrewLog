# BrewLog

BrewLog is a mobile-first, local-first coffee logging app focused on fast espresso session capture and clean later review.

## Overview

- Structured espresso logging with optional fields
- Coffee and bag management with active bag workflow
- Maintenance interval tracking with due status
- Offline-capable PWA with install support
- Local export to JSON and CSV

## Setup

```bash
npm install
npm run dev
```

Build and preview production:

```bash
npm run build
npm run preview
```

## Architecture

- `src/types`: domain types and DTOs
- `src/db`: IndexedDB schema, migrations, client, dev seeding
- `src/dal`: repository-style DAL (UI never writes IDB directly)
- `src/features`: route-level feature modules
- `src/lib`: shared helpers (time, numeric parsing, CSV, validation)
- `src/app`: app shell + router

### DAL Boundary

The app writes through DAL modules only:
- `coffeeRepo`
- `bagRepo`
- `brewRepo`
- `maintenanceRepo`

This keeps storage replaceable for future cloud sync adapters.

## Data Model

Core entities:
- `Coffee`
- `Bag`
- `EspressoBrew`
- `MaintenanceTask`

Business rules enforced:
- Bag belongs to Coffee
- Single globally active bag
- Brew may omit bag
- Archive favored over hard delete
- Bag hard delete blocked when brews reference it

## PWA and Offline

- Manifest + service worker provided by `vite-plugin-pwa`
- App shell cached for offline load
- User data persisted in IndexedDB (`idb`)

## Roadmap

- Additional brew methods
- Dashboard charts
- Cloud sync via Firebase or Supabase
- Maintenance push notifications
- Native mobile wrapper with shared types (React Native)
