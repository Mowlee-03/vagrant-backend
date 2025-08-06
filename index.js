const http = require("http");

http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });

    const content = `
Welcome to My Node.js App!

- Running inside Vagrant
- Powered by Node.js
- Port: 3000

Visit again soon!
    `;

    res.end(content);
}).listen(3000, "0.0.0.0");


console.log("Server running on port 3000...");
