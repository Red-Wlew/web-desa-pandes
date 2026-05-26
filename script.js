document.addEventListener("DOMContentLoaded", () => {
    const welcomeElement = document.getElementById("welcome-text");
    const jam = new Date().getHours();
    let salam = "Selamat Datang";

    if (jam >= 5 && jam < 11) {
        salam = "Selamat Pagi ☀️";
    } else if (jam >= 11 && jam < 15) {
        salam = "Selamat Siang 🌤️";
    } else if (jam >= 15 && jam < 18) {
        salam = "Selamat Sore 🌅";
    } else {
        salam = "Selamat Malam 🌙";
    }

    if (welcomeElement) {
        welcomeElement.innerText = `${salam} Selamat Datang`;
    }
});

const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev-slide');
const nextBtn = document.getElementById('next-slide');
let currentSlide = 0;
const slideInterval = 5000;

function showSlide(index) {
    slides[currentSlide].classList.remove('active');

    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetTimer();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetTimer();
});

let autoSlide = setInterval(nextSlide, slideInterval);

function resetTimer() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, slideInterval);
}

