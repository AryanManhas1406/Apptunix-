function auth (req,res,next) {

    const token = req.headers.authorization;

    if(!token){
        return res.status(401).json({message: "No token Provided"});
    }
    if (token !== "12345"){
        return res.status(403).status(403).json({message : "Invalid token"})
    }
    req.user = { name : "Aryan" , role : "admin"}

next();}
module.exports = auth