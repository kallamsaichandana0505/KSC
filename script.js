const questions = [
  {
    question: "What is HTML?",
    answers: ["Markup Language", "Programming Language", "Database", "OS"],
    correct: 0
  },
  {
    question: "What is CSS used for?",
    answers: ["Structure", "Styling", "Logic", "Database"],
    correct: 1
  },
  {
    question: "Which is JavaScript framework?",
    answers: ["React", "HTML", "CSS", "SQL"],
    correct: 0
  },
  {
    question: "Which tag is used for link?",
    answers: ["<a>", "<p>", "<div>", "<h1>"],
    correct: 0
  }
];

let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;

function startQuiz() {
  document.getElementById("start-screen").classList.add("hide");
  document.getElementById("quiz-screen").classList.remove("hide");
  loadQuestion();
}

function loadQuestion() {
  resetState();
  startTimer();

  let q = questions[currentIndex];
  document.getElementById("question").innerText = q.question;

  let answersDiv = document.getElementById("answers");

  q.answers.forEach((answer, index) => {
    let btn = document.createElement("button");
    btn.innerText = answer;
    btn.onclick = () => selectAnswer(index);
    answersDiv.appendChild(btn);
  });

  updateProgress();
}

function resetState() {
  clearInterval(timer);
  timeLeft = 10;
  document.getElementById("timer").innerText = "Time: " + timeLeft;
  document.getElementById("answers").innerHTML = "";
  document.getElementById("next-btn").classList.add("hide");
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = "Time: " + timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function selectAnswer(selectedIndex) {
  clearInterval(timer);

  let buttons = document.querySelectorAll("#answers button");
  let correctIndex = questions[currentIndex].correct;

  buttons.forEach((btn, index) => {
    if (index === correctIndex) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });

  if (selectedIndex === correctIndex) {
    score++;
    document.getElementById("score").innerText = "Score: " + score;
  }

  document.getElementById("next-btn").classList.remove("hide");
}

function nextQuestion() {
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function updateProgress() {
  let progressPercent = ((currentIndex) / questions.length) * 100;
  document.getElementById("progress").style.width = progressPercent + "%";
}

function showResult() {
  document.getElementById("quiz-screen").classList.add("hide");
  document.getElementById("result-screen").classList.remove("hide");
  document.getElementById("final-score").innerText = score + "/" + questions.length;
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  document.getElementById("score").innerText = "Score: 0";

  document.getElementById("result-screen").classList.add("hide");
  document.getElementById("start-screen").classList.remove("hide");
}