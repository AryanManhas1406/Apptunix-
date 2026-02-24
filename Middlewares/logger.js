function logger(req,res,next){
    // console.log(req)
    console.log(res)
console.log(`${req.method} and ${req.url} and ${res.statusCode} status  `);
next();
}
module.exports = logger