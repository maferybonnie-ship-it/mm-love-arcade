
const quotes = [
  { text: "Siempre hay que seguir intentando ✨", answer: "MAFER" },
  { text: "Me encanta escuchar música 🎧", answer: "MATIAS" },
  { text: "Las cosas bonitas llevan tiempo 💗", answer: "MAFER" },
  { text: "Un buen día empieza con una sonrisa 😊", answer: "MATIAS" },
  { text: "El rosa nunca pasa de moda 🎀", answer: "MAFER" },
  { text: "La música mejora cualquier momento 🎵", answer: "MATIAS" },
  { text: "Me gustan las sorpresas ✨", answer: "MAFER" },
  { text: "Hay que disfrutar cada momento 🌟", answer: "MATIAS" },
  { text: "Los detalles pequeños también importan 💞", answer: "MAFER" },
  { text: "Nunca hay que dejar de aprender 🦋", answer: "MATIAS" },
  { text: "Un poquito de brillo nunca sobra 💎", answer: "MAFER" },
  { text: "Los videojuegos son divertidos 🎮", answer: "MATIAS" }
];

let score = 0;
let round = 1;
let currentQuote = null;
let usedQuotes = [];
let answered = false;

const quoteElement = document.getElementById("quote");
const scoreElement = document.getElementById("score");
const roundElement = document.getElementById("round");
const messageElement = document.getElementById("message");

const maferButton = document.getElementById("maferButton");
const matiasButton = document.getElementById("matiasButton");
const nextButton = document.getElementById("nextButton");

function loadQuote() {
  if (usedQuotes.length === quotes.length) {
    usedQuotes = [];
  }

  let available = quotes.filter(q => !usedQuotes.includes(q));
  currentQuote = available[Math.floor(Math.random() * available.length)];

  usedQuotes.push(currentQuote);

  quoteElement.textContent = `"${currentQuote.text}"`;
  messageElement.textContent = "¡Elige tu respuesta! ✨";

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
    messageElement.textContent = "¡CORRECTOOO! +10 puntos 💗";
  } else {
    messageElement.textContent =
      `¡Ups! La respuesta era ${currentQuote.answer} 💫`;
  }

  scoreElement.textContent = score;
  nextButton.disabled = false;
}

function nextRound() {
  if (!answered) return;

  if (round >= 12) {
    quoteElement.textContent = "¡Terminaste las 12 rondas! 🎉";
    messageElement.textContent = `Tu puntuación final: ${score} puntos 💗`;
    nextButton.textContent = "JUGAR OTRA VEZ";
    nextButton.disabled = false;
    nextButton.onclick = restartGame;
    return;
  }

  round++;
  loadQuote();
}

function restartGame() {
  score = 0;
  round = 1;
  usedQuotes = [];

  nextButton.textContent = "SIGUIENTE →";
  nextButton.onclick = nextRound;

  loadQuote();
}

maferButton.addEventListener("click", () => checkAnswer("MAFER"));
matiasButton.addEventListener("click", () => checkAnswer("MATIAS"));
nextButton.addEventListener("click", nextRound);

document.getElementById("backMenu").addEventListener("click", () => {
  window.location.href = "../pages/menu.html";
});

loadQuote();
