// FinFlow Screen Navigation & Interactions

const screenHome = document.getElementById('screen-home');
const screenSplit = document.getElementById('screen-split');
const screenQuests = document.getElementById('screen-quests');

function showScreen(screen) {
  [screenHome, screenSplit, screenQuests].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

// Home button grid triggers
document.getElementById('opt-split').addEventListener('click', () => {
  showScreen(screenSplit);
  setActiveNav('bnav-split');
});

document.getElementById('opt-quests').addEventListener('click', () => {
  showScreen(screenQuests);
  setActiveNav('bnav-quests');
});

// Back buttons
document.getElementById('btn-back-home').addEventListener('click', () => {
  showScreen(screenHome);
  setActiveNav('bnav-home');
});

document.getElementById('btn-back-home-q').addEventListener('click', () => {
  showScreen(screenHome);
  setActiveNav('bnav-home');
});

// Bottom Nav bar triggers
document.getElementById('bnav-home').addEventListener('click', () => {
  showScreen(screenHome);
  setActiveNav('bnav-home');
});

document.getElementById('bnav-split').addEventListener('click', () => {
  showScreen(screenSplit);
  setActiveNav('bnav-split');
});

document.getElementById('bnav-quests').addEventListener('click', () => {
  showScreen(screenQuests);
  setActiveNav('bnav-quests');
});

function setActiveNav(id) {
  document.querySelectorAll('.bnav-item').forEach(item => item.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Split bill calculation logic
const billInput = document.getElementById('bill-input');
const personShare = document.getElementById('person-share');
const members = document.querySelectorAll('.member');

function updateSplit() {
  const billVal = parseFloat(billInput.value) || 0;
  const selectedCount = document.querySelectorAll('.member.selected').length;
  if (selectedCount > 0) {
    const share = Math.round(billVal / selectedCount);
    personShare.textContent = '₹' + share;
  }
}

billInput.addEventListener('input', updateSplit);

members.forEach(m => {
  if (m.id !== 'add-member') {
    m.addEventListener('click', () => {
      m.classList.toggle('selected');
      updateSplit();
    });
  }
});

// Request split alert
document.getElementById('btn-request-split').addEventListener('click', () => {
  const amount = personShare.textContent;
  alert("UPI Payment request for " + amount + " sent to Rohan and Sneha!");
  showScreen(screenHome);
  setActiveNav('bnav-home');
});

// Quest claiming logic
const btnClaimLunch = document.getElementById('btn-claim-lunch');
const questLunch = document.getElementById('qi-lunch');
if (btnClaimLunch) {
  btnClaimLunch.addEventListener('click', () => {
    questLunch.classList.add('done');
    btnClaimLunch.outerHTML = '<span class="qi-badge">Completed</span>';
    alert("Quest verified! Scratch card unlocked. Level increased!");
  });
}

// Roundup toggle switch
const toggleRoundup = document.getElementById('toggle-roundup');
if (toggleRoundup) {
  toggleRoundup.addEventListener('click', () => {
    toggleRoundup.classList.toggle('on');
  });
}
