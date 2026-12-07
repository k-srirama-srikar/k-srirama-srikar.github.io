import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';
import { allBlogPosts, getBlogPost } from '#lib/blog.ts';

export const entries: EntryGenerator = () => {
	return allBlogPosts.map((post) => ({ slug: post.slug }));
};

export const load: PageLoad = ({ params }) => {
	const index = allBlogPosts.findIndex((p) => p.slug === params.slug);
	const post = index >= 0 ? allBlogPosts[index] : getBlogPost(params.slug);
	if (!post) {
		error(404, 'Blog post not found');
	}

	const prevPost = index > 0 ? allBlogPosts[index - 1] : null;
	const nextPost = index >= 0 && index < allBlogPosts.length - 1 ? allBlogPosts[index + 1] : null;

	return {
		post,
		prevPost,
		nextPost
	};
};
