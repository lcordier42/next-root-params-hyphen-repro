# Repro: `next/root-params` typegen emits invalid TypeScript for hyphenated root params

Minimal reproduction for a Next.js 16.3.x bug: a dynamic **root** segment whose
name is not a valid JS identifier (e.g. `app/[lang-country]/`) makes
`next build` fail its type check, because the generated
`.next/types/root-params.d.ts` contains:

```ts
export function lang-country(): Promise<string>
```

## Reproduce

```bash
npm install
npm run build
```

Fails with:

```
.next/types/root-params.d.ts(4,23): error TS1005: '(' expected.
.next/types/root-params.d.ts(4,33): error TS1005: ';' expected.
```
