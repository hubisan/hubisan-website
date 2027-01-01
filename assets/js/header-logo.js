// Two temporary header designs, without a visible switcher.
(() => {
  if (new URLSearchParams(window.location.search).get("logo") === "hex") {
    document.getElementById("header-badge").src = "assets/logo/badge-hex.webp";
  }
})();
