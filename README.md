# @magicappdev/templates

App templates and generators for the [MagicAppDev](https://github.com/magicappdev/magicappdev) platform.

## What's Inside

This package provides:

- **Template Registry** — discover, filter, and select templates by category, framework, or search term
- **Generators** — render Handlebars templates into project scaffolding
- **Built-in Templates** — 4 starter templates (Blank App, Tabs App, Button Component, Screen)
- **Utilities** — Handlebars helpers (camelCase, pascalCase, kebabCase, etc.)

## Templates

| Template         | Category  | Framework | Slug     |
| ---------------- | --------- | --------- | -------- |
| Blank App        | app       | expo      | `blank`  |
| Tabs App         | app       | expo      | `tabs`   |
| Button Component | component | —         | `button` |
| Screen           | screen    | —         | `screen` |

## Usage

```ts
import { registry, generateApp } from "@magicappdev/templates";

// Find templates by category
const apps = registry.getByCategory("app");

// Find by framework
const expoTemplates = registry.getByFramework("expo");

// Search
const results = registry.filter({ search: "tabs" });

// Generate a project
const result = await generateApp("my-app", template, outputDir, variables);
```

## Adding Templates

1. Create a new file in `src/templates/` (e.g., `my-template.ts`)
2. Export a `Template` object with the required metadata and files
3. Register it in `src/templates/index.ts`

See `src/templates/blank-app.ts` for an example.

## Testing

```bash
bun run test    # Run all tests
bun run test:watch  # Watch mode
```

## License

MIT
