// Questions array
const questions = [
  {
    text: "WHICH EVENT HAD THE BIGGEST INFLUENCE ON EREN'S DECISION TO SEEK FREEDOM AT ANY COST?",
    options: [
      "Watching his mother die",
      "Learning the truth about Marley",
      "Seeing the outside world for the first time",
      "Mikasa confessing her feelings"
    ],
    correct: "Watching his mother die",
    hint: "Think about the very first traumatic event Eren experienced."
  },
  {
    text: "What is Tanjiro's goal",
    options: ["revenge against Muzan", "To cure Nezuko", "Become the strongest swordsman", "Gain the approval from the hashiras"],
    correct: "To cure Nezuko",
    hint: "he always carries this"
  },
  {
    text: "WHAT IS THE CORE REASON NOBARA REJECTS THE IDEA OF BEING “A PERFECT TRADITIONAL GIRL?",
    options: ["She wants to prove sorcerers don’t need physical beauty", "She refuses to hide her strength or personality to please others", "She believes showing emotions is a sign of weakness", "She wants to surpass Maki and become the strongest female sorcerer"],
    correct: "She refuses to hide her strength or personality to please others",
    hint: "Yuta a bum"
  },
  {
    text: "WHY DOES TODOROKI INITIALLY REFUSE TO USE THE FIRE SIDE OF HIS QUIRK IN BATTLE?",
    options: ["He fears losing control and hurting teammates", "He wants to defeat his father without relying on the power he gave him", "Fire consumes more stamina than ice, making it inefficient", "He believes Bakugo will mock him if he uses it"],
    correct: "He wants to defeat his father without relying on the power he gave him",
    hint: "Daddy issues"
  },
  {
    text: "WHY DOES FRIEREN DECIDE TO TAKE FERN ON AS HER APPRENTICE?",
    options: ["She sees Fern as a chance to restore her reputation as a mage", "She is reminded of Himmel’s belief in helping others grow", "She wants Fern to research forgotten elven spells", "She hopes an apprentice will shorten her loneliness across centuries"],
    correct: "She is reminded of Himmel’s belief in helping others grow",
    hint: "HIMmel can still hit"
  },
  {
    text: "WHY DOES AKI STAY IN PUBLIC SAFETY EVEN AFTER EXPERIENCING GREAT PERSONAL LOSS?",
    options: ["He believes it is the only path to becoming the strongest devil hunter", "He wants to be promoted to a leadership role", "He has nothing left except the desire to prevent others from suffering the same fate", "He plans to eventually betray Public Safety from the inside"],
    correct: "He has nothing left except the desire to prevent others from suffering the same fate",
    hint: "Angel a baddie"
  }


  // Add more questions here
];

let currentIndex = 0;
let score = 0;
let wrongAnswers = [];


// Elements
const questionText = document.querySelector(".question-text");
const questionNumber = document.querySelector(".question-number");
const optionsContainer = document.querySelector(".options-container");
const hintButton = document.querySelector(".hint-button");

// Hint popup
hintButton.addEventListener("click", () => {
  const hintBox = document.createElement("div");
  hintBox.innerText = questions[currentIndex].hint;
  hintBox.style.position = "fixed";
  hintBox.style.top = "20px";
  hintBox.style.right = "20px";
  hintBox.style.background = "yellow";
  hintBox.style.padding = "10px 20px";
  hintBox.style.borderRadius = "10px";
  hintBox.style.fontWeight = "bold";
  document.body.appendChild(hintBox);

  setTimeout(() => {
    hintBox.remove();
  }, 2000);
});

// Show question
function showQuestion() {
  const q = questions[currentIndex];
  questionText.innerText = q.text;
  questionNumber.innerText = `Question ${currentIndex + 1}`;
  optionsContainer.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.classList.add("option");
    btn.innerText = option;
    btn.addEventListener("click", () => checkAnswer(option));
    optionsContainer.appendChild(btn);
  });
}

// Check answer
function checkAnswer(selected) {
  const q = questions[currentIndex];
  if (selected === q.correct) {
    score++;
  } else {
    wrongAnswers.push({
      question: q.text,
      selected: selected,
      correct: q.correct
    });
  }
  nextQuestion();
}


// Next question
function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

// End quiz
function endQuiz() {
  questionText.innerText = "Quiz Finished!";
  optionsContainer.innerHTML = "";
  questionNumber.innerText = "";

  const grade = calculateGrade(score, questions.length);
  const result = document.createElement("h2");
  result.innerText = `Your Score: ${score}/${questions.length} → Grade: ${grade}`;
  result.style.color = "white";
  optionsContainer.appendChild(result);

  // Save grade to localStorage for Account Center
  const currentUser = JSON.parse(localStorage.getItem("user"));
  if (currentUser) {
    currentUser.grade = grade;
    localStorage.setItem("user", JSON.stringify(currentUser));
  }

  if (wrongAnswers.length > 0) {
  const wrongList = document.createElement("div");
  wrongList.style.marginTop = "30px";
  wrongList.innerHTML = "<h3 style='color:white;'>Incorrect Answers:</h3>";

  wrongAnswers.forEach(item => {
    const entry = document.createElement("p");
    entry.style.color = "lightcoral";
    entry.style.marginBottom = "10px";
    entry.innerHTML = `<strong>Q:</strong> ${item.question}<br>
                       <strong>Your Answer:</strong> ${item.selected}<br>
                       <strong>Correct Answer:</strong> ${item.correct}`;
    wrongList.appendChild(entry);
  });

  optionsContainer.appendChild(wrongList);
}

}

// Grade calculation
function calculateGrade(score, total) {
  const percent = (score / total) * 100;
  if (percent >= 90) return "S";
  if (percent >= 80) return "A";
  if (percent >= 70) return "B";
  if (percent >= 60) return "C";
  if (percent >= 50) return "D";
  return "F";
}

// Start quiz
showQuestion();
