const express = require("express");
const mongoDb = require("./config/db.js");
const dotenv = require("dotenv")
dotenv.config();
const app = express();
mongoDb();
app.get("/",(req,res)=>{
    res.send("API working smoothely");
})

app.listen(3000,()=>{
    console.log("The server is started on the Port 3000")
})