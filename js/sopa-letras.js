
const themes = [
  {
    title: "MAFER EN MODO Y2K 🎀",
    phrase: "Brillo, estilo y mil ideas: ¡así es Mafer!",
    words: ["MAFER", "ROSA", "BRILLO", "MODA", "ESTILO", "MUSICA", "CREATIVA", "ESPONTANEA"]
  },
  {
    title: "MATIAS CORE 💜",
    phrase: "Un poquito de bromas y mucho corazón.",
    words: ["MATIAS", "RISAS", "BROMAS", "AVENTURA", "PACIENTE", "SENSIBLE", "SONRISA", "CARIÑOSO"]
  },
  {
    title: "AMOR Y DETALLES 💗",
    phrase: "Los pequeños detalles también crean recuerdos.",
    words: ["BESOS", "ABRAZOS", "CARIÑO", "CORAZON", "JUNTOS", "TEQUIERO", "SONRISA", "DETALLES"]
  },
  {
    title: "PLANES JUNTOS ✨",
    phrase: "Cada momento puede convertirse en una aventura.",
    words: ["AVENTURA", "VIAJES", "PASEOS", "FOTOS", "RISAS", "MOMENTOS", "SORPRESA", "RECUERDOS"]
  },
  {
    title: "MUSIC VIBES 🎧",
    phrase: "Una buena canción cambia todo el mood.",
    words: ["CANCION", "RITMO", "MELODIA", "ARTISTA", "PLAYLIST", "BAILE", "SONIDO", "RAP"]
  },
  {
    title: "PERSONALIDAD MAFER 💅",
    phrase: "Ideas por mil y emociones a todo volumen.",
    words: ["IMPULSIVA", "CURIOSA", "INTENSA", "CREATIVA", "ENERGIA", "IDEAS", "RISAS", "ESTILO"]
  },
  {
    title: "PERSONALIDAD MATIAS 🌙",
    phrase: "Divertido, atento y con su propio estilo.",
    words: ["DIVERTIDO", "SENSIBLE", "PACIENTE", "AVENTURERO", "CARIÑOSO", "ATENTO", "BROMISTA", "SONRISA"]
  },
  {
    title: "RECUERDOS ESPECIALES 📸",
    phrase: "Hay momentos que merecen quedarse para siempre.",
    words: ["RECUERDOS", "MOMENTOS", "FOTOS", "CARTAS", "REGALOS", "SORPRESA", "HISTORIAS", "JUNTOS"]
  },
  {
    title: "PINK Y2K WORLD 🦋",
    phrase: "Mucho rosa, brillo y energía.",
    words: ["BRILLO", "ROSA", "GLAM", "MODA", "ESTILO", "ESTRELLA", "CORAZON", "MARIPOSA"]
  },
  {
    title: "RISAS Y LOCURAS 🤭",
    phrase: "Porque juntos siempre hay algo de qué reírse.",
    words: ["RISAS", "CHISTES", "BROMAS", "LOCURAS", "DIVERSION", "SONRISA", "JUEGOS", "AMIGOS"]
  }
];

const SIZE = 10;

let grid = [];
let placements = [];
let selected = [];
let foundWords = [];
let activeWords = [];
let currentTheme = null;
let lastThemeIndex = -1;
let seconds = 0;
let timerInterval = null;

const gridElement = document.getElementById("letterGrid");
const wordList = document.getElementById("wordList");
const message = document.getElementById("message");
const themeTitle = document.getElementById("themeTitle");
const themePhrase = document.getElementById("themePhrase");

function normalizeWord(word) {
  return word
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Z]/gi, "")
    .toUpperCase();
}

function randomLetter() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return letters[Math.floor(Math.random() * letters.length)];
}

function chooseTheme() {
  let index;

  do {
    index = Math.floor(Math.random() * themes.length);
  } while (index === lastThemeIndex);

  lastThemeIndex = index;
  currentTheme = themes[index];
  activeWords = currentTheme.words.map(normalizeWord);
}

