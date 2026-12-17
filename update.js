// ホーム画面で更新を確認する
(async () => {
  if (!("serviceWorker" in navigator)) return;
  const notice = document.getElementById("updateNotice");
  const now = document.getElementById("updateNow");
  const later = document.getElementById("updateLater");
  let dismissed = null;
  let reloading = false;
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController && !reloading) {
      reloading = true;
      location.reload();
    }
    hadController = true;
  });
  try {
    const reg = await navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" });
    const show = () => {
      if (reg.waiting && navigator.serviceWorker.controller && reg.waiting !== dismissed) notice.hidden = false;
    };
    const watch = worker => {
      if (!worker) return;
      worker.addEventListener("statechange", show);
      show();
    };
    reg.addEventListener("updatefound", () => watch(reg.installing));
    watch(reg.installing);
    show();
    now.addEventListener("click", () => {
      if (!reg.waiting) return;
      now.disabled = true;
      now.textContent = "こうしんちゅう…";
      reg.waiting.postMessage({ type: "SKIP_WAITING" });
    });
    later.addEventListener("click", () => {
      dismissed = reg.waiting;
      notice.hidden = true;
    });
    const check = () => { reg.update().then(show).catch(() => {}); };
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) { dismissed = null; check(); }
    });
    window.addEventListener("pageshow", check);
    setInterval(check, 60000);
    check();
  } catch (error) { console.warn("更新確認に失敗しました", error); }
})();
