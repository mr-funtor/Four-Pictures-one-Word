import './style.css';
import onlyImage from "./images/quan-jing-c98AlqkdSFY-unsplash.jpg"
import boy from "./images/boy-1.jpg"

const randomLetters = document.querySelectorAll(".random-letter");
const pickedLettersDisplay = document.getElementById("picked-letters-area");
const mainLettersDisplay = document.getElementById("letters-area");
const winningDisplay = document.getElementById("winning-display");
const pointsDisplay = document.getElementById("points-display");
const continueBtn = document.getElementById("continue-btn");

const imagesArea = document.getElementById("images-area");
const singleImages = document.querySelectorAll(".single-image");
const resetBtn = document.getElementById("reset-btn");
const finishedGameArea = document.getElementById("finished-game-btns-area")

const data = [
  {
    images: [onlyImage,onlyImage, onlyImage, onlyImage],
    answer: "cat"
  },
  {
    images: [boy,boy, boy,boy],
    answer: "boy"
  }
]

let currentDataIndex = 0;
let scorePoint = 50;
let totalPoints = 0;

continueBtn.addEventListener("click", nextGame);
resetBtn.addEventListener("click", resetGame);

randomLetters.forEach((elem)=>{
  elem.addEventListener("click",pickLetter)
})

function pickLetter(e){
  const letter = e.target.textContent;
  const foundIndex = parseInt(e.target.getAttribute("data-initialposition"));

  //remove the letter we clicked from the board
  randomLetters[foundIndex].textContent = "";

  fillPickedLetters(letter, foundIndex)
  checkCorrectAnswer()
};

function fillPickedLetters(letter, trackingIndex){
  const pickedLetters = document.querySelectorAll(".picked-letter");

  // fill the first empty box
  for(let i=0; i < pickedLetters.length; i++){
    if(pickedLetters[i].textContent.trim() === ""){
      // data-position is to track the position of the the letter picked
      // so it goes back to the right position
      pickedLetters[i].setAttribute("data-position", trackingIndex)
      pickedLetters[i].textContent = letter;

      break;
    }
  }
}


// MATCHING THE ANSWER BOXES TO THE LENGTH OF THE ANSWER

function drawAnswerBoxes(){
  const spilitWord = splitAnswer();

  // clear previous word/letters
  pickedLettersDisplay.innerHTML = "";

  spilitWord.forEach(()=>{
    const paraElem = document.createElement("p");
    paraElem.classList.add("picked-letter");
    paraElem.setAttribute("data-position", "");

    paraElem.addEventListener("click",removeLettersFromAnswer)

    pickedLettersDisplay.appendChild(paraElem);
  })
}


function splitAnswer(){
  const currentWord = data[currentDataIndex].answer.toUpperCase();
  const spilitWord = currentWord.split("");

  return spilitWord
}

function removeLettersFromAnswer(e){
  if(e.target.textContent.trim() === "") return;
  const letterContent = e.target.textContent.trim();

  // return letter to the former place
  const formerIndex = parseInt(e.target.getAttribute("data-position"));
  randomLetters[formerIndex].textContent = letterContent;

  //reset element
  e.target.textContent = "";
  e.target.setAttribute("data-position","")
}


function fillRandomLetters(){
  mainLettersDisplay.style.display = "grid";
  emptyRandomLetters();

  const splitWord = splitAnswer();

  while (splitWord.length > 0){
    const letter = splitWord[0];

    // placing each letter in a random box
    const randomNumber = Math.floor(Math.random() * 12);

    // esure we don't fill a previousl filled box
    if(randomLetters[randomNumber].textContent.trim() === ""){
      randomLetters[randomNumber].setAttribute("data-initialposition", randomNumber);
      randomLetters[randomNumber].textContent = letter;

      splitWord.shift();
    }
  }


  fillRemainingRandomLettersBoard()

}

function emptyRandomLetters(){
  randomLetters.forEach((elem)=>{
    elem.textContent = "";
  })
}

function fillRemainingRandomLettersBoard(){
  const alphabet = Array.from({length: 26}, (_,i)=> String.fromCharCode(97 + i))

  // filling the remaining boxes with random letters
  for(let i=0; i < 12; i++){
    // random number for the 26 letters of the alphabet
    const randomAlpahabetNumber = Math.floor(Math.random() * 26);

    // this ensre we don't fill previously fill boxes
    if(randomLetters[i].textContent.trim() !== "") continue;
    else{
      randomLetters[i].setAttribute("data-initialposition", i);
      randomLetters[i].textContent = alphabet[randomAlpahabetNumber].toLocaleUpperCase();
    }
  }

}


function checkCorrectAnswer(){
  const pickedLetters = document.querySelectorAll(".picked-letter");
  let isAllFilled = true;
  let isCorrect = true;

  // check if any of the boxes are empty
  pickedLetters.forEach((elem)=>{
    if(elem.textContent.trim() === ""){
      isAllFilled = false;
    }
  })

  if(!isAllFilled) return;

  const splitWord = splitAnswer();

  // compare the answer to the letters in the boxes
  splitWord.forEach((letter,index)=>{
    if(letter !== pickedLetters[index].textContent.trim()) isCorrect=false;
  })

  if(isCorrect){
    winningDisplay.style.display = "flex";
    winningDisplay.style.color = "green";
    winningDisplay.textContent = "Correct";

    scoreAPoint()
    continueBtn.style.display = "block";
    mainLettersDisplay.style.display = "none";
  }else{
    winningDisplay.style.display = "flex";
    winningDisplay.style.color = "red";
    winningDisplay.textContent = "Wrong"

    setTimeout(()=>winningDisplay.style.display = "none", 1000)
  }
}

function scoreAPoint(){
  totalPoints += scorePoint;
  pointsDisplay.textContent = totalPoints;
}

function nextGame(){
  if(!checkWinning()){
    currentDataIndex++;
    continueBtn.style.display = "none";
    winningDisplay.style.display = "none";

    newGame()
  }else{
     endGame()
  }
}

function checkWinning(){
  // end Game at 100
  if(totalPoints >= 100){
    return true;
  }

  // there is more games to play
  return false
}

function loadImages(){
  singleImages.forEach((elem, index)=>{
    elem.src = data[currentDataIndex].images[index];
  })
}


function newGame(){
  drawAnswerBoxes();
  fillRandomLetters();
  loadImages();
}

newGame()

function endGame(){
  pickedLettersDisplay.style.display = "none";
  mainLettersDisplay.style.direction = "none";
  continueBtn.style.display = "none";
  winningDisplay.textContent = "Congratulations!!! You won!!!";
  imagesArea.style.display = "none"

  finishedGameArea.style.display = "flex";
}

function resetGame(){
  totalPoints = 0;
  currentDataIndex = 0;
  pointsDisplay.textContent = totalPoints;
  pickedLettersDisplay.style.display = "flex";
  mainLettersDisplay.style.display = "grid";
  finishedGameArea.style.display = "none";
  imagesArea.style.display = "flex";
  winningDisplay.style.display = "none";

  newGame()
}