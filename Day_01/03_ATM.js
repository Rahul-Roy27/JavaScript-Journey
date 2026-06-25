// ====== ATM machine ======
// const prompt = require("prompt-sync")();
// let balance = 1000;

// let choice = Number(prompt(`
// 1. Check Balance
// 2. Deposit
// 3. Withdraw
// 4. Exit

// Enter Choice:
// `));

// switch (choice) {
//     case 1:
//         console.log("balance = " , balance);
//         break;
//     case 2:
//         const amount1 = Number(prompt("Enter amount to deposit : "))
//         balance += amount1;
//         console.log("balance : " ,balance);

//         break;
//     case 3:
//         const amount2 = Number(prompt("Enter amount to withdraw : "))
//         if(balance < amount2){
//             console.log("insuffient balance ")
//             console.log("balance = ",balance);  
//         }else{
//             balance -= amount2;
//             console.log("widthdrawl successfull");
//             console.log("balancer = " , balance);  
//         }
//         break;
//     case 4:
//         console.log("Exiting.... \n Thank you");
//         break
//     default:
//         break;
// }




// // ====== ATM Machine with Functions ======
const prompt = require("prompt-sync")();
function diposit(amount) {
        balance += amount;
        console.log("balance : " ,balance);
}
let withdraw = function(amount){
        if(balance < amount){
            console.log("insuffient balance ")
            console.log("balance = ",balance);  
        }else{
            balance -= amount;
            console.log("widthdrawl successfull");
            console.log("balancer = " , balance);  
        }   
}

let checkBalance = () =>{
    console.log("balance = " , balance);

}

let balance = 1000;
let choice = Number(prompt(`
1. Check Balance
2. Deposit
3. Withdraw
4. Exit

Enter Choice:
`));

switch (choice) {
    case 1:
        checkBalance()
        break;
    case 2:
        const amount1 = Number(prompt("Enter amount to deposit : "))
        diposit(amount1);        
        break;
    case 3:
        const amount2 = Number(prompt("Enter amount to withdraw : "))
        withdraw(amount2)
        break;
    case 4:
        console.log("Exiting.... \n Thank you");
        break
    default:
        break;
}

