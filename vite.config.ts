import { mdsvex, escapeSvelte } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { createHighlighter } from 'shiki';
import { defineConfig } from 'vite';

const highlighter = await createHighlighter({
	themes: ['catppuccin-mocha'],
	langs: [
		'bash',
		'c',
		'css',
		'dart',
		'go',
		'html',
		'javascript',
		'python',
		'svelte',
		'typescript',
		'zig'
	]
});

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({ strict: false }),
			preprocess: [
				mdsvex({
					extensions: ['.md'],
					highlight: {
						highlighter: async (code, lang = 'text') => {
							const html = escapeSvelte(
								highlighter.codeToHtml(code, { lang: lang ?? 'text', theme: 'catppuccin-mocha' })
							);
							return `{@html \`${html}\` }`;
						}
					}
				})
			],
			extensions: ['.svelte', '.md']
		})
	]
});
