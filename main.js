// 1. VARIABLE
const name = "Unnati";


console.log("name is:",name);


// 2. FUNCTION
function greet(person) {
    return "Hello, " + person + "! Welcome to Nexora.";
}

// 3. ARRAY
const students = ["Unnati", "Aarya", "Priyaa"];

// 4. LOOP
for (let i = 0; i < students.length; i++) {
    console.log(greet(students[i]));
}