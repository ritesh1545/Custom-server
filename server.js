const express = require("express");

const app = express();
const PORT = 3000;

const user = {
  id: 1,
  name: "Alex Johnson",
  email: "alex@example.com"
};

const users = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex@example.com"
  },
  {
    id: 2,
    name: "Sarah Wilson",
    email: "sarah@example.com"
  },
  {
    id: 3,
    name: "Mike Brown",
    email: "mike@example.com"
  }
];

app.get("/users/get", function (req, res) {
  res.status(200).send(user);
});

app.get("/users/list", function (req, res) {
  res.status(200).send(users);
});

app.use(function (req, res) {
  res.status(404).send({
    error: "404 Not Found"
  });
});

app.listen(PORT, function () {
  console.log(`Server started on port ${PORT}`);
});