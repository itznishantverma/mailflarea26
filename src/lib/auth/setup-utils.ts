export function isMissingUsersTableError(error: unknown): boolean {
 const visited = new Set<unknown>();
 let current: unknown = error;
 while (current && !visited.has(current)) {
  visited.add(current);
  const message = typeof current === 'string' ? current : typeof current === 'object' && 'message' in current ? String(current.message) : '';
  if (/no such table:\s*(?:main\.)?["`]?users\b|relation "users" does not exist|table '[^']*\.?users' doesn't exist/i.test(message)) return true;
  if (typeof current !== 'object' || !('cause' in current)) break;
  current = current.cause;
 }
 return false;
}

// A successful schema query is required; never treat a database outage as first-run setup.
export async function d1UsersTableExists(db: Pick<D1Database, 'prepare'>): Promise<boolean> {
 const row = await db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'users'").first<{name: string}>();
 return row !== null;
}
