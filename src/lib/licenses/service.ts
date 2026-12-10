// Modified independent AGPL fork: features are available without commercial activation.
import type { LicenseEntitlements } from "./types";

export async function getLicenseEntitlements(_env: CloudflareEnv): Promise<LicenseEntitlements> {
 return { canCustomizeBranding: true, canManageAccounts: true, canShareMailboxes: true, accountSeatLimit: null, canForwardEmail: true };
}
