const quizData = {
  javascript: {
    easy: [
      {
        id: 1,
        question: "What type of language is JavaScript?",
        options: ["Programming", "Markup", "Styling", "Database"],
        answer: "Programming",
      },
      {
        id: 2,
        question: "What is the extension of a JavaScript file?",
        options: [".html", ".css", ".js", ".java"],
        answer: ".js",
      },
      {
        id: 3,
        question: "Which keyword is used to declare a variable?",
        options: ["var", "style", "body", "link"],
        answer: "var",
      },
      {
        id: 4,
        question: "How do you write a string in JavaScript?",
        options: ["'Hello'", "123", "true", "{Hello}"],
        answer: "'Hello'",
      },
      {
        id: 5,
        question: "What is used to display output in the console?",
        options: ["console.log()", "print()", "show()", "display()"],
        answer: "console.log()",
      },
      {
        id: 6,
        question: "Which brackets are used to create an array in JavaScript?",
        options: ["{}", "[]", "()", "<>"],
        answer: "[]",
      },
      {
        id: 7,
        question: "What are the possible Boolean values?",
        options: ["Yes/No", "True/False", "1/2", "On/Off"],
        answer: "True/False",
      },
      {
        id: 8,
        question: "Which is the strict equality operator?",
        options: ["=", "==", "===", "!="],
        answer: "===",
      },
      {
        id: 9,
        question: "How do you check the length of an array?",
        options: [".size", ".length", ".count", ".total"],
        answer: ".length",
      },
      {
        id: 10,
        question: "How do you write a comment in JavaScript?",
        options: ["// comment", "# comment", "<!-- comment -->", "** comment"],
        answer: "// comment",
      },
    ],
    medium: [
      {
        id: 11,
        question: "Can a let variable be redeclared in the same scope?",
        options: ["Yes", "No", "Only in loops", "Only in functions"],
        answer: "No",
      },
      {
        id: 12,
        question:
          "Which method is used to remove the last element of an array?",
        options: ["shift()", "pop()", "push()", "unshift()"],
        answer: "pop()",
      },
      {
        id: 13,
        question:
          "Which method is used to add an element to the end of an array?",
        options: ["pop()", "shift()", "push()", "slice()"],
        answer: "push()",
      },
      {
        id: 14,
        question: "What does the map() method return?",
        options: ["New array", "Boolean", "Single number", "Undefined always"],
        answer: "New array",
      },
      {
        id: 15,
        question: "What is the filter() method used for?",
        options: [
          "Permanently deleting elements",
          "Selecting elements based on a condition",
          "Sorting an array",
          "Reversing an array",
        ],
        answer: "Selecting elements based on a condition",
      },
      {
        id: 16,
        question: "What will typeof 'Hello' return?",
        options: ["number", "string", "boolean", "object"],
        answer: "string",
      },
      {
        id: 17,
        question: "What is the full form of NaN?",
        options: [
          "No Assigned Number",
          "Not a Number",
          "New and Null",
          "Negative Number",
        ],
        answer: "Not a Number",
      },
      {
        id: 18,
        question: "What is the full form of DOM?",
        options: [
          "Data Object Model",
          "Document Object Model",
          "Digital Output Method",
          "Document Oriented Model",
        ],
        answer: "Document Object Model",
      },
      {
        id: 19,
        question: "Which method is used to select a DOM element?",
        options: [
          "document.querySelector()",
          "console.select()",
          "window.find()",
          "document.style()",
        ],
        answer: "document.querySelector()",
      },
      {
        id: 20,
        question: "What is the full form of JSON?",
        options: [
          "Java Standard Object Notation",
          "JavaScript Object Notation",
          "Java Source Open Network",
          "JavaScript Online Network",
        ],
        answer: "JavaScript Object Notation",
      },
    ],
    hard: [
      {
        id: 21,
        question: "What is a closure?",
        options: [
          "Function with access to its outer lexical scope",
          "Loop inside a function",
          "Object without properties",
          "Function without parameters",
        ],
        answer: "Function with access to its outer lexical scope",
      },
      {
        id: 22,
        question: "What is the initial state of a Promise?",
        options: ["Resolved", "Rejected", "Pending", "Completed"],
        answer: "Pending",
      },
      {
        id: 23,
        question: "What does an async function always return?",
        options: ["String", "Promise", "Array", "Boolean"],
        answer: "Promise",
      },
      {
        id: 24,
        question: "In which direction does event bubbling occur?",
        options: [
          "Parent to child",
          "Child to parent",
          "Left to right",
          "Random direction",
        ],
        answer: "Child to parent",
      },
      {
        id: 25,
        question: "Which concept is event delegation based on?",
        options: [
          "Event bubbling",
          "Closures only",
          "Hoisting",
          "Type coercion",
        ],
        answer: "Event bubbling",
      },
      {
        id: 26,
        question:
          "What does the value of this primarily depend on in JavaScript?",
        options: [
          "Function name",
          "How the function is called",
          "File extension",
          "Variable data type",
        ],
        answer: "How the function is called",
      },
      {
        id: 27,
        question: "What is the primary effect of Object.freeze()?",
        options: [
          "Deleting an object",
          "Making an object immutable",
          "Copying an object",
          "Converting an object into an array",
        ],
        answer: "Making an object immutable",
      },
      {
        id: 28,
        question: "When does Promise.all() reject?",
        options: [
          "When all promises resolve",
          "When any one promise rejects",
          "When the array is empty",
          "It never rejects",
        ],
        answer: "When any one promise rejects",
      },
      {
        id: 29,
        question: "Which callback is queued in the microtask queue?",
        options: [
          "setTimeout callback",
          "Promise.then callback",
          "setInterval callback",
          "DOM click callback",
        ],
        answer: "Promise.then callback",
      },
      {
        id: 30,
        question: "What is the syntax for a rest parameter in JavaScript?",
        options: ["...args", "**args", "&&args", "##args"],
        answer: "...args",
      },
    ],
  },

  html: {
    easy: [
      {
        id: 31,
        question: "What is the full form of HTML?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyper Transfer Markup Language",
          "Home Tool Markup Language",
        ],
        answer: "Hyper Text Markup Language",
      },
      {
        id: 32,
        question: "What is the main root element of an HTML document?",
        options: ["body", "head", "html", "main"],
        answer: "html",
      },
      {
        id: 33,
        question: "Which tag is used for a heading in HTML?",
        options: ["<p>", "<h1>", "<div>", "<span>"],
        answer: "<h1>",
      },
      {
        id: 34,
        question: "Which tag is used for a paragraph?",
        options: ["<para>", "<p>", "<text>", "<pg>"],
        answer: "<p>",
      },
      {
        id: 35,
        question: "Which tag is used to add an image?",
        options: ["<picture-src>", "<img>", "<image>", "<photo>"],
        answer: "<img>",
      },
      {
        id: 36,
        question: "Which tag is used to create a link?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>",
      },
      {
        id: 37,
        question: "What is used to create a line break in HTML?",
        options: ["<break>", "<lb>", "<br>", "<newline>"],
        answer: "<br>",
      },
      {
        id: 38,
        question: "Which tag is used for an unordered list?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        answer: "<ul>",
      },
      {
        id: 39,
        question: "Which tag is used for a table row?",
        options: ["<td>", "<th>", "<tr>", "<table-row>"],
        answer: "<tr>",
      },
      {
        id: 40,
        question: "What is the common extension of an HTML file?",
        options: [".js", ".css", ".html", ".json"],
        answer: ".html",
      },
    ],
    medium: [
      {
        id: 41,
        question: "Which is a semantic element in HTML5?",
        options: ["<div>", "<span>", "<article>", "<b>"],
        answer: "<article>",
      },
      {
        id: 42,
        question: "Which element is used to submit form data?",
        options: ["<submit>", "<button>", "<send>", "<form-submit>"],
        answer: "<button>",
      },
      {
        id: 43,
        question: "What is used to make an input field mandatory?",
        options: ["required", "mandatory", "validate", "needed"],
        answer: "required",
      },
      {
        id: 44,
        question: "Which tag is used to connect an external CSS file?",
        options: ["<style>", "<script>", "<link>", "<css>"],
        answer: "<link>",
      },
      {
        id: 45,
        question: "Where is the metadata of an HTML document generally placed?",
        options: ["body", "head", "footer", "section"],
        answer: "head",
      },
      {
        id: 46,
        question: "Which input type is used for an email field in a form?",
        options: [
          "type='text'",
          "type='email'",
          "type='mail'",
          "type='address'",
        ],
        answer: "type='email'",
      },
      {
        id: 47,
        question: "Which HTML element is used to embed a video?",
        options: ["<media>", "<movie>", "<video>", "<play>"],
        answer: "<video>",
      },
      {
        id: 48,
        question:
          "Which attribute contains an image's alternative text for accessibility?",
        options: ["title", "alt", "src", "label"],
        answer: "alt",
      },
      {
        id: 49,
        question: "What is used as a unique identifier in HTML?",
        options: ["class", "id", "name-group", "style"],
        answer: "id",
      },
      {
        id: 50,
        question: "Which tag is used to create a select dropdown?",
        options: ["<dropdown>", "<option>", "<select>", "<input-list>"],
        answer: "<select>",
      },
    ],
    hard: [
      {
        id: 51,
        question: "What is the main purpose of aria-label in HTML?",
        options: [
          "Styling an element",
          "Providing an accessible name",
          "Hiding an element",
          "Submitting a form",
        ],
        answer: "Providing an accessible name",
      },
      {
        id: 52,
        question:
          "When are external scripts with the defer attribute executed?",
        options: [
          "Immediately during HTML parsing",
          "After HTML parsing is complete",
          "Before the page loads",
          "They are never executed",
        ],
        answer: "After HTML parsing is complete",
      },
      {
        id: 53,
        question: "What is used to associate a form label with an input?",
        options: [
          "for and id",
          "class and name",
          "src and href",
          "alt and title",
        ],
        answer: "for and id",
      },
      {
        id: 54,
        question: "Which prefix do custom data attributes start with in HTML?",
        options: ["custom-", "data-", "attr-", "value-"],
        answer: "data-",
      },
      {
        id: 55,
        question: "Which meta name is used to configure a responsive viewport?",
        options: ["screen", "responsive", "viewport", "device"],
        answer: "viewport",
      },
      {
        id: 56,
        question:
          "Which elements are used to create a native disclosure widget?",
        options: [
          "<details> and <summary>",
          "<section> and <header>",
          "<div> and <span>",
          "<dialog> and <form>",
        ],
        answer: "<details> and <summary>",
      },
      {
        id: 57,
        question: "What is the purpose of the dialog element in HTML?",
        options: [
          "Creating a table",
          "Creating a dialog box",
          "Playing audio",
          "Creating navigation",
        ],
        answer: "Creating a dialog box",
      },
      {
        id: 58,
        question: "What is the srcset attribute used for?",
        options: [
          "Providing multiple responsive image sources",
          "Cropping an image",
          "Deleting an image",
          "Animating an image",
        ],
        answer: "Providing multiple responsive image sources",
      },
      {
        id: 59,
        question: "Which global attribute makes HTML content editable?",
        options: ["editable", "contenteditable", "edit", "modify"],
        answer: "contenteditable",
      },
      {
        id: 60,
        question:
          "Which attribute is used to provide an accessible title for an iframe?",
        options: ["alt", "label", "title", "name-only"],
        answer: "title",
      },
    ],
  },

  css: {
    easy: [
      {
        id: 61,
        question: "What is the full form of CSS?",
        options: [
          "Cascading Style Sheets",
          "Creative Style System",
          "Computer Style Sheets",
          "Colorful Style Syntax",
        ],
        answer: "Cascading Style Sheets",
      },
      {
        id: 62,
        question: "Which property is used to change text color?",
        options: ["background", "font-style", "color", "text-color"],
        answer: "color",
      },
      {
        id: 63,
        question: "What is used to set the background color?",
        options: [
          "bg-color",
          "background-color",
          "color-bg",
          "background-style",
        ],
        answer: "background-color",
      },
      {
        id: 64,
        question: "Which symbol does a class selector start with in CSS?",
        options: ["#", ".", "*", "@"],
        answer: ".",
      },
      {
        id: 65,
        question: "Which symbol does an ID selector start with in CSS?",
        options: [".", "#", "$", "&"],
        answer: "#",
      },
      {
        id: 66,
        question: "Which property is used to make text bold?",
        options: ["font-weight", "text-bold", "font-style", "text-weight"],
        answer: "font-weight",
      },
      {
        id: 67,
        question: "What is the spacing inside an element called?",
        options: ["margin", "padding", "border", "outline"],
        answer: "padding",
      },
      {
        id: 68,
        question: "What is the spacing outside an element called?",
        options: ["padding", "margin", "height", "width"],
        answer: "margin",
      },
      {
        id: 69,
        question: "What is written to activate Flexbox in CSS?",
        options: [
          "display: block",
          "display: flex",
          "position: flex",
          "flex: display",
        ],
        answer: "display: flex",
      },
      {
        id: 70,
        question: "Which property is used to create rounded corners?",
        options: ["border-style", "border-radius", "corner-radius", "round"],
        answer: "border-radius",
      },
    ],
    medium: [
      {
        id: 71,
        question:
          "Which property controls the direction of the main axis in Flexbox?",
        options: [
          "align-items",
          "flex-direction",
          "justify-content",
          "flex-wrap",
        ],
        answer: "flex-direction",
      },
      {
        id: 72,
        question: "What is used to align items along the main axis in Flexbox?",
        options: ["align-items", "justify-content", "align-self", "flex-grow"],
        answer: "justify-content",
      },
      {
        id: 73,
        question: "What is used to activate CSS Grid?",
        options: [
          "display: grid",
          "position: grid",
          "grid: true",
          "display: table",
        ],
        answer: "display: grid",
      },
      {
        id: 74,
        question:
          "What is used to position an element relative to the viewport?",
        options: ["relative", "absolute", "fixed", "static"],
        answer: "fixed",
      },
      {
        id: 75,
        question: "What are media queries used for in responsive design?",
        options: [
          "Connecting to a database",
          "Applying styles based on screen conditions",
          "Running JavaScript",
          "Creating HTML",
        ],
        answer: "Applying styles based on screen conditions",
      },
      {
        id: 76,
        question:
          "Which property hides an element and removes it from the layout?",
        options: [
          "visibility: hidden",
          "opacity: 0",
          "display: none",
          "overflow: hidden",
        ],
        answer: "display: none",
      },
      {
        id: 77,
        question: "Which property sets the duration of a transition?",
        options: [
          "animation-time",
          "transition-duration",
          "transform-time",
          "duration",
        ],
        answer: "transition-duration",
      },
      {
        id: 78,
        question: "Which is an example of a pseudo-class in CSS?",
        options: ["::before", ":hover", ".active", "#header"],
        answer: ":hover",
      },
      {
        id: 79,
        question: "Which part is outside the content in the box model?",
        options: ["Margin", "Text", "Content", "Font"],
        answer: "Margin",
      },
      {
        id: 80,
        question: "What is used to control an element's transparency in CSS?",
        options: ["visibility", "opacity", "display", "filter-size"],
        answer: "opacity",
      },
    ],
    hard: [
      {
        id: 81,
        question:
          "Which selector generally has the highest priority in CSS specificity?",
        options: [
          "Element selector",
          "Class selector",
          "ID selector",
          "Universal selector",
        ],
        answer: "ID selector",
      },
      {
        id: 82,
        question: "What does !important do in CSS?",
        options: [
          "Adds animation to a rule",
          "Increases the priority of a declaration",
          "Deletes an element",
          "Turns a selector into a class",
        ],
        answer: "Increases the priority of a declaration",
      },
      {
        id: 83,
        question: "What does repeat(3, 1fr) mean in CSS Grid?",
        options: [
          "Creating 3 rows",
          "Creating 3 equal flexible tracks",
          "Setting a 3px gap",
          "Hiding 3 elements",
        ],
        answer: "Creating 3 equal flexible tracks",
      },
      {
        id: 84,
        question:
          "Relative to which reference is an absolutely positioned element normally positioned?",
        options: [
          "Nearest positioned ancestor",
          "Always viewport",
          "Always body",
          "Nearest flex item",
        ],
        answer: "Nearest positioned ancestor",
      },
      {
        id: 85,
        question: "What is used to control stacking order in CSS?",
        options: ["order", "z-index", "stack", "layer-index"],
        answer: "z-index",
      },
      {
        id: 86,
        question:
          "Which CSS property allows a flex item to grow according to the available space?",
        options: ["flex-shrink", "flex-grow", "flex-basis", "flex-wrap"],
        answer: "flex-grow",
      },
      {
        id: 87,
        question:
          "What is the correct syntax for declaring a CSS custom property?",
        options: [
          "--primary: red;",
          "$primary: red;",
          "var-primary: red;",
          "custom(primary): red;",
        ],
        answer: "--primary: red;",
      },
      {
        id: 88,
        question: "What is the clamp() function used for in CSS?",
        options: [
          "Constraining a value between a minimum and maximum",
          "Deleting an element",
          "Mixing colors",
          "Creating a grid",
        ],
        answer: "Constraining a value between a minimum and maximum",
      },
      {
        id: 89,
        question: "What does transform: translateX(50px) do?",
        options: [
          "Moves the element horizontally by 50px",
          "Increases the width by 50px",
          "Increases the height by 50px",
          "Rotates the element",
        ],
        answer: "Moves the element horizontally by 50px",
      },
      {
        id: 90,
        question: "What is the full form of the BEM methodology in CSS?",
        options: [
          "Block Element Modifier",
          "Basic Element Method",
          "Browser Element Model",
          "Block External Module",
        ],
        answer: "Block Element Modifier",
      },
    ],
  },
};

