function btwPrime(a,b){
    for (let i = a;i<=b;i++){
        if (i<=1){
    continue
}
let isPrime = true;
  for(let j = 2; j < i; j++){
      
      
    
          if(i%j === 0){
              isPrime = false;
              break;
          }
          
      }
    
    if (isPrime){
        console.log(i)
    }
    }
}
btwPrime(2,100)