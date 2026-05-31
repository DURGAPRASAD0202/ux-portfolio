// Tab switching
const navItems = document.querySelectorAll('.snav-item');
const tabs = document.querySelectorAll('.tab-panel');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    const target = item.dataset.tab;
    navItems.forEach(n => n.classList.remove('active'));
    tabs.forEach(t => t.classList.remove('active'));
    item.classList.add('active');
    document.getElementById('tab-' + target).classList.add('active');
  });
});

// Toggle switches
document.querySelectorAll('.toggle-switch').forEach(toggle => {
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle.classList.toggle('on');
  });
});

// Temperature control
const tempVal = document.getElementById('temp-val');
let temp = 22;
document.querySelector('.temp-dec').addEventListener('click', () => {
  if (temp > 16) { temp--; tempVal.textContent = temp; }
});
document.querySelector('.temp-inc').addEventListener('click', () => {
  if (temp < 30) { temp++; tempVal.textContent = temp; }
});

// Lock toggle feedback
const lockToggle = document.getElementById('toggle-lock');
const lockIcon = document.getElementById('lock-icon');
const lockDetail = document.getElementById('lock-detail');
if (lockToggle) {
  lockToggle.addEventListener('click', () => {
    const isOn = lockToggle.classList.contains('on');
    lockIcon.textContent = isOn ? '🔓' : '🔒';
    lockDetail.textContent = isOn ? 'Unlocked · Open' : 'Locked · Secure';
  });
}

// Scene activation
document.querySelectorAll('.scene-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.scene-card').forEach(c => {
      c.classList.remove('active-scene');
      c.querySelector('.sc-badge').classList.remove('active');
      c.querySelector('.sc-badge').textContent = 'Ready';
    });
    card.classList.add('active-scene');
    const badge = card.querySelector('.sc-badge');
    badge.classList.add('active');
    badge.textContent = 'Active';
  });
});

// Energy chart tab
document.querySelectorAll('.etab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.etab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});
