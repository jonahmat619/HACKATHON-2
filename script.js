const favoriteCards = document.querySelectorAll(".favorite-card");

favoriteCards.forEach((card) => {
  let isMouseOver = false;
  let hasVisibleFocus = false;

  function updatePreview() {
    card.classList.toggle("is-previewing", isMouseOver || hasVisibleFocus);
  }

  card.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      isMouseOver = true;
      updatePreview();
    }
  });

  card.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") {
      isMouseOver = false;
      updatePreview();
    }
  });

  card.addEventListener("focus", () => {
    hasVisibleFocus = card.matches(":focus-visible");
    updatePreview();
  });

  card.addEventListener("blur", () => {
    hasVisibleFocus = false;
    updatePreview();
  });
});
