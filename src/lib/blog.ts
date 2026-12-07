import { marked } from 'marked';
import type { BlogPost } from './types.ts';

marked.setOptions({
	gfm: true,
	breaks: false
});

const rawModules = import.meta.glob('./content/blog/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

interface ParsedFrontmatter {
	meta: Record<string, unknown>;
	body: string;
}

function parseFrontmatter(raw: string): ParsedFrontmatter {
	const normalized = raw.replace(/\r\n/g, '\n');
	if (!normalized.startsWith('---\n')) {
		return { meta: {}, body: normalized };
	}

	const endIdx = normalized.indexOf('\n---\n', 4);
	if (endIdx === -1) {
		return { meta: {}, body: normalized };
	}

	const yamlBlock = normalized.slice(4, endIdx);
	const body = normalized.slice(endIdx + 5).trim();
	const meta: Record<string, unknown> = {};
	let currentArrayKey: string | null = null;

	for (const line of yamlBlock.split('\n')) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith('#')) continue;

		if (trimmed.startsWith('- ') && currentArrayKey) {
			const val = trimmed
				.slice(2)
				.trim()
				.replace(/^["']|["']$/g, '');
			const existing = Array.isArray(meta[currentArrayKey])
				? (meta[currentArrayKey] as string[])
				: [];
			existing.push(val);
			meta[currentArrayKey] = existing;
			continue;
		}

		currentArrayKey = null;
		const colonIdx = trimmed.indexOf(':');
		if (colonIdx === -1) continue;

		const key = trimmed.slice(0, colonIdx).trim();
		const rawVal = trimmed.slice(colonIdx + 1).trim();

		if (!rawVal) {
			meta[key] = [];
			currentArrayKey = key;
			continue;
		}

		if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
			meta[key] = rawVal
				.slice(1, -1)
				.split(',')
				.map((item) => item.trim().replace(/^["']|["']$/g, ''))
				.filter(Boolean);
			continue;
		}

		if (rawVal === 'true') {
			meta[key] = true;
		} else if (rawVal === 'false') {
			meta[key] = false;
		} else {
			meta[key] = rawVal.replace(/^["']|["']$/g, '');
		}
	}

	return { meta, body };
}

function estimateReadingMinutes(markdownBody: string): number {
	const words = markdownBody
		.replace(/```[\s\S]*?```/g, ' ')
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 200));
}

export const allBlogPosts: BlogPost[] = Object.entries(rawModules)
	.map(([filePath, raw]) => {
		const slug = filePath.split('/').pop()?.replace(/\.md$/, '') ?? 'post';
		const { meta, body } = parseFrontmatter(raw);
		const html = marked.parse(body, { async: false }) as string;

		return {
			slug,
			title: typeof meta.title === 'string' && meta.title ? meta.title : slug,
			date: typeof meta.date === 'string' ? meta.date : '2026-01-01',
			summary: typeof meta.summary === 'string' ? meta.summary : '',
			tags: Array.isArray(meta.tags) ? (meta.tags as string[]) : [],
			cover: typeof meta.cover === 'string' && meta.cover ? meta.cover : undefined,
			published: meta.published !== false,
			readingMinutes: estimateReadingMinutes(body),
			html
		};
	})
	.filter((post) => post.published)
	.sort((a, b) => b.date.localeCompare(a.date));

export function getBlogPost(slug: string): BlogPost | undefined {
	return allBlogPosts.find((p) => p.slug === slug);
}
