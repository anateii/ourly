# Our Next Chapter (Ourly)

## Databases

Ourly's data lives in the Neon project **ourly**, on two branches. Each
branch is a separate copy of the database with its own `DATABASE_URL` in
Vercel:

| Neon branch | Vercel environment   | Used by                       |
| ----------- | -------------------- | ----------------------------- |
| `main`      | Preview + Production | web.ourlyapp.com and previews |
| `dev`       | Development          | `npm run dev` on your machine |

The Preview + Production variables are managed by the Neon × Vercel
integration. The Development `DATABASE_URL` was added by hand with the `dev`
branch's pooled connection string; if you recreate the branch, update it there.

Preview deployments share the **production** database (`main`), so anything
you do on a preview URL changes real data.

To refresh `dev` with production's current data, open the `dev` branch in
Neon and click **Reset from parent**. This throws away everything in `dev`.

**Local setup:** `npx vercel env pull` writes the Development variables to
`.env.local`, so your local app and `npm run db:migrate` use the dev database.

## Workflow

Feature branches come off `development` and merge back into it by PR. A
release is a PR from `development` into `main`; Vercel deploys `main` to
web.ourlyapp.com.

### Changing the schema (on your feature branch)

1. Edit `db/schema.ts`.
2. `npm run db:generate` to write a migration to `db/migrations/`.
3. `npm run db:migrate` to apply it to the **dev** database, then test locally.
4. Commit the migration file together with the code that uses it.

### Releasing (`development` → `main`)

If the release contains no new files in `db/migrations/`, just merge.

If it does:

1. Read the new migration SQL. If it drops or renames anything, see
   *Removing or renaming* below before going further.
2. Optional, for anything risky: in Neon, create a branch from `main` as a
   backup snapshot.
3. `npm run db:migrate:prod` to apply the migrations to **production**.
4. Merge the `development` → `main` PR.

Migrate **before** merging: the live code keeps working with an extra table or
column, but the new code fails if the database doesn't have it yet. The build
never runs migrations, so production's schema only changes when you run
step 3.

`db:migrate:prod` reads `.env.production.local` and uses the unpooled URL.
Download that file once with
`npx vercel env pull .env.production.local --environment=production`. It
holds production secrets and is git-ignored; pull it again if the production
credentials change. Drizzle skips migrations that were already applied, so
running the command twice is harmless.

### Removing or renaming

Dropping or renaming a column or table breaks the *old* code if you migrate
first. Split it across two releases:

1. Release code that no longer uses the column (don't drop it yet).
2. In a later release, add the migration that drops or renames it.

Until a migration reaches production, preview deployments (which use the
production database) may fail on pages that need the new schema. The live
site is not affected.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
