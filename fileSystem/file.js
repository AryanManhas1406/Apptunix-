const fs = require("fs");
//  create a file
fs.writeFile("text.txt","Hello Aryan",(err) => {
    if (err) console.log(err)
        else console.log("file created")
});
// add data to the file
fs.appendFile("text.txt","\n how are you  ",(err)=>{
    if(err) console.log(err)
   else console.log("data appended!");
})
// read a file
fs.readFile("text.txt" , "utf-8" , (err,data)=>{
    if(err) console.log(err)
     else console.log(data)   
});
// update the file
fs.writeFile("text.txt","updated content here",(err)=>{
    if(err) console.log(err)
    else console.log("update content")    
});
// rename the file name
fs.rename("text.txt","newFile.txt",(err)=>{
    if (err) console.log(err)
        else{
    console.log("file Renamed!")}
});
// Delete the file
fs.unlink("newFile.txt",()=>{
    console.log("file deleted")
})

