const express = require("express");
const mongoose = require("mongoose")
const connectDb = async () =>{
    try {
        await mongoose.connect (process.env.MongoUrl);
        console.log("Database Connected Successfully");
    }
    catch (err){
        console.log(`There is some error while connecting with the database ${err}`);
    }
}

module.exports = connectDb;