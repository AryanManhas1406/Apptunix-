function ptn2(n){
    for(let i=0;i<n;i++){
        let row = ""
    for(let sp=0;sp<n-i;sp++ ){
         row = row +" "}
    for(let j=0; j<i;j++ ){
        row =   row + "*"
        
    } 
    console.log(row) 
      
        }}



ptn2(5)