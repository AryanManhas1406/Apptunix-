// your code goes here
function primeCheck(a){


if (a<=1){
    console.log("false")
}
  for(let i = 2; i < a; i++){
        if(a % i === 0){
            return false;  
        }
    }

    return true; 
}
console.log(primeCheck(21))