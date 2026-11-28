const user={
    username: "Akash",
    price: 999,

    welcomeMessage : function(){
        // console.log(`${this.username}, welcome to the Website`)
        // console.log(this)
    }
}

// user.welcomeMessage()
// user.username= "sam"
// user.welcomeMessage()

// console.log(this)


// function one(){
//     let username = "Akash"
//     console.log(this.username)
// }
// one()

// const one = function(){
//     let username= "Akash"
//     console.log(this.username)
// }
// one()


// const one = ()=>{
//     let username= "Akash"
//     console.log(this.username)
// }
// one()

// const addTwo = (num1,num2)=>{
//     return num1+num2
// }
// console.log(addTwo(3,4))

const addTwo = (num1 , num2) => num1+num2
console.log(addTwo(3,4))

