# Writing Blog Posts in Markdown

Create any `.md` file inside `src/lib/content/blog/` (for example, `my-post-slug.md`). The filename becomes the URL route (`/blog/my-post-slug`), and Vite compiles it automatically during `pnpm dev` and `pnpm build`.

## Frontmatter Template

```markdown
---
title: 'Your Post Title'
date: '2026-12-07'
summary: 'A concise two-line description shown on /blog and the homepage.'
tags: ['Distributed Systems', 'Backend']
cover: '/images/illustrations/blog-oelp.svg'
published: true
---

Write standard GitHub-flavored Markdown here, including `inline code`, fenced code blocks, tables, lists, and blockquotes.
```
