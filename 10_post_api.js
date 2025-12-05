const http = require("http");
const fs = require("fs");
const queryString = require("querystring");

http
  .createServer((req, resp) => {
    if (req.url === "/") {
      fs.readFile("index.html", "utf-8", (err, data) => {
        if (err) {
          resp.writeHead(500, { "Content-Type": "text/plain" });
          resp.end("Internal Server Error");
          return;
        }

        resp.writeHead(200, { "Content-Type": "text/html" });
        resp.end(data);
      });
    } else if (req.url === "/submit") {
      let dataBody = []; //array to collect all the chunks
      req.on("data", (chunk) => {
        dataBody.push(chunk); // collecting all the chunks
      });

      req.on("end", () => {
        let rawData = Buffer.concat(dataBody).toString(); //collecting all the chunks into one piece
        let readableData = queryString.parse(rawData); // we use querystring to convert raw data into readable formate
        let dataString =
          "my name is " +
          readableData.name +
          "and my email is " +
          readableData.email;
        console.log(dataString);

        // fs.writeFileSync("text/" + readableData.name + ".txt", dataString); // sync file creation
        // async file creation
        fs.writeFile(
          "text/" + readableData.name + ".txt",
          dataString,
          (err) => {
            if (err) {
              resp.end("internal error");
              return false;
            } else {
              console.log("file created!");
              resp.end("<h1>Form submitted</h1>");
            }
          }
        );
      });
      resp.writeHead(200, { "Content-Type": "text/html" });
      resp.end("<h1>Form submitted</h1>");
    } else {
      resp.writeHead(404, { "Content-Type": "text/html" });
      resp.end("<h1>404 Not Found</h1>");
    }
  })
  .listen(3001);
