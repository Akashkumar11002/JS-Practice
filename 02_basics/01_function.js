// console.log("A");
// console.log("K");
// console.log("A");
// console.log("S");
// console.log("H");

function SayMyName(){
    console.log("A");
    console.log("K");
    console.log("A");
    console.log("S");
    console.log("H");
}


// SayMyName();

// function addTwoNum(num1, num2){
//     console.log(num1+num2)
// }
// addTwoNum(3,4)


function addTwoNum(num1 , num2 ){
    // let result = num1 + num2
    // return result
    return num1+num2
}

const result = addTwoNum(3,5)

// console.log("Result : ",result);

function loginUserMessage(username){
    return `${username} just loged in `
}

// console.log(loginUserMessage("Akash"))

// console.log(loginUserMessage());  // ==> undefined just logged in 


function loginUserMessage(username){
    // if(username===undefined){
    if(!username){
        // console.log("please enter a Username")
        return 
    }
    return `${username} just loged in `
    
    
}

// console.log(loginUserMessage()); 


function calculatePrize(num1){
    return num1
}

// console.log(calculatePrize(100)); 


function calculatePricess(...num1){
    return num1

}

// console.log(calculatePricess(100,200,300));

// ........ How to Pass an object in a function .......

const user ={
    userName : "akash",
    price: 199
}

function handleObject(anyobject){
    console.log(`username is ${anyobject.userName} ans the price is ${anyobject.price}` )
}

handleObject(user)

handleObject({
    userName: "sam",
    price: 399
})


const myNewArr = [100,200,300,400]

function returnSecondVal(anyarr){
    // console.log(`second value of the arr is ${anyarr[1]}`)
    return anyarr[1];
}
// returnSecondVal(myNewArr)
console.log(returnSecondVal(myNewArr));

console.log(returnSecondVal([1000,2000,30000]))

