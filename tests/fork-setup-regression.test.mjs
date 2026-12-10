import test from 'node:test';
import assert from 'node:assert/strict';
import { d1UsersTableExists, isMissingUsersTableError } from '../src/lib/auth/setup-utils.ts';
import { isTeamMailboxSharingEnabled } from '../src/lib/mailboxes/access-utils.ts';
test('empty D1 is distinguished from an initialized database', async () => {
 for (const row of [null, {name:'users'}]) {
  const db = {prepare(sql) { assert.match(sql, /sqlite_master.*users/); return {first: async () => row}; }};
  assert.equal(await d1UsersTableExists(db), row !== null);
 }
});
test('database failure is not treated as empty', async () => {
 await assert.rejects(d1UsersTableExists({prepare(){return {first: async()=>{throw new Error('unavailable')}}}}), /unavailable/);
 assert.equal(isMissingUsersTableError(new Error('Failed query')), false);
});
test('wrapped missing table errors are recognized', () => {
 assert.equal(isMissingUsersTableError({message:'Failed query',cause:{message:'D1_ERROR: no such table: users'}}), true);
 assert.equal(isMissingUsersTableError({message:'no such table: users_backup'}), false);
});
test('shared mailbox feature requires no license lookup', async () => {
 assert.equal(await isTeamMailboxSharingEnabled({}), true);
});
