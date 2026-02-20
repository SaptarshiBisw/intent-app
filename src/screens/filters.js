import { state, setFilters } from "../state.js";
import { renderHomeFromState } from "./home.js";



export function initFilters() {
  
  const main = document.getElementById("main");
  main.classList.add("main--noBottomPad");
  document.getElementById("fab")?.classList.add("hidden");
  
  main.innerHTML = `
  <section class="filtersScreen">
    <div class="filtersBody">

  <section class="filtersGroup" data-group="cuisines">
    <h2 class="filtersGroup__title">Cuisine</h2>
    <div class="filtersChips" id="cuisineChips"></div>
  </section>

  <section class="filtersGroup" data-group="vibes">
    <h2 class="filtersGroup__title">Vibe</h2>
    <div class="filtersChips" id="vibeChips"></div>
  </section>

  <section class="filtersGroup" data-group="occasions">
    <h2 class="filtersGroup__title">Occasion</h2>
    <div class="filtersChips" id="occasionChips"></div>
  </section>

  <section class="filtersGroup" data-group="budgets">
    <h2 class="filtersGroup__title">Budget</h2>
    <div class="filtersChips" id="budgetChips"></div>
  </section>

</div>

    <footer class="filtersFooter">
      <button id="clearFiltersBtn" class="btn btn--ghost" type="button" disabled>Clear Filters</button>
      <button id="applyFiltersBtn" class="btn btn--primary" type="button" disabled>Apply Filters</button>
    </footer>
  </section>
`;

const cuisines = [
  "American","Asian","Bakery","BBQ / Grill","Cafe","Chinese","Continental",
  "Indian","Italian","Japanese","Korean","Mediterranean","Mexican",
  "Middle Eastern","Seafood","Thai"
];

const selectedCuisines = new Set(state.filters.cuisines);

const cuisineContainer = document.getElementById("cuisineChips");

cuisineContainer.innerHTML = cuisines.map(c => {
  const selected = selectedCuisines.has(c) ? "chip--selected" : "";
  return `<button class="chip chip--filter ${selected}" data-value="${c}" type="button">${c}</button>`;
}).join("");

cuisineContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-value]");
  if (!btn) return;

  const value = btn.dataset.value;

  if (selectedCuisines.has(value)) {
    selectedCuisines.delete(value);
    btn.classList.remove("chip--selected");
  } else {
    selectedCuisines.add(value);
    btn.classList.add("chip--selected");
  }

  updateApplyButton();
});

const vibes = [
  "Casual","Cozy","Garden","Lively","Premium","Quiet",
  "Romantic","Rooftop","Trendy","Work-friendly"
];

const occasions = [
  "Anniversary","Birthday","Brunch","Business","Casual Catch-up",
  "Celebration","Date Night","Family","Friends","Late Night",
  "Quick Bite","Solo","Team Dinner","Weekend Hangout"
];

const budgets = [">500","1000","2000","2000+"];

const selectedVibes = new Set(state.filters.vibes);

document.getElementById("vibeChips").innerHTML =
  vibes.map(v => {
    const selected = selectedVibes.has(v) ? "chip--selected" : "";
    return `<button class="chip chip--filter ${selected}" data-value="${v}" type="button">${v}</button>`;
  }).join("");
    
const vibeContainer = document.getElementById("vibeChips");

vibeContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-value]");
  if (!btn) return;

  btn.classList.toggle("chip--selected");
  updateApplyButton();
});

document.getElementById("occasionChips").innerHTML =
  occasions.map(o => `<button class="chip chip--filter" data-value="${o}" type="button">${o}</button>`).join("");

const occasionContainer = document.getElementById("occasionChips");

occasionContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-value]");
  if (!btn) return;

  btn.classList.toggle("chip--selected");
  updateApplyButton();
});

document.getElementById("budgetChips").innerHTML =
  budgets.map(b => `<button class="chip chip--filter" data-value="${b}" type="button">₹ ${b}</button>`).join("");

    const budgetContainer = document.getElementById("budgetChips");

budgetContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-value]");
  if (!btn) return;

  const alreadySelected = btn.classList.contains("chip--selected");

  // clear all selections first
  budgetContainer.querySelectorAll(".chip--selected")
    .forEach(el => el.classList.remove("chip--selected"));

  // if it was NOT selected before, select it
  if (!alreadySelected) {
    btn.classList.add("chip--selected");
  } updateApplyButton();
});

const applyBtn = document.getElementById("applyFiltersBtn");
const clearBtn = document.getElementById("clearFiltersBtn");

function updateApplyButton() {
  const anySelected =
    selectedCuisines.size > 0 ||
    document.querySelectorAll(".chip--selected").length > 0;

  const hasCommittedFilters =
    state.filters.cuisines.size > 0 ||
    state.filters.vibes.size > 0 ||
    state.filters.occasions.size > 0 ||
    state.filters.budgets.size > 0;

  // Apply is enabled if there are draft selections OR there were committed filters to clear
  applyBtn.disabled = !(anySelected || hasCommittedFilters);

  // Clear is enabled ONLY if there are draft selections right now
  clearBtn.disabled = !anySelected;
}

updateApplyButton();


applyBtn.addEventListener("click", () => {
  setFilters({
  ...state.filters,
  cuisines: new Set(selectedCuisines),
  vibes: new Set(
    [...document.querySelectorAll("#vibeChips .chip--selected")]
      .map(el => el.dataset.value)
  ),
  occasions: new Set(
    [...document.querySelectorAll("#occasionChips .chip--selected")]
      .map(el => el.dataset.value)
  ),
  budgets: new Set(
    [...document.querySelectorAll("#budgetChips .chip--selected")]
      .map(el => el.dataset.value)
  ),
});

  document.getElementById("filtersBtn")?.click();
});

clearBtn.addEventListener("click", () => {
  selectedCuisines.clear();

  document.querySelectorAll(".chip--selected")
    .forEach(el => el.classList.remove("chip--selected"));

  updateApplyButton();
});


}