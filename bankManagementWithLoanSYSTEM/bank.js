const { clear } = require("console");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
let installmentInput = 0;
let data = [];
let obj = {};
let accNo = 0;
let emiperMonth = 0;
let carloanTrack = 0;
let educationLoanTrack = 0;
let personalloanTrack = 0;
  function showDetails(next){
    if(obj){
  let data = {
    name : obj.name,
    number : obj.number,
    email : obj.email,
    accNumber : obj.accNumber,
    currAmount : obj.currAmount,   
  }
  


    
 if (obj.emi && obj.emi.length > 0) {
  data.emi = obj.emi.map((e, i) =>
    `#${i + 1}: ${e.emi} Rs at ${e.paidAt} (Type : ${e.loanType}) `
  );
  
}
if (obj.loans.length > 0){
    console.log("_______ ACTIVE LOANS _______");
    console.log(" -----------------------------------------------------------------------");
    obj.loans.forEach((loan,index)=>{
      console.log(`${index+1} loantype : ${loan.type.toUpperCase()}`);
      console.log(`Principle : ${loan.principal} `);
      console.log(`Interest Rate : 5 %  per Month`);
      console.log(`total WI ${loan.total}`)
      console.log(`Remaining : ${loan.remaining}`)
      console.log(`Monthly EMI : ${loan.emi}`);
      console.log(`Duration :  ${loan.duration}`);
      console.log(` Installments Left :${ Math.max(0, loan.duration - loan.emiHistory.length)}
`);
      

      if (loan.emiHistory.length > 0){
        console.log("EMI HISTORY");
        loan.emiHistory.forEach((item,i)=>{
          console.log(`${i+1} => ${item.emi} Rs at ${item.paidAt}`)
        })
      }
      
      else{
        console.log("No EMI paid yet")
      }
      console.log("---------------------------------------------------------------------");
    })
  }

  
  console.table([data])
  
             next() }else {
              createAccount();
            }}
          

            

function valiPhone(next){
  rl.question("enter your phone number : ",(number)=>{
     let regex = /^(\+91|0)?[6-9][0-9]{9}$/;
      if (regex.test(number)) {
          obj.number = number;

        next();}
          else{
            console.log("invalid Number")
            valiPhone(next)
          }
    })
  
};
function validateName(next) {

   rl.question("Enter your name :", (name) => {
      name = name.trim();

  const nameRegex = /^[A-Za-z]{3,}(?: [A-Za-z]{3,})*$/;

  if (name.length < 3) {
    console.log("Must have at least 3 characters")
     return validateName(next);
    
  }

  if (!nameRegex.test(name)) {
    console.log( "Name must contain only alphabets and spaces");
     return validateName(next)
  }

  if (name.length > 50) {
    console.log( "Name must not exceed 50 characters");
     return validateName(next)
  }
  obj.name = name;
  next()
  return "valid";
   })}


function valiEmail(next){
    rl.question("enter your email :", (email) => {
              let mail = /\S+@\S+\.\S+/;

              if (mail.test(email) == true) {
                obj.email = email;
              next();}
                
              else{
                console.log("Invalid email")
                valiEmail(next)
              }})};

function accNumber(){
    accNo = Math.floor(Math.random() * 10);
                obj.accNumber = accNo;

                data.push(obj);
                console.log("Your account is created");
                 accNo = obj.accNumber;
                obj.currAmount = currAmount;
                obj.emi = [];
                
                showDetails(()=>{
                 console.log("This is the details displayed above.");
sMenu();

                });
 return accNo
              }


function createAccount() {
 
    validateName(()=>{
      valiPhone(()=>{
    valiEmail(()=>{
    accNumber()
    })
    });
    });
    obj.loans = [];
    }

    function clearLoan(loan) {
    loan.remaining = 0;
    loan.duration = 0;
    loan.emi = 0;
    loan.isCleared = true;
    if (loan.type === "Car loan") carloanTrack = 0;
    if (loan.type === "education loan") educationLoanTrack = 0;
    if (loan.type === "personal loan") personalloanTrack = 0;

    console.log(` ${loan.type} loan has been fully cleared!`);
}



function deposit() {
      rl.question("Enter the amount you want to deposit : ", (amt) => {
              if (isNaN(amt)) {
         console.log(" Invalid input ! please enter the  Number")
                return deposit()
 } else {
                if (amt < 0) {
                  console.log("Please enter the valid amount")
                  return deposit()
      } else {
                  amt = Number(amt)
                  currAmount = currAmount + amt;
       obj.currAmount = Number(currAmount.toFixed(2))

                  console.log("The total balance is : ", currAmount);
      showDetails(() => {
                    sMenu();
                  })
                }
     }
            })
          }



