let turnO = true;

function resetGrid{
  const boxes = document.querySelectorAll('.box')
  boxes.forEach((button) =>
    box.innerText = "";
    box.disabled: false;
}

document.getElementById("box").addEventListener("click", function (){
  box.disabled: true;
  if (turnO){
    box.innertext = "O";
    turnO = false;
  }
  else {
    box.innertext = "X";
    turnO = true;
  }
}
