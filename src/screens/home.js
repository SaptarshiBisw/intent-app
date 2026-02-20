import { fetchRestaurants } from "../supabase.js";
import { renderList, showLoader, hideLoader, showEmpty, hideEmpty } from "../ui.js";
import { state, setRestaurants } from "../state.js";
import { filterRestaurants } from "../filterEngine.js";
import { setEditingId } from "../state.js";
import { navigate } from "../app.js";
import { deleteRestaurant } from "../supabase.js";



export async function initHome() {

  document.getElementById("fab")?.classList.remove("hidden");
  showLoader();
  



const list = document.getElementById("list");
if (!list) return;

// bind once per page load (prevents 6-7 confirms)
if (!list.dataset.intentBound) {
  list.addEventListener("intent:edit", (e) => {
    const id = e.detail?.id;
    if (!id) return;
    setEditingId(id);
    navigate("edit");
  });

  list.addEventListener("intent:delete", async (e) => {
    const id = e.detail?.id;
    if (!id) return;

    const ok = window.confirm("Delete this restaurant?");
    if (!ok) return;

    await handleDelete(id);
  });

  list.dataset.intentBound = "1";
}
  



try {
  if (state.restaurants.length === 0) {
    const data = await fetchRestaurants();
    setRestaurants(Array.isArray(data) ? data : []);
  }
  renderHomeFromState();
} catch (err) {
  console.error("Home init failed:", err);
  setRestaurants([]);
  renderHomeFromState();
} finally {
  hideLoader();
}
}

export function renderHomeFromState() {
  const filtered = filterRestaurants(state.restaurants, state.filters);
  renderList(filtered);   // renderList already shows/hides empty
  
}



async function handleDelete(id) {
  const { error } = await deleteRestaurant(id);
  if (error) {
  console.error("[Delete] Failed:", error);
  alert("Could not delete restaurant. Please try again.");
  return;
  }

  state.restaurants = (state.restaurants || []).filter(r => r.id !== id);

  
  renderHomeFromState();
}



