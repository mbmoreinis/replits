var hi = document.getElementById("hi");
function hello(){
  alert('Hi!');
  hi.innerHTML="Bye!";
  hi.addEventListener("click", makeButton);
}

function makeButton(){
  hi.removeEventListener("click", makeButton);
  let b = document.createElement("button");
  b.innerHTML = "press me";
  b.addEventListener("click", makeButton);
  document.body.appendChild(b);
}