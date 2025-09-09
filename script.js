// script.js for 7-Eleven $100 Gift Card Landing Page
// Countdown timer resets to 5:00 on every page load (no persistence)

const COUNTDOWN_MINUTES = 5;
const countdownEl = document.getElementById('countdown');
let timerInterval;

function startCountdown() {
  let totalSeconds = COUNTDOWN_MINUTES * 60;
  function updateCountdown() {
    let mins = Math.floor(totalSeconds / 60);
    let secs = totalSeconds % 60;
    countdownEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      countdownEl.textContent = '00:00';
      document.getElementById('cta-btn').classList.add('disabled');
      document.getElementById('cta-btn').textContent = 'Offer Expired';
      document.getElementById('cta-btn').style.pointerEvents = 'none';
      return;
    }
    totalSeconds--;
  }
  updateCountdown();
  timerInterval = setInterval(updateCountdown, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  startCountdown();

  // Button hover animation (extra JS for more effect if desired)
  const ctaBtn = document.getElementById('cta-btn');
  ctaBtn.addEventListener('mouseenter', () => {
    ctaBtn.style.boxShadow = '0 12px 36px rgba(255,127,0,0.28)';
  });
  ctaBtn.addEventListener('mouseleave', () => {
    ctaBtn.style.boxShadow = '';
  });

  // Optional: Modal before redirect (uncomment to enable)
  /*
  ctaBtn.addEventListener('click', function(e) {
    e.preventDefault();
    // Show modal here, then on confirm: window.open(this.href, '_blank');
  });
  */
});
