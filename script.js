const RAZORPAY_LINK = "https://rzp.io/rzp/clearglowblueprint";

document.querySelectorAll("[data-payment-link]").forEach((link) => {
  link.href = RAZORPAY_LINK;
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const stickyCta = document.querySelector(".sticky-cta");
const hero = document.querySelector(".hero");

if (stickyCta && hero) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      stickyCta.classList.toggle("is-visible", !entry.isIntersecting);
    },
    { threshold: 0.05 }
  );
  observer.observe(hero);
}

const carousel = document.querySelector(".preview-carousel");
const prev = document.querySelector(".carousel-btn.prev");
const next = document.querySelector(".carousel-btn.next");

function moveCarousel(direction) {
  if (!carousel) return;
  const distance = carousel.clientWidth * 0.84 * direction;
  carousel.scrollBy({ left: distance, behavior: "smooth" });
}

if (prev && next) {
  prev.addEventListener("click", () => moveCarousel(-1));
  next.addEventListener("click", () => moveCarousel(1));
}

const testimonialCarousel = document.querySelector(".testimonial-carousel");
const testimonialPrev = document.querySelector(".testimonial-prev");
const testimonialNext = document.querySelector(".testimonial-next");

function moveTestimonials(direction = 1) {
  if (!testimonialCarousel) return;
  const card = testimonialCarousel.querySelector(".testimonial-card");
  const gap = 14;
  const distance = (card ? card.getBoundingClientRect().width + gap : testimonialCarousel.clientWidth * 0.86) * direction;
  testimonialCarousel.scrollBy({ left: distance, behavior: "smooth" });
}

if (testimonialPrev && testimonialNext) {
  testimonialPrev.addEventListener("click", () => moveTestimonials(-1));
  testimonialNext.addEventListener("click", () => moveTestimonials(1));
}

if (testimonialCarousel) {
  window.setInterval(() => {
    const nearEnd =
      testimonialCarousel.scrollLeft + testimonialCarousel.clientWidth >=
      testimonialCarousel.scrollWidth - 8;

    if (nearEnd) {
      testimonialCarousel.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      moveTestimonials(1);
    }
  }, 10000);
}

const counters = document.querySelectorAll(".count-up");

function animateCounter(counter) {
  const target = Number(counter.dataset.target || 0);
  const decimals = Number(counter.dataset.decimals || 0);
  const suffix = counter.dataset.suffix || "";
  const duration = 1500;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    counter.textContent = `${value.toFixed(decimals)}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = `${target.toFixed(decimals)}${suffix}`;
    }
  }

  requestAnimationFrame(update);
}

if (counters.length) {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}
