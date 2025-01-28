const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: "Paris"
  },
  {
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correctAnswer: "2"
  },
  {
    question: "Who developed the theory of relativity?",
    options: ["Isaac Newton", "Galileo Galilei", "Albert Einstein", "Nikola Tesla"],
    correctAnswer: "Albert Einstein"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars"
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["H2O", "O2", "CO2", "H2"],
    correctAnswer: "H2O"
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: "Pacific Ocean"
  },
  {
    question: "What is the square root of 144?",
    options: ["10", "12", "14", "16"],
    correctAnswer: "12"
  },
  {
    question: "Who wrote the play 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    correctAnswer: "William Shakespeare"
  },
  {
    question: "Which element has the atomic number 1?",
    options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
    correctAnswer: "Hydrogen"
  },
  {
    question: "What is the speed of light in vacuum?",
    options: ["300,000 km/s", "150,000 km/s", "100,000 km/s", "250,000 km/s"],
    correctAnswer: "300,000 km/s"
  }
];

function nextQuestion() {
  if(n === 5) {
    questionEl.textContent = 'Quiz Completed!!!';
    optionsEl.textContent = ' ';
    scoreEl.textContent = `Score: ${score} / 5`;
    nextButton.remove();
  } else {
    n++;
    questionEl.textContent = ' ';
    optionsEl.textContent = ' ';
    showQuestion();
  }
}

function chooseQuestion(questions) {
  let chose = false
  let qoption = -1;
  while(chose === false) {
    qoption = Math.floor(Math.random() * questions.length);
    if(qmark[qoption] != -1) {
      qmark[qoption] = -1;
      chose = true;
    }
  }
  return questions[qoption];
}

function chooseOption(options, correctAnswer) {
  console.log(n);
  const shuffledOptions = shuffle(options);

  let clicked = false;
  for(let option of shuffledOptions) {
    const button = document.createElement('button');
    button.textContent = option;
    optionsEl.appendChild(button);
  
    button.addEventListener('click', ()=>{
      if(clicked === false) {
        if(option === correctAnswer) {
          button.setAttribute("style", "background : green");
          score++;
        } else {
          button.setAttribute("style", "background : red");
          score -= 0.25;
        }
  
        clicked = true;
      }

      scoreEl.textContent = `Score: ${score}`;
    });
  }
}

function shuffle(options) {
  for(let i=options.length-1; i>=0; i--) {
    const j = Math.floor(Math.random() * i+1);
    [options[i], options[j]] = [options[j], options[i]];
  }

  return options;
}

function showQuestion() {
  let currentQuestion = chooseQuestion(questions);
  const {question, options, correctAnswer} = currentQuestion;

  questionEl.textContent = question;
  chooseOption(options, correctAnswer);
}

let n = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const scoreEl = document.getElementById('score');
const nextButton = document.getElementById('next');

let qmark = Array(questions.length).fill(0);
nextQuestion();

nextButton.addEventListener('click', () => {
  scoreEl.textContent = `Score: ${score}`;
  nextQuestion();
});




