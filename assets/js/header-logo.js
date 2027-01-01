// Design comparison, without visible controls on the website itself.
(() => {
  const params = new URLSearchParams(window.location.search);
  const badge = document.getElementById("header-badge");
  if (params.get("logo") === "orange") badge.src = "assets/logo/badge-orange.webp";
  if (params.get("position") === "left") document.querySelector("header").classList.add("logo-left");
})();
