const { log } = require("console");
const fs = require("fs");
const os = require("os");

fs.writeFile("test2.txt", "Hello World!", (err) => {
  if (err) {
    console.log("Error writing file:", err);
  } else {
    console.log("File written successfully!");
  }
});

fs.readFile("test2.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("File Content:", data);
  }
});

console.log(os.platform());
