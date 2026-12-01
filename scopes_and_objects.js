// TODO: Create a global variable called globalCount
let globalCount = 0
console.log(globalCount);

// TODO: Create a function that demonstrates local scope
function localCounter() {
  let localCount = 0
  console.log(localCount);
}

// TODO: Create a function that tries to modify both variables
function modify() {
  localCount = 1
  globalCount = 1
  console.log(localCount, globalCount)
}
modify()
console.log(/*localCount - will throw an error*/globalCount)

// TODO: Create a Student constructor function
function Student(name, surname, age, studentNumber) {
   this.name = name
   this.surname = surname
   this.age = age
   this.studentNumber = studentNumber
}

// TODO: Create several student instances
const student1 = new Student("Thabo", "Mokoena", 20, "STU001");
const student2 = new Student("Aisha", "Naidoo", 22, "STU002");
const student3 = new Student("Liam", "Botha", 19, "STU003");
const student4 = new Student("Naledi", "Dlamini", 21, "STU004");
console.log(student1, student2, student3, student4)

// TODO: Create an object literal with nested properties
let myPC = {
  apps: {
    note_taking: "Note Pad",
    gaming: "World of Warcraft",
    image_editor: "Adobe Photoshop"
  },
  graphics_card: "Nvidia 5090",
  cpu: "Intel i9",
  os: "Windows 11"
}
console.log(myPC);
