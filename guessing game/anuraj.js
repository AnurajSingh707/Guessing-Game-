let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let bestScore = localStorage.getItem("bestScore");

if (bestScore) {
  document.getElementById("bestScore").innerText = bestScore;
}

function checkGuess() {
  let guess = Number(document.getElementById("guessInput").value);
  let message = document.getElementById("message");

  if (!guess || guess < 1 || guess > 100) {
    message.innerText = "⚠️ Enter number between 1-100";
    return;
  }

  attempts++;
  document.getElementById("attempts").innerText = attempts;

  if (guess === randomNumber) {
    message.innerText = "🎉 Correct! You won!";

    if (!bestScore || attempts < bestScore) {
      bestScore = attempts;
      localStorage.setItem("bestScore", bestScore);
      document.getElementById("bestScore").innerText = bestScore;
    }

  } else if (guess > randomNumber) {
    message.innerText = "📉 Too High!";
  } else {
    message.innerText = "📈 Too Low!";
  }

  document.getElementById("guessInput").value = "";
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;

  document.getElementById("attempts").innerText = 0;
  document.getElementById("message").innerText = "";
  document.getElementById("guessInput").value = "";
}