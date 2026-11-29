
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
console.log(reduceMotion);
