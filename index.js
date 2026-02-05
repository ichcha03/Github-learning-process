const express = require("express");
const app = express();

console.log("Server is running...");

app.get("/", (req, res) => {
  res.send("Welcome to the Index Page!");
});

app.listen(3000, () => {
    console.log("Index server is listening on port 3000");
});