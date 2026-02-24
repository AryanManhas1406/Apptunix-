 let arr = ["a" , "b" ,"c"  , "d" , "a"]

 let solution = arr.reduce((acc,curr)=>{
    acc[curr] = (acc[curr]||0)+1;
    return acc
},{});

console.log(solution)