# CraftDeck

A strictly **100% Free & Open Source**, bilingual (**TR / EN**) directory of high-starred GitHub repositories, tools, and **Agent Skills / MCP servers** across four focused categories:

- **AI & Agents** (Agent Skills, MCP servers, local LLM runners, autonomous coding agents, diffusion/workflow engines)
- **Web Development** (open-source frameworks, UI libraries, web agent skills, self-hosted backends, testing/DX)
- **Graphic Design** (open-source Figma/Photoshop alternatives, vector/icon libraries, local AI upscalers, 3D/WebGL)
- **Video Editing** (open-source NLEs, programmatic motion frameworks, screen recorders, FFmpeg, Whisper, audio)

## Highlights

- **100% Free & Open Source Only:** Zero paid SaaS promos, zero closed-source freemium clutter — every single entry has a public GitHub repository, verified star count, and open license.
- **Agent Skills & MCP First-Class Support:** Filter across all categories with one click to browse top Agent Skills and MCP servers (`morluto/rea`, `obra/superpowers`, `anthropics/skills`, `addyosmani/agent-skills`, `vercel-labs/agent-skills`, `remotion-dev/skills`, `ChromeDevTools/chrome-devtools-mcp`, etc.).
- **Instant Search (`⌘K` / `/`):** Search across repo names, GitHub slugs, licenses, tags, and both TR & EN descriptions.
- **Sort by GitHub Stars:** Defaults to highest-starred repos first, with toggles for Featured and A–Z.
- **Bilingual (TR / EN) & Dark/Light Mode:** Instant switching with URL state sync (`?category=ai&type=skill&lang=en`) and local bookmarks.

## Local Development

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check and create production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run dataset integrity & filtering tests (Vitest) |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run check:links` | Check all curated GitHub repositories for 404s, redirects, or archives |
| `npm run sync:repos` | Refresh star counts and auto-fix moved GitHub repository URLs |

## Automatic Maintenance (Link Health & Star Sync)

CraftDeck includes a weekly GitHub Actions workflow (`.github/workflows/sync-repos.yml`) powered by `scripts/sync-github.mjs`:
- **Moved / renamed repositories:** Automatically detects GitHub redirects and opens a Pull Request updating the canonical URL.
- **Star count refresh:** Keeps GitHub star counts accurate automatically.
- **Deleted or archived repositories:** Automatically opens or updates a `link-health` GitHub Issue listing any 404 or archived repos for review.

## Deploying to GitHub Pages

1. Update `src/config/site.ts` with your GitHub username/repository URL.
2. Push this repository to GitHub on the `main` branch.
3. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

## Contributing

Only **100% free & open-source** repositories are accepted. Read [CONTRIBUTING.md](./CONTRIBUTING.md) or open a [Submit Repo issue](.github/ISSUE_TEMPLATE/submit-tool.yml).

## License

[MIT](./LICENSE)
