type Profile = { display_name: string | null; onboarding_complete: boolean; is_staff: boolean };
type ProfileRead = { data: Profile | null; error: unknown };

// A confirmed Auth identity can predate the profile trigger. Only repair a
// successful empty lookup. Never overwrite an existing or concurrently created row.
export async function ensureProfile(
  read: () => PromiseLike<ProfileRead>,
  insertMissing: () => PromiseLike<{ error: unknown }>,
): Promise<Profile> {
  const first = await read();
  if (first.error) throw first.error;
  if (first.data) return first.data;
  const result = await insertMissing();
  if (result.error) throw result.error;
  const retry = await read();
  if (retry.error) throw retry.error;
  if (!retry.data) throw new Error('Profile unavailable. Please try again.');
  return retry.data;
}

export const PENDING_SURVEY_KEY = '@freepass_pending_survey';
export const PENDING_ONBOARDING_KEY = '@freepass_pending_onboarding_complete';
export const PENDING_OWNER_KEY = '@freepass_pending_owner';
export const GUEST_OWNER = 'guest';

type LocalStore = {
  getItem(key: string): Promise<string | null>;
  multiRemove(keys: string[]): Promise<void>;
  setItem(key: string, value: string): Promise<void>;
};

// Clear stale answers before tagging a new signup, including before writing
// the ZIP. An interrupted write must never relabel another account's survey.
export async function claimPendingSurvey(store: LocalStore, userId: string) {
  const previous = await store.getItem(PENDING_OWNER_KEY);
  if (previous !== userId && previous !== GUEST_OWNER) {
    await store.multiRemove([PENDING_SURVEY_KEY, PENDING_ONBOARDING_KEY]);
  }
  await store.setItem(PENDING_OWNER_KEY, userId);
}
