export interface Guide {
	slug: string;
	title: string;
	description: string;
}

const modules = import.meta.glob<{
	metadata: { title: string; description: string };
}>("/src/guides/*.md", { eager: true });

export const guides: Guide[] = Object.entries(modules)
	.map(([path, mod]) => ({
		slug: path.slice(path.lastIndexOf("/") + 1, -3),
		title: mod.metadata.title,
		description: mod.metadata.description,
	}))
	.sort((a, b) => a.title.localeCompare(b.title));
