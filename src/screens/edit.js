import { setTopbar, navigate } from "../app.js";
import { getEditingRestaurant } from "../state.js";
import { supabase } from "../supabase.js";
import { state } from "../state.js";

export function initEdit() {
  const main = document.getElementById("main");
  if (!main) return;

  // hide FAB on edit screen
  document.getElementById("fab")?.classList.add("hidden");

  // set topbar content
  setTopbar({
    title: "Edit Restaurant",
    subtitle: "Update details if something has changed.",
    showClose: true,
    onClose: () => navigate("home"),
  });

  const restaurant = getEditingRestaurant();
    console.log("Editing restaurant:", restaurant);
  if (!restaurant) {
  navigate("home");
  return;
}

  // render basic container (form comes next step)
  main.innerHTML = `
  <section class="screen screen--form">
    <div class="screen__content">

      <label class="field">
        <span class="field__label">Restaurant Name</span>
        <input
          id="editName"
          class="input"
          type="text"
          maxlength="60"
          value="${escapeHtml(restaurant.name || "")}"
        />
      </label>

        <section class="filtersGroup" data-group="cuisines"">
  <h2 class="filtersGroup__title">Cuisine</h2>

  <div class="filtersChips" id="editCuisineChips">
    <button class="chip chip--filter" type="button" data-value="Asian">Asian</button>
    <button class="chip chip--filter" type="button" data-value="Bakery">Bakery</button>
    <button class="chip chip--filter" type="button" data-value="Bengali">Bengali</button>
    <button class="chip chip--filter" type="button" data-value="Cafe">Cafe</button>
    <button class="chip chip--filter" type="button" data-value="Chinese">Chinese</button>
    <button class="chip chip--filter" type="button" data-value="Continental">Continental</button>
    <button class="chip chip--filter" type="button" data-value="Italian">Italian</button>
    <button class="chip chip--filter" type="button" data-value="Japanese">Japanese</button>
    <button class="chip chip--filter" type="button" data-value="Middle East">Middle East</button>
    <button class="chip chip--filter" type="button" data-value="North Indian">North Indian</button>
    <button class="chip chip--filter" type="button" data-value="Sea Food">Sea Food</button>
    <button class="chip chip--filter" type="button" data-value="South Indian">South Indian</button>
    <button class="chip chip--filter" type="button" data-value="Thai">Thai</button>
    <button class="chip chip--filter" type="button" data-value="West Indian">West Indian</button>
  </div>
    </section>

        <section class="filtersGroup" data-group="vibes"">
  <h2 class="filtersGroup__title">Vibe</h2>

  <div class="filtersChips" id="editVibeChips">
    <button class="chip chip--filter" type="button" data-value="Casual">Casual</button>
    <button class="chip chip--filter" type="button" data-value="Cozy">Cozy</button>
    <button class="chip chip--filter" type="button" data-value="Garden">Garden</button>
    <button class="chip chip--filter" type="button" data-value="Lively">Lively</button>
    <button class="chip chip--filter" type="button" data-value="Premium">Premium</button>
    <button class="chip chip--filter" type="button" data-value="Quiet">Quiet</button>
    <button class="chip chip--filter" type="button" data-value="Romantic">Romantic</button>
    <button class="chip chip--filter" type="button" data-value="Rooftop">Rooftop</button>
    <button class="chip chip--filter" type="button" data-value="Trendy">Trendy</button>
    <button class="chip chip--filter" type="button" data-value="Work Friendly">Work Friendly</button>
  </div>
</section>

<section class="filtersGroup" data-group="occasions"">
  <h2 class="filtersGroup__title">Occasion</h2>

  <div class="filtersChips" id="editOccasionChips">
    <button class="chip chip--filter" type="button" data-value="Anniversary">Anniversary</button>
    <button class="chip chip--filter" type="button" data-value="Birthday">Birthday</button>
    <button class="chip chip--filter" type="button" data-value="Brunch">Brunch</button>
    <button class="chip chip--filter" type="button" data-value="Business">Business</button>
    <button class="chip chip--filter" type="button" data-value="Casual">Casual</button>
    <button class="chip chip--filter" type="button" data-value="Date Night">Date Night</button>
    <button class="chip chip--filter" type="button" data-value="Family">Family</button>
    <button class="chip chip--filter" type="button" data-value="Friends">Friends</button>
    <button class="chip chip--filter" type="button" data-value="Late Night">Late Night</button>
    <button class="chip chip--filter" type="button" data-value="Quick Bite">Quick Bite</button>
    <button class="chip chip--filter" type="button" data-value="Solo">Solo</button>
    <button class="chip chip--filter" type="button" data-value="Team Dinner">Team Dinner</button>
    <button class="chip chip--filter" type="button" data-value="Weekend Hangout">Weekend Hangout</button>
  </div>
</section>

<section class="filtersGroup" data-group="budget"">
  <h2 class="filtersGroup__title">Budget</h2>

  <div class="filtersChips" id="editBudgetChips">
    <button class="chip chip--filter" type="button" data-value=">500">₹ 500 for two</button>
    <button class="chip chip--filter" type="button" data-value="1000">₹ 1000 for two</button>
    <button class="chip chip--filter" type="button" data-value="2000">₹ 2000 for two</button>
    <button class="chip chip--filter" type="button" data-value="2000+">₹ 2000+ for two</button>
  </div>
</section>

        
        <label class="field" style="margin-top:24px;">
        <span class="field__label">Locality</span>
        <input
          id="editLocality"
          class="input"
          type="text"
          value="${escapeHtml(restaurant.locality || "")}"
        />
      </label>

      <div class="footer footer--sticky">
        <button id="editSave" class="btn btn--primary" disabled>Save</button>
      </div>


    </div>
  </section>
`;

const nameEl = document.getElementById("editName");
  const localityEl = document.getElementById("editLocality");
  const saveBtn = document.getElementById("editSave");

const cuisineWrap = document.getElementById("editCuisineChips");

// Prefill selected cuisines
const existingCuisine = Array.isArray(restaurant.cuisine) ? restaurant.cuisine : [];
const esc = (v) => (window.CSS?.escape ? CSS.escape(v) : String(v).replaceAll('"', '\\"'));

existingCuisine.forEach((val) => {
  cuisineWrap
    ?.querySelector(`[data-value="${esc(val)}"]`)
    ?.classList.add("chip--selected");
});

// Toggle selection (same as Add)
cuisineWrap?.addEventListener("click", (e) => {
  const btn = e.target.closest("button.chip--filter");
  if (!btn) return;

  btn.classList.toggle("chip--selected");
  syncEditSaveState();
});



const vibeWrap = document.getElementById("editVibeChips");

// Prefill selected vibes
const existingVibe = Array.isArray(restaurant.vibe) ? restaurant.vibe : [];

existingVibe.forEach((val) => {
  vibeWrap
    ?.querySelector(`[data-value="${esc(val)}"]`)
    ?.classList.add("chip--selected");
});

// Toggle selection (same as Add)
vibeWrap?.addEventListener("click", (e) => {
  const btn = e.target.closest("button.chip--filter");
  if (!btn) return;

  btn.classList.toggle("chip--selected");
  syncEditSaveState();
});


const occasionWrap = document.getElementById("editOccasionChips");

// Prefill selected occasions
const existingOccasion = Array.isArray(restaurant.occasion) ? restaurant.occasion : [];

existingOccasion.forEach((val) => {
  occasionWrap
    ?.querySelector(`[data-value="${esc(val)}"]`)
    ?.classList.add("chip--selected");
});

// Toggle selection (same as Add)
occasionWrap?.addEventListener("click", (e) => {
  const btn = e.target.closest("button.chip--filter");
  if (!btn) return;

  btn.classList.toggle("chip--selected");
  syncEditSaveState();
});


const budgetWrap = document.getElementById("editBudgetChips");

// Prefill selected budget (single)
const existingBudget = (restaurant.budget || "").trim();
if (existingBudget) {
  budgetWrap
    ?.querySelector(`[data-value="${esc(existingBudget)}"]`)
    ?.classList.add("chip--selected");
}

// Single-select toggle (same as Add)
budgetWrap?.addEventListener("click", (e) => {
  const btn = e.target.closest("button.chip--filter");
  if (!btn) return;

  budgetWrap.querySelectorAll(".chip--selected")
    .forEach((el) => el.classList.remove("chip--selected"));

  btn.classList.add("chip--selected");
  syncEditSaveState();
});





  const originalName = (restaurant.name || "").trim();
  const originalLocality = (restaurant.locality || "").trim();

  function syncEditSaveState() {
  const name = (nameEl?.value || "").trim();
  const locality = (localityEl?.value || "").trim();

  const nameOk = name.length > 0 && name.length <= 60;
  const localityOk = locality.length > 0;

  const cuisinesSelected = [...document.querySelectorAll('[data-group="cuisines"] .chip--selected')]
    .map((el) => el.dataset.value);

  const cuisineOk = cuisinesSelected.length >= 1;

  // originals
  const originalCuisine = Array.isArray(restaurant.cuisine) ? restaurant.cuisine : [];

  // dirty checks
  const changedText = name !== originalName || locality !== originalLocality;

  const norm = (arr) => arr.map((s) => (s || "").trim()).sort().join("|");
  const changedCuisine = norm(cuisinesSelected) !== norm(originalCuisine);

  const valid = nameOk && localityOk && cuisineOk;
  const changed = changedText || changedCuisine;

  const enabled = valid && changed;
  saveBtn.disabled = !enabled;
  saveBtn.setAttribute("aria-disabled", String(!enabled));
}

  nameEl?.addEventListener("input", syncEditSaveState);
  localityEl?.addEventListener("input", syncEditSaveState);

  // initial sync (should remain disabled on load)
  syncEditSaveState();




saveBtn?.addEventListener("click", async (e) => {
  e.preventDefault();
  if (saveBtn.disabled) return;

  const payload = {
    name: (nameEl?.value || "").trim(),
    locality: (localityEl?.value || "").trim(),
    cuisine: [...document.querySelectorAll('[data-group="cuisines"] .chip--selected')]
      .map(el => el.dataset.value),
    vibe: [...document.querySelectorAll('[data-group="vibes"] .chip--selected')]
      .map(el => el.dataset.value),
    occasion: [...document.querySelectorAll('[data-group="occasions"] .chip--selected')]
      .map(el => el.dataset.value),
    budget: document.querySelector('[data-group="budget"] .chip--selected')?.dataset.value || ""
  };

    // Prevent duplicates when name/locality changed
    const duplicate = (state.restaurants || []).find(r =>
  r.id !== restaurant.id &&
  r.name.trim().toLowerCase() === payload.name.toLowerCase() &&
  r.locality.trim().toLowerCase() === payload.locality.toLowerCase()
);

    if (duplicate) {
  console.warn("[Edit] Duplicate restaurant prevented");
  return;
}


  try {
    const { data, error } = await supabase
      .from("restaurants")
      .update(payload)
      .eq("id", restaurant.id)
      .select()
      .single();

    if (error) throw error;

    // update in-memory state
    state.restaurants = state.restaurants.map(r =>
      r.id === data.id ? data : r
    );

    state.editingId = null;
    navigate("home");
  } catch (err) {
    console.error("[Edit] Update failed:", err);
  }
});



function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}


}