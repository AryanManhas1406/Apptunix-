//     *
//    ***
//   *****
//  *******
// *********

function ptn(n){
    for(let i = 0;i<n;i++){
        let row = "";
    for(let sp = 0;sp<=n-i;sp++){
        row = row +"-"
    }
    for(let j=1;j<=2*i+1;j++ ){
        row = row + "*"
    }
    console.log(row)
    }
    
}

ptn(5)