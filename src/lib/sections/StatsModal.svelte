<script>
	import ShareButton from "#lib/elements/ShareButton.svelte";
	import game from "#lib/utils/state.js";
</script>

<div class="pt-2">
	{#if $game}
		<p class="mb-3 text-center text-xl">
			{$game.emote}
			{$game.name}
		</p>
		{@const SvelteComponent = $game.statsComponent}
		<SvelteComponent />
	{:else}
		<p>ℹ️ Choose a game to see relevant stats</p>
	{/if}
	<div class="mt-4 text-center">
		<ShareButton />
	</div>
</div>
