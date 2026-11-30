interface NativeInstallPrompt extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function initializePwa() {
  const options = document.getElementById("pwa-install-options");
  const install = document.getElementById("pwa-install");
  const iosHelp = document.querySelector<HTMLDetailsElement>("#pwa-ios-install");
  const offline = document.getElementById("pwa-connection");
  const standalone = window.matchMedia("(display-mode: standalone)");
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const iosSafari = ios && /Safari/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
  let installed = false;
  try {
    installed = localStorage.getItem("stezka-pwa-installed") === "true";
  } catch { /* Storage may be disabled. */ }
  let prompt: NativeInstallPrompt | undefined;

  function renderInstall() {
    if (!options || !install || !iosHelp) return;
    const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone;
    options.hidden = installed || standalone.matches || !!iosStandalone || !navigator.onLine || (!prompt && !iosSafari);
    install.hidden = !prompt;
    iosHelp.hidden = !!prompt || !iosSafari;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    if (!options) return;
    event.preventDefault();
    prompt = event as NativeInstallPrompt;
    renderInstall();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    try {
      localStorage.setItem("stezka-pwa-installed", "true");
    } catch { /* Storage may be disabled. */ }
    prompt = undefined;
    renderInstall();
  });
  standalone.addEventListener("change", renderInstall);
  install?.addEventListener("click", async () => {
    const offered = prompt;
    prompt = undefined;
    try {
      const result = await offered?.prompt();
      if (result?.outcome === "accepted") installed = true;
    } catch {
      // The browser may revoke an install prompt before it is used.
    }
    renderInstall();
  });
  function connectionChanged() {
    if (offline) offline.hidden = navigator.onLine;
    renderInstall();
  }
  window.addEventListener("online", connectionChanged);
  window.addEventListener("offline", connectionChanged);
  connectionChanged();

  if (!import.meta.env.DEV && "serviceWorker" in navigator) {
    void navigator.serviceWorker.register("/sw.js").catch(() => {
      // The guide download verifies that the service worker is available.
    });
  }
}
