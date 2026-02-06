# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Development notes (Coding Lab)

The project includes a Coding Lab page that uses the Monaco editor and Skulpt (client-side Python runner).

Install the editor dependency locally before running the dev server:

```powershell
cd c:\Users\Dell\Desktop\callege.cse\cs-college-app
npm install @monaco-editor/react
```

For Skulpt you can either install a package or include it via CDN in `index.html`:

Add to `index.html` inside `<head>`:

```html
<script src="https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js"></script>
```

After installing, start the dev server as usual:

```powershell
npm run dev
```

The Coding Lab prevents paste and context menu events, detects typing activity, requires students to define system variables, and saves code snapshots to Firestore for audit.
