const http = require("http");

http
  .createServer((req, resp) => {
    resp.setHeader("Content-Type", "text/html");
    resp.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Demo Html rendering</title>
        </head>
        <body>
          <h2>Hello This is node learning part 5 in which I am learning how to setheaders</h2>
        </body>
      </html>
    `);
    resp.end();
  })
  .listen(3002);
