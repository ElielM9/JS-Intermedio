// Full Sreen en JS

// Ejemplo:
const abrirBtn = document.querySelector(`#abrir-pantalla-completa`);
const salirBtn = document.querySelector(`#salir-pantalla-completa`);

abrirBtn.addEventListener(`click`, fullScreen);
salirBtn.addEventListener(`click`, exitFullscreen);

function fullScreen() {
  document.documentElement.requestFullscreen();
}

function exitFullscreen() {
  document.exitFullscreen();
}
