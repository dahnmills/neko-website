const BOOKING_URL = "#";

const root = document.documentElement;
const bookingLinks = document.querySelectorAll("[data-booking-cta]");
const bookingStatus = document.querySelector("#booking-status");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".wordmark span").forEach((word) => {
  word.dataset.noise = word.textContent;
});

const hasBookingUrl = BOOKING_URL && BOOKING_URL !== "#";

bookingLinks.forEach((link) => {
  link.href = hasBookingUrl ? BOOKING_URL : "#booking-status";

  link.addEventListener("click", (event) => {
    if (hasBookingUrl) return;

    event.preventDefault();
    bookingStatus.textContent = "Calendar link pending. Add the final scheduler URL in script.js to activate booking.";
    bookingStatus.classList.add("is-active");
    bookingStatus.setAttribute("tabindex", "-1");
    bookingStatus.focus({ preventScroll: true });
  });
});

let pointerFrame = 0;

window.addEventListener(
  "pointermove",
  (event) => {
    if (reducedMotion.matches) return;

    window.cancelAnimationFrame(pointerFrame);
    pointerFrame = window.requestAnimationFrame(() => {
      root.style.setProperty("--pointer-x", `${(event.clientX / window.innerWidth) * 100}%`);
      root.style.setProperty("--pointer-y", `${(event.clientY / window.innerHeight) * 100}%`);
    });
  },
  { passive: true }
);
