{
const C = window.SAVICOMM;
window.waLink = t => 'https://wa.me/' + C.wa + (t ? '?text=' + encodeURIComponent(t) : '');
window.apriWa = t => { const u = waLink(t); const w = window.open(u, '_blank', 'noopener'); if (!w) location.href = u; };
for (const a of document.querySelectorAll('a[href^="https://wa.me/"]')) {
  const t = new URL(a.href).searchParams.get('text');
  a.href = waLink(t);
}
for (const e of document.querySelectorAll('[data-wa-num]')) e.textContent = C.waLabel;
}
