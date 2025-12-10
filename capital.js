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
  
  
    AOS.init({
    duration: 800,   // animation speed
    once: true,      // scroll back par dobara repeat na ho
  });
  


  
  const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  item.querySelector(".faq-question").addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

  function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach((el) => {
      let top = el.getBoundingClientRect().top;
      let windowHeight = window.innerHeight;

      if (top < windowHeight - 100) {
        el.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();