case "7":{
            function emipay(){
            if (currAmount>1000){
            if (loanWI!=0){
              rl.question("Enter the amount of Emi : " , (input)=>{
               if (isNaN(input)) {
         console.log(" Invalid input ! please enter the  Number");
                return emipay()
 }
 if(input<=0){
                    console.log("invalid amount")
                     return emipay();
                    }
          input = Number(input)
          
          if (input<emiperMonth){
            console.log(`you have submit the minimum ${Number(emiperMonth.toFixed(2))} Rs `);
             return emipay();
          }if(input>=emiperMonth){
          
          let emiData = {
            emi : input,
            paidAt : new Date().toLocaleString()
          };
          obj.emi.push(emiData);
    


                  
                    if (loanWI>input){
            loanWI = loanWI - input
            
            loanWI = Number(loanWI.toFixed(2));
          console.log(`You have now pending amount as ${loanWI}`);
          obj.loanWI = loanWI
          currAmount = currAmount - input
          if (currAmount<0){
                      console.log("You don't have enough balance to pay emi !! Bounce")
                      return emipay()
                    }
                    obj.currAmount = Number(currAmount.toFixed(2))
           installmentInput = installmentInput - 1
          console.log(`  Now you have remaining ${installmentInput} installment and now the each installment is  ${loanWI/installmentInput} Rs.    `);
          showDetails(() => {
                    sMenu();
                  })
         }
            if (loanWI<input){
              console.log(`You entered more amount as your loanWI is only : ${loanWI}` )
               return emipay();
            }   
            if (loanWI === input){
               loanWI = loanWI - input;
               obj.loanWI = loanWI
               currAmount = currAmount - emiperMonth
               if (currAmount<0){
                      console.log("You don't have enough balance to pay emi !! Bounce")
                      return emipay()
                    }
                    obj.currAmount = currAmount

              console.log("Congrats! you cleared the loan");
              obj.loan = 'cleared'

              showDetails(() => {
                    sMenu();
                  })


            }   
   

            }})
            }
            else{
              console.log("you don't have  any loan");
               showDetails(() => {
                    sMenu();
                  })
            }

            }}
       
                emipay()
              break}