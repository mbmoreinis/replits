function shoppingList(){
  list = [];
  let item = prompt("Item for list? q to quit.");
  list.push(item);
  while (item != "q") {
  item = prompt("Another item for list? q to quit.");
    if (item != "q") list.push(item);
  }
  let printList = list.join('\n');
  alert("Your items: \n" + printList);
  return list;
}

shoppingList();
