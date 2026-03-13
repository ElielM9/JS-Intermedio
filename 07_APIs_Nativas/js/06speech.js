// Speech API

// Ejemplo:
const salida = document.querySelector(`#salida`);
const microfono = document.querySelector(`#microfono`);

microfono.addEventListener(`click`, ejecutarSpeechAPI);

function ejecutarSpeechAPI() {
  const speechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognizer = new speechRecognition();

  recognizer.start();

  recognizer.onstart = () => {
    salida.classList.add(`mostrar`);
    salida.textContent = `Escuchando...`;
  };

  recognizer.onspeechend = () => {
    salida.textContent = `Dejó de grabar`;
    recognizer.stop();
  };

  recognizer.onresult = () => {
    console.log(e.results[0][0]);

    const { confidence, transcript } = e.results[0][0];
    salida.textContent = `Confidence: ${
      confidence * 100
    }% - Transcript: ${transcript}`;
  };
}
