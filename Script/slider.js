let slideIndex = 0;
const slides = document.getElementsByClassName('slide');
const dots = document.getElementsByClassName('dot');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let timer;

function showSlide(n) {
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = 'none';
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    slides[slideIndex].style.display = 'block';
    dots[slideIndex].classList.add('active');
}

function nextSlide() {
    slideIndex++;
    showSlide(slideIndex);
    resetTimer();
}

function prevSlide() {
    slideIndex--;
    showSlide(slideIndex);
    resetTimer();
}

function currentSlide(n) {
    slideIndex = n;
    showSlide(slideIndex);
    resetTimer();
}

function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        slideIndex++;
        showSlide(slideIndex);
    }, 3500);
}

prev.addEventListener('click', prevSlide);
next.addEventListener('click', nextSlide);
for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener('click', () => currentSlide(i));
}

showSlide(slideIndex);
timer = setInterval(() => {
    slideIndex++;
    showSlide(slideIndex);
}, 3500);