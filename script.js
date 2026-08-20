// Set the real event/registration deadline here before publishing.
// Example: '2026-08-21T20:00:00+03:00'
const EVENT_END_AT = '2026-08-21T20:00:00+03:00';

const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const noteEl = document.getElementById('timerNote');

function renderTimer(){
  const distance = new Date(EVENT_END_AT).getTime() - Date.now();
  if (distance <= 0){
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    noteEl.textContent = 'Registration is closed.';
    clearInterval(timerInterval);
    return;
  }
  const total = Math.floor(distance / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  hoursEl.textContent = String(h).padStart(2,'0');
  minutesEl.textContent = String(m).padStart(2,'0');
  secondsEl.textContent = String(s).padStart(2,'0');
}
renderTimer();
const timerInterval = setInterval(renderTimer, 1000);

const cookieBanner = document.getElementById('cookieBanner');
const cookieModal = document.getElementById('cookieModal');
const analyticsToggle = document.getElementById('analyticsToggle');

function closeBanner(){ cookieBanner.style.display = 'none'; }

if(localStorage.getItem('cookie-consent')) closeBanner();

document.getElementById('cookieAccept').addEventListener('click',()=>{
  localStorage.setItem('cookie-consent','optional');
  closeBanner();
});

document.getElementById('cookieSettings').addEventListener('click',()=>{
  cookieModal.hidden = false;
});

document.getElementById('cookieClose').addEventListener('click',()=>{
  cookieModal.hidden = true;
});

document.getElementById('cookieSave').addEventListener('click',()=>{
  localStorage.setItem('cookie-consent', analyticsToggle.checked ? 'optional' : 'essential');
  cookieModal.hidden = true;
  closeBanner();
});
