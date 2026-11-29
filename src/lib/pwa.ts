interface NativeInstallPrompt extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function initializePwa() {
  const banner = document.getElementById("pwa-install-banner");
  const install = document.getElementById("pwa-install");
  const iosHelp = document.querySelector<HTMLDetailsElement>("#pwa-ios-install");
  const dismiss = document.getElementById("pwa-dismiss");
  const offline = document.getElementById("pwa-connection");
  const notice = document.getElementById("pwa-connection-notice");
  const standalone = window.matchMedia("(display-mode: standalone)");
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const iosSafari = ios && /Safari/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
  const cookie = "pwa_install_banner_dismissed";
  let installed = false;
  try {
    installed = localStorage.getItem("stezka-pwa-installed") === "true";
  } catch { /* Storage may be disabled. */ }
  let prompt: NativeInstallPrompt | undefined;
  let dismissTimer: number | undefined;
  let noticeTimer: number | undefined;

  function dismissBanner() {
    document.cookie = `${cookie}=1; Max-Age=2592000; Path=/; SameSite=Lax; Secure`;
    if (banner) banner.hidden = true;
  }

  function renderInstall() {
    if (!banner || !install || !iosHelp) return;
    window.clearTimeout(dismissTimer);
    const dismissed = document.cookie.split("; ").includes(`${cookie}=1`);
    const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone;
    banner.hidden = installed || standalone.matches || !!iosStandalone || dismissed || (!prompt && !iosSafari);
    install.hidden = !prompt;
    iosHelp.hidden = !!prompt || !iosSafari;
    if (!banner.hidden && !iosHelp.open) dismissTimer = window.setTimeout(dismissBanner, 30000);
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    if (!banner) return;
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
    window.clearTimeout(dismissTimer);
    try {
      const result = await offered?.prompt();
      if (result?.outcome === "accepted") installed = true;
    } catch {
      // The browser may revoke an install prompt before it is used.
    }
    renderInstall();
  });
  dismiss?.addEventListener("click", dismissBanner);
  iosHelp?.addEventListener("toggle", renderInstall);
  renderInstall();

  function connectionChanged(announce: boolean) {
    if (offline) offline.hidden = navigator.onLine;
    if (!notice || !announce) return;
    notice.textContent = navigator.onLine ? "Připojení obnoveno." : "Připojení k internetu bylo přerušeno.";
    notice.hidden = false;
    window.clearTimeout(noticeTimer);
    noticeTimer = window.setTimeout(() => { notice.hidden = true; }, 4000);
  }
  window.addEventListener("online", () => connectionChanged(true));
  window.addEventListener("offline", () => connectionChanged(true));
  connectionChanged(false);

  if (!import.meta.env.DEV && "serviceWorker" in navigator) {
    void navigator.serviceWorker.register("/sw.js").catch(() => {
      // The guide download verifies that the service worker is available.
    });
  }
}
