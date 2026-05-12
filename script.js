const wheel = document.getElementById('spinWheel');
let spinning = false;

wheel.addEventListener('click', () => {
  if (spinning) return;
  spinning = true;
  const spins = Math.floor(Math.random() * 6) + 6;
  const extra = Math.random() * 360;
  const rotation = spins * 360 + extra;

  wheel.style.transition = 'transform 4s cubic-bezier(0.25, 0.1, 0.25, 1)';
  wheel.style.transform = `rotateZ(${rotation}deg) rotateX(18deg)`;

  setTimeout(() => {
    wheel.style.transition = 'transform 0.3s ease-out';
    const finalRotation = extra % 360;
    wheel.style.transform = `rotateZ(${finalRotation}deg) rotateX(18deg)`;
    spinning = false;
  }, 4200);
});

// Countdown Timer
function updateTimer() {
  const timerElement = document.getElementById('timer');
  if (!timerElement) return;

  let hours = 23;
  let minutes = 45;
  let seconds = 32;

  setInterval(() => {
    seconds--;
    if (seconds < 0) {
      seconds = 59;
      minutes--;
      if (minutes < 0) {
        minutes = 59;
        hours--;
        if (hours < 0) {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
      }
    }
    timerElement.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }, 1000);
}

// Referral Form Handler
function setupReferralForm() {
  const form = document.querySelector('.referral-form');
  const input = document.querySelector('.referral-input');
  const button = document.querySelector('.referral-form .btn');

  if (button) {
    button.addEventListener('click', () => {
      const email = input?.value;
      if (email && email.includes('@')) {
        const referralLink = `https://spintoearn.app?ref=${btoa(email)}`;
        alert(`Your referral link:\n\n${referralLink}\n\nShare this with friends to earn ₹50 per referral!`);
        if (input) input.value = '';
      } else {
        alert('Please enter a valid email address');
      }
    });

    input?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        button.click();
      }
    });
  }
}

// Smooth Scroll Navigation
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Intersection Observer for Animations
function setupIntersectionObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.step-card, .testimonial-card, .stat-item, .badge').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// FAQ Accordion
function setupFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', function () {
      this.classList.toggle('active');
      const answer = this.querySelector('.faq-answer');
      if (this.classList.contains('active')) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        answer.style.maxHeight = '0';
      }
    });
  });
}

// Stats Counter Animation
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statNumbers.forEach(num => {
          const text = num.textContent;
          // Extract number for animation
          if (text.includes('+')) {
            const number = parseInt(text) || 0;
            let current = 0;
            const increment = number / 20;
            const interval = setInterval(() => {
              current += increment;
              if (current >= number) {
                current = number;
                clearInterval(interval);
              }
              num.textContent = current.toFixed(0) + '+';
            }, 30);
          }
        });
        observer.unobserve(entry.target);
      }
    });
  });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);
}

// Initialize all features on page load
window.addEventListener('DOMContentLoaded', () => {
  wheel.style.cursor = 'pointer';
  updateTimer();
  setupReferralForm();
  setupSmoothScroll();
  setupIntersectionObserver();
  setupFAQ();
  animateStats();

  // Add animation to hero actions on scroll
  const heroActions = document.querySelector('.hero-actions');
  if (heroActions) {
    heroActions.style.animation = 'fadeInUp 0.8s ease-out';
  }
});
