<script>
	import ShareButton from "#lib/elements/ShareButton.svelte";
	import currentGame from "#lib/utils/state.js";

	const SvelteComponent = $derived($currentGame.gameOverComponent);
</script>

<div class="pt-4">
	<SvelteComponent />
	<div class="mt-4 text-center">
		<ShareButton />
	</div>
</div>
