const slides = document.querySelector('.slides');
const slideCount = document.querySelectorAll('.slide').length;
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
const dots = document.querySelectorAll('.dot');
let current = 0;
let timer;

function showSlide(index) {
  if (index < 0) {
    index = slideCount - 1;
  }

  if (index >= slideCount) {
    index = 0;
  }

  current = index;
  slides.style.transform = 'translateX(-' + current * 100 + '%)';

  dots.forEach(function (dot, i) {
    if (i === current) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function startAuto() {
  timer = setInterval(function () {
    showSlide(current + 1);
  }, 5000);
}

function resetAuto() {
  clearInterval(timer);
  startAuto();
}

nextBtn.addEventListener('click', function () {
  showSlide(current + 1);
  resetAuto();
});

prevBtn.addEventListener('click', function () {
  showSlide(current - 1);
  resetAuto();
});

dots.forEach(function (dot, i) {
  dot.addEventListener('click', function () {
    showSlide(i);
    resetAuto();
  });
});

startAuto();
