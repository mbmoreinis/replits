var students = [];

function brand(){
  students = ["Liona", "Kostia", "Connor", "Cameron", "Jason", "Ethan", "Logan", "Josh"];
  randStudent();
}


function randStudent(){
  let s = Math.floor(Math.random()*8);
  alert(students[s]);
  students.splice(s, 1)
}