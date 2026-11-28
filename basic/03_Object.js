const jsUser ={
    name: "Akash",
    age : 18,
    location: "delhi",
    isloggedIn: true,
    email: "akash@gmail.com",
    loastLogindays: ["Mon ay","Wednesday","Friday"]
}

// console.log(jsUser.email);
// console.log(jsUser["email"]);




// *** Destructure the object 
const student={
    studentName : "Akash",
    rollNo: 2,
    class: "12th"
}

const {studentName} =student

console.log(studentName);

const{ studentName: name} = student
console.log(name)

