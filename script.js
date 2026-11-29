// Logika Navigasi Slide Presentasi
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageIndicator = document.getElementById('pageIndicator');

function updateNav() {
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });

    pageIndicator.innerText = `Halaman ${currentSlide + 1} / ${slides.length}`;
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
}

function changeSlide(direction) {
    currentSlide += direction;
    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide >= slides.length) currentSlide = slides.length - 1;
    updateNav();
}

function goToSlide(index) {
    currentSlide = index;
    updateNav();
}

// Navigasi Keyboard (Panah Kiri & Kanan)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.code === 'Space') {
        if (currentSlide < slides.length - 1) changeSlide(1);
    } else if (e.key === 'ArrowLeft') {
        if (currentSlide > 0) changeSlide(-1);
    }
});

updateNav();

// LOGIKA ANIMASI MENGETIK & HAPUS PER HURUF (TYPEWRITER & BACKSPACE EFFECT)
const words = ["SELAMAT DATANG DI KELOMPOK 1", "KELOMPOK 1 SOLID", "KELOMPOK 1 KREATIF"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById("typewriter");

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 60 : 110;

    if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});