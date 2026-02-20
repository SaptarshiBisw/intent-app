// src/filterEngine.js

function toSet(maybeSetOrArray) {
  if (!maybeSetOrArray) return new Set();
  if (maybeSetOrArray instanceof Set) return new Set(maybeSetOrArray);
  if (Array.isArray(maybeSetOrArray)) return new Set(maybeSetOrArray.filter(Boolean));
  return new Set();
}

export function normalizeFilters(filters) {
  const f = filters || {};
  return {
    cuisines: toSet(f.cuisines),
    vibes: toSet(f.vibes),
    occasions: toSet(f.occasions),
    budgets: toSet(f.budgets),
  };
}

function isActive(set) {
  return set && set.size > 0;
}

function matchesSelected(value, selectedSet) {
  if (!isActive(selectedSet)) return true; // category not filtering
  if (value == null) return false;

  if (Array.isArray(value)) {
    for (const v of value) {
      if (selectedSet.has(v)) return true; // OR within category
    }
    return false;
  }

  return selectedSet.has(value); // scalar match
}

export function filterRestaurants(restaurants, filters) {
  const list = Array.isArray(restaurants) ? restaurants : [];
  const f = normalizeFilters(filters);

  const anyActive =
    isActive(f.cuisines) || isActive(f.vibes) || isActive(f.occasions) || isActive(f.budgets);

  if (!anyActive) return list.slice();

  return list.filter((r) => {
    if (!r) return false;

    // AND across categories
    if (!matchesSelected(r.cuisine, f.cuisines)) return false;
    if (!matchesSelected(r.vibe, f.vibes)) return false;
    if (!matchesSelected(r.occasion, f.occasions)) return false;
    if (!matchesSelected(r.budget, f.budgets)) return false;

    return true;
  });
}