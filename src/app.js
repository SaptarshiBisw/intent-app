import { initHome } from "./screens/home.js";
import { renderAdd } from "./screens/add.js"
import { initEdit } from "./screens/edit.js";


const mainEl = document.getElementById("main");
const HOME_MAIN_NODES = Array.from(mainEl.childNodes);

const fab = document.getElementById("fab");

fab?.addEventListener("click", () => {
  navigate("add");
});

console.log("Intent app loaded");

let currentScreen = "home";

export function navigate(screen) {
  setTopbar(screen);
  document.getElementById("loader")?.classList.add("hidden");
  currentScreen = screen;

  mainEl.classList.remove("main--noBottomPad");

  if (screen === "home") {
  fab.style.display = "";
  mainEl.replaceChildren(...HOME_MAIN_NODES);

  // reset scroll so newest item at top is visible
  mainEl.scrollTop = 0;
  window.scrollTo(0, 0);

  import("./screens/home.js").then(m => m.initHome());
}
  else if (screen === "filters") {
    import("./screens/filters.js").then(m => m.initFilters());
  } 
  else if (screen === "add") {
    renderAdd({ mainEl, navigate });
    fab.style.display = "none";
  }
  else if (screen === "edit") {
  initEdit();
  fab.style.display = "none";
}
}

navigate("home");

document.getElementById("filtersBtn")
  .addEventListener("click", () => {
    // Screens where the topbar button acts as "Close"
    if (currentScreen === "add" || currentScreen === "edit") {
      navigate("home");
      return;
    }

    // Home <-> Filters toggle
    navigate(currentScreen === "filters" ? "home" : "filters");
  });


export function setTopbar(screen) {
  const titleEl = document.querySelector(".topbar__title");
const subtitleEl = document.querySelector(".topbar__subtitle");
  const filtersBtn = document.getElementById("filtersBtn");

  if (!titleEl || !subtitleEl || !filtersBtn) return;

  if (screen === "home") {
    titleEl.textContent = "Restaurants";
    subtitleEl.textContent = "Curated places matched to your intent.";
    filtersBtn.innerHTML = `<img src="./icons/filter.svg" alt="" width="20" height="20">`;
    filtersBtn.classList.remove("is-active");
    filtersBtn.setAttribute("aria-label", "Open filters");
  } else if (screen === "filters") {
    titleEl.textContent = "Filters";
    subtitleEl.textContent = "Refine places based on what you’re looking for.";
    filtersBtn.innerHTML = `<img src="./icons/close.svg" alt="" width="20" height="20">`;
    filtersBtn.classList.add("is-active");
    filtersBtn.setAttribute("aria-label", "Close filters");
  } else if (screen === "add") {
    titleEl.textContent = "Add Restaurant";
    subtitleEl.textContent = "Capture a good find while it’s fresh.";

    filtersBtn.innerHTML = `<img src="./icons/close.svg" alt="" width="20" height="20">`;
    filtersBtn.classList.add("is-active");
  }
  else if (screen === "edit") {
  titleEl.textContent = "Edit Restaurant";
  subtitleEl.textContent = "Update details if something has changed.";

  filtersBtn.innerHTML = `<img src="./icons/close.svg" alt="" width="20" height="20">`;
  filtersBtn.classList.add("is-active");
  filtersBtn.setAttribute("aria-label", "Close edit");
}
}