const installBtn = document.querySelector("#installBtn");
let installPrompt = null;

if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) {
  installBtn.style.display = "none"; // already running as an app
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
});

installBtn.addEventListener("click", async () => {
  if (installPrompt) {
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
  } else {
    alert("To install: open the browser menu and tap 'Add to Home screen' or 'Install app'. On iPhone, use the Share button in Safari.");
  }
});

window.addEventListener("appinstalled", () => {
  installBtn.style.display = "none";
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
