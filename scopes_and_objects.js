// TODO: Create a global variable called globalCount
let globalCount = 0
console.log(globalCount);

// TODO: Create a function that demonstrates local scope
function localCounter() {
  let localCount = 0
  console.log(localCount);
}

// TODO: Create a function that tries to modify both variables
function modify(localCount, globalCount) {
  localCount = 1
  globalCount = 1
}
modify()
console.log(localCount, globalCount);

// TODO: Create a Student constructor function
function Student(name, surname, age, studentNumber) {
   this.name = name
   this.surname = surname
   this.age = age
   this.studentNumber = studentNumber
}



localCounter()
console.log(localCount);