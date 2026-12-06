
const words = ["MAFER", "MATIAS", "AMOR", "BESOS", "RISAS", "JUNTOS", "CORAZON", "CARIÑO"];

const SIZE = 10;
let grid = [];
let placements = [];
let selected = [];
let foundWords = [];
let seconds = 0;
let timerInterval = null;

const gridElement = document.getElementById("letterGrid");
const wordList = document.getElementById("wordList");
const message = document.getElementById("message");

function randomLetter() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return letters[Math.floor(Math.random() * letters.length)];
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

  words.forEach(word => {
    let placed = false;
    let attempts = 0;

    while (!placed && attempts < 500) {
      attempts++;

      const [dr, dc] = directions[Math.floor(Math.random() * directions.length)];
      const row = Math.floor(Math.random() * SIZE);
      const col = Math.floor(Math.random() * SIZE);

      const endRow = row + dr * (word.length - 1);
      const endCol = col + dc * (word.length - 1);

      if (endRow < 0 || endRow >= SIZE || endCol < 0 || endCol >= SIZE) continue;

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
      if (!grid[r][c]) grid[r][c] = randomLetter();
    }
  }
}

function renderWords() {
  wordList.innerHTML = "";

  words.forEach(word => {
    const item = document.createElement("div");
    item.className = "word-item";
    item.textContent = word;

    if (foundWords.includes(word)) {
      item.classList.add("found");
    }

    wordList.appendChild(item);
  });

  document.getElementById("found").textContent =
    `${foundWords.length}/${words.length}`;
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

    cell.classList.toggle("selected", selected.includes(position));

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

    if (foundWords.length === words.length) {
      clearInterval(timerInterval);
      message.textContent = `¡FELICIDADES! Encontraste todas las palabras en ${formatTime(seconds)} 🎉`;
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
    document.getElementById("timer").textContent = formatTime(seconds);
  }, 1000);
}

function newGame() {
  clearInterval(timerInterval);

  seconds = 0;
  selected = [];
  foundWords = [];

  document.getElementById("timer").textContent = "00:00";
  message.textContent = "Selecciona las letras de una palabra 💗";

  createGrid();
  renderWords();
  renderGrid();
  startTimer();
}

document.getElementById("clearSelection").addEventListener("click", clearSelection);
document.getElementById("newGame").addEventListener("click", newGame);

document.getElementById("backMenu").addEventListener("click", () => {
  window.location.href = "../pages/menu.html";
});

newGame();
