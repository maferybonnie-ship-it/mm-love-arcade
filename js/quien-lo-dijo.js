
const quotes = [
  // MAFER 🎀
  { text: "Dice que va a hacer algo tranquilamente y termina haciéndolo todo de golpe.", answer: "MAFER" },
  { text: "Puede cambiar de opinión cinco veces en diez minutos.", answer: "MAFER" },
  { text: "Se emociona muchísimo cuando una idea le encanta.", answer: "MAFER" },
  { text: "Quiere que todo quede exactamente como lo imaginó.", answer: "MAFER" },
  { text: "Cuando algo le molesta, se le nota inmediatamente.", answer: "MAFER" },
  { text: "Puede pasar de estar seria a estar haciendo bromas.", answer: "MAFER" },
  { text: "Tiene una nueva idea y ya quiere empezar a hacerla.", answer: "MAFER" },
  { text: "Si escucha una canción que le encanta, la pone en repetición.", answer: "MAFER" },
  { text: "Dice que ya terminó, pero todavía quiere cambiar un detalle.", answer: "MAFER" },
  { text: "Se puede obsesionar con una nueva estética de un día para otro.", answer: "MAFER" },
  { text: "Cuando quiere algo, tiene que ser ahora mismo.", answer: "MAFER" },
  { text: "Puede hacer un drama por algo pequeño y después reírse.", answer: "MAFER" },
  { text: "Tiene mil cosas en la cabeza al mismo tiempo.", answer: "MAFER" },
  { text: "Dice que no necesita ayuda, pero sí quiere que la acompañen.", answer: "MAFER" },
  { text: "Se emociona cuando algo le queda tal como quería.", answer: "MAFER" },
  { text: "Puede pasar horas perfeccionando un proyecto.", answer: "MAFER" },
  { text: "Tiene ocurrencias que aparecen de la nada.", answer: "MAFER" },
  { text: "Si algo le da curiosidad, quiere investigar hasta entenderlo.", answer: "MAFER" },
  { text: "Le encanta imaginar cómo podría quedar algo antes de hacerlo.", answer: "MAFER" },
  { text: "Puede estar escuchando música y olvidarse de todo lo demás.", answer: "MAFER" },
  { text: "Cuando se enoja, necesita un ratito para ordenar sus ideas.", answer: "MAFER" },
  { text: "Quiere que las cosas tengan su propio estilo.", answer: "MAFER" },
  { text: "Dice 'una última cosa' y aparecen otras diez.", answer: "MAFER" },
  { text: "Si se le ocurre un plan, ya está imaginando todos los detalles.", answer: "MAFER" },

  // MATÍAS 💜
  { text: "Puede convertir cualquier momento en una broma.", answer: "MATIAS" },
  { text: "Es capaz de decir 'te quiero' sin que nadie se lo pida.", answer: "MATIAS" },
  { text: "Se emociona cuando aparece una aventura nueva.", answer: "MATIAS" },
  { text: "Puede ponerse sensible con algo que le importa mucho.", answer: "MATIAS" },
  { text: "Tiene paciencia para escuchar las ocurrencias de Mafer.", answer: "MATIAS" },
  { text: "Le gusta demostrar cariño con pequeños detalles.", answer: "MATIAS" },
  { text: "Puede estar haciendo bromas y de pronto ponerse tierno.", answer: "MATIAS" },
  { text: "Si hay un plan divertido, probablemente quiera participar.", answer: "MATIAS" },
  { text: "Le gusta hacer reír a las personas que quiere.", answer: "MATIAS" },
  { text: "Puede recordar un detalle pequeño que alguien le contó.", answer: "MATIAS" },
  { text: "A veces se ríe incluso cuando intenta mantenerse serio.", answer: "MATIAS" },
  { text: "Si Mafer tiene una idea nueva, termina escuchando todo el plan.", answer: "MATIAS" },
  { text: "Es cariñoso incluso en los momentos más inesperados.", answer: "MATIAS" },
  { text: "Puede emocionarse con una salida o una experiencia diferente.", answer: "MATIAS" },
  { text: "Cuando quiere a alguien, se lo hace saber.", answer: "MATIAS" },
  { text: "Tiene un lado sensible que no siempre muestra al principio.", answer: "MATIAS" },
  { text: "Puede seguirle el juego a Mafer aunque la idea sea inesperada.", answer: "MATIAS" },
  { text: "Le gusta pasar tiempo haciendo cosas divertidas.", answer: "MATIAS" },
  { text: "A veces intenta hacer reír justo cuando Mafer está seria.", answer: "MATIAS" },
  { text: "Puede ser aventurero y lanzarse a probar algo nuevo.", answer: "MATIAS" },
  { text: "No pierde la oportunidad de decir algo bonito.", answer: "MATIAS" },
  { text: "Tiene una forma cariñosa de demostrar que está pendiente.", answer: "MATIAS" },
  { text: "Puede soportar muchas ocurrencias y todavía pedir otra.", answer: "MATIAS" },
  { text: "Aunque esté bromeando, también sabe ponerse sentimental.", answer: "MATIAS" }
];

let score = 0;
let round = 1;
let currentQuote = null;
let shuffledDeck = [];
let lastQuote = null;
let answered = false;

const quoteElement = document.getElementById("quote");
const scoreElement = document.getElementById("score");
const roundElement = document.getElementById("round");
const messageElement = document.getElementById("message");

const maferButton = document.getElementById("maferButton");
const matiasButton = document.getElementById("matiasButton");
const nextButton = document.getElementById("nextButton");

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function refillDeck() {
  shuffledDeck = shuffle(quotes);

  // Evita repetir inmediatamente la última frase de la vuelta anterior.
  if (
    shuffledDeck.length > 1 &&
    shuffledDeck[0].text === lastQuote
  ) {
    [shuffledDeck[0], shuffledDeck[1]] =
      [shuffledDeck[1], shuffledDeck[0]];
  }
}

function loadQuote() {
  if (shuffledDeck.length === 0) {
    refillDeck();
  }

  currentQuote = shuffledDeck.pop();
  lastQuote = currentQuote.text;

  quoteElement.textContent = `"${currentQuote.text}"`;
  messageElement.textContent = "¿MAFER O MATÍAS? 👀";

  answered = false;

  maferButton.disabled = false;
  matiasButton.disabled = false;
  nextButton.disabled = true;

  maferButton.style.opacity = "1";
  matiasButton.style.opacity = "1";

  roundElement.textContent = round;
  scoreElement.textContent = score;
}

function checkAnswer(answer) {
  if (answered) return;

  answered = true;

  maferButton.disabled = true;
  matiasButton.disabled = true;

  if (answer === currentQuote.answer) {
    score += 10;
    messageElement.textContent = "¡LO SABÍAS! +10 PUNTOS 💗";
  } else {
    messageElement.textContent =
      `¡JAJAJA! Esta vez era ${currentQuote.answer} 💫`;
  }

  scoreElement.textContent = score;
  nextButton.disabled = false;
}

function nextRound() {
  if (!answered) return;

  round++;
  loadQuote();
}

function restartGame() {
  score = 0;
  round = 1;
  shuffledDeck = [];
  lastQuote = null;

  loadQuote();
}

maferButton.addEventListener("click", () => {
  checkAnswer("MAFER");
});

matiasButton.addEventListener("click", () => {
  checkAnswer("MATIAS");
});

nextButton.addEventListener("click", nextRound);

document.getElementById("backMenu").addEventListener("click", () => {
  window.location.href = "../pages/menu.html";
});

loadQuote();
