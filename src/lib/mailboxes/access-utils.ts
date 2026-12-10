import type { AppDatabase } from "@/db";

// Local shared mailbox availability is independent of commercial activation.
// Ownership and explicit mailbox grants remain enforced by access.ts.
export async function isTeamMailboxSharingEnabled(_db: AppDatabase): Promise<boolean> {
 return true;
}
