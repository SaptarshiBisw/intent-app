export const state = {
  restaurants: [],
  filters: {
    cuisines: new Set(),
    vibes: new Set(),
    occasions: new Set(),
    budgets: new Set(),
  },
  editingId: null,
};

export function setRestaurants(list) {
  state.restaurants = list;
}

export function setFilters(next) {
  state.filters = next;
}

export function hasActiveFilters() {
  const f = state.filters;
  return (
    f.cuisines.size ||
    f.vibes.size ||
    f.occasions.size ||
    f.budgets.size
  );
}

export function getEditingRestaurant() {
  if (!state.editingId) return null;
  return state.restaurants.find(r => r.id === state.editingId) || null;
}

export function setEditingId(id) {
  state.editingId = id;
}