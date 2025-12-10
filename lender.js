 const slider = document.getElementById("slider");
  const rightArrow = document.getElementById("rightArrow");
  const leftArrow = document.getElementById("leftArrow");

  // Desktop Arrows
  rightArrow.addEventListener("click", () => {
    slider.scrollBy({ left: 330, behavior: "smooth" });
  });

  leftArrow.addEventListener("click", () => {
    slider.scrollBy({ left: -330, behavior: "smooth" });
  });

  // Mobile Slider Logic
  const cards = [
    "Create ideal borrower profile",
    "Receive Matches",
    "Fund the Deal",
    "Monitor Automatically"
  ];

  const descriptions = [
    "Choose your ideal borrower profile.",
    "View borrower profiles that meet rules.",
    "Submit your offer & finalize funding.",
    "Get alerts and risk flags."
  ];

  let index = 0;
  const mobileSlide = document.getElementById("mobileSlide");
  const dotsContainer = document.getElementById("dots");

  function renderMobileSlide(i) {
    mobileSlide.innerHTML = `
      <div class="card w-full bg-white p-10 rounded-lg shadow transition-all duration-300">
        <div class="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-6">✔</div>
        <h3 class="font-semibold text-[18px] mb-2">${cards[i]}</h3>
        <p class="text-gray-600">${descriptions[i]}</p>
      </div>
    `;

    updateDots(i);
  }

  function updateDots(active) {
    dotsContainer.innerHTML = "";
    cards.forEach((_, i) => {
      dotsContainer.innerHTML += `
        <div onclick="goToSlide(${i})" 
             class="w-3 h-3 rounded-full ${i === active ? 'bg-white' : 'bg-gray-500'} cursor-pointer"></div>
      `;
    });
  }

  function goToSlide(i) {
    index = i;
    renderMobileSlide(i);
  }

  renderMobileSlide(0);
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
