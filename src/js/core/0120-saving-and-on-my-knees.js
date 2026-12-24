/* Saving, and reading this morning's resolution from On My Knees */
function save() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) {}
}

/* ---------- On My Knees: if it lives on the same site, show this morning's resolution (read only) ---------- */
function omk() {
  try {
    const d = JSON.parse(localStorage.getItem('onmyknees-data') || 'null');
    return d && d.days ? d : null;
  } catch (e) {
    return null;
  }
}
const omkResol = k => {
  const d = omk();
  return d && d.resolutions && d.resolutions[k] && d.resolutions[k].text ? d.resolutions[k].text : '';
};
