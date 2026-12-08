<script setup lang="ts">
	import { computed, onBeforeUnmount, ref } from "vue"
	import { useRoute } from "vue-router"
	import StoreBadges from "@/components/StoreBadges.vue"

	// The landing page for a Territor.io group invite: /join/?code=K7M2QX&ct=<campaign>.
	// The app shares the link (Runio repo: app/lib/core/links/app_links.dart); flyers and posts
	// add their own `ct` so App Analytics can tell the channels apart.

	// Flip to true once the app is live on Google Play production.
	const PLAY_LIVE = false

	const APP_STORE_ID = "6785139321"
	const PROVIDER_TOKEN = "127368126"
	const DEFAULT_CAMPAIGN = "Invite Code"
	const ANDROID_PACKAGE = "com.runio.runio"

	// The server's invite-code alphabet: uppercase, with no 0/O or 1/I/L look-alikes.
	const CODE_PATTERN = /^[A-HJ-NP-Z2-9]{4,12}$/

	const route = useRoute()

	function firstQuery(name: string): string {
		const value = route.query[name]
		const first = Array.isArray(value) ? value[0] : value
		return typeof first === "string" ? first.trim() : ""
	}

	const code = computed(() => {
		const candidate = firstQuery("code").toUpperCase()
		return CODE_PATTERN.test(candidate) ? candidate : ""
	})

	const campaign = computed(() => (firstQuery("ct") || DEFAULT_CAMPAIGN).slice(0, 40))

	const appStoreHref = computed(
		() => `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?pt=${PROVIDER_TOKEN}&ct=${encodeURIComponent(campaign.value)}&mt=8`,
	)

	const playHref = computed(() =>
		PLAY_LIVE
			? `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}&referrer=${encodeURIComponent(`utm_source=${campaign.value}&utm_medium=invite`)}`
			: undefined,
	)

	const isIOS =
		typeof navigator !== "undefined" &&
		(/iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1))

	const showPlaySoon = !PLAY_LIVE && !isIOS

	const codeEl = ref<HTMLElement | null>(null)
	const copied = ref(false)
	let copiedTimer: number | undefined

	function markCopied() {
		copied.value = true
		window.clearTimeout(copiedTimer)
		copiedTimer = window.setTimeout(() => (copied.value = false), 2000)
	}

	function selectCode() {
		const el = codeEl.value
		const selection = window.getSelection()
		if (!el || !selection) return
		const range = document.createRange()
		range.selectNodeContents(el)
		selection.removeAllRanges()
		selection.addRange(range)
	}

	async function copyCode() {
		try {
			await navigator.clipboard.writeText(code.value)
			markCopied()
		} catch {
			// No clipboard access (an in-app browser, or an insecure context): select the code so
			// the visitor can copy it themselves.
			selectCode()
		}
	}

	onBeforeUnmount(() => window.clearTimeout(copiedTimer))
</script>

<template>
	<div class="relative min-h-screen overflow-x-clip bg-neutral-50 text-neutral-900">
		<!-- Soft decorative brand-green blobs -->
		<div class="pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-brand-300/20 blur-3xl" aria-hidden="true"></div>
		<div class="pointer-events-none absolute -bottom-48 -left-48 h-[36rem] w-[36rem] rounded-full bg-brand-600/10 blur-3xl" aria-hidden="true"></div>

		<div class="relative mx-auto max-w-xl px-4 sm:px-6">
			<header class="flex items-center justify-between gap-4 py-4 sm:py-8">
				<RouterLink to="/" class="group inline-flex items-center gap-3">
					<img src="/img/logo.png" alt="" class="h-10 w-10" aria-hidden="true" />
					<span class="font-display text-xl tracking-wide transition group-hover:text-brand-600">Forsyte Studios</span>
				</RouterLink>
			</header>

			<main class="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-8">
				<p class="font-display text-sm font-bold uppercase tracking-widest text-brand-600">Territor.io</p>
				<h1 class="font-display mt-1 text-3xl sm:text-4xl">
					{{ code ? "You're invited to a Territor.io group" : "Get Territor.io" }}
				</h1>
				<p class="mt-3 text-neutral-600">
					Territor.io is a free running game. Close a loop on your run or walk and the ground inside is yours. Then defend it from the rest of your group.
				</p>

				<section v-if="code" class="mt-6 rounded-2xl bg-neutral-50 p-5 text-center ring-1 ring-black/5" aria-labelledby="code-label">
					<p id="code-label" class="font-display text-xs font-bold uppercase tracking-widest text-neutral-500">Your invite code</p>
					<p ref="codeEl" class="mt-2 font-mono text-4xl font-bold tracking-[0.2em] text-neutral-900 sm:text-5xl">{{ code }}</p>
					<button
						type="button"
						class="mt-4 inline-flex items-center justify-center rounded-xl px-5 py-2.5 font-medium text-brand-600 ring-1 ring-brand-600 transition hover:bg-brand-600/10"
						@click="copyCode"
					>
						{{ copied ? "Copied" : "Copy code" }}
					</button>
				</section>

				<h2 class="font-display mt-8 text-lg">How to join</h2>
				<ol class="mt-2 list-decimal space-y-1.5 pl-5 text-neutral-700">
					<li>Get the app.</li>
					<li>Sign in and pick a username.</li>
					<li v-if="code">Enter the code when the app asks. Or open Groups, tap Join code, and type it in.</li>
					<li v-else>Ask a friend or your club for their group's invite code, then open Groups and tap Join code.</li>
				</ol>

				<StoreBadges class="mt-6" :app-store-href="appStoreHref" :play-href="playHref" />
				<p v-if="showPlaySoon" class="mt-3 text-sm text-neutral-500">Android is coming soon to Google Play. Save your code for when it's out.</p>

				<p v-if="code" class="mt-6 text-sm text-neutral-500">Code not working? Ask whoever invited you for a fresh one.</p>
			</main>

			<footer class="mt-8 border-t border-neutral-200 py-6 text-center text-sm text-neutral-400 sm:mt-10 sm:py-8">
				<RouterLink to="/privacy" class="transition hover:text-brand-600">Privacy Policy</RouterLink>
				<span class="mx-2" aria-hidden="true">·</span>
				&copy; 2026 Forsyte Studios
			</footer>
		</div>
	</div>
</template>
