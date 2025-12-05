const http = require("http");

const usersDate = [
  {
    name: "Prapti",
    age: "22",
    email: "test1@gmail.com",
  },
  {
    name: "Mihir",
    age: "21",
    email: "test2@gmail.com",
  },
  {
    name: "Aayushi",
    age: "13",
    email: "test3@gmail.com",
  },
];
http
  .createServer((req, resp) => {
    resp.setHeader("Content-Type", "application/json");
    resp.write(JSON.stringify(usersDate));
    resp.end(); // if we add something over here then it will add string after json so pretty print on the server won/t work
  })
  .listen(3000);
