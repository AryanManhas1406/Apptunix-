const logger = require("./logger.js");
const auth = require("./auth.js");
const express = require("express")
const app = express();


// app.use(morgan("dev"));
const morgan = require("morgan");

app.use(
  morgan("combined", {
    stream: {
      write: (message) => logger.info(message.trim())
    }
  })
);


  Port = 8888
app.listen(Port,()=>{
console.log("Server is listnening on port")
})
app.get("/",(req,res)=>{
    res.send("Server running");
});
app.get("/dashboard",auth,(req,res)=>{
    res.json({
        message : "Welcome to the dashboard",
        user : req.user,
    });
});


