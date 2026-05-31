// MedSync Screen Controls & SOS Counter

const screenTasks = document.getElementById('screen-tasks');
const screenCaregiver = document.getElementById('screen-caregiver');
const screenSos = document.getElementById('screen-sos');

function showScreen(screen) {
  [screenTasks, screenCaregiver, screenSos].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

// Bottom Nav switching
document.getElementById('bnav-tasks').addEventListener('click', () => {
  showScreen(screenTasks);
  setActiveNav('bnav-tasks');
});

document.getElementById('bnav-chat').addEventListener('click', () => {
  showScreen(screenCaregiver);
  setActiveNav('bnav-chat');
});

document.getElementById('bnav-sos-nav').addEventListener('click', () => {
  triggerSOS();
});

function setActiveNav(id) {
  document.querySelectorAll('.bnav-item').forEach(item => item.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// SOS triggering
let timer;
function triggerSOS() {
  showScreen(screenSos);
  setActiveNav('bnav-sos-nav');
  let countdown = 10;
  const countDisplay = document.getElementById('sos-countdown');
  countDisplay.textContent = countdown;
  clearInterval(timer);
  timer = setInterval(() => {
    countdown--;
    countDisplay.textContent = countdown;
    if (countdown <= 0) {
      clearInterval(timer);
      alert("SOS alert broadcasted to emergency contacts!");
      showScreen(screenTasks);
      setActiveNav('bnav-tasks');
    }
  }, 1000);
}

// Emergency SOS banner trigger
document.getElementById('btn-emergency').addEventListener('click', () => {
  triggerSOS();
});

// SOS Cancel Button
document.getElementById('btn-cancel-sos').addEventListener('click', () => {
  clearInterval(timer);
  showScreen(screenTasks);
  setActiveNav('bnav-tasks');
});

// Action Checkbox (Take Supplement)
const btnTakeNoon = document.getElementById('btn-take-noon');
const taskNoon = document.getElementById('task-noon');
if (btnTakeNoon) {
  btnTakeNoon.addEventListener('click', () => {
    taskNoon.classList.add('taken');
    btnTakeNoon.textContent = "✓ Taken";
    btnTakeNoon.style.pointerEvents = 'none';
  });
}

// Font Zoom accessibility trigger
const btnZoom = document.getElementById('btn-zoom');
btnZoom.addEventListener('click', () => {
  document.body.classList.toggle('large-text');
  btnZoom.textContent = document.body.classList.contains('large-text') ? "A-" : "A+";
});
