const $startGameButton = document.querySelector(".start-quiz")
const $nextQuestionButton = document.querySelector(".next-question")
const $questionsContainer = document.querySelector(".questions-container")
const $questionText = document.querySelector(".question")
const $answersContainer = document.querySelector(".answers-container")
const $answers = document.querySelectorAll(".answer")

let currentQuestionIndex = 0
let totalCorrect = 0

$startGameButton.addEventListener("click", startGame)
$nextQuestionButton.addEventListener("click", displayNextQuestion)

function startGame() {
  $startGameButton.classList.add("hide")
  $questionsContainer.classList.remove("hide")
  displayNextQuestion()
}

function displayNextQuestion() {
  resetState()
  
  if (questions.length === currentQuestionIndex) {
    return finishGame()
  }

  $questionText.textContent = questions[currentQuestionIndex].question
  questions[currentQuestionIndex].answers.forEach(answer => {
    const newAsnwer = document.createElement("button")
    newAsnwer.classList.add("button", "answer")
    newAsnwer.textContent = answer.text
    if (answer.correct) {
      newAsnwer.dataset.correct = answer.correct
    }
    $answersContainer.appendChild(newAsnwer)

    newAsnwer.addEventListener("click", selectAnswer)
  })
}

function resetState() {
  while($answersContainer.firstChild) {
    $answersContainer.removeChild($answersContainer.firstChild)
  }

  document.body.removeAttribute("class")
  $nextQuestionButton.classList.add("hide")
}

function selectAnswer(event) {
  const answerClicked = event.target

  if (answerClicked.dataset.correct) {
    document.body.classList.add("correct")
    totalCorrect++
  } else {
    document.body.classList.add("incorrect") 
  }

  document.querySelectorAll(".answer").forEach(button => {
    button.disabled = true

    if (button.dataset.correct) {
      button.classList.add("correct")
    } else {
      button.classList.add("incorrect")
    }
  })
  
  $nextQuestionButton.classList.remove("hide")
  currentQuestionIndex++
}

function finishGame() {
  const totalQuestions = questions.length
  const performance = Math.floor(totalCorrect * 100 / totalQuestions)
  
  let message = ""

  switch (true) {
    case (performance >= 90):
      message = "Sabe muito :D"
      break
    case (performance >= 50):
      message = "Você foi bem :)"
      break
    case (performance >= 30):
      message = "É... tá no caminho :/"
      break
    default:
      message = "Achou difícil? :("
      
  }

  $questionsContainer.innerHTML = 
  `
    <p class="final-message">
      Você acertou ${totalCorrect} de ${totalQuestions} questões!
      <span>Resultado: ${message}</span>
    </p>
    <button 
      onclick=window.location.reload() 
      class="button"
    >
      Refazer teste
    </button>
  `
}


const questions = [
  {
    question: "Em que ano a equipe Mercedes estreiou?",
    answers: [
      { text: "1960", correct: false },
      { text: "1954", correct: true },
      { text: "1950", correct: false },
      { text: "1963", correct: false }
    ]
  },
  {
    question: "Quando a Mercedes se retirou das corridas da F1?",
    answers: [
      { text: "1956", correct: false },
      { text: "1953", correct: false },
      { text: "1954", correct: false },
      { text: "1955", correct: true }
    ]
  },
  {
    question: 'Qual o nome dos pilotos da Mercedes?',
    answers: [
      { text: 'Max Verstappen e Liam Lawson', correct: false },
      { text: 'George Russell e Andrea Kimi Antonelli', correct: true },
      { text: 'Charles Leclerc e Lewis Hamilton', correct: false },
      { text: "Lando Norris e Oscar Piastri", correct: false }
    ]
  },
  {
    question: 'Qual a posição atual do George Russell na classificação de mundial de pilotos?',
    answers: [
      { text: "4", correct: true },
      { text: "3", correct: false },
      { text: "2", correct: false },
      { text: "1", correct: false }
    ]
  },
  {
    question: 'Quando a Mercedes ganhou um título pela última vez?',
    answers: [
      { text: '2022', correct: false },
      { text: '2021', correct: true },
      { text: '2020', correct: false },
      { text: '2019', correct: false }
    ]
  },
  {
    question: 'Quem saiu da Mercedes após o termino da temporda de 2024?',
    answers: [
      { text: 'Andrea Kimi Antonelli', correct: false },
      { text: 'Oliver Bearman', correct: false },
      { text: ' Lewis Hamilton', correct: true },
      { text: 'Liam Lawson', correct: false }
    ]
  },
  {
    question: 'Qual a melhor equipe de formula 1?',
    answers: [
      { text: 'Mercedes', correct: true },
      { text: 'Mercedes', correct: true },
      { text: 'Mercedes', correct: true },
      { text: 'Mercedes', correct: true },
    ]
  },
]