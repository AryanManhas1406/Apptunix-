import mongoose from "mongoose";
mongoose.connect("mongodb://localhost:27017/learningMongo").then(()=>console.log("Connected successfully")).catch((err)=>console.log(err));

const userSchema = new mongoose.Schema({
    name : String,
    email : String,
    age : Number
});

const User = mongoose.model("User" , userSchema);

// const newUser = new User({
//     name : "Aryan",
//     email : "ar@gmail.com",
//     age : 20
// });
// await newUser.save();
// await User.updateOne({email : "a@gmail.com"},{age : 22});
await User.deleteOne({ email: "a@gmail.com" });
const users = await User.find();
console.log(users)