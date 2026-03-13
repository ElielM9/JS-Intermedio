// Intersecion Observer: Permite saber cuándo un elemento de la página es visible para el usuario

document.addEventListener(`DOMContentLoaded`, () => {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      console.log(`El elemento es visible`);
    }
  });

  observer.observe(document.querySelector(`.premium`));
});
