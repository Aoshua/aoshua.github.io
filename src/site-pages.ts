// Page metadata shared by the router (sets title/description on navigation) and by
// vite.config.ts (emits a static HTML file per route so GitHub Pages serves deep links).
// Keep this module free of imports — vite.config.ts loads it in Node.

export interface SitePage {
	path: string
	title: string
	description: string
	/** Keep the page out of search results: it only means something with a link's query string. */
	noindex?: boolean
}

export const sitePages: SitePage[] = [
	{
		path: "/",
		title: "Forsyte Studios",
		description: "Forsyte Studios — playful games and apps for the real world. Home of Territor.io.",
	},
	{
		path: "/privacy",
		title: "Privacy Policy — Territor.io | Forsyte Studios",
		description: "Privacy Policy for the Territor.io app by Forsyte Studios — what we collect, why, and the choices you have.",
	},
	{
		path: "/terms",
		title: "Terms of Service — Territor.io | Forsyte Studios",
		description: "Terms of Service and End User License Agreement for the Territor.io app by Forsyte Studios.",
	},
	{
		path: "/account-deletion",
		title: "Account and Data Deletion — Territor.io | Forsyte Studios",
		description: "How to delete your Territor.io account and the data associated with it, and what happens when you do.",
	},
	{
		// The app shares group invites as /join/?code=K7M2QX (Runio repo: app/lib/core/links/app_links.dart).
		path: "/join",
		title: "Join a group on Territor.io | Forsyte Studios",
		description: "You're invited to a Territor.io group. Get the free app and enter your invite code.",
		noindex: true,
	},
]
