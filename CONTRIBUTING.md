# Contributing to CraftDeck

Thank you for helping keep CraftDeck **100% free, open-source, and high-signal**!

## Inclusion Criteria

- Must be **free and open source** with a public GitHub repository and open license. (Closed-source SaaS and paid-only tools are not accepted.)
- Belongs clearly to one of our 4 categories: `ai`, `web`, `graphic-design`, or `video-editing`.
- Actively maintained and genuinely useful (high-starred repos, standout open-source apps, libraries, asset kits, or Agent Skills / MCP servers).
- Descriptions are concise, factual, and written naturally in **both Turkish (`tr`) and English (`en`)**.

## How to Add a Repository via Pull Request

1. Fork the repository and create a branch (`git checkout -b feat/add-repo-name`).
2. Edit the matching category file under `src/data/tools/`:
   - `src/data/tools/ai.ts`
   - `src/data/tools/web.ts`
   - `src/data/tools/graphic-design.ts`
   - `src/data/tools/video-editing.ts`
3. Add a `ToolItem` entry:

```ts
{
  id: 'repo-slug',
  name: 'Project Name',
  url: 'https://project-homepage.org', // or the GitHub URL
  githubUrl: 'https://github.com/owner/repo',
  stars: 25000,
  license: 'MIT',
  category: 'ai', // 'ai' | 'web' | 'graphic-design' | 'video-editing'
  subcategory: 'skills-mcp', // must match src/data/categories.ts
  kind: 'skill', // 'skill' | 'app' | 'library' | 'workflow' | 'assets'
  description: {
    tr: 'Projenin ne yaptığını anlatan net, kısa Türkçe açıklama.',
    en: 'Clear, concise English description of what the project does.',
  },
  tags: ['mcp', 'skill', 'agents'],
}
```

4. Run verification checks before opening your PR:

```bash
npm run typecheck
npm run test
npm run build
```
