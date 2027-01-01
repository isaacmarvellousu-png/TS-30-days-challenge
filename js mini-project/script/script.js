let questions = [
  {
    question: "Which one is used to create a variable that cannot change?",
    options: ["let", "const", "var", "function"],
    answer: "const"
  },
  {
    question: "let score = 5; score++; What is score now?",
    options: ["5", "6", "4", "Error"],
    answer: "6"
  },
  {
    question: "How do you call a function named showQuestion?",
    options: ["showQuestion", "call showQuestion", "showQuestion()", "function showQuestion"],
    answer: "showQuestion()"
  },
  {
    question: 'let fruits = ["Apple", "Banana", "Mango"]; What is fruits[0]?',
    options: ["Banana", "Mango", "Apple", "0"],
    answer: "Apple"
  },
  {
    question: "Which one checks if two things are exactly equal?",
    options: ["=", "==", "===", "!="],
    answer: "==="
  }
];

let current = 0;
let score = 0;
let scoreElement = document.getElementById("scores");
let messageElement = document.getElementById("message");
let progressElement = document.getElementById("progress");
function showQuestion() {
  if (current >= questions.length) {
    document.getElementById("question").textContent = `Quiz Finished! Your score: ${score} / ${questions.length}`;
    document.getElementById("options").innerHTML = "";
    messageElement.textContent = "";

    let restartBtn = document.createElement("button");
    restartBtn.textContent = "Restart Quiz";
    progressElement.textContent = "";
    restartBtn.onclick = function() {
      current = 0;
      score = 0;
      scoreElement.textContent = "Score: 0";
      showQuestion();
    };
    document.getElementById("options").appendChild(restartBtn);
    return;
  }

  let q = questions[current];
  progressElement.textContent = `Question ${current + 1} / ${questions.length}`;
  document.getElementById("question").textContent = q.question;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(function(option) {
    let btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = function() {
      checkAnswer(option);
    };
    optionsDiv.appendChild(btn);
  });
}
showQuestion();
showQuestion();

function checkAnswer(choice) {
  if (choice === questions[current].answer) {
    score++;
    scoreElement.textContent = `Score: ${score}`;
    messageElement.textContent = "Correct!";
  } else {
    messageElement.textContent = "Wrong!";
  }

  // NEW: disable buttons so person no click twice
  let allButtons = document.querySelectorAll("#options button");
  allButtons.forEach(function(btn) {
    btn.disabled = true;
  });

  // NEW: wait 1000ms = 1 second
  setTimeout(function() {
    current++;
    messageElement.textContent = "";
    showQuestion();
  }, 1000);
}
