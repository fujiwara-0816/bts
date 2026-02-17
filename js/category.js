document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".category-tag").forEach(btn => {
    btn.addEventListener("click", () => {
      // --- アクティブボタン切り替え ---
      document.querySelectorAll(".category-tag").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // --- コンテンツ切り替え ---
      document.querySelectorAll(".category-sub").forEach(sec => sec.style.display = "none");
      document.getElementById(btn.dataset.target).style.display = "block";
    });
  });
});
