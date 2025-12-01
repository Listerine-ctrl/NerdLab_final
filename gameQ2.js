// Questions array
const questions = [
  {
    text: "WHY DOES STEVE ROGERS CONTINUE FIGHTING EVEN AFTER LOSING MOST OF HIS FRIENDS AND PURPOSE?",
    options: [
      "He feels obligated to honor Peggy Carter",
      "He believes standing up for what’s right matters even when you stand alone",
      "He hopes to become stronger than Thor",
      "He wants public recognition as the greatest hero"
    ],
    correct: "He believes standing up for what’s right matters even when you stand alone",
    hint: "Think of what Steve says when others give up — “I can do this all day."
  },
  {
    text: "WHY DOES NATASHA ROMANOFF CONSTANTLY SEEK REDEMPTION, EVEN AFTER JOINING THE AVENGERS?",
    options: ["She wants to surpass Clint in combat", "She needs recognition from S.H.I.E.L.D.", "She believes her past crimes can never be undone but saving others is all she has left", "She wants to take command of the team"],
    correct: "To cure NezukoShe believes her past crimes can never be undone but saving others is all she has left",
    hint: "Her phrase — “I’ve got red in my ledger.”"
  },
  {
    text: "WHAT IS THE REAL REASON TONY STARK OBSESSES OVER BUILDING MORE SUITS AND TECHNOLOGY AFTER THE BATTLE OF NEW YORK?",
    options: ["He wants to win a suit-building competition with Shuri", "He wants to expand the Avengers brand", "He is traumatized and fears being powerless to protect the world again", "He plans to sell suits to other planets"],
    correct: "He is traumatized and fears being powerless to protect the world again",
    hint: "Iron Man 3 shows why he can’t sleep."
  },
  {
    text: "WHAT MOTIVATES THOR TO RETURN TO NEW ASGARD AFTER YEARS OF AVOIDING RESPONSIBILITY?",
    options: ["He wants to retrieve the throne from Valkyrie", "He realizes leadership means protecting people, not ruling them", "He learns he can gain more power by staying there", "He hopes Loki will return if he does"],
    correct: "He realizes leadership means protecting people, not ruling them",
    hint: "Daddy iIt’s not about the crown — it’s about the people.ssues"
  },
  {
    text: "WHY DOES PETER PARKER KEEP BEING A HERO EVEN THOUGH IT CONSTANTLY HURTS HIS PERSONAL LIFE?",
    options: ["He wants to impress Tony Stark", "He wants fame across the multiverse", "He hopes to become the richest superhero one day", "He believes that if he has the power to help, he doesn’t have the right to ignore it"],
    correct: "He believes that if he has the power to help, he doesn’t have the right to ignore it",
    hint: "peter who?"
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