const startSection = document.querySelector(".start-section");
const questionSection = document.querySelector(".question-section");
questionSection.style.display = "none";
const resultSection = document.querySelector(".result-section");
resultSection.style.display = "none";

const startBtn = document.querySelector(".start-btn");

const question = document.querySelector(".question");
const options = document.querySelector(".options");
const optButtons = document.querySelectorAll(".opt-button");
const nextBtn = document.querySelector(".next");
const timerDisplay = document.querySelector(".timer");

const resultHeading = document.querySelector(".result");
const scoreText = document.querySelector(".score-text");
const restartBtn = document.querySelector(".restart-btn");
const final = document.querySelector(".final");

const subject = document.querySelector("#subject");
const level = document.querySelector("#level");
let selectedSubject = "";
let selectedLevel = "";
let questions = [];

subject.addEventListener("change", (e) => {
  selectedSubject = e.target.value;
});
level.addEventListener("change", (e) => {
  selectedLevel = e.target.value;
});

let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let selectedAnswer = null;

function showResult() {
  clearInterval(timerId);

  const totalQuestions = questions.length;

  const attempted = correctAnswers + wrongAnswers;

  const unattempted = totalQuestions - attempted;

  const percentage = Math.round((score / totalQuestions) * 100);

  final.textContent = "Quiz Completed!";

  scoreText.innerHTML = `
    <p>Total Questions: ${totalQuestions}</p>
    <p>Correct Answers: ${correctAnswers}</p>
    <p>Wrong Answers: ${wrongAnswers}</p>
    <p>Unattempted: ${unattempted}</p>
    <p>Score: ${score}/${totalQuestions}</p>
    <p>Percentage: ${percentage}%</p>
  `;
  scoreText.classList.add("scoreText");
  startSection.style.display = "none";
  questionSection.style.display = "none";
  resultSection.style.display = "";
}

