// Runs in <head> so every page shows the saved theme without a flash.
try { document.documentElement.dataset.theme = JSON.parse(localStorage.getItem("aihub-theme")) || ""; } catch {}