let loanWI = 0
function loanAsk(){
 
  
 rl.question("How much loan you needed : " , (loan) =>{
                   
                  loan = Number(loan)
                  obj.loan = loan
                  if(loan<0){
                    console.log("invalid amount")
                    loanAsk();
                    }
                  if (isNaN(loan)) {
         console.log(" Invalid input ! please enter the  Number")
                return loanAsk()
 }  
 rl.question("enter the duration in months in which the loan will be cleared: " , (duration) =>{
                  if (isNaN(duration)) {
         console.log(" Invalid input ! please enter the  Number")
                return loanAsk()}
                if (duration<0){
                  console.log("please enter the positive duration")
                  return loanAsk()
                }
                if (duration == 0){
                  console.log("please enter the duration in months ")
                  return loanAsk()
                }
                
                  
                  loanWI =   (loan+((5/100)*loan)*duration) ;
                 
                  emiperMonth = loanWI/duration
                  
                 
                  currAmount = currAmount + loan;
                  currAmount = Number(currAmount.toFixed(2))
                  console.log(`The total balance in your account is :${currAmount} `)
                  obj.loanWI = loanWI;
                  obj.currAmount = Number(currAmount.toFixed(2));
                  let loanObject = {
                    type : obj.loanType,
                    principal : loan,
                    duration : duration,
                    total : loanWI,
                    remaining : loanWI,
                    interestRate : '5 percent',
                    emi : Number(emiperMonth.toFixed(2)),
                    emiHistory : []

                  }
                  obj.loans.push(loanObject);
                  
                  showDetails(() => {
                    sMenu();
                  })


                })}) 

}

           function loanMenu(){
             if (currAmount<1000){
    console.log("please enter a minimum balance of 1000 in your account then the loan will be issued ")
    deposit();
  }
  if(currAmount>=1000){
             
              console.log("a. Car loan");
              console.log("b. Education Loan");
              console.log("c. personal loan");
              rl.question("Enter the option which you want from the menu ",loanManage);
            } };     
            
       function loanManage(opt){

                switch (opt) {
                  case "a" :
                if (carloanTrack<1){
                console.log("You Selected the Car Loan");
                carloanTrack = carloanTrack+1;
                obj.loanType = 'Car loan';
                return loanAsk();
               }
                else{
                  console.log("You have already one Carloan  issued cleared that to reissue this loan again !!!  ");
                  showDetails(() => {
            sMenu();
    })
                }
                break

                case "b" :
                  if (educationLoanTrack < 1 ){
                  console.log("You selected for the education loan");
                  educationLoanTrack += 1;
                  obj.loanType = 'education loan'
                
                   return loanAsk();
                
                
              }
               else{
                    console.log("You have already  one education  loan  issued cleared that to reissue this loan again !!!  ");
                    showDetails(() => {
            sMenu();
    })
                  }
                  break
                  case "c" :
                    if(personalloanTrack< 1){
                      console.log("You selected the personal loan");
                      personalloanTrack +=1;
                      obj.loanType = 'personal loan'
                      
                       return loanAsk();
                      
                    }
                  else{
                    console.log("You have already  one personal  loan  issued cleared that to reissue this loan again !!! ");
                    showDetails(() => {
            sMenu();
    })
                  } break
                default :
              loanMenu();}
            
            }  
            
            console.log("Hello ");
  console.log("Welcome to the banking system");
  console.log("---- BANKING SYSTEM ----");
   console.log("So let's get started to create a Account");
  createAccount();
  
function sMenu(){
  console.log("1.WITHDRAWL");
  console.log("2.CHECK BALANCE");
  console.log("3. DEPOSIT MONEY");
console.log("4. EXIT");
console.log("5. know your details")
console.log("6. Apply for loan")
console.log("7. Pay loan at once")
console.log("8. Pay automatic emi ")
rl.question("Enter the option which you want to select from the menu : ",handleMenu)
  }
  
    
