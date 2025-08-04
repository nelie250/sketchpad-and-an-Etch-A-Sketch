const gridContainer = document.querySelector('.grid-container');
const chooseGridBtn = document.querySelector('#grid-btn');
const currectGrid = 16;

chooseGridBtn.addEventListener('click', () => {
  // Clear existing squares
  while (gridContainer.firstChild) {
    gridContainer.removeChild(gridContainer.firstChild);
  }

  let userInput = prompt('Enter number of squares per side (1-100):');
  userInput = parseInt(userInput);

  if (isNaN(userInput) || userInput < 1 || userInput > 100) {
    alert('Please enter a valid number between 1 and 100.');
    return createDivs(currectGrid);
  }
 
    

  createDivs(userInput);
});

function createDivs(gridNumber) {

  const squareSize = 640 / gridNumber;

  for (let i = 0; i < gridNumber * gridNumber; i++) {
    const div = document.createElement('div');
    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;

    div.addEventListener('mousemove', () => {
      div.style.backgroundColor = `hsl(${Math.floor(Math.random() * 360)}, ${Math.floor(Math.random() * 100)}%, ${Math.floor(Math.random() * 100)}%)`;
    });

    gridContainer.appendChild(div);
  }
}
const eraser = document.querySelector('#eraser');
eraser.addEventListener('click',()=>gridContainer.childNodes.forEach(div=>div.style.backgroundColor = 'unset'));

window.addEventListener('DOMContentLoaded',()=>{createDivs(currectGrid)});

