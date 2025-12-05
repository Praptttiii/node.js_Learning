// taking input from commandline
const http = require("http");

const arg = process.argv; // gives everything written after node filename.js in the terminal
const port = arg[2];

http
  .createServer((req, resp) => {
    resp.write("Hello this is dynamic port tutorial");
    resp.end();
  })
  .listen(port);
