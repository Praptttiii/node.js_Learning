//creating very first server in node
const http = require("http"); //importing module

http
  .createServer((req, resp) => {
    //creating first server
    resp.write("Hello from prapti");
    resp.end("Server"); // end statement is necessary
  })
  .listen(3001); // defining port
