# demo-app-dd-trace-js

Small **dd-trace** v5 TypeScript/Docker demo used to exercise Datadog tracer codemods and manual review workflows.

See [`dd-trace-v5-app/`](./dd-trace-v5-app/) for the app (`src/tracing.ts` is the usual `--target` when trying JSSG transforms from the [`datadog-codemods`](https://github.com/codemod/datadog-codemods) repo).

## Quick start

```bash
cd dd-trace-v5-app
npm install
npx tsc        # builds to dist/ when you add entrypoints; Dockerfile expects dist/
```

Docker:

```bash
cd dd-trace-v5-app
docker compose build
docker compose run --rm api
```
