(() => {
  const button = document.getElementById("clear-language-preference");
  const status = document.getElementById("language-preference-status");
  if (!button || !status) return;
  button.addEventListener("click", () => {
    let key = "done";
    try { window.localStorage.removeItem("care-prive-paris-language"); }
    catch { key = "failed"; }
    const language = document.documentElement.lang || "fr";
    status.dataset.i18n = key;
    status.textContent = window.pageCopy?.[language]?.[key] || window.pageCopy.fr[key];
    status.hidden = false;
  });
})();
