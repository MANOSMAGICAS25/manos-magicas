// Año en footer
document.getElementById("year").textContent = new Date().getFullYear();

// Carrusel automático
let slides = document.querySelectorAll(".slide");
let index = 0;
setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 4000);

// WhatsApp directo
const phoneNumber = "5493875904320"; // Reemplazar con tu número
document.getElementById("ctaHero").href = https://wa.me/${phoneNumber};
document.getElementById("floatWA").href = https://wa.me/${phoneNumber};

// Formulario
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("¡Gracias! Te responderemos pronto.");
});