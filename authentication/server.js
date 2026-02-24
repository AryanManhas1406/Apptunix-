const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const app = express();
app.use(express.json());

let users = [];


app.post("/signup",async(req,res)=>{
    const {email,password,role} = req.body;
    const hashedpassword = await bcrypt.hash(password,10);
    users.push({
        email,password : hashedpassword , role : role || "user"
    });
    res.json({message : "User registered successfully"})
});

app.post("/login",async(req,res)=>{
    const {email,password} = req.body;
    const user = users.find(e => e.email == email);

    if(!user){
        return res.status(400).json({message : "User not found"});
    }

    const passMatch = await bcrypt.compare(password,user.password);

    if(!passMatch){
        return res.status(400).json({message : "wrong password"})
    }
    const token = jwt.sign({
        email : user.email,role : user.role
    },
process.env.JWT_SECRET,{expiresIn : "1h"},
);res.json({token});
});
// authentication
const authMiddleware = (req,res,next) =>{
    const token = req.headers.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({message : "No token provided"});
    }
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch {
        return res.status(401).json({message : "Invalid Token"});
    }
};
// role based access
const roleMiddleware = (requiredRole) =>{
    return (req,res,next)=>{
        if(req.user.role != requiredRole){
            return res.status(403).json({message : "Access Denied"})
        }
        next();
    }
}

app.get("/dashboard",authMiddleware,(req,res)=>{
    res.json({message : "Welcome to the dashboard" , user : req.user})
})
app.get("/admin",authMiddleware,roleMiddleware("admin"),(req,res)=>{
    res.json({message : "Welcome admin"})
});

app.listen(3000,()=>{
    console.log("Server running on port 3000")
})