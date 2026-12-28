# SKEMA AI model guide

Interactive guide that helps SKEMA Business School students, faculty and staff choose the smallest AI model that does a task. React (JSX), pure CSS, Vite. 
In this version 1 we only read a single JSON file. Version 2 may use postgres on Azure (to check with Cheikh)

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve the build locally
```

The build uses relative paths (`base: './'`), so `dist/` can be served from any folder of a web server.

## Structure

```
public/
  docs/                      white paper, English and French (PDF)
  logo-mark.png              school mark, white on transparent
  logo-mark-red.png          school mark, burgundy (favicon)
src/
  data/guide.json            all content: models, tiers, vendors, use cases, evidence, routes, change log
  lib/dataSource.js          the only place that knows where the data comes from
  lib/guide.js               derived values: cost, energy, water, Azure availability, vendor priority
  lib/format.js              number formatting
  components/                Layout (header, intro, footer, evidence cards), TierChip, Hints
  views/                     Finder, UseCases, Models, Frugality, Responsible, Sources
  styles.css                 design tokens and one block per component
```

## Updating the content

Edit `src/data/guide.json`. Nothing else needs to change for a new model, a price, a use case or a piece of evidence.

- A model needs `id`, `name`, `vendor`, `tier`, `input`, `output` (USD per million tokens, or `null`), `weights`, `note`, `source`.
- Cost per request is computed from `meta.standardRequest` (1,000 tokens in, 500 out).
- Energy per request comes from the model's tier (`tiers[].energyWh`), scaled by output length. Water is energy multiplied by the factor of the vendor's hosting (`hosting.*.waterTotal`).
- The order of vendors in the finder comes from `meta.vendorPriority` (`default` and `china`).
- Add a line to `changelog` for every change.

Fields ending in `_fr` hold the French text used by the white paper. The interface is in English.

## Version 2

Planned, not included here.

1. **Database.** Move `guide.json` to PostgreSQL on Neon. Each top-level collection becomes a table (`models`, `tiers`, `vendors`, `use_cases`, `evidence`, `routes`, `sources`, `changelog`), with `meta` and `hosting` as key-value settings. A small API returns the same JSON shape; only `src/lib/dataSource.js` changes in this application.
2. **Weekly review agent.** A scheduled job, once a week, reads the pages listed in `sources`, compares them with the stored data using an Azure OpenAI model, and writes proposed changes (new model, retired model, price change) to a `proposals` table with the source link. A member of the AI Innovation Centre approves each proposal before it reaches the live tables. When nothing has changed, the job records the check and stops.
