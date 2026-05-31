// Namma Transit Interactive Logic

const screenHome = document.getElementById('screen-home');
const screenRoutes = document.getElementById('screen-routes');
const screenTicket = document.getElementById('screen-ticket');

// Switch screen utility
function showScreen(screen) {
  [screenHome, screenRoutes, screenTicket].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

// Find Routes Button
document.getElementById('btn-find-routes').addEventListener('click', () => {
  showScreen(screenRoutes);
  document.getElementById('bnav-search').classList.add('active');
  document.getElementById('bnav-ticket').classList.remove('active');
});

// Back to Home/Search
document.getElementById('btn-back-home').addEventListener('click', () => {
  showScreen(screenHome);
});

// Book QR Ticket
document.getElementById('btn-book-metro').addEventListener('click', () => {
  showScreen(screenTicket);
  document.getElementById('bnav-search').classList.remove('active');
  document.getElementById('bnav-ticket').classList.add('active');
});

// Ticket Done Button
document.getElementById('btn-ticket-done').addEventListener('click', () => {
  showScreen(screenHome);
  document.getElementById('bnav-search').classList.add('active');
  document.getElementById('bnav-ticket').classList.remove('active');
});

// Route Option selector styling
document.querySelectorAll('.route-option').forEach(option => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.route-option').forEach(o => o.classList.remove('active-option'));
    option.classList.add('active-option');
  });
});

// Bottom Navigation Actions
document.getElementById('bnav-search').addEventListener('click', () => {
  showScreen(screenHome);
  document.getElementById('bnav-search').classList.add('active');
  document.getElementById('bnav-ticket').classList.remove('active');
});

document.getElementById('bnav-ticket').addEventListener('click', () => {
  showScreen(screenTicket);
  document.getElementById('bnav-ticket').classList.add('active');
  document.getElementById('bnav-search').classList.remove('active');
});

// Quick Commute items trigger search automatically
document.querySelectorAll('.fav-route').forEach(route => {
  route.addEventListener('click', () => {
    showScreen(screenRoutes);
  });
});
