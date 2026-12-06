
/* =================================
   MAGIC 8 - RESPUESTAS ALEATORIAS
================================= */

const answers = [
  "Definitivamente sí",
  "Claro que sí",
  "Es muy probable",
  "Puedes confiar en ello",
  "Todo apunta a que sí",
  "Tal vez...",
  "Puede ser",
  "No está claro",
  "Pregunta más tarde",
  "El futuro lo dirá",
  "No cuentes con ello",
  "Definitivamente no",
  "Mis fuentes dicen que no",
  "Es poco probable",
  "Yo diría que no",
  "Las señales son positivas",
  "Concéntrate y vuelve a preguntar",
  "No puedo predecirlo ahora",
  "La respuesta es incierta",
  "Sin ninguna duda"
];

/* HISTORIAL */

let history = [];

try {
  history = JSON.parse(
    localStorage.getItem("magic8_history")
  ) || [];

  if (!Array.isArray(history)) {
    history = [];
  }
} catch (error) {
  history = [];
}

let busy = false;

/* INICIAR JUEGO */

function startGame() {
  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.add("active");
  renderHistory();
}

/* VOLVER AL ARCADE */

function backToMenu() {
  if (busy) return;
  window.location.href = "../pages/menu.html";
}

/* AGITAR LA BOLA */

function shakeBall() {
  if (busy) return;

  const questionInput = document.getElementById("question");
  const question = questionInput.value.trim();

  if (!question) {
    alert("¡Primero escribe una pregunta! 💗");
    questionInput.focus();
    return;
  }

  busy = true;

  const ball = document.getElementById("ball");
  const answer = document.getElementById("answer");
  const button = document.getElementById("shakeButton");

  answer.textContent = "...";
  button.textContent = "✧ CONSULTANDO ✧";
  button.disabled = true;

  ball.classList.remove("shake");
  void ball.offsetWidth;

  ball.classList.add("shake");
  ball.classList.add("consulting");

  setTimeout(() => {
    const result =
      answers[Math.floor(Math.random() * answers.length)];

    answer.textContent = result;

    answer.classList.remove("answer-glow");
    void answer.offsetWidth;
    answer.classList.add("answer-glow");

    ball.classList.remove("consulting");

    history.unshift({
      question: question,
      answer: result,
      date: new Date().toLocaleString()
    });

    saveHistory();
    renderHistory();

    button.textContent = "✦ AGITAR LA BOLA ✦";
    button.disabled = false;

    busy = false;
  }, 1000);
}

/* GUARDAR HISTORIAL */

function saveHistory() {
  try {
    localStorage.setItem(
      "magic8_history",
      JSON.stringify(history)
    );
  } catch (error) {
    console.error("No se pudo guardar el historial", error);
  }
}

/* MOSTRAR HISTORIAL */

function renderHistory() {
  const list = document.getElementById("historyList");

  list.innerHTML = "";

  if (history.length === 0) {
    list.innerHTML =
      '<div class="empty">Todavía no hay respuestas...</div>';
  }

  history.forEach(item => {
    const div = document.createElement("div");
    div.className = "history-item";

    const q = document.createElement("div");
    q.textContent = "❓ " + item.question;

    const a = document.createElement("div");
    a.textContent = "🎱 " + item.answer;

    a.style.color = "#ff8bd7";
    a.style.marginTop = "7px";

    div.appendChild(q);
    div.appendChild(a);

    list.appendChild(div);
  });

  updateCounter();
}

/* CONTADOR */

function updateCounter() {
  document.getElementById("totalQuestions").textContent =
    history.length;
}

/* BORRAR HISTORIAL */

function clearHistory() {
  if (history.length === 0) return;

  const confirmDelete = confirm(
    "¿Seguro que quieres borrar todo tu historial? 💗"
  );

  if (!confirmDelete) return;

  history = [];
  localStorage.removeItem("magic8_history");

  renderHistory();
}

/* CONECTAR BOTONES */

document.getElementById("startButton")
  .addEventListener("click", startGame);

document.getElementById("shakeButton")
  .addEventListener("click", shakeBall);

document.getElementById("clearHistory")
  .addEventListener("click", clearHistory);

document.getElementById("backButton")
  .addEventListener("click", backToMenu);

/* ENTER PARA CONSULTAR */

document.getElementById("question")
  .addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      shakeBall();
    }
  });

/* CARGAR HISTORIAL */

renderHistory();
