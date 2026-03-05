// function to get computer's random choice
function getComputerChoice() {
    choices = ["rock", "paper", "scissors"];
    index = Math.floor(Math.random() * 3);
    // return a random choice from the array 'choices'
    return choices[index];  
}

// start both side scores from 0
let humanScore = 0;
let computerScore = 0;

// function to display the results in the div
function displayResult(message) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.textContent = message;
}

// function that displays the score of both sides, side by side
function displayScore() {
    const scoreDiv = document.getElementById('score');
    scoreDiv.innerHTML = `You: ${humanScore} | Computer: ${computerScore}`;
}

// function that disables the buttons after the game ends
function disableButtons() {
    document.getElementById('rock').disabled = true;
    document.getElementById('paper').disabled = true;
    document.getElementById('scissors').disabled = true;    
}
// function that enables the buttons again for reset for a new game
function enableButtons() {
    document.getElementById('rock').disabled = false;
    document.getElementById('paper').disabled = false;
    document.getElementById('scissors').disabled = false;
}

// afunction for game reset (starting the game from zero)
function resetGame() {
    humanScore = 0;
    computerScore = 0;
    displayScore();
    displayResult("Game reset! Make your choice.");
    enableButtons();
}
// function that checks if the game reaches its limit (5 points)
function checkGameWinner() {
    if (humanScore >= 5) {
        displayResult("CONGRATS MAN! You won the game! 🎉");
        disableButtons();
    } else if (computerScore >= 5) {
        displayResult("Computer wins the game! Better luck next time dude! 💻");
        disableButtons()
    }
}

// main function to play a single round
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    let resultMessage = "";

    if (humanChoice === computerChoice) {
        resultMessage = "Tie! Try again.";
    }
    // listing all possible ways that the user can win the round
    else if (
        computerChoice === "rock" && humanChoice === "paper" ||
        computerChoice === "scissors" && humanChoice === "rock" ||
        computerChoice === "paper" && humanChoice === "scissors"
    ) {
        resultMessage = `You win! ${humanChoice} beats ${computerChoice}!`;
        // updating the score of the winner in each round
        humanScore += 1;
    }
    else {
        resultMessage = `You lose! ${computerChoice} beats ${humanChoice}!`;
        // updating the score of the computer
        computerScore += 1
    }
    
    // update the display
    displayResult(resultMessage);
    displayScore();
    checkGameWinner();
}

// add event listeners to the buttons (this should be outside and after all functions)
document.getElementById('rock').addEventListener('click', () => {
    let computerChoice = getComputerChoice();
    playRound('rock', computerChoice);
})
document.getElementById('paper').addEventListener('click', () => {
    let computerChoice = getComputerChoice();
    playRound('paper', computerChoice);
})

document.getElementById('scissors').addEventListener('click', () => {
    let computerChoice = getComputerChoice();
    playRound('scissors', computerChoice);
})


