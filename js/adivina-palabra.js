
const questions = [
  { word: "MAFER", hint: "La creadora de este arcade 💗", category: "M&M" },
  { word: "MATIAS", hint: "Un nombre especial de este arcade ✨", category: "M&M" },
  { word: "CORAZON", hint: "Late dentro de nuestro pecho ❤️", category: "AMOR" },
  { word: "SONRISA", hint: "Aparece cuando algo te hace feliz 😊", category: "FELICIDAD" },
  { word: "ABRAZO", hint: "Una muestra de cariño con los brazos 💞", category: "AMOR" },
  { word: "ESTRELLA", hint: "Brilla en el cielo durante la noche ⭐", category: "UNIVERSO" },
  { word: "MUSICA", hint: "Tiene ritmo, melodía y canciones 🎵", category: "ARTE" },
  { word: "AMISTAD", hint: "Un vínculo especial entre personas 💗", category: "AMOR" },
  { word: "MARIPOSA", hint: "Insecto con alas de colores 🦋", category: "NATURALEZA" },
  { word: "CHOCOLATE", hint: "Dulce que puede ser oscuro o con leche 🍫", category: "COMIDA" },
  { word: "LUNA", hint: "Acompaña a la Tierra durante la noche 🌙", category: "UNIVERSO" },
  { word: "FLORES", hint: "Plantas que suelen tener pétalos 🌸", category: "NATURALEZA" },
  { word: "VERANO", hint: "Estación conocida por sus días cálidos ☀️", category: "ESTACIONES" },
  { word: "GATITO", hint: "Pequeño animal que maúlla 🐱", category: "ANIMALES" },
  { word: "DULZURA", hint: "Cualidad de alguien amable y tierno 🍬", category: "CUALIDADES" }
];

let currentQuestion;
let score = 0;
let level = 1;
let lives = 3;
let selectedLetters = [];
let usedQuestions = [];
let locked = false;

const scoreElement = document.getElementById("score");
const levelElement = document.getElementById("level");
const livesElement = document.getElementById("lives");
const hintElement = document.getElementById("hint");
const categoryElement = document.getElementById("category");
const slotsElement = document.getElementById("answerSlots");
const lettersElement = document.getElementById("letterButtons");
const messageElement = document.getElementById("message");
const nextButton = document.getElementById("nextButton");

function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function updateStats() {
  scoreElement.textContent = score;
  levelElement.textContent = level;
  livesElement.textContent = "❤️".repeat(lives) + "🖤".repeat(3 - lives);
}

function loadQuestion() {
  if (lives <= 0) {
    endGame();
    return;
  }

  if (usedQuestions.length === questions.length) {
    usedQuestions = [];
  }

  const available = questions.filter(q => !usedQuestions.includes(q.word));

  currentQuestion = available[Math.floor(Math.random() * available.length)];
  usedQuestions.push(currentQuestion.word);

  selectedLetters = [];
  locked = false;

  hintElement.textContent = currentQuestion.hint;
  categoryElement.textContent = "CATEGORÍA: " + currentQuestion.category;
  messageElement.textContent = "¡Tú puedes! 💗";

  nextButton.disabled = true;
  nextButton.textContent = "SIGUIENTE ✨";

  renderSlots();
  renderLetters();
  updateStats();
}

function renderSlots() {
  slotsElement.innerHTML = "";

  for (let i = 0; i < currentQuestion.word.length; i++) {
    const slot = document.createElement("div");
    slot.className = "answer-slot";
    slot.textContent = selectedLetters[i]?.letter || "";
    slotsElement.appendChild(slot);
  }
}

function renderLetters() {
  lettersElement.innerHTML = "";

  const extraLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    .split("")
    .filter(letter => !currentQuestion.word.includes(letter));

  const randomExtras = shuffle(extraLetters).slice(0, 6);

  const allLetters = shuffle([
    ...currentQuestion.word.split(""),
    ...randomExtras
  ]);

  allLetters.forEach((letter, index) => {
    const button = document.createElement("button");

    button.className = "letter-button";
    button.textContent = letter;
    button.type = "button";

    button.addEventListener("click", () => selectLetter(letter, index, button));

    lettersElement.appendChild(button);
  });
}

function selectLetter(letter, index, button) {
  if (locked || selectedLetters.length >= currentQuestion.word.length) return;

  selectedLetters.push({ letter, index, button });
  button.disabled = true;

  renderSlots();

  if (selectedLetters.length === currentQuestion.word.length) {
    checkAnswer();
  }
}

function checkAnswer() {
  const answer = selectedLetters.map(item => item.letter).join("");

  if (answer === currentQuestion.word) {
    locked = true;
    score += 10;
    level++;

    messageElement.textContent = "¡¡CORRECTOOOO!! 🎉💗";
    nextButton.disabled = false;
    nextButton.textContent = "SIGUIENTE ✨";

    updateStats();
  } else {
    lives--;
    locked = true;

    messageElement.textContent = "¡Casi! Inténtalo en la siguiente 💕";
    nextButton.disabled = false;

    updateStats();
  }
}

function eraseAnswer() {
  if (locked) return;

  selectedLetters.forEach(item => {
    item.button.disabled = false;
  });

  selectedLetters = [];
  renderSlots();

  messageElement.textContent = "¡Inténtalo otra vez! 💗";
}

function endGame() {
  locked = true;
  hintElement.textContent = "¡Terminó la partida!";
  categoryElement.textContent = "FIN DEL JUEGO";
  slotsElement.innerHTML = "";
  lettersElement.innerHTML = "";
  messageElement.textContent = `Puntuación final: ${score} puntos 💗`;

  nextButton.disabled = false;
  nextButton.textContent = "VOLVER A JUGAR";
}

function nextQuestion() {
  if (lives <= 0) {
    score = 0;
    level = 1;
    lives = 3;
    usedQuestions = [];
  }

  loadQuestion();
}

document.getElementById("eraseButton").addEventListener("click", eraseAnswer);
nextButton.addEventListener("click", nextQuestion);

document.getElementById("backMenu").addEventListener("click", () => {
  window.location.href = "../pages/menu.html";
});

loadQuestion();
