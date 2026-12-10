"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Branding } from "@/lib/branding/types";
import type { BrandingContextValue } from "./branding-provider-types";
import { DEFAULT_BRANDING, fetchBranding } from "./branding-provider-utils";

const BrandingContext = createContext<BrandingContextValue | null>(null);

export function BrandingProvider({ children, initialBranding }: { children: React.ReactNode; initialBranding?: Branding }) {
	const [branding, setBranding] = useState(initialBranding ?? DEFAULT_BRANDING);
	const [iconVersion, setIconVersion] = useState(0);

	function applyBranding(nextBranding: Branding) {
		setBranding(nextBranding);
		const version = Date.now();
		setIconVersion(version);
		for (const link of document.querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="apple-touch-icon"]')) {
			link.href = `/api/branding/icon?v=${version}`;
		}
		if (document.title === "Mailflare" || document.title === branding.appName) {
			document.title = nextBranding.appName;
		}
	}

	async function refreshBranding() {
		applyBranding(await fetchBranding());
	}

	useEffect(() => {
		// The server layout already supplied the branding; refetching it on mount is
		// a second round trip that competes with the rest of the boot.
		if (!initialBranding) void fetchBranding().then(applyBranding);
	}, [initialBranding]);

	return (
		<BrandingContext.Provider value={{
			...branding,
			iconUrl: `/api/branding/icon?v=${iconVersion}`,
			refreshBranding,
		}}>
			{children}
		</BrandingContext.Provider>
	);
}

export function useBranding() {
	return useContext(BrandingContext) ?? {
		...DEFAULT_BRANDING,
		iconUrl: "/api/branding/icon",
		refreshBranding: async () => undefined,
	};
}
