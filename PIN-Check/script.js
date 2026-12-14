var code = [1,2,3,5];
var attempt = [0,0,0,0];
var match = true;
function getCode(){
  let inputs = document.getElementById("inputs");
  let collection = inputs.children;
  for (let index = 0; index < 4; index++){
    attempt[index] = collection[index].value;
    alert("Value " + index + " processed");
  }
  codeTest();
}
function codeTest(){
for (let index = 0; index < 4; index++){
  if (code[index] != attempt[index]) match = false;
}
if (match == true) {
  alert("Access Granted");
}
else alert("Access Denied.");
}