let currAmount = 0;

    function handleMenu(option) {

  rl.question("enter the account number : ", (acNo) => {

    if (Number(acNo) === Number(accNo)) {

      switch (option) {

        case "1":
          
        
    function widrawl() {
         rl.question("enter the amount you want to withdraw : ", (amt) => {
      if (isNaN(amt)) {
        console.log(" Invalid input ! please enter the  Number")
    return widrawl()
              } else {
        if (amt < 0) {
          console.log("please enter a valid amount to deposit")
         return widrawl()
      } else {
         if (amt > currAmount) {
           console.log("Insufficient Balance");
           sMenu();
                  
      } else {
                    currAmount = currAmount - amt;
                    currAmount = Number(currAmount.toFixed(2))
      console.log("Now  your amount in the bank is", currAmount)
                    obj.currAmount = currAmount;
      
                    sMenu();
  
                  }
                  
                  
                }
      }
            })
          }
    widrawl();
          break;

   case "2":
          console.log(" The total Balance is", currAmount);
        
                    sMenu();
        
          break;

  case "3":
         
   deposit()
          break;

        case "4":
    console.log(" Thanks for using this bank");
          break;

        case "5":
  console.log("You want to see your full details");

          

          showDetails(() => {
            sMenu();
    })
          break;
          case "6":{
         loanMenu();
          break}

       case "7": {
   function payLoanatOnce(){
  if (!obj.loans || obj.loans.length === 0) {
    console.log("You have no active loans.");
    return showDetails(() => sMenu());
  }

  console.log("\nWhich loan do you want to clear at once?");
  obj.loans.forEach((loan, index) => {
    console.log(`${index + 1}. ${loan.type.toUpperCase()} | Remaining: ${loan.remaining} Rs`);
  });

  rl.question("Enter loan number: ", (choice) => {
    if (isNaN(choice)) {
        console.log(" Invalid input ! please enter the  Number")
    return payLoanatOnce()
              }
    if (choice<=0 || choice>3){
      console.log("please enter the number from 1,2,3");
      return payLoanatOnce();
    } 
    if (choice <=3){        
    let i = Number(choice) - 1;

    if (i < 0 || i >= obj.loans.length) {
      console.log("Invalid selection!");
      return sMenu();
    }

    let loan = obj.loans[i];

    console.log(`\nTo clear this loan, you must pay: ${loan.remaining} Rs`);

    rl.question("Enter the amount to clear loan: ", (amount) => {
      amount = Number(amount);

      if (isNaN(amount) || amount <= 0) {
        console.log("Invalid amount.");
        return sMenu();
      }

      if (amount !== loan.remaining) {
        console.log(`You must pay the full amount: ${loan.remaining} Rs`);
        return sMenu();
      }

      if (obj.currAmount < amount) {
        console.log("Insufficient balance to clear this loan.");
        return showDetails(() => sMenu());
      }

      obj.currAmount -= amount;
      obj.currAmount = Number(obj.currAmount.toFixed(2));
      if (amount >= loan.remaining) {
        clearLoan(loan);
    } else {
        console.log("Amount is less than remaining loan amount!");
    }

      loan.emiHistory.push({
        emi: amount,
        paidAt: new Date().toLocaleString(),
        type: "FULL PAYMENT"
      });

      console.log(`FULL PAYMENT of ${amount} Rs done for ${loan.type.toUpperCase()} loan!`);
      console.log("Loan fully cleared!");

      clearLoan(loan)
      obj.loans.splice(i, 1);

      return showDetails(() => sMenu());
    });}

  });}
  payLoanatOnce();

  break;
}


              case "8": {
                function autopay(){

  if (!obj.loans || obj.loans.length === 0) {
    console.log("You have no active loans.");
    return showDetails(() => sMenu());
  }

  console.log("Which loan EMI do you want to pay?");
  obj.loans.forEach((loan, index) => {
    console.log(`${index + 1}. ${loan.type.toUpperCase()} | EMI: ${loan.emi} Rs | Remaining: ${loan.remaining}`);
  });

  rl.question("Enter loan number: ", (choice) => {
     if (isNaN(choice)) {
        console.log(" Invalid input ! please enter the  Number")
    return autopay()
              }
    if (choice<=0 || choice>3){
      console.log("please enter the number from 1,2,3");
      return autopay();
    } 
    
     if (choice <=3){ 
    let i = Number(choice) - 1;

    if (i < 0 || i >= obj.loans.length) {
      console.log("Invalid loan number!");
      return sMenu();
    }

    let loan = obj.loans[i];

    console.log(`Your EMI for ${loan.type.toUpperCase()} loan is: ${loan.emi} Rs`);

    rl.question('Type "PAY" to confirm EMI payment: ', (word) => {
      if (word !== "PAY") {
        console.log("You must type PAY to continue.");
        return sMenu();
      }

      if (obj.currAmount < loan.emi) {
        console.log("Insufficient balance to pay EMI!");
        return showDetails(() => sMenu());
      }
      obj.currAmount -= loan.emi;
      obj.currAmount = Number(obj.currAmount.toFixed(2));

      loan.remaining = Number((loan.remaining - loan.emi).toFixed(2));
      if (loan.remaining<=0){
        clearLoan(loan)
      }
      
      loan.emiHistory.push({
        emi: loan.emi,
        paidAt: new Date().toLocaleString()
      });

      console.log(`EMI of ${loan.emi} Rs paid for ${loan.type.toUpperCase()} loan.`);

      
      if (loan.remaining <= 0) {
        console.log(`${loan.type.toUpperCase()} LOAN CLEARED COMPLETELY!`);
        clearLoan(loan)
        obj.loans.splice(i, 1); 
      }

      return showDetails(() => sMenu());
    });}

  });
              }
              autopay();
  break;
}

             default:
              sMenu();    
    

    }} else {
      console.log("you'r account number is not matched ");
      console.log("you have to create a account");
      console.log("so let's get started ");
      createAccount();
    }

  });
}
