import type { MetadataRoute } from "next";

import { getHomeBranding } from "./home-server-utils";

export const dynamic = "force-dynamic";
export default async function manifest(): Promise<MetadataRoute.Manifest> {
	const branding = await getHomeBranding();
	return {
		name: branding.appName,
		short_name: branding.appName,
		description: "Email, anywhere.",
		id: "/",
		scope: "/",
		start_url: "/inbox",
		display: "standalone",
		background_color: "#ffffff",
		theme_color: "#f6f8fc",
		icons: [
			{ src: "/api/branding/icon", sizes: "any", purpose: "any" },
		],
	};
}
