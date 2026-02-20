const listEl = document.getElementById("list");
const loaderEl = document.getElementById("loader");
const emptyEl = document.getElementById("empty");

// ---- Card menu controller (Home card "more" dropdown) ----
let openMenuEl = null;     // DOM element for the currently open menu
let openMoreBtnEl = null;  // DOM element for the 3-dot button (for active styling)

export function setOpenCardMenu(menuEl, moreBtnEl) {
  // Close any previous
  if (openMenuEl && openMenuEl !== menuEl) openMenuEl.classList.add("hidden");
  if (openMoreBtnEl && openMoreBtnEl !== moreBtnEl) openMoreBtnEl.classList.remove("is-active");

  openMenuEl = menuEl;
  openMoreBtnEl = moreBtnEl;
}

export function closeOpenCardMenu() {
  if (openMenuEl) openMenuEl.classList.add("hidden");
  if (openMoreBtnEl) openMoreBtnEl.classList.remove("is-active");
  openMenuEl = null;
  openMoreBtnEl = null;
}

// Register once (module scope). This will not multiply on re-render.
document.addEventListener("click", () => {
  closeOpenCardMenu();
});



/**
 * Render chips (vibe / occasion)
 */
export function renderChips(items = []) {
  const wrapper = document.createElement("div");
  wrapper.className = "chips";

  const clean = (items || []).filter(Boolean);

  clean.forEach(text => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = text;
    wrapper.appendChild(chip);
  });

  return wrapper;
}



export function renderRestaurantCard(r) {
  const card = document.createElement("article");
  card.className = "card";

  const header = document.createElement("div");
header.className = "card__header";

const titleRow = document.createElement("div");
titleRow.className = "card__titleRow";

const title = document.createElement("h3");
title.className = "card__title";
title.textContent = r.name;

const moreBtn = document.createElement("button");
moreBtn.className = "card__moreBtn";
moreBtn.type = "button";
moreBtn.setAttribute("aria-label", "More actions");
moreBtn.innerHTML = `<img src="./icons/more.svg" alt="" />`;

const menu = document.createElement("div");
menu.className = "card__menu hidden";
menu.setAttribute("role", "menu");

menu.innerHTML = `
  <button class="card__menuItem" type="button" data-action="edit" role="menuitem">
    <img class="card__menuIcon" src="./icons/edit.svg" alt="" />
    <span class="card__menuLabel">Edit</span>
  </button>

  <button class="card__menuItem" type="button" data-action="delete" role="menuitem">
    <img class="card__menuIcon card__menuIcon--danger" src="./icons/delete.svg" alt="" />
    <span class="card__menuLabel">Delete</span>
  </button>
`;

menu.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const action = btn.dataset.action;

  if (action === "edit") {
    card.dispatchEvent(
      new CustomEvent("intent:edit", {
        bubbles: true,
        detail: { id: r.id }
      })
    );
  }

  if (action === "delete") {
    card.dispatchEvent(
      new CustomEvent("intent:delete", {
        bubbles: true,
        detail: { id: r.id }
      })
    );
  }

  closeOpenCardMenu();
});


moreBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  const isOpen = !menu.classList.contains("hidden");

  // close any other open menu first
  closeOpenCardMenu();

  // if it was closed, open it
  if (!isOpen) {
    menu.classList.remove("hidden");
    moreBtn.classList.add("is-active");
    setOpenCardMenu(menu, moreBtn);
  }
});

titleRow.appendChild(title);
titleRow.appendChild(moreBtn);
titleRow.appendChild(menu);


const cuisine = document.createElement("p");
cuisine.className = "card__cuisine";
cuisine.textContent = Array.isArray(r.cuisine) ? r.cuisine.join(" • ") : r.cuisine;

header.appendChild(titleRow);
header.appendChild(cuisine);

  const chips = document.createElement("div");
  chips.className = "card__chips";
  chips.appendChild(renderChips([...(r.vibe || []), ...(r.occasion || [])]));

  const meta = document.createElement("div");
meta.className = "card__meta";

const budgetWrap = document.createElement("div");
budgetWrap.className = "card__budgetWrap";

const rupee = document.createElement("span");
rupee.className = "card__rupee";
rupee.textContent = "₹";

