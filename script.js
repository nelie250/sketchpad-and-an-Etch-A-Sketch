const gridContainer = document.querySelector('.grid-container');
const chooseGridBtn = document.querySelector('#grid-btn');
const currectGrid = 16;
const eraser = document.querySelector('#eraser');
const chooseBTn = document.querySelector('.choose');
const chooseColor = document.querySelector('#chooseColor');


chooseGridBtn.addEventListener('click', () => {
  
  gridContainer.innerHTML = "";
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

    chooseBTn.addEventListener('click', ()=>
      {
        chooseColor.id = 'show';
        div.addEventListener('mousemove', () => {
        div.style.backgroundColor = `${chooseColor.value}`;
        });
      })

        div.addEventListener('mousemove', () => {
          div.style.backgroundColor = `hsl(${Math.floor(Math.random() * 360)}, ${Math.floor(Math.random() * 100)}%, ${Math.floor(Math.random() * 100)}%)`;
        });
        gridContainer.appendChild(div);
      }
}

eraser.addEventListener('click',()=>gridContainer.childNodes.forEach(div=>div.style.backgroundColor = 'unset'));
window.addEventListener('DOMContentLoaded',()=>{createDivs(currectGrid)});

