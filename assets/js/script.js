// Animación al hacer scroll
const elementos = document.querySelectorAll('.fade-in');

function mostrarElementos() {
  elementos.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', mostrarElementos);
window.addEventListener('load', mostrarElementos);

function mostrarBienvenida() {
    alert("¡Gracias por tu interés! Pronto activaremos el acceso al material detallado del curso.");
}