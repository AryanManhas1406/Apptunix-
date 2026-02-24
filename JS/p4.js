function ptn(n){
    for(let i =1;i<=n;i++){
        let row = " "
        for (let j = n-i;j>=0;j--){
            row = row + "*"
        }
        console.log(row)
    }
}
ptn(5)``