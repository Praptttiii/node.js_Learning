const http = require("http");

http
  .createServer((req, resp) => {
    console.log("Prapti");
    resp.write("Hello vish");
    resp.end();
  })
  .listen(3001);
