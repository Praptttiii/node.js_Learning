// rendering html in node js server

const http = require("http"); //importing module
const fs = require("fs");

http
  .createServer((req, resp) => {
    //reading html file
    fs.readFile("index.html", "utf-8", (err, data) => {
      //utf8 is used to make data as a string if we do not use that then it will nake data as raw binary number
      if (err) {
        resp.writeHead(500, { "content-type": "text/plain" });
        resp.write("internal server error");
        resp.end();
        return;
      }
      resp.writeHead(200, { "Content-Type": "text/html" });
      resp.write(data);
      resp.end();
    });
  })
  .listen(3001); // defining port
