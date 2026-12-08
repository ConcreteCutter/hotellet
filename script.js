document.addEventListener("DOMContentLoaded", () => {
  // 1. Hamburgermeny för mobil
  const menuToggle = document.querySelector(".menu-toggle");
  const navList = document.querySelector(".nav-list");

  if (menuToggle && navList) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      navList.classList.toggle("is-open", !expanded);
    });
  }

  // 2. arusell på Sevärdheter-sidan
  const slides = [
    {
      src: "images/bild-pa-saluhall.webp",
      alt: "Besökare som strosar bland matstånd i Gamla Saluhallen",
      caption: "Gamla Saluhallen – lokala delikatesser fem minuter bort."
    },
    {
      src: "images/bild-pa-havet.webp",
      alt: "Granitklippor och havsutsikt vid skärgården nära hotellet",
      caption: "Klipporna vid Västervik – lugn havsbris och solnedgång."
    }
  ];

  const carouselImg = document.getElementById("carousel-img");
  const carouselCaption = document.getElementById("carousel-caption");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");
  let currentIndex = 0;

  function renderSlide(index) {
    if (!carouselImg || !carouselCaption) return;
    currentIndex = (index + slides.length) % slides.length;
    carouselImg.src = slides[currentIndex].src;
    carouselImg.alt = slides[currentIndex].alt;
    carouselCaption.textContent = slides[currentIndex].caption;
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => renderSlide(currentIndex + 1));
  }

  // 3. Bokningsformulär
  const bookingForm = document.getElementById("booking-form");
  const formStatus = document.getElementById("form-status");

  if (bookingForm && formStatus) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const gdprYes = document.getElementById("gdpr-ja");
      const firstName = document.getElementById("firstname")?.value.trim();

      if (gdprYes && !gdprYes.checked) {
        formStatus.hidden = false;
        formStatus.textContent = "Du behöver välja 'Ja' för GDPR-samtycke för att skicka bokningsförfrågan.";
        return;
      }

      formStatus.hidden = false;
      formStatus.textContent = `Tack ${firstName || "gäst"}! Din bokningsförfrågan är registrerad (demo).`;
      bookingForm.reset();
    });
  }
});