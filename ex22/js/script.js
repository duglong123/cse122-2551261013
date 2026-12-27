"use strict";

/**
 * Chuyển đổi giao diện Sáng / Tối bằng cách bật/tắt class `.toi` và `.sang` trên `<body>`.
 */
(function () {
  var STORAGE_KEY = "ex22-theme";
  var body = document.body;
  var toggleBtn = document.getElementById("theme-toggle");
  var statusEl = document.getElementById("theme-status");

  function applyTheme(isDark, persist) {
    body.classList.toggle("toi", isDark);
    body.classList.toggle("sang", !isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusEl.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
      } catch (error) {
        /* Bỏ qua nếu trình duyệt chặn localStorage */
      }
    }
  }

  function getInitialTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        return saved === "dark";
      }
    } catch (error) {
      /* Dùng tuỳ chọn mặc định nếu localStorage không khả dụng */
    }
    return !(window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches);
  }

  toggleBtn.addEventListener("click", function () {
    var nextDark = !body.classList.contains("toi");
    applyTheme(nextDark, true);
  });

  applyTheme(getInitialTheme(), false);
})();
