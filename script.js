const cursor = document.getElementById('custom-cursor');
const cursorImg = document.getElementById('cursor-img');
const cards = document.querySelectorAll('.card');

// Mover el círculo siguiendo el puntero del mouse
document.addEventListener('mousemove', (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

// Mostrar u ocultar la imagen al entrar/salir de cada tarjeta
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const imgSrc = card.getAttribute('data-img');
    if (imgSrc) {
      cursorImg.src = imgSrc;
      cursor.classList.add('visible');
    }
  });

  card.addEventListener('mouseleave', () => {
    cursor.classList.remove('visible');
  });
});