/* Seitenübergänge (CSS @view-transition in app.css): ein abgebrochener Übergang ist kein Fehler.
   Muss vor dem ersten Bild laufen (pagereveal), daher ohne defer im <head>. Skript-Navigationen setzen window.noVT. */
(() => {
  const quiet = (e) => {
    const vt = e.viewTransition; if (!vt) return;
    for (const k of ["ready", "finished", "updateCallbackDone"]) vt[k]?.catch(() => {});
    if (e.type === "pageswap" && window.noVT) vt.skipTransition();
  };
  addEventListener("pageswap", quiet);
  addEventListener("pagereveal", quiet);
})();
