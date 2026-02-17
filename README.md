# App Template

A clean Next.js 15 template with TypeScript, Redux Toolkit, RTK Query, and i18n support.

## Tech Stack

- **Framework**: Next.js 15.5 (App Router)
- **Language**: TypeScript (Strict mode)
- **State Management**: Redux Toolkit + RTK Query
- **Styling**: Tailwind CSS 4
- **i18n**: next-intl
- **Forms**: React Hook Form + Zod
- **UI Components**: Radix UI

## Getting Started

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Copy environment variables:
```bash
cp env.example .env.local
```

3. Update `.env.local` with your API configuration

4. Run development server:
```bash
npm run dev
# or with Turbopack
npm run dev:turbo
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   └── [locale]/          # Localized routes
│       ├── layout.tsx     # Root layout
│       └── page.tsx       # Home page
├── components/            # React components
│   ├── ui/               # Base UI components
│   └── providers.tsx    # App providers (Redux, Theme, etc.)
├── hooks/                # Custom React hooks
├── i18n/                 # i18n configuration
├── lib/                  # Utility functions
├── types/                # TypeScript types
└── utils/               # Helper utilities

redux/
├── rtk-query/            # RTK Query API definitions
│   ├── base-api.ts      # Base API configuration
│   └── example-api.ts   # Example API
├── slices/               # Redux slices
│   └── appSlice.tsx     # App state slice
└── store.tsx            # Redux store

messages/                 # Translation files
├── en.json
└── ...
```

## Key Features

- ✅ TypeScript strict mode
- ✅ Redux Toolkit with RTK Query
- ✅ Internationalization (i18n)
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Form validation with React Hook Form + Zod
- ✅ Path aliases configured (@/, @redux/, @utils/)

## Available Scripts

- `npm run dev` - Start development server
- `npm run dev:turbo` - Start with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking
- `npm run test` - Run tests

## Customization

1. Update `src/i18n/config.ts` for your locales
2. Add your API endpoints in `redux/rtk-query/`
3. Customize theme in `src/app/globals.css`
4. Add your components in `src/components/`
