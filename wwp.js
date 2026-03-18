let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector(".new-btn");
let masPara = document.querySelector(".mas-para");

let turnO = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

// Add click event to each box
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText !== "") return; // prevent overwriting

    if (turnO) {
      box.innerText = "O";
      box.style.color = "plum";
      turnO = false;
    } else {
      box.innerText = "X";
      box.style.color = "rgb(250, 4, 250)";
      turnO = true;
    }

    box.disabled = true;
    checkWinner();
  });
});

// Check for winner or draw
function checkWinner() {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      masPara.innerText = `🎉 Congratulations, winner ${pos1}!`;
      masPara.style.color = "green";
      masPara.style.fontWeight = "bold";
      disableAllBoxes();
      return; // Stop further checking
    }
  }

  // Check for draw
  let isDraw = [...boxes].every((box) => box.innerText !== "");
  if (isDraw) {
    masPara.innerText = "🤝 It's a Draw!";
    masPara.style.color = "red";
    masPara.style.fontWeight = "bold";
  }
}

// Disable all boxes after game ends
function disableAllBoxes() {
  boxes.forEach((box) => {
    box.disabled = true;
  });
}

// Start new game
newBtn.addEventListener("click", () => {
  location.reload();
});

// Reset game board without reloading
resetBtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  masPara.innerText = ""; // Clear result message
  turnO = true;
});