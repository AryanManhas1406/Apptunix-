const http = require("http")
const server = http.createServer((req,res)=>{
    res.write("Hello ! Welcome to the http server");
    if(req.url == "/about"){
        res.end("aryan")
    }
    res.end()
})
server.listen(3000,()=>{
    console.log("server is listening on port 3000")
});
