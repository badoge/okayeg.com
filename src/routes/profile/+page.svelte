<script>
	import { goto } from "$app/navigation";
	import { page } from "$app/state";

	import IcBaselinePersonSearch from "~icons/ic/baseline-person-search";

	let username = "";

	/**
	 * @param {SubmitEvent & { currentTarget: EventTarget & HTMLFormElement; }} event
	 */
	function lookup(event) {
		event.preventDefault();
		goto(`/profile/${username?.toLowerCase().replace(/\s/g, "")}`);
	}
</script>

<svelte:head>
	<title>Profile | OkayegBOT</title>
	<meta name="description" content="View your OkayegBOT profile which contains your stats and NFEs and channel settings" />
	<meta property="og:title" content="Profile | OkayegBOT" />
	<meta property="og:url" content="https://okayeg.com/profile" />
	<meta property="og:description" content="View your OkayegBOT profile which contains your stats and NFEs and channel settings" />
</svelte:head>

<div class="mt-5 flex justify-center">
	<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
		<legend class="fieldset-legend">OkayegBOT user profile</legend>
		<form class="join" onsubmit={(event) => lookup(event)}>
			<input type="text" class="validator input join-item" placeholder="Username" bind:value={username} required />
			<button class="btn join-item btn-primary" type="submit" disabled={`/profile/${username}` === page.url.pathname}><IcBaselinePersonSearch />Lookup</button>
		</form>
		<p class="label">View any user's OkayegBOT profile. Includes channel settings, user stats and NFEs</p>
	</fieldset>
</div>
