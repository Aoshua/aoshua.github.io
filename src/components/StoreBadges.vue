<script setup lang="ts">
	// Territor.io's store buttons. The Play badge is a disabled "Coming soon" pill until a
	// `playHref` is passed, which happens once the app is live on Google Play production.
	withDefaults(defineProps<{ appStoreHref?: string; playHref?: string }>(), {
		appStoreHref: "https://apps.apple.com/us/app/territor-io/id6785139321",
		playHref: undefined,
	})
</script>

<template>
	<div class="flex flex-wrap gap-3">
		<a
			:href="appStoreHref"
			target="_blank"
			rel="noopener"
			class="inline-flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-white transition hover:bg-neutral-700"
		>
			<svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path
					d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
				/>
			</svg>
			<span class="text-left leading-tight"
				><span class="block text-[0.65rem] text-neutral-300">Download on the</span><span class="block text-sm font-semibold">App Store</span></span
			>
		</a>
		<a
			v-if="playHref"
			:href="playHref"
			target="_blank"
			rel="noopener"
			class="inline-flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-white transition hover:bg-neutral-700"
		>
			<svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path
					d="M3.61 1.81a1.5 1.5 0 0 0-.61 1.2v17.98c0 .5.24.94.61 1.2l9.79-10.19L3.61 1.81zm11.2 8.72L5.6 1.02l11.53 6.63-2.32 2.88zm3.85-1.6 2.62 1.5c.96.56.96 1.58 0 2.14l-2.62 1.5-2.6-2.57 2.6-2.57zm-3.85 5.54 2.32 2.88L5.6 22.98l9.21-8.51z"
				/>
			</svg>
			<span class="text-left leading-tight"
				><span class="block text-[0.65rem] text-neutral-300">Get it on</span><span class="block text-sm font-semibold">Google Play</span></span
			>
		</a>
		<span
			v-else
			role="link"
			aria-disabled="true"
			title="Coming soon to Google Play"
			class="inline-flex cursor-not-allowed select-none items-center gap-2.5 rounded-xl bg-neutral-200 px-4 py-2.5 text-neutral-500"
		>
			<svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path
					d="M3.61 1.81a1.5 1.5 0 0 0-.61 1.2v17.98c0 .5.24.94.61 1.2l9.79-10.19L3.61 1.81zm11.2 8.72L5.6 1.02l11.53 6.63-2.32 2.88zm3.85-1.6 2.62 1.5c.96.56.96 1.58 0 2.14l-2.62 1.5-2.6-2.57 2.6-2.57zm-3.85 5.54 2.32 2.88L5.6 22.98l9.21-8.51z"
				/>
			</svg>
			<span class="text-left leading-tight"
				><span class="block text-[0.65rem] text-neutral-400">Coming soon</span><span class="block text-sm font-semibold">Google Play</span></span
			>
		</span>
	</div>
</template>
