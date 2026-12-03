# Learning resources

Use this list in order. Work through one small exercise at a time; you do not need to read every guide before continuing with the site.

## 1. JavaScript modules

- [MDN: JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — how files share code with `import` and `export`.
- [MDN: `export`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export) — default exports versus named exports.

**Practice:** In your own words, explain what `export default function Home()` exports, and how a default export differs from a named export. Find an import and an export in this repo.

## 2. React components and JSX

- [React: Your First Component](https://react.dev/learn/your-first-component) — components are JavaScript functions that return UI.
- [React: Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx) — JSX syntax and how it differs from HTML.
- [React: Importing and Exporting Components](https://react.dev/learn/importing-and-exporting-components) — using components across files.

**Practice:** Read `app/page.tsx` from top to bottom. Identify the imports, function, return statement, and JSX. Change one piece of text yourself, then describe what changed in the rendered page.

## 3. HTML structure and CSS

- [W3C WAI: Page Structure](https://www.w3.org/WAI/tutorials/page-structure/) — landmarks, headings, and semantic content structure.
- [MDN: CSS Layout](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout) — normal flow, Flexbox, and Grid.
- [MDN: Responsive Design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) — flexible layouts for different viewport sizes.
- [Next.js: CSS](https://nextjs.org/docs/app/getting-started/css) — how to load global CSS and CSS Modules in the App Router.

**Practice:** Inspect `app/layout.tsx` and `app/page.tsx`. Decide which elements belong in the shared document layout and which belong in a page. Then make one CSS change and use the browser inspector to identify the rule that caused the visual change.

## 4. Next.js App Router

- [Next.js: Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) — file and folder conventions.
- [Next.js: Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) — how route files render and how layouts wrap pages.
- [Next.js: Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating) — navigation between routes.
- [Next.js: Metadata and OG Images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) — page titles, descriptions, and social sharing metadata.

**Practice:** Trace how `app/page.tsx` becomes `/` and `app/about/page.tsx` becomes `/about`. Explain what `app/layout.tsx` contributes to both routes.

This repo uses Next.js `16.4.6`. Before changing Next.js-specific code, also check the matching guide installed locally under `node_modules/next/dist/docs/01-app/` as required by `AGENTS.md`.

## 5. Git and TypeScript references

- [Pro Git: Git Basics](https://git-scm.com/book/en/v2/Git-Basics) — staging, diffs, commits, and undoing changes.
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — reference for TypeScript syntax and concepts as they come up.

