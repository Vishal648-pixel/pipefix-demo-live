const http = require("http");
const fs = require("fs");
const path = require("path");
const { add } = require("./calc");

const demoMessage = "this variable is never used"

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", sum: add(2, 3) }));
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html" })
  res.end("<h1>PipeFix Demo</h1><p>Small errors inside. PipeFix will fix them.</p>");
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
