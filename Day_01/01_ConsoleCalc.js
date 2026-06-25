
// ====== CONSOLE CALCULATOR =======

const prompt = require("prompt-sync")();
let a = prompt("enter Num1 : ");
let b = prompt("enter num2 : ");
let x = prompt(" choose operation (+,-,*,/,%) : ")
switch (x) {
    case '+':
        console.log(a+b);
        break;
    case '-':
        console.log(a-b);
        break;  
    case '*':
        console.log(a*b);
        break;  
    case '/':
        console.log(a/b);
        break;   
    case "%":
        console.log(a%b);
        break;
    default:
        console.log("invalid input");
        break;
}