const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");
const profileImg = document.getElementById("profile-img");
const photoFallback = document.getElementById("photo-fallback");

profileImg.addEventListener("error", () => {
  profileImg.hidden = true;
  photoFallback.hidden = false;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusText.textContent = "Thanks! Your message has been sent.";
  form.reset();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
