// Sélecteurs à supprimer à chaque clic sur l'icône. Modifie cette liste si besoin.
const SELECTORS = [
  ".el-table__inner-wrapper", // le bloc collé
  ".el-loading-mask"          // le loader qui bloque les clics
];

function forceRemove(selectors) {
  let count = 0;
  for (const sel of selectors) {
    document.querySelectorAll(sel).forEach((el) => {
      el.remove();
      count++;
    });
  }
  // Débloque la page si le loader avait verrouillé le scroll / les clics
  document.querySelectorAll(".el-loading-parent--relative, .el-loading-parent--hidden").forEach((el) => {
    el.classList.remove("el-loading-parent--relative", "el-loading-parent--hidden");
  });
  return count;
}

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id, allFrames: true },
    func: forceRemove,
    args: [SELECTORS]
  });
  const total = results.reduce((n, r) => n + (r.result || 0), 0);
  chrome.action.setBadgeText({ text: String(total), tabId: tab.id });
  setTimeout(() => chrome.action.setBadgeText({ text: "", tabId: tab.id }), 1500);
});
