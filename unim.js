(() => {
  const $ = s => document.querySelector(s), dlg = $('#dlg'), body = $('#dlg .body');
  $('#dlg .x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('click', async e => {
    const z = e.target.closest('.zoom');
    if (z) { const i = z.querySelector('img').cloneNode(); i.loading = 'eager'; $('#dlg .t').textContent = i.alt; body.replaceChildren(i); dlg.showModal(); }
    else if (e.target.id === 'copy') { await navigator.clipboard.writeText($('#bib').textContent); e.target.textContent = 'Copied'; setTimeout(() => { e.target.textContent = 'Copy'; }, 1600); }
  });
})();
