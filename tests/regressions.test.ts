import { dialTarget } from '../lib/contact';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  claimPendingSurvey, ensureProfile, PENDING_ONBOARDING_KEY, PENDING_OWNER_KEY, PENDING_SURVEY_KEY,
} from '../lib/account-sync';
import { parseDollars, addDollars } from '../lib/budget-math';
import { caseyHistory, isCrisisMessage } from '../lib/casey-contract';
import { isCurrentOrUpcoming } from '../lib/event-time';

test('recreate an absent profile once before syncing answers', async () => {
  const profile = { display_name: 'First', onboarding_complete: false, is_staff: false };
  let inserts = 0;
  const read = async () => ({ data: inserts ? profile : null, error: null });
  const insert = async () => { inserts++; return { error: null }; };
  assert.deepEqual(await ensureProfile(read, insert), profile);
  assert.deepEqual(await ensureProfile(read, insert), profile);
  assert.equal(inserts, 1);
});

test('a failed profile lookup must not trigger a write', async () => {
  let wrote = false;
  await assert.rejects(ensureProfile(async () => ({ data: null, error: new Error('offline') }),
    async () => { wrote = true; return { error: null }; }), /offline/);
  assert.equal(wrote, false);
});

test('a failed repair must preserve pending data for a later sign-in', async () => {
  await assert.rejects(ensureProfile(async () => ({ data: null, error: null }),
    async () => ({ error: new Error('offline') })), /offline/);
});

for (const owner of ['first', 'guest', 'second', null]) {
  test('claim pending survey from ' + owner + ' for second signup', async () => {
    const values = new Map([[PENDING_SURVEY_KEY, 'answers'], [PENDING_ONBOARDING_KEY, 'true']]);
    if (owner) values.set(PENDING_OWNER_KEY, owner);
    const store = {
      async getItem(key: string) { return values.get(key) ?? null; },
      async multiRemove(keys: string[]) { keys.forEach((key) => values.delete(key)); },
      async setItem(key: string, value: string) { values.set(key, value); },
    };
    await claimPendingSurvey(store, 'second');
    assert.equal(values.get(PENDING_OWNER_KEY), 'second');
    const keep = owner === 'second' || owner === 'guest';
    assert.equal(values.has(PENDING_SURVEY_KEY), keep);
    assert.equal(values.has(PENDING_ONBOARDING_KEY), keep);
  });
}

test('Casey keeps local safety prompts and synthetic responses out of future requests', () => {
  assert.equal(isCrisisMessage('I don’t want to live'), true);
  assert.deepEqual(caseyHistory([
    { role: 'user', text: 'I don’t want to live' },
    { role: 'bot', text: 'Local support information', synthetic: true },
    { role: 'user', text: 'Housing' }, { role: 'bot', text: 'What area?' },
  ]), [{ role: 'user', content: 'Housing' }, { role: 'assistant', content: 'What area?' }]);
});

test('Casey only sends the most recent eight non-synthetic turns', () => {
  const turns = caseyHistory(Array.from({ length: 20 }, (_, i) => ({ role: 'user', text: String(i) })));
  assert.equal(turns.length, 8);
  assert.equal(turns[0].content, '12');
});

test('budget accepts decimal keyboards and grouped dollars', () => {
  for (const [input, value] of [['12,50', 12.5], ['.25', 0.25], ['1,200', 1200], ['$1,200.23', 1200.23]] as const) {
    assert.equal(parseDollars(input), value);
  }
});

test('budget never truncates malformed input', () => {
  for (const input of ['0', '', '12abc', '5.1.2', '12.567', '1234,567', '1e3', '-5', 'Infinity', '99999999999999999']) {
    assert.equal(parseDollars(input), null);
  }
});

test('adding cents cannot trigger a false over-budget warning', () => {
  assert.equal(addDollars(0.1, 0.2), 0.3);
});

test('event display handles offsets and the end of an ongoing event', () => {
  const now = Date.parse('2026-12-22T14:00:00Z');
  const event = { event_date: '2026-12-22T08:00:00-05:00', end_date: '2026-12-22T10:00:00-05:00' };
  assert.equal(isCurrentOrUpcoming(event, now), true);
  assert.equal(isCurrentOrUpcoming(event, now + 3600000), false);
  assert.equal(isCurrentOrUpcoming({ ...event, end_date: null }, now), false);
  assert.equal(isCurrentOrUpcoming({ event_date: '2026-12-22T09:30:00-05:00', end_date: null }, now), true);
});

test('calling a directory number does not append its extension', () => {
  assert.deepEqual(dialTarget('(215) 555-0100 ext. 2147'), { number: '2155550100', extension: '2147' });
  assert.deepEqual(dialTarget('+1 215 555 0100'), { number: '+12155550100', extension: null });
  assert.deepEqual(dialTarget('211'), { number: '211', extension: null });
  assert.equal(dialTarget('215-555-0100 / 215-555-0101'), null);
  assert.equal(dialTarget('Call for details'), null);
});
