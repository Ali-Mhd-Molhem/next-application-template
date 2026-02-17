# App Template Guide

This is a clean, production-ready template extracted from the koinbay-app-fe architecture. It includes all the essential setup for building modern Next.js applications.

## What's Included

### Core Setup
- ✅ Next.js 15.5 with App Router
- ✅ TypeScript with strict mode
- ✅ Tailwind CSS 4
- ✅ Redux Toolkit + RTK Query
- ✅ Internationalization (i18n) with next-intl
- ✅ Dark mode support
- ✅ Form validation (React Hook Form + Zod)
- ✅ Testing setup (Jest + React Testing Library)

### Project Structure

```
app-template/
├── src/
│   ├── app/
│   │   └── [locale]/          # Localized routes
│   │       ├── layout.tsx     # Root layout with providers
│   │       └── page.tsx       # Example home page
│   ├── components/
│   │   ├── ui/               # Base UI components (shadcn/ui style)
│   │   └── providers.tsx    # App providers (Redux, Theme)
│   ├── i18n/                 # i18n configuration
│   ├── lib/                  # Utility functions
│   ├── types/                # TypeScript types
│   └── utils/                # Helper utilities
├── redux/
│   ├── rtk-query/            # RTK Query API definitions
│   │   ├── base-api.ts       # Base API configuration
│   │   └── example-api.ts    # Example API (replace with your APIs)
│   ├── slices/               # Redux slices
│   │   └── appSlice.tsx     # App state slice
│   └── store.tsx            # Redux store configuration
└── messages/                 # Translation files
    ├── en.json
    ├── es.json
    └── fr.json
```

## Quick Start

1. **Install dependencies:**
   ```bash
   cd app-template
   npm install
   # or
   pnpm install
   ```

2. **Set up environment:**
   ```bash
   cp env.example .env.local
   # Edit .env.local with your API configuration
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open browser:**
   Navigate to `http://localhost:3000/en-US`

## Customization Steps

### 1. Update API Configuration

Edit `redux/rtk-query/example-api.ts` or create new API files:

```typescript
import { createBaseApi } from './base-api'

export const myApi = createBaseApi('myApi').injectEndpoints({
  endpoints: (builder) => ({
    getData: builder.query<ResponseType, RequestType>({
      query: (params) => ({
        url: '/endpoint',
        method: 'POST',
        body: params,
      }),
    }),
  }),
})

export const { useGetDataQuery } = myApi
```

Then add to `redux/store.tsx`:

```typescript
import { myApi } from "./rtk-query/my-api"

// Add to rootReducer
[myApi.reducerPath]: myApi.reducer,

// Add to middleware
myApi.middleware,
```

### 2. Add Your Locales

Edit `src/i18n/config.ts`:

```typescript
export const locales = ['en-US', 'es-ES', 'fr-FR', 'de-DE'] as const;
```

Add corresponding translation files in `messages/`.

### 3. Customize Theme

Edit `src/app/globals.css` to customize colors and theme variables.

### 4. Add Components

Create components in `src/components/` following the existing patterns.

### 5. Add Redux Slices

Create new slices in `redux/slices/` and add them to the store.

## Key Patterns

### Using RTK Query

```tsx
"use client";

import { useGetExampleDataQuery } from '@redux/rtk-query/example-api';

export default function MyComponent() {
  const { data, isLoading, error } = useGetExampleDataQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;

  return <div>{JSON.stringify(data)}</div>;
}
```

### Using i18n

```tsx
"use client";

import { useTranslations } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('Home');
  
  return <h1>{t('title')}</h1>;
}
```

### Using Redux State

```tsx
"use client";

import { useAppSelector, useAppDispatch } from '@redux/store';
import { setTheme } from '@redux/slices/appSlice';

export default function ThemeToggle() {
  const theme = useAppSelector((state) => state.app.theme);
  const dispatch = useAppDispatch();

  return (
    <button onClick={() => dispatch(setTheme('dark'))}>
      Current: {theme}
    </button>
  );
}
```

## Environment Variables

Create `.env.local` with:

```env
NEXT_PUBLIC_API_HOST=https://api.example.com
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run dev:turbo` - Start with Turbopack (faster)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking
- `npm run test` - Run tests

## Path Aliases

- `@/*` → `src/*`
- `@redux/*` → `redux/*`
- `@utils/*` → `utils/*`

## Next Steps

1. Replace example API with your actual APIs
2. Add your components and pages
3. Customize the theme and styling
4. Add more locales if needed
5. Set up your deployment pipeline

## Notes

- The template uses server components by default
- Add `"use client"` directive when using hooks or browser APIs
- All API calls go through RTK Query for caching and state management
- i18n is configured with locale prefix in URLs (e.g., `/en-US/page`)
- Dark mode is handled by `next-themes` and CSS variables
