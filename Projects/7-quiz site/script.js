const questions = [
    {
        ques:"Which is the largest mammal??",
        ans:[
            { text: "Blue Whale", correct:1},
            { text: "Elephant", correct:0},
            { text: "Giraffe", correct:0},
            { text: "None of the Above", correct:0},
        ]
    },
    {
        ques:"What is the color of light??",
        ans:[
            { text: "Red", correct:0},
            { text: "Yellow", correct:0},
            { text: "White", correct:1},
            { text: "None of the above", correct:0},
        ]
    },
    {
        ques:"Which is the most populated country in the world?",
        ans:[
            { text: "USA", correct:0},
            { text: "Russa", correct:0},
            { text: "India", correct:1},
            { text: "China", correct:0},
        ]
    },
    {
        ques:"Who is the Prime Minister of India?",
        ans:[
            { text: "Narendra Modi", correct:1},
            { text: "Rahul Gandhi", correct:0},
            { text: "D. Trump", correct:0},
            { text: "I am the PM.", correct:0},
        ]
    },
    {
        ques:"what is the most viewed sport?",
        ans:[
            { text: "Football", correct:1},
            { text: "Basketball", correct:0},
            { text: "Cricket", correct:0},
        ]
    }
]

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

let currQuesIndex = 0;
let score = 0;
let selectedAnswers = new Array(questions.length).fill(null);

function startQuiz(){
    currQuesIndex=0;
    score=0;
    selectedAnswers.fill(null);
    showQuestion();
}

function showQuestion(){
    resetState();

    let currQuestion = questions[currQuesIndex];
    let quesNumber = currQuesIndex+1;
    nextButton.innerHTML = "NEXT";
    
    questionElement.innerHTML="Q"+ quesNumber+ ". " + currQuestion.ques;

    currQuestion.ans.forEach((ans, index) => {
        const button = document.createElement("button");
        button.innerHTML = ans.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(ans.correct){
            button.dataset.correct = ans.correct;
        }
        button.addEventListener("click", selectAnswer);

        if (selectedAnswers[currQuesIndex] === index) {
            button.classList.add(ans.correct ? "correct" : "incorrect");
            button.disabled = true;
        }
    });
}

function resetState(){
    nextButton.style.display = "none";
    previousButton.style.display = currQuesIndex > 0 ? "block" : "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const selectedIndex = Array.from(answerButtons.children).indexOf(selectedBtn);
    const isCorrect = selectedBtn.dataset.correct == 1;
    
    if (selectedAnswers[currQuesIndex] === null && isCorrect) {
        score++;
    }

    selectedAnswers[currQuesIndex] = selectedIndex;
    
    Array.from(answerButtons.children).forEach((button, index) => {
        if (questions[currQuesIndex].ans[index].correct) {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    selectedBtn.classList.add(isCorrect ? "correct" : "incorrect");
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}. :)`;
    previousButton.style.display = "none";
    nextButton.style.display = "block";
    nextButton.innerHTML = "PLAY AGAIN ??";
}

function handleNextButton(){
    if (currQuesIndex < questions.length - 1) {
        currQuesIndex++;
        showQuestion();
        nextButton.style.display = "block";
    } else {
        showScore();
    }
}

function handlePreviousButton(){
    if (currQuesIndex > 0) {
        currQuesIndex--;
        showQuestion();
        nextButton.style.display = "block";
    }
}

nextButton.addEventListener("click", () => {
    if(currQuesIndex < questions.length){
        handleNextButton();
    } else {
        startQuiz();
    }
});

previousButton.addEventListener("click", handlePreviousButton);

startQuiz();