function createGrid() {
  grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(""));
  placements = [];

  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [-1, 1]
  ];

  activeWords.forEach(word => {
    let placed = false;
    let attempts = 0;

    while (!placed && attempts < 1000) {
      attempts++;

      const [dr, dc] =
        directions[Math.floor(Math.random() * directions.length)];

      const row = Math.floor(Math.random() * SIZE);
      const col = Math.floor(Math.random() * SIZE);

      const endRow = row + dr * (word.length - 1);
      const endCol = col + dc * (word.length - 1);

      if (
        endRow < 0 || endRow >= SIZE ||
        endCol < 0 || endCol >= SIZE
      ) continue;

      let canPlace = true;

      for (let i = 0; i < word.length; i++) {
        const r = row + dr * i;
        const c = col + dc * i;

        if (grid[r][c] !== "" && grid[r][c] !== word[i]) {
          canPlace = false;
          break;
        }
      }

      if (!canPlace) continue;

      const cells = [];

      for (let i = 0; i < word.length; i++) {
        const r = row + dr * i;
        const c = col + dc * i;

        grid[r][c] = word[i];
        cells.push(`${r}-${c}`);
      }

      placements.push({ word, cells });
      placed = true;
    }
  });

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (!grid[r][c]) {
        grid[r][c] = randomLetter();
      }
    }
  }
}

function renderWords() {
  wordList.innerHTML = "";

  activeWords.forEach(word => {
    const item = document.createElement("div");
    item.className = "word-item";
    item.textContent = word;

    if (foundWords.includes(word)) {
      item.classList.add("found");
    }

    wordList.appendChild(item);
  });

  document.getElementById("found").textContent =
    `${foundWords.length}/${activeWords.length}`;
}

function renderGrid() {
  gridElement.innerHTML = "";

  grid.forEach((row, r) => {
    row.forEach((letter, c) => {
      const cell = document.createElement("button");

      cell.type = "button";
      cell.className = "letter";
      cell.textContent = letter;
      cell.dataset.position = `${r}-${c}`;

      cell.addEventListener("click", () => selectCell(r, c));

      gridElement.appendChild(cell);
    });
  });

  updateCellStyles();
}

function selectCell(r, c) {
  const position = `${r}-${c}`;

  if (selected.includes(position)) {
    selected = selected.filter(item => item !== position);
  } else {
    selected.push(position);
  }

  updateCellStyles();
  checkSelection();
}

function updateCellStyles() {
  document.querySelectorAll(".letter").forEach(cell => {
    const position = cell.dataset.position;

    cell.classList.toggle(
      "selected",
      selected.includes(position)
    );

    const isFound = placements.some(placement =>
      foundWords.includes(placement.word) &&
      placement.cells.includes(position)
    );

    cell.classList.toggle("found", isFound);
  });
}

function checkSelection() {
  const selectedSet = new Set(selected);

  const match = placements.find(placement => {
    if (foundWords.includes(placement.word)) return false;

    return (
      placement.cells.length === selected.length &&
      placement.cells.every(position => selectedSet.has(position))
    );
  });

  if (match) {
    foundWords.push(match.word);
    selected = [];

    renderWords();
    updateCellStyles();

    message.textContent = `¡Encontraste ${match.word}! 💗`;

    if (foundWords.length === activeWords.length) {
      clearInterval(timerInterval);

      message.textContent =
        `¡FELICIDADES! ${currentTheme.title} completado en ${formatTime(seconds)} 🎉`;
    }
  } else if (selected.length > 0) {
    message.textContent = "Sigue buscando... ✨";
  }
}

function clearSelection() {
  selected = [];
  updateCellStyles();
  message.textContent = "Selección borrada 💗";
}

function formatTime(value) {
  const minutes = String(Math.floor(value / 60)).padStart(2, "0");
  const secs = String(value % 60).padStart(2, "0");

  return `${minutes}:${secs}`;
}

function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    seconds++;

    document.getElementById("timer").textContent =
      formatTime(seconds);
  }, 1000);
}

function newGame() {
  clearInterval(timerInterval);

  seconds = 0;
  selected = [];
  foundWords = [];

  chooseTheme();

  document.getElementById("timer").textContent = "00:00";

  themeTitle.textContent = currentTheme.title;
themePhrase.textContent = currentTheme.phrase;

message.textContent = "Selecciona las letras de una palabra 💗";

  createGrid();
  renderWords();
  renderGrid();
  startTimer();
}

document
  .getElementById("clearSelection")
  .addEventListener("click", clearSelection);

document
  .getElementById("newGame")
  .addEventListener("click", newGame);

document
  .getElementById("backMenu")
  .addEventListener("click", () => {
    window.location.href = "../pages/menu.html";
  });

newGame();
