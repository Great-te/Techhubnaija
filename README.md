# TechHub Naija

A modern Nigerian e-commerce storefront for discovering and purchasing technology products, devices, accessories, networking equipment, and audio/video gear.

**Live website:** https://techhubnaija.vercel.app  
**Source code:** https://github.com/Great-te/Techhubnaija

## Overview

TechHub Naija is a responsive single-page web application built for customers browsing technology products online. It includes:

- Product catalogue with categories, search, product details, and Nigerian-naira pricing.
- Shopping cart and customer checkout flow.
- Customer registration, sign-in, persistent sessions, and password recovery.
- Supabase integration for authentication and application data.
- Customer profiles, carts, orders, and contact enquiries.
- Responsive layouts for desktop, tablet, and mobile screens.
- Vercel deployment support.

The catalogue currently contains 61 product listings. Some prices are supplier references; 16 listings are marked as indicative estimates and should be confirmed with the supplier before purchase.

## Technology stack

| Technology | Purpose |
| --- | --- |
| React 18 | User interface |
| TypeScript | Application language and type safety |
| Vite | Development server and production build |
| Node.js | JavaScript runtime used by the development tools |
| npm | Dependency and package management |
| Tailwind CSS | Styling |
| React Router | Client-side navigation |
| Supabase | Authentication, PostgreSQL database, and backend services |
| Vercel | Hosting and deployment |

**Python is not required.** This repository is a React/TypeScript application and does not currently use a Python backend.

## Requirements

Install these before starting:

1. **Node.js 20 or later (LTS recommended).** Download it from https://nodejs.org.
2. **Visual Studio Code.** Download it from https://code.visualstudio.com.
3. **Git.** Download it from https://git-scm.com.

Installing Node.js also installs npm. Verify both in a terminal:

```bash
node --version
npm --version
git --version
```

## Run the project locally in Visual Studio Code

### 1. Clone the repository

Open PowerShell, Command Prompt, or the VS Code terminal and run:

```bash
git clone https://github.com/Great-te/Techhubnaija.git
cd Techhubnaija
```

### 2. Open the project in VS Code

From the project folder, run:

```bash
code .
```

If the `code` command is not recognised, open Visual Studio Code manually and choose **File → Open Folder**, then select the `Techhubnaija` folder.

### 3. Install dependencies

In the VS Code terminal, make sure you are inside the project folder and run:

```bash
npm install
```

This installs the packages listed in `package.json`.

### 4. Configure Supabase

Create a local environment file by copying the example:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Open `.env` in VS Code. If you are setting up your own copy of TechHub Naija, create a Supabase project at https://supabase.com/dashboard and enter that project's credentials:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Replace both placeholders with values from your own Supabase project:

- **Project URL:** Supabase Dashboard → your project → **Project Settings → API** (or **Data API**, depending on the dashboard layout).
- **Publishable key:** Supabase Dashboard → your project → **Project Settings → API Keys**. Use the publishable key (or the legacy `anon` key if that is what your project provides).

For example, the URL format is `https://abcdefghijklmnop.supabase.co`. Do not copy the example placeholders literally. Do not use a Supabase secret key or `service_role` key in this frontend application.

### Set up the database for your own project

The repository includes database migration files in `supabase/migrations/`. To apply them to your own Supabase project, install/use the Supabase CLI, authenticate, link your project, and push the migrations:

```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push
```

Replace `YOUR_PROJECT_REF` with the reference shown in your Supabase project URL. The CLI will ask you for your database password when required. Review the migrations before applying them to a production database.

The local `.env` file is ignored by Git and must not be committed.

### 5. Start the development server

```bash
npm run dev
```

Open the local address printed in the terminal. The Vite configuration uses port **8080** by default, usually:

http://localhost:8080

Keep the terminal running while you work. Press `Ctrl + C` to stop the server.

## Available commands

Run these commands from the repository folder:

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Creates an optimised production build |
| `npm run build:dev` | Creates a development-mode build |
| `npm run preview` | Serves the production build locally for review |
| `npm run lint` | Runs ESLint checks |

Before publishing changes, run:

```bash
npm run lint
npm run build
```

## Supabase configuration

The hosted TechHub Naija website is configured to use its production Supabase project. Developers running their own copy should create and configure a separate Supabase project, then use its URL and publishable key in their local `.env` file and deployment environment variables.

The application uses Supabase for authentication and data services. The repository includes database migrations under `supabase/migrations/` for setting up the schema and policies. Row Level Security (RLS) policies are used to protect customer-specific records.

For authentication redirects, configure the Supabase Dashboard under **Authentication → URL Configuration**:

- Site URL: `https://techhubnaija.vercel.app`
- Redirect URL: `https://techhubnaija.vercel.app/**`

If you use a different deployment domain, add that domain to the redirect allowlist as well.

## Deploy to Vercel

1. Sign in to https://vercel.com.
2. Choose **Add New → Project** and import `Great-te/Techhubnaija` from GitHub.
3. Use the Vite framework preset. The build command is `npm run build`; the output directory is `dist`.
4. Add these environment variables in the Vercel project settings:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
   ```

5. Deploy the project. Future pushes to the connected production branch will trigger deployments when Git integration is enabled.

Do not add Supabase secret or service-role keys to Vercel environment variables that are exposed to browser code (including variables beginning with `VITE_`).

## Project structure

```text
Techhubnaija/
├── public/                  # Static assets and site icons
├── src/
│   ├── components/          # Reusable interface components
│   ├── data/                # Product and application data
│   ├── hooks/               # Reusable React hooks
│   ├── integrations/
│   │   └── supabase/        # Supabase client and database types
│   ├── lib/                 # Shared utilities
│   └── pages/               # Application pages and routes
├── .env.example             # Environment variable template
├── .gitignore               # Files excluded from Git
├── package.json             # Scripts and dependencies
├── tsconfig.json             # TypeScript configuration
└── vite.config.ts            # Vite configuration
```

## Product pricing and availability

Prices and stock may change. Confirm the final price, product condition, warranty, and availability with the seller before payment. Catalogue records are managed through the Supabase database.

## Security and contribution notes

- Never commit `.env` or other files containing private credentials.
- Never place Supabase secret/service-role keys in frontend code.
- Keep Row Level Security enabled and review database policies when changing access rules.
- Do not commit generated build output or local dependency folders.
- Make changes on a feature branch where practical, test them locally, and open a pull request for review.

## Maintainer

TechHub Naija is maintained by **Great Media Enterprise**.

Website: https://greatmediaenterprise.vercel.app
