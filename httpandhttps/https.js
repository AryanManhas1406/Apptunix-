const https = require("https");
const fs = require("fs");


// const options = {
//     key: fs.readFileSync("key.pem"),
//     cert: fs.readFileSync("cert.pem")
// };


const server = https.createServer( (req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello Aryan! Welcome to the HTTPS server 🔐");
});

server.listen(3000, () => {
    console.log("HTTPS Server running at https://localhost:3000");
});
