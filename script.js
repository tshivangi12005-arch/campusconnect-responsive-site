// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// Event filter chips
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.filter;
  cards.forEach(card => { card.hidden = !(f === 'all' || card.dataset.cat === f); });
}));

// Register buttons (demo toast; real registration comes in the backend task)
const toast = document.getElementById('toast');
document.querySelectorAll('.card .btn').forEach(btn => btn.addEventListener('click', () => {
  const title = btn.closest('.card').querySelector('h3').textContent;
  toast.textContent = '✅ Registration for "' + title + '" coming soon!';
  setTimeout(() => (toast.textContent = ''), 3000);
}));
