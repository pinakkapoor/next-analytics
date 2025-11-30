# next-analytics

self-hosted analytics dashboard that doesn't cost $20K/year. connect your database, write queries, build charts, share with your team.

## features

- **query editor**: write SQL with Ctrl+Enter to run. read-only validation so you can't accidentally DROP anything
- **chart builder**: line, bar, area, pie. pick your axes and it renders
- **data table**: sortable results with NULL handling and row limits
- **saved queries**: save and reuse queries (WIP)
- **dashboards**: compose multiple charts into a dashboard (WIP)

## stack

- **Next.js 14** with App Router
- **Prisma** for database management (SQLite dev, Postgres prod)
- **Recharts** for visualization
- **Tailwind** for styling
- **Zod** for validation

## quickstart

```bash
npm install
npx prisma db push
npm run dev
```

then open http://localhost:3000 and start writing queries.

## architecture

```
src/
  app/
    page.tsx           ← main query + chart UI
    api/query/route.ts ← server-side query execution
  components/
    QueryEditor.tsx    ← SQL editor with keyboard shortcuts
    ChartBuilder.tsx   ← dynamic chart type selection
    DataTable.tsx      ← results grid
  lib/
    db.ts              ← Prisma client singleton
    query-runner.ts    ← SQL execution + validation
prisma/
  schema.prisma        ← data models for sources, queries, charts, dashboards
```

## why

looker is $50K. metabase is good but i wanted something simpler and fully under my control. plus building it was a good way to learn Next.js App Router properly.

## status

core query → table → chart flow works. saved queries and dashboards are in the schema but the UI isn't done yet. multi-source support (Postgres, BigQuery) needs the query runner to be extended.
