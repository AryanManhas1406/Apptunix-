 const express = require("express")
 const app = express();
 const logger = require("./logger.js")
 app.use(express.json());
 const morgan = require("morgan");

 app.use(responseHandling)


 app.listen(8000,()=>{
    console.log("app is listening");
 });
 arr = [];

 app.use(
  morgan("combined", {
    stream: {
      write: (message) => logger.info(message.trim())
    }
  })
);
 
app.get("/",(req,res)=>{
    res.send("hello from the server")
 })
 app.get("/StudentDetails",errorHandling,(req,res)=>{
    res.send(arr)
    
 })
 app.post("/add",errorHandling,(req,res)=>{
   let data = req.body;
   arr.push(data);
   console.log("data pushed");
   console.log(arr);
   res.send(arr)
 })

 app.put("/completelyUpdate/:id",errorHandling,(req,res)=>{
   let id = req.params.id;
  
   for(i = 0;i<arr.length;i++){
      if (arr[i].studentId == id ){
         arr[i] = req.body;
         console.log(arr);
         res.send(arr)

      }
      else{
         res.send("the Student with this id will not exist");
      }
   }

 })

 app.delete("/delete/:id",errorHandling,(req,res)=>{
   let id = req.params.id;
     arr = arr.filter((item)=>{
         return (item.studentId != id)
      })
     
      // res.send("The user will deleted")
      res.send(arr)
   }
 )
 app.patch("/partiallyUpdate/:id",errorHandling,(req,res)=>{
  let id = req.params.id;

   arr = arr.map((item)=>{
   if(item.studentId == id){
 arr =  {...item,...req.body}
res.send(arr) 
return arr }
   else{
     res.send("the student id is not exist");
   }
   return item
  } )
 })

 // logger middleware
//  function logger(req,res,next){
//    console.log(`The method is ${req.method} and ${req.url}  is the path `);
//    next();
//  }
 // Response handling middleware
 function responseHandling(req,res,next){
   if(res){
     res.on("finish",()=>{
      console.log(`you handled the response with the status Code  ${res.statusCode}`)
     })
      next();
   }
   else{
      next(err)
   }
}
// error handling middleware

function errorHandling(req,res,next,err){
   if (err) { console.log (err)}
   else{
      next();
   }
}


