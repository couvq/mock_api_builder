# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Bundle-size budget

We enforce a per-chunk bundle-size budget with [`size-limit`](https://github.com/ai/size-limit) so a change can't silently reintroduce first-paint weight (e.g. pulling the faker+zod schema barrel or `json-edit-react` back onto first paint). CI runs it after the build and fails the `verify` job on a regression.

Budgets live in [`.size-limit.json`](./.size-limit.json) — the entry chunk (initial paint) and the lazy `json-edit-react` chunk — measured as real **brotli** transfer size (what a CDN serves), not the raw/gzip numbers Vite prints.

```bash
# Build first — size-limit measures dist/, it does not re-bundle.
pnpm --filter client build
pnpm --filter client size        # check each chunk against its budget
pnpm --filter client analyze     # interactive treemap of what's in each chunk (when a budget trips)
```

Updating budgets:

- Chunks use `*` globs because Vite content-hashes filenames. The `json-editor` chunk is pinned by name in `vite.config.ts` (`advancedChunks`) so its path stays stable; the entry chunk is not, so if it's renamed the glob matches nothing and `size` fails with "can't find files" — update the `path` in `.size-limit.json`.
- When a change legitimately grows a budgeted chunk, build `main`, read the new baseline from `pnpm --filter client size`, and set the `limit` a touch above it (~5–10% headroom). Record the before/after in the PR.

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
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
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
