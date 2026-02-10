

function reverseNumber(a){
    let rev = 0
    
    while(a>0){
        let dg = a%10;
        rev = rev*10+dg
        a =Math.floor(a/10)
    }
    return rev
}
console.log(reverseNumber(123))