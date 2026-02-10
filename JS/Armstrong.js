function checkArmstrong(a){
    sum = 0
    let length = a.toString().length
let b = a.toString()
for (let i = 0;i<b.length;i++){
    let dg = b[i]**length
    sum = sum + dg
}
if (sum == a){
    return true;
}
return false;
}
console.log(checkArmstrong(123))