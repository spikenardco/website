<script lang="ts">
	import { resolve } from "$app/paths";
	import { page } from "$app/state";
	import ErrorPage from "#lib/components/ErrorPage.svelte";
</script>

<svelte:head>
	<title>{page.status} | Spikenard</title>
</svelte:head>

<ErrorPage
	back_href={resolve('/careers')}
	back_icon="icon-[lucide--briefcase]"
	back_label="All roles"
	heading="Role not found."
	icon="icon-[lucide--file-x]"
	message="This job posting doesn't exist or may have been filled."
/>
