const typingText = document.querySelector(".typing-text");

const words = [
  "Welcome To Liquidnet Family High School",
  "Empowering Future Leaders",
  "Innovation • Excellence • Discipline",
  "Register Today And Build Your Future",
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {
  if (charIndex < words[wordIndex].length) {
    typingText.textContent += words[wordIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeEffect, 60);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingText.textContent = words[wordIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(eraseEffect, 30);
  } else {
    wordIndex++;

    if (wordIndex >= words.length) {
      wordIndex = 0;
    }

    setTimeout(typeEffect, 300);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (words.length) {
    setTimeout(typeEffect, 500);
  }
});

const btn = document.querySelector("#submit");
const message = document.querySelector(".msg");
const form = document.querySelector(".registration-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // SHOW MESSAGE
  message.classList.add("show");

  // HIDE MESSAGE AFTER 3 SECONDS
  setTimeout(() => {
    message.classList.remove("show");
  }, 3000);

  // RESET FORM
  form.reset();
});
