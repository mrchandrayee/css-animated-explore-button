(() => {
  const button = document.getElementById("explore-button");
  let showingDiscover = false;

  // Click toggles the label for touch devices; hover/focus transitions are CSS-only.
  button.addEventListener("click", () => {
    showingDiscover = !showingDiscover;
    button.classList.toggle("is-discover", showingDiscover);
    button.setAttribute("aria-label", showingDiscover
      ? "Discover, activate to explore"
      : "Explore, activate to discover");
  });
})();
