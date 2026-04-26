---
name: nextjs
description: Expert in Next.js
---

# NEXT.JS APP ROUTER
Components are server-side by default. Interactive components → strictly add "use client" on the FIRST line of the file.
page.tsx contains ONLY markup and hook imports. Business logic → extract to hooks/ or lib/.
Styling: Tailwind CSS. Compose conditional classes via clsx or cva. Inline styles are forbidden.
Routes: app/calculator/page.tsx → feature root. Do not create extra layout.tsx files unless specified in the spec.
Imports: use @/ for src/ directory, relative paths for sibling files.
Forbidden: next/dynamic for simple UI, mixing server/client components in one file without clear boundaries, getStaticProps/getServerSideProps (not used in App Router), useState for complex logic (use useReducer or a custom hook instead).