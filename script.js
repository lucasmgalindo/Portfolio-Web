
const birthDate = new Date(2001, 3, 12);
const today = new Date();

let age = today.getFullYear() - birthDate.getFullYear();

const birthdayNotYet = 
    today.getMonth() < birthDate.getMonth() || 
    (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate());

if (birthdayNotYet) {
  age--;
}

const ageSpan = document.getElementById('age');

if (ageSpan) {
  ageSpan.textContent = age;
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


// ===== 1. Typing effect on the neon phrase =====
const neon = document.querySelector('.neon');

if (neon) {
  const fullText = neon.textContent;

  if (reduceMotion) {
    neon.classList.add('neon-on');
  } else {
    neon.textContent = '';
    let i = 0;

    function typeNextLetter() {
      if (i < fullText.length) {
        neon.textContent += fullText[i];
        i++;
        setTimeout(typeNextLetter, 70);
      } else {
        neon.classList.add('neon-on', 'neon-blink');
      }
    }

    typeNextLetter();
  }
}

// ===== 2. Cards appearing on scroll =====
const revealItems = document.querySelectorAll('.intro, .card');

if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item) => {
    item.classList.add('reveal');
    observer.observe(item);
  });
}
