// Loader

window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// Typing Effect

const words = [
  "Full Stack Developer",
  "Frontend Developer",
  "UI Designer"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {

  currentWord = words[i];

  if (!isDeleting) {
    document.querySelector(".typing").textContent =
      currentWord.substring(0, j++);

    if (j > currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }

  } else {

    document.querySelector(".typing").textContent =
      currentWord.substring(0, j--);

    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();

// Scroll Reveal

function reveal() {

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {

    const windowHeight = window.innerHeight;
    const top = el.getBoundingClientRect().top;

    if (top < windowHeight - 100) {
      el.classList.add("active");
    }

  });

}

window.addEventListener("scroll", reveal);
reveal();

// Navbar Active Links

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }

  });

});

// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Scroll Top Button

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

  if (window.scrollY > 400) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }

});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
});

// Scroll Progress Bar

window.addEventListener("scroll", () => {

  let scrollTop = document.documentElement.scrollTop;
  let scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  let progress = (scrollTop / scrollHeight) * 100;

  document.getElementById("progress-bar").style.width =
    progress + "%";

});