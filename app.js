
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

      AOS.init({
    duration: 800,   // animation speed
    once: true,      // scroll back par dobara repeat na ho
  });
  

 document.getElementById("scrollArrow").addEventListener("click", function () {
    document.getElementById("target-section").scrollIntoView({
      behavior: "smooth"
    });
  });

  
  

   
 