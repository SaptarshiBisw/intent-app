import { state } from "../state.js";
import { supabase } from "../supabase.js";
import { navigate } from "../app.js";

let isSaving = false;


export function renderAdd({ mainEl }) {
  if (!mainEl) throw new Error("renderAdd: mainEl is required");

    mainEl.classList.add("main--noBottomPad");

  mainEl.innerHTML = `
    <section class="screen screen--add" aria-label="Add restaurant">

      <div class="form-group">
        <label class="form-label" for="restaurantName">Restaurant Name</label>
        <input 
          id="restaurantName"
          class="input"
          type="text"
          placeholder="Enter"
          maxlength="60"
        />
      </div>

      <section class="filtersGroup" data-group="cuisines">
        <h2 class="filtersGroup__title">Cuisine</h2>

            <div class="filtersChips" id="addCuisineChips">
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

    </section>

    <section class="filtersGroup" data-group="vibes">
        <h2 class="filtersGroup__title">Vibe</h2>

    <div class="filtersChips" id="addVibeChips">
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

    <section class="filtersGroup" data-group="occasions">
    <h2 class="filtersGroup__title">Occasion</h2>

    <div class="filtersChips" id="addOccasionChips">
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

    <section class="filtersGroup" data-group="budget">
        <h2 class="filtersGroup__title">Budget</h2>

    <div class="filtersChips" id="addBudgetChips">
        <button class="chip chip--filter" type="button" data-value=">500">₹ 500 for two</button>
        <button class="chip chip--filter" type="button" data-value="1000">₹ 1000 for two</button>
        <button class="chip chip--filter" type="button" data-value="2000">₹ 2000 for two</button>
        <button class="chip chip--filter" type="button" data-value="2000+">₹ 2000+ for two</button>
    </div>
    </section>

    <div class="form-group">
  <label class="form-label" for="locality">Locality</label>
  <input
    id="locality"
    class="input"
    type="text"
    placeholder="Enter"
  />
</div>

<div class="filtersFooter">
  <button class="btn btn--primary" id="saveRestaurantBtn" disabled>
    Save
  </button>
</div>

  `;

syncAddSaveState();

const nameEl = mainEl.querySelector("#restaurantName");
nameEl?.addEventListener("input", syncAddSaveState);

const localityEl = mainEl.querySelector("#locality");
localityEl?.addEventListener("input", syncAddSaveState);



const cuisineWrap = mainEl.querySelector("#addCuisineChips");

  cuisineWrap?.addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip--filter");
    if (!btn) return;

    btn.classList.toggle("chip--selected");
    syncAddSaveState();
  });

const vibeWrap = mainEl.querySelector("#addVibeChips");

  vibeWrap?.addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip--filter");
    if (!btn) return;

    btn.classList.toggle("chip--selected");
    syncAddSaveState();
  });

const occasionWrap = mainEl.querySelector("#addOccasionChips");

  occasionWrap?.addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip--filter");
    if (!btn) return;

    btn.classList.toggle("chip--selected");
    syncAddSaveState();
  });

const budgetWrap = mainEl.querySelector("#addBudgetChips");

  budgetWrap?.addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip--filter");
    if (!btn) return;

    budgetWrap.querySelectorAll(".chip--selected")
      .forEach(el => el.classList.remove("chip--selected"));

    btn.classList.add("chip--selected");
    syncAddSaveState();
  });
// screens/add.js

function syncAddSaveState() {
  const saveBtn = document.querySelector('#saveRestaurantBtn');
  if (!saveBtn) return;

  const name = (document.querySelector('#restaurantName')?.value || '').trim();
  const locality = (document.querySelector('#locality')?.value || '').trim();

  const cuisinesCount = document.querySelectorAll('[data-group="cuisines"] .chip--selected').length;
  const vibesCount = document.querySelectorAll('[data-group="vibes"] .chip--selected').length;
  const occasionsCount = document.querySelectorAll('[data-group="occasions"] .chip--selected').length;
  const budgetCount = document.querySelectorAll('[data-group="budget"] .chip--selected').length;

  const nameOk = name.length > 0 && name.length <= 60;
  const localityOk = locality.length > 0;
  const cuisineOk = cuisinesCount >= 1;
  const vibeOk = vibesCount >= 1;
  const occasionOk = occasionsCount >= 1;
  const budgetOk = budgetCount === 1;

  const valid = nameOk && localityOk && cuisineOk && vibeOk && occasionOk && budgetOk;

  saveBtn.disabled = !valid;
  saveBtn.setAttribute('aria-disabled', String(!valid));
}

const saveBtn = mainEl.querySelector("#saveRestaurantBtn");

saveBtn?.addEventListener("click", async (e) => {
  e.preventDefault();

  if (saveBtn.disabled) return;
  if (isSaving) return;

  isSaving = true;
  saveBtn.disabled = true;

  try {
    await handleAddSave();
  } finally {
  isSaving = false;
  if (document.body.contains(saveBtn)) {
    saveBtn.disabled = false;
    syncAddSaveState();
  }
}
});

async function handleAddSave() {
  const payload = buildAddPayload();

  
 
  const restaurants = state.restaurants || [];

  if (isDuplicateNameLocality(restaurants, payload)) {
    console.log("[Add] Duplicate blocked (same name + locality).");
    return;
  }

  try {
  const { data, error } = await supabase
    .from("restaurants")
    .insert([payload])
    .select()
    .single();

  if (error) throw error;

  console.log("[Add] Inserted:", data);
  state.restaurants = [data, ...(state.restaurants || [])];
  navigate("home");
} catch (err) {
  console.error("[Add] Insert failed:", err);
}
}


function buildAddPayload() {
  const name = (document.querySelector("#restaurantName")?.value || "").trim();
  const locality = (document.querySelector("#locality")?.value || "").trim();

  const cuisines = [...document.querySelectorAll('[data-group="cuisines"] .chip--selected')]
    .map((el) => el.dataset.value);

  const vibe = [...document.querySelectorAll('[data-group="vibes"] .chip--selected')]
    .map((el) => el.dataset.value);

  const occasion = [...document.querySelectorAll('[data-group="occasions"] .chip--selected')]
    .map((el) => el.dataset.value);

  const budgetSelected = document.querySelector('[data-group="budget"] .chip--selected');
  const budget = budgetSelected ? budgetSelected.dataset.value : "";

  return {
    name,
    locality,
    cuisine: cuisines,
    vibe,
    occasion,
    budget,
  };
}

function normalizeKey(str) {
  return (str || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function isDuplicateNameLocality(restaurants, payload) {
  const nameKey = normalizeKey(payload.name);
  const localityKey = normalizeKey(payload.locality);

  return restaurants.some((r) => {
    const rNameKey = normalizeKey(r.name);
    const rLocalityKey = normalizeKey(r.locality);
    return rNameKey === nameKey && rLocalityKey === localityKey;
  });
}


}
