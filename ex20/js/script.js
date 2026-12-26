(function () {
  const previewImage = document.getElementById("preview-image");
  const statusEl = document.getElementById("effect-status");
  const buttons = document.querySelectorAll(".effect-btn");

  const effectClasses = [
    "effect-gray",
    "effect-xray",
    "effect-invert",
    "effect-fliph",
    "effect-flipv",
    "effect-glow",
    "effect-shadow",
    "effect-bold-shadow",
    "effect-drop-shadow",
    "effect-blur",
    "effect-wave",
    "effect-mask",
    "effect-alpha",
  ];

  function applyEffect(selectedButton) {
    const effectKey = selectedButton.dataset.effect;
    if (!effectKey) {
      return;
    }

    previewImage.classList.remove(...effectClasses);
    previewImage.classList.add(`effect-${effectKey}`);

    buttons.forEach((btn) => {
      const isActive = btn === selectedButton;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (statusEl) {
      statusEl.textContent = `Hiệu ứng hiện tại: ${selectedButton.textContent.trim()}`;
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyEffect(btn));
  });
})();