function showQuestion() {
  selectedAnswer = null;
  const current = questions[currentQuestion];

  question.textContent = `${currentQuestion + 1}. ${current.question}`;

  options.innerHTML = "";

  current.options.forEach((option) => {
    const button = document.createElement("button");

    button.textContent = option;
    button.classList.add("opt-button");
    options.appendChild(button);
    button.addEventListener("click", () => {
      document.querySelectorAll(".opt-button").forEach((btn) => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
      selectedAnswer = option;
    });
  });
}

function checkAnswer() {
  const current = questions[currentQuestion];

  if (selectedAnswer === null) {
    return;
  }

  if (selectedAnswer === current.answer) {
    score++;
    correctAnswers++;
  } else {
    wrongAnswers++;
  }

  selectedAnswer = null;
}

let timerId;
function nextQuestion() {
  checkAnswer();
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
    startTimer();
  } else {
    showResult();
  }
}

startBtn.addEventListener("click", () => {
  if (selectedSubject === "" || selectedLevel === "") {
    alert("Selected the Subject and Level of Quiz");
    return;
  }

  questions = quizData[selectedSubject][selectedLevel];
  currentQuestion = 0;
  nextBtn.disabled = false;

  startSection.style.display = "none";
  questionSection.style.display = "";
  showQuestion();
  startTimer();
});

nextBtn.addEventListener("click", nextQuestion);

function startTimer() {
  clearInterval(timerId);
  let timeLeft = 15;
  timerDisplay.textContent = `Time Left: ${timeLeft}s`;

  timerId = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      nextQuestion();
    }
  }, 1000);
}

restartBtn.addEventListener("click", () => {
  startSection.style.display = "";
  questionSection.style.display = "none";
  resultSection.style.display = "none";

  currentQuestion = 0;

  score = 0;
  correctAnswers = 0;
  wrongAnswers = 0;
  selectedAnswer = null;

  clearInterval(timerId);

  nextBtn.disabled = false;
});
