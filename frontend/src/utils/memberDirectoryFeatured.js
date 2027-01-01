export const FEATURED_DIRECTORY_STORAGE_KEY = 'gicosa.member-directory.featured.v1';
export const DAILY_FEATURED_COUNT = 3;

export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6D2B79F5) | 0;
    let result = Math.imul(value ^ (value >>> 15), 1 | value);
    result = (result + Math.imul(result ^ (result >>> 7), 61 | result)) ^ result;
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleIds(ids, seedText) {
  const shuffled = [...ids];
  const random = mulberry32(hashString(seedText));
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function isEligibleDirectoryProfile(member) {
  if (!member) return false;
  if (member.directoryVisibility === 'private') return false;
  if (
    member.directoryVisibility &&
    !['basic', 'extended'].includes(member.directoryVisibility)
  ) return false;
  if (member.suspended === true || member.isSuspended === true) return false;
  const status = String(member.accountStatus || member.status || '').trim().toUpperCase();
  if (['SUSPENDED', 'INACTIVE', 'DISABLED', 'REMOVED'].includes(status)) return false;
  return Boolean(String(member.fullName || '').trim());
}

function readStoredState(storage) {
  if (!storage) return null;
  try {
    const value = JSON.parse(storage.getItem(FEATURED_DIRECTORY_STORAGE_KEY));
    return value && typeof value === 'object' ? value : null;
  } catch {
    return null;
  }
}

function writeStoredState(storage, state) {
  if (!storage) return;
  try {
    storage.setItem(FEATURED_DIRECTORY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The selection remains usable in memory when browser storage is unavailable.
  }
}

export function selectDailyFeaturedProfiles(members, options = {}) {
  const storage = options.storage;
  const dateKey = options.dateKey || getLocalDateKey(options.date);
  const eligible = (Array.isArray(members) ? members : [])
    .filter(isEligibleDirectoryProfile);
  const eligibleById = new Map(eligible.map((member) => [member.id, member]));
  const eligibleIds = [...eligibleById.keys()].sort();
  const count = Math.min(
    DAILY_FEATURED_COUNT,
    eligibleIds.length,
  );

  if (count === 0) {
    return [];
  }

  const stored = readStoredState(storage);

  if (
    stored &&
    stored.dateKey === dateKey &&
    Array.isArray(stored.featuredIds)
  ) {
    const featured = stored.featuredIds
      .filter((id) => eligibleById.has(id))
      .map((id) => eligibleById.get(id))
      .filter((member, index, all) =>
        all.findIndex((candidate) => candidate.id === member.id) === index,
      );
    if (featured.length === count) {
      return featured;
    }
  }

  let cycleOrder = Array.isArray(stored?.cycleOrder)
    ? stored.cycleOrder.filter((id) => eligibleById.has(id))
    : [];
  let cycleId = Number.isInteger(stored?.cycleId) ? stored.cycleId : 1;
  let cursor = Number.isInteger(stored?.cursor) ? stored.cursor : 0;

  const remaining = cycleOrder
    .slice(cursor)
    .filter((id, index, ids) => eligibleById.has(id) && ids.indexOf(id) === index);
  const knownRemainingIds = new Set(remaining);
  const newIds = eligibleIds.filter((id) => !knownRemainingIds.has(id) && !cycleOrder.includes(id));
  cycleOrder = [
    ...remaining,
    ...shuffleIds(newIds, `${dateKey}:new:${cycleId}`),
  ];
  cursor = 0;

  if (cycleOrder.length === 0) {
    cycleId = stored?.dateKey === dateKey && Number.isInteger(stored?.cycleId)
      ? stored.cycleId + 1
      : 1;
    cycleOrder = shuffleIds(eligibleIds, `${dateKey}:cycle:${cycleId}`);
    cursor = 0;
  }

  let selectedIds = [];
  while (selectedIds.length < count) {
    if (cursor >= cycleOrder.length) {
      cycleId += 1;
      cycleOrder = shuffleIds(eligibleIds, `${dateKey}:cycle:${cycleId}`);
      cursor = 0;
    }
    const id = cycleOrder[cursor];
    cursor += 1;
    if (eligibleById.has(id) && !selectedIds.includes(id)) {
      selectedIds.push(id);
    }
  }

  const state = {
    dateKey,
    cycleId,
    cycleOrder,
    cursor,
    featuredIds: selectedIds,
  };
  writeStoredState(storage, state);
  return selectedIds.map((id) => eligibleById.get(id)).filter(Boolean);
}
