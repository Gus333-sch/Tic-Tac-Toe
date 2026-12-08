const gameBoard = document.querySelector("#gameboard")
const infoDisplay = document.querySelector("#info")
const startCells = [
  "","","",
  "","","",
  "","",""
]

infoDisplay.textContent = "Circle goes first"

function createBoard() {
  startCells.forEach((_cell, index) => {
    const cellElement = document.createElement("div")
    cellElement.classList.add("square")
    cellElement.id = index
    cellElement.addEventListener("click",addGo)
    gameBoard.append(cellElement)
  })

}
createBoard()

function addGo() {
  console.log("clicked")
  
} 
