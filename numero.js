// Variables principales
let board = document.getElementById("board")
let scoreEl = document.getElementById("score")
let timeEl = document.getElementById("time")
let movesEl = document.getElementById("moves")

let size = 4
let totalPairs = (size * size) / 2
let numbers = []
let animando = false

// Generar números del juego
for (let i = 1; i <= totalPairs; i++) {
  numbers.push(i)
  numbers.push(i)
}
numbers.sort(() => Math.random() - 0.5)

// Crear cartas
numbers.forEach(num => {
  let card = document.createElement("div")
  card.classList.add("card")
  card.dataset.value = num
  card.textContent = ""
  board.appendChild(card)
})

// Estados
let firstCard = null
let secondCard = null
let score = 0
let moves = 0
let lock = false

// Evento principal (click en tablero)
board.addEventListener("click", movimiento)

function movimiento(e) {
  let control = true
  while (control) {
    let card = e.target
    if (!card.classList.contains("card")) return
    if (lock || card.classList.contains("revealed")) return

    if (!animando) {
      card.textContent = card.dataset.value
      card.classList.add("revealed")

      if (!firstCard) {
        firstCard = card
      } else {
        secondCard = card
        moves++
        movesEl.textContent = moves
        checkMatch()
      }
    }
    control = false
  }
}

function checkMatch() {
  if (firstCard.dataset.value === secondCard.dataset.value) {
    score++
    scoreEl.textContent = score
    resetSelection()
  } else {
    lock = true
    setTimeout(() => {
      firstCard.textContent = ""
      secondCard.textContent = ""
      firstCard.classList.remove("revealed")
      secondCard.classList.remove("revealed")
      resetSelection()
    }, 800)
  }
}

function resetSelection() {
  firstCard = null
  secondCard = null
  lock = false
}

// Temporizador
let timeLeft = 60
let timer = setInterval(() => {
  timeLeft--
  timeEl.textContent = timeLeft
  if (timeLeft <= 0) {
    clearInterval(timer)
    alert(" ¡Se acabó el tiempo! Puntaje final: " + score)
  }
  if (score === totalPairs) {
    clearInterval(timer)
    alert(" ¡Ganaste! Lo lograste en " + moves + " movimientos.")
  }
}, 1000)