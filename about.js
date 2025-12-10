document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".fade-up, .fade-left, .fade-right");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-show");
      }
    });
  }, { threshold: 0.2 });

  items.forEach(el => observer.observe(el));
});


// -------------------- SLIDER --------------------
const slider = document.getElementById("slider");

document.getElementById("right").onclick = () => {
  slider.scrollBy({ left: 350, behavior: "smooth" });
};

document.getElementById("left").onclick = () => {
  slider.scrollBy({ left: -350, behavior: "smooth" });
};


  // const menuBtn = document.getElementById("menuBtn");
  // const mobileMenu = document.getElementById("mobileMenu");

  // menuBtn.addEventListener("click", () => {
  //   mobileMenu.classList.toggle("hidden");
  // });



   const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // ===== DESKTOP DROPDOWN =====
  const desktopDropBtn = document.getElementById("desktopDropBtn");
  const desktopDropMenu = document.getElementById("desktopDropMenu");

  desktopDropBtn.addEventListener("click", () => {
    desktopDropMenu.classList.toggle("hidden");
  });

  // ===== MOBILE DROPDOWN =====
  const mobileDropBtn = document.getElementById("mobileDropBtn");
  const mobileDropMenu = document.getElementById("mobileDropMenu");

  mobileDropBtn.addEventListener("click", () => {
    mobileDropMenu.classList.toggle("hidden");
  });