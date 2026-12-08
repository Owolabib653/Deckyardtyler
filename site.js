// Theme toggle: white by default, dark on request (remembered when storage is available)
const root = document.documentElement;
try {
  const s = localStorage.getItem("theme");
  if (s) root.dataset.theme = s;
} catch (e) {}
document.getElementById("theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch (e) {}
};
// Mobile menu
const nav = document.getElementById("nav"),
  mb = document.getElementById("menu");
const closeMenu = () => {
  nav.classList.remove("open");
  mb.setAttribute("aria-expanded", "false");
};
mb.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  mb.setAttribute("aria-expanded", String(isOpen));
});
nav
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    mb.focus();
  }
});
document.addEventListener("click", (event) => {
  if (
    nav.classList.contains("open") &&
    !nav.contains(event.target) &&
    !mb.contains(event.target)
  ) {
    closeMenu();
  }
});
// Project search and location filters (projects page only)
const projectSearch = document.getElementById("project-search");
const projectLocation = document.getElementById("project-location");
const projectGrid = document.querySelector(".pg");
if (projectSearch && projectLocation && projectGrid) {
  const projectCards = Array.from(projectGrid.querySelectorAll(".pc"));
  const projectCount = document.getElementById("project-count");
  const projectEmpty = document.getElementById("project-empty");
  const projectReset = document.getElementById("project-reset");
  const filterProjects = () => {
    const query = projectSearch.value.trim().toLowerCase();
    const location = projectLocation.value.toLowerCase();
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const cardLocation = card
        .querySelector(".tag")
        ?.textContent.trim()
        .toLowerCase();
      const matches =
        (!query || text.includes(query)) &&
        (!location || cardLocation?.startsWith(location));

      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    projectCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
    projectEmpty.hidden = visibleCount > 0;
  };

  projectSearch.addEventListener("input", filterProjects);
  projectLocation.addEventListener("change", filterProjects);
  projectReset.addEventListener("click", () => {
    projectSearch.value = "";
    projectLocation.value = "";
    filterProjects();
    projectSearch.focus();
  });
}
// Web3Forms submit (contact page only)
const f = document.getElementById("form");
if (f) {
  const submitButton = f.querySelector('[type="submit"]');
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = document.getElementById("status");
    if (submitButton.disabled) return;
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    f.setAttribute("aria-busy", "true");
    st.textContent = "Sending...";
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(f),
      });
      const j = await r.json();
      st.textContent = j.success
        ? "Thank you. Your brief has been sent."
        : "Could not send. Email clientmanager@deckardtyler.com.";
      if (j.success) f.reset();
    } catch (x) {
      st.textContent = "Could not send. Email clientmanager@deckardtyler.com.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send brief";
      f.removeAttribute("aria-busy");
    }
  });
}
