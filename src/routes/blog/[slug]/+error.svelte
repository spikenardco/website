<script lang="ts">
	import { resolve } from "$app/paths";
	import { page } from "$app/state";
	import ErrorPage from "#lib/components/ErrorPage.svelte";
</script>

<svelte:head>
	<title>{page.status} | Spikenard</title>
</svelte:head>

<ErrorPage
	back_href={resolve('/blog')}
	back_icon="icon-[lucide--pen-line]"
	back_label="All posts"
	heading="Post not found."
	icon="icon-[lucide--file-x]"
	message="This blog post doesn't exist or may have been removed."
/>
