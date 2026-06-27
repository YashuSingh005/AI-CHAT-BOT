const express = require("express");

const app = express();
app.use(express.json());

app.use(express.static("public"));

app.get("/hello", (req, res) => {

    res.send("Hello from Backend!");

});
app.post("/chat", (req, res) => {

 const message = req.body.message;

// console.log(message);
res.send(

    "You said: " + message

);

});

app.listen(3000);