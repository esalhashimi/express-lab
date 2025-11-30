const express = require("express");

const app = express();


app.get("/" , (req , res) =>{
res.sendFile(__dirname + "/views/index.html")
});


app.get("/about" , (req , res) =>{
res.sendFile(__dirname + "/views/about.html")
});

app.get("/test" , (req , res) =>{
res.send("<p> Success!</p>")
});


app.use(express.static("public"));


app.listen(3000 , ()=>{
console.log("the server it is running");
});