const budget = document.createElement("span");
budget.className = "card__budget";
budget.textContent = `${r.budget} for two`;

budgetWrap.appendChild(rupee);
budgetWrap.appendChild(budget);

const divider = document.createElement("span");
divider.className = "card__divider";
divider.textContent = "";

const locality = document.createElement("span");
locality.className = "card__locality";
locality.textContent = r.locality;

meta.appendChild(budgetWrap);
meta.appendChild(divider);
meta.appendChild(locality);

  card.appendChild(header);
  card.appendChild(chips);
  card.appendChild(meta);

  return card;
}

/**
 * Render a list of restaurants into #list
 */
export function renderList(restaurants = []) {
  listEl.innerHTML = "";

  if (!restaurants.length) {
    showEmpty();
    return;
  }

  hideEmpty();

  restaurants.forEach(r => {
    listEl.appendChild(renderRestaurantCard(r));
  });
}

// ---- Loader (boot animation) ----
let bootLoaderUsed = false;
let loaderShownAt = 0;

const BOOT_MIN_VISIBLE_MS = 1200; // 1.2s (fits your 1–2s spec)
const BOOT_SLIDE_MS = 450;

function renderBootLoader() {
  // Make loader a true overlay (covers brand header + topbar)
  loaderEl.style.position = "fixed";
  loaderEl.style.inset = "0";
  loaderEl.style.zIndex = "9999";
  loaderEl.style.opacity = "1";
  loaderEl.style.transform = "translateY(0)";

  // Use the visible app width (not just cards) for the background panel
  const appEl = document.getElementById("app");
  const appW = appEl ? Math.round(appEl.getBoundingClientRect().width) : window.innerWidth;

  // Neutral sides; background only within the app-width panel
  loaderEl.style.background = "var(--c-bg, #fff)";
  loaderEl.style.display = "flex";
  loaderEl.style.justifyContent = "center";
  loaderEl.style.alignItems = "stretch";

  loaderEl.innerHTML = `
    <div
      style="
        width: ${appW}px;
        height: 100vh;
        background: url('./assets/loaderbg.svg') center / cover no-repeat;
        display: flex;
        align-items: center;
        justify-content: center;
      "
    >
      <img
        src="./assets/logo.svg"
        alt="Intent"
        style="width: 200px; height: auto; display: block;"
      />
    </div>
  `;

  // Ensure starting position for slide animation
  loaderEl.style.transform = "translateY(0)";
}

function resetLoaderToDefault() {
  // Restore your existing overlay behavior for any non-boot loader use
  loaderEl.style.background = "rgba(0, 0, 0, 0.35)";
  loaderEl.style.opacity = "1";
  loaderEl.style.transform = "translateY(0)";
  loaderEl.innerHTML = "";
}

export function showLoader() {
  loaderEl.classList.remove("hidden");

  // First loader use after a full refresh => branded boot animation
  if (!bootLoaderUsed) {
    renderBootLoader();
    loaderShownAt = performance.now();
    loaderEl.dataset.mode = "boot";
  } else {
    resetLoaderToDefault();
    loaderEl.dataset.mode = "default";
  }
}

export function hideLoader() {
  const mode = loaderEl.dataset.mode;

  // Boot loader: enforce minimum visible duration + slide up, then hide
  if (mode === "boot" && !bootLoaderUsed) {
    const elapsed = performance.now() - loaderShownAt;
    const wait = Math.max(0, BOOT_MIN_VISIBLE_MS - elapsed);

    window.setTimeout(() => {
      const anim = loaderEl.animate(
        [
          { transform: "translateY(0)" },
          { transform: "translateY(-100%)" },
        ],
        {
          duration: BOOT_SLIDE_MS,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );

      anim.onfinish = () => {
        loaderEl.classList.add("hidden");
        // Reset so future loaders (if any) behave normally
        resetLoaderToDefault();
        bootLoaderUsed = true;
        loaderEl.dataset.mode = "default";
      };
    }, wait);

    return;
  }

  // Default loader: hide immediately
  loaderEl.classList.add("hidden");
}

/**
 * Empty state controls
 */
export function showEmpty() {
  emptyEl.classList.remove("hidden");
}

export function hideEmpty() {
  emptyEl.classList.add("hidden");
}
