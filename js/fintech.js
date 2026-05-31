// Bottom Nav Switching
const navItems = document.querySelectorAll('.bnav-item');
const screens = document.querySelectorAll('.app-screen');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    const target = item.dataset.screen;
    navItems.forEach(n => n.classList.remove('active'));
    screens.forEach(s => s.classList.remove('active'));
    item.classList.add('active');
    const targetScreen = document.getElementById('screen-' + target);
    if (targetScreen) targetScreen.classList.add('active');
  });
});

// Chart tabs
const ctabs = document.querySelectorAll('.ctab');
ctabs.forEach(tab => {
  tab.addEventListener('click', () => {
    ctabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Quick action ripple effect
const qaBtns = document.querySelectorAll('.qa-btn');
qaBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.style.background = 'rgba(0,245,160,0.15)';
    btn.style.borderColor = 'rgba(0,245,160,0.4)';
    setTimeout(() => {
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 300);
  });
});
