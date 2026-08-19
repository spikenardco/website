<script lang="ts">
	import "./layout.css";
	import { fly } from "svelte/transition";
	import { onNavigate } from "$app/navigation";
	import { resolve } from "$app/paths";
	import { page } from "$app/state";

	const site_url = "https://spikenard.dev";

	let { children } = $props();
	let menu_open = $state(false);

	function is_active(path: string): boolean {
		return page.url.pathname.startsWith(path);
	}

	onNavigate((navigation) => {
		if (navigation.shallow) return;
		if (!document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link href="{site_url}{page.url.pathname}" rel="canonical">

	<meta content="{site_url}{page.url.pathname}" property="og:url">

	<title>Spikenard</title>
</svelte:head>

<div class="min-h-screen flex flex-col bg-parchment text-umber">
	<a
		class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-60 focus:bg-clay focus:text-parchment focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
		href="#main"
		>Skip to content</a
	>

	<!-- Navigation -->
	<nav
		class="bg-parchment/80 backdrop-blur-sm border-b border-neutral-200 sticky top-0 z-50"
	>
		<div class="max-w-300 mx-auto px-6 h-16 flex items-center justify-between">
			<a
				class="flex items-center gap-2 text-umber font-semibold text-lg tracking-tight"
				href={resolve('/')}
			>
				<img alt="" class="size-8" src="/logo.png">
				Spikenard
			</a>
			<div class="flex items-center gap-8">
				<div class="hidden sm:flex gap-8 text-sm font-medium">
					<a
						aria-current={is_active('/projects') ? 'page' : undefined}
						class="{is_active('/projects') ? 'text-clay' : 'text-neutral-600 hover:text-umber'} transition-colors duration-150"
						href={resolve('/projects')}
						>Projects</a
					>

					<a
						aria-current={is_active('/blog') ? 'page' : undefined}
						class="{is_active('/blog') ? 'text-clay' : 'text-neutral-600 hover:text-umber'} transition-colors duration-150"
						href={resolve('/blog')}
						>Blog</a
					>

					<a
						aria-current={is_active('/open-source') ? 'page' : undefined}
						class="{is_active('/open-source') ? 'text-clay' : 'text-neutral-600 hover:text-umber'} transition-colors duration-150"
						href={resolve('/open-source')}
						>Open Source</a
					>
				</div>
				<a
					aria-label="GitHub"
					class="text-neutral-500 hover:text-umber transition-colors duration-150"
					href="https://github.com/spikenardco"
					rel="noopener noreferrer"
					target="_blank"
				>
					<span class="icon-[lucide--github] size-5"></span>
				</a>
			</div>
		</div>
	</nav>

	<!-- Mobile floating nav button -->
	<div
		class="fixed bottom-6 right-6 z-50 sm:hidden flex flex-col items-end gap-3"
	>
		<!-- Slide-up links -->
		{#if menu_open}
			<button
				aria-label="Close menu"
				class="fixed inset-0 z-[-1]"
				onclick={() => menu_open = false}
				type="button"
			></button>
			<nav aria-label="Mobile navigation" class="flex flex-col gap-1 items-end">
				<a
					aria-current={is_active('/projects') ? 'page' : undefined}
					class="flex items-center gap-2 rounded-full px-4 py-2 bg-parchment border border-neutral-200 shadow-md text-sm font-medium transition-colors duration-150 {is_active('/projects') ? 'text-clay' : 'text-neutral-600 hover:text-umber'}"
					href={resolve('/projects')}
					onclick={() => menu_open = false}
					in:fly={{ y: 16, duration: 250, delay: 100 }}
					out:fly={{ y: 16, duration: 150 }}
				>
					<span class="icon-[lucide--folder] size-4"></span>
					Projects
				</a>
				<a
					aria-current={is_active('/blog') ? 'page' : undefined}
					class="flex items-center gap-2 rounded-full px-4 py-2 bg-parchment border border-neutral-200 shadow-md text-sm font-medium transition-colors duration-150 {is_active('/blog') ? 'text-clay' : 'text-neutral-600 hover:text-umber'}"
					href={resolve('/blog')}
					onclick={() => menu_open = false}
					in:fly={{ y: 16, duration: 250, delay: 50 }}
					out:fly={{ y: 16, duration: 150 }}
				>
					<span class="icon-[lucide--pen-line] size-4"></span>
					Blog
				</a>
				<a
					aria-current={is_active('/open-source') ? 'page' : undefined}
					class="flex items-center gap-2 rounded-full px-4 py-2 bg-parchment border border-neutral-200 shadow-md text-sm font-medium transition-colors duration-150 {is_active('/open-source') ? 'text-clay' : 'text-neutral-600 hover:text-umber'}"
					href={resolve('/open-source')}
					onclick={() => menu_open = false}
					in:fly={{ y: 16, duration: 250 }}
					out:fly={{ y: 16, duration: 150 }}
				>
					<span class="icon-[lucide--code] size-4"></span>
					OSS
				</a>
			</nav>
		{/if}

		<!-- FAB toggle -->
		<button
			aria-label="Toggle navigation"
			class="size-12 rounded-full bg-clay-dark border border-neutral-200 shadow-lg flex items-center justify-center text-parchment hover:text-sand transition-all duration-200 {menu_open ? 'rotate-45' : 'rotate-0'}"
			onclick={() => menu_open = !menu_open}
			type="button"
		>
			<span class="icon-[lucide--plus] size-5"></span>
		</button>
	</div>

	<!-- Main content -->
	<main class="flex-1" id="main">
		{@render children()}
	</main>

	<!-- Footer -->
	<footer class="border-t border-neutral-200 bg-neutral-50">
		<div class="max-w-300 mx-auto px-6 py-12">
			<div class="flex flex-col sm:flex-row justify-between items-start gap-8">
				<div>
					<p
						class="flex items-center gap-2 text-umber font-semibold tracking-tight"
					>
						<img alt="" class="size-6" src="/logo.png">
						Spikenard
					</p>
					<p class="text-neutral-500 text-sm mt-1">Built with intention.</p>
				</div>
				<div class="flex flex-wrap gap-x-8 gap-y-2 text-sm text-neutral-500">
					<a
						class="hover:text-umber transition-colors duration-150"
						href={resolve('/projects')}
						>Projects</a
					>

					<a
						class="hover:text-umber transition-colors duration-150"
						href={resolve('/blog')}
						>Blog</a
					>

					<a
						class="hover:text-umber transition-colors duration-150"
						href={resolve('/open-source')}
						>Open Source</a
					>

					<a
						class="hover:text-umber transition-colors duration-150"
						href={resolve('/guides')}
						>Guides</a
					>

					<a
						class="hover:text-umber transition-colors duration-150"
						href={resolve('/careers')}
						>Careers</a
					>

					<a
						class="hover:text-umber transition-colors duration-150"
						href="https://github.com/spikenardco"
						rel="noopener noreferrer"
						target="_blank"
						>GitHub</a
					>
				</div>
			</div>
			<div
				class="mt-8 pt-8 border-t border-neutral-200 text-sm text-neutral-400"
			>
				<p>© {new Date().getFullYear()} Spikenard. Crafted, not assembled.</p>
			</div>
		</div>
	</footer>
</div>

<style>
	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}

	@keyframes fade-out {
		to {
			opacity: 0;
		}
	}

	@keyframes slide-from-right {
		from {
			transform: translateX(30px);
		}
	}

	@keyframes slide-to-left {
		to {
			transform: translateX(-30px);
		}
	}

	:root::view-transition-old(root) {
		animation:
			90ms cubic-bezier(0.4, 0, 1, 1) both fade-out,
			300ms cubic-bezier(0.4, 0, 0.2, 1) both slide-to-left;
	}

	:root::view-transition-new(root) {
		animation:
			210ms cubic-bezier(0, 0, 0.2, 1) 90ms both fade-in,
			300ms cubic-bezier(0.4, 0, 0.2, 1) both slide-from-right;
	}
</style>
