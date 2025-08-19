// Load ECO Coins from localStorage or set to 0 if first time
let ecoCoins = localStorage.getItem("ecoCoins");
if (ecoCoins === null) {
    ecoCoins = 0; // First time user starts with 0
    localStorage.setItem("ecoCoins", ecoCoins);
} else {
    ecoCoins = parseInt(ecoCoins);
}

// Display initial balance
document.getElementById("ecoBalance").textContent = `🌿 ${ecoCoins} ECO`;

// Function to earn coins
function earnCoins(amount) {
    ecoCoins += amount;
    localStorage.setItem("ecoCoins", ecoCoins); // Save updated balance
    document.getElementById("ecoBalance").textContent = `🌿 ${ecoCoins} ECO`;
    alert(`You earned ${amount} ECO! Your total is now ${ecoCoins} ECO.`);
}

// Tab switching function
function showTab(event, tabId) {
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active");
    });
    document.getElementById(tabId).classList.add("active");

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    event.target.classList.add("active");
}

// Quiz Data
const quizzes = {
    "Sustainable Living Basics": [
        {
            question: "Which of these is a renewable energy source?",
            options: ["Coal", "Solar", "Natural Gas", "Oil"],
            answer: "Solar"
        },
        {
            question: "What does 'composting' primarily help reduce?",
            options: ["Water usage", "Landfill waste", "Electricity consumption", "Air pollution"],
            answer: "Landfill waste"
        }
    ],
    "Climate Change Myths": [
        {
            question: "Is climate change a natural cycle?",
            options: ["Yes, entirely", "No, it's accelerated by human activity", "It's a hoax", "It only affects polar bears"],
            answer: "No, it's accelerated by human activity"
        },
        {
            question: "Does recycling solve the plastic problem?",
            options: ["Yes, completely", "No, reducing and reusing are more important", "Only for bottles", "It makes it worse"],
            answer: "No, reducing and reusing are more important"
        }
    ],
    "Eco-Friendly Tech": [
        {
            question: "What is a key feature of 'smart thermostats'?",
            options: ["They play music", "They learn your schedule to save energy", "They purify the air", "They are voice-activated"],
            answer: "They learn your schedule to save energy"
        }
    ]
};

let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;
let quizCoinAmount = 0;

const modal = document.getElementById("quizModal");
const quizTitle = document.getElementById("quizTitle");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const submitBtn = document.getElementById("submitAnswer");
const feedbackEl = document.getElementById("feedback");
const closeBtn = document.querySelector(".close-btn");

// "Start Your First Quest" button functionality
document.getElementById("startQuest").addEventListener("click", () => {
    document.getElementById("quests").scrollIntoView({ behavior: "smooth" });
});

// Navigation links functionality
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {
            event.preventDefault(); // Prevent default only for anchor links
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: "smooth" });
            }
        }
        // For external links, the default behavior is not prevented.
    });
});

// Override the onclick for "Take Quiz" buttons to make them functional
document.querySelectorAll("#quizzes .quest").forEach(quest => {
    const button = quest.querySelector("button");
    const title = quest.querySelector("h3").textContent;
    const coinAmount = parseInt(quest.querySelector("span").textContent.match(/\d+/)[0]);
    button.onclick = () => startQuiz(title, coinAmount);
});

function startQuiz(title, amount) {
    currentQuiz = quizzes[title];
    currentQuestionIndex = 0;
    score = 0;
    quizCoinAmount = amount;
    quizTitle.textContent = title;
    feedbackEl.textContent = "";
    submitBtn.style.display = "block";
    loadQuestion();
    modal.style.display = "block";
}

function loadQuestion() {
    const q = currentQuiz[currentQuestionIndex];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    q.options.forEach(option => {
        optionsEl.innerHTML += `
            <label>
                <input type="radio" name="option" value="${option}">
                ${option}
            </label>
        `;
    });
}

submitBtn.addEventListener("click", () => {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    if (!selectedOption) {
        feedbackEl.textContent = "Please select an answer.";
        return;
    }

    if (selectedOption.value === currentQuiz[currentQuestionIndex].answer) {
        score++;
        feedbackEl.textContent = "Correct!";
    } else {
        feedbackEl.textContent = "Wrong! The correct answer was: " + currentQuiz[currentQuestionIndex].answer;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuiz.length) {
        setTimeout(() => {
            feedbackEl.textContent = "";
            loadQuestion();
        }, 1500);
    } else {
        setTimeout(showResults, 1500);
    }
});

function showResults() {
    questionEl.textContent = "Quiz Complete!";
    optionsEl.innerHTML = `You scored ${score} out of ${currentQuiz.length}.`;
    submitBtn.style.display = "none";
    const pointsEarned = Math.round((score / currentQuiz.length) * quizCoinAmount);
    if (pointsEarned > 0) {
        feedbackEl.textContent = `You earned ${pointsEarned} ECO coins!`;
        earnCoins(pointsEarned);
    } else {
        feedbackEl.textContent = "Better luck next time!";
    }
}

closeBtn.onclick = () => {
    modal.style.display = "none";
}

// "Buy Coins" Modal functionality
const buyCoinsModal = document.getElementById("buyCoinsModal");
const ecoBalanceBtn = document.getElementById("ecoBalance");
const closeBuyModalBtn = document.getElementById("closeBuyModal");

ecoBalanceBtn.addEventListener("click", () => {
    buyCoinsModal.style.display = "block";
});

closeBuyModalBtn.addEventListener("click", () => {
    buyCoinsModal.style.display = "none";
});

document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", () => {
        const amount = parseInt(button.dataset.amount);
        earnCoins(amount);
        alert(`You have successfully purchased ${amount} ECO coins!`);
        buyCoinsModal.style.display = "none";
    });
});

// Close modals if user clicks outside of the modal content
window.addEventListener("click", (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
    if (event.target == buyCoinsModal) {
        buyCoinsModal.style.display = "none";
    }
});