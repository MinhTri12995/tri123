# LexiMate

Vietnamese-first English practice platform with writing feedback, mock tests, and chat practice.

## Features
- Landing, Dashboard, Writing Checker, Mock Tests, Chat Practice.
- NextAuth (email magic link + Google).
- Prisma + PostgreSQL.
- OpenAI grading with deterministic JSON output.
- Rate limiting + validation + caching for question bank.

## Setup
```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

## Tests
```bash
npm run test
```

## File tree
```
app/
  api/
    auth/[...nextauth]/route.ts
    grading/route.ts
    mock-tests/questions/route.ts
  chat-practice/page.tsx
  dashboard/page.tsx
  mock-tests/page.tsx
  writing-checker/page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  ui/
    button.tsx
    card.tsx
lib/
  grading.ts
  prisma.ts
  utils.ts
prisma/
  schema.prisma
  seed.ts
public/
  (static assets)
tests/
  grading-parser.test.ts
Dockerfile
.env.example
next.config.js
package.json
postcss.config.js
tailwind.config.ts
tsconfig.json
vitest.config.ts
```
