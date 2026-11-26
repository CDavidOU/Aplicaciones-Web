//Es como un import
const express = require("express");
const app = express();

const PORT = 3000;

const games =[
    {"id":1,"Name":"Among us","genre":"strategy"},
    {"id":2,"Name":"Clash Royal","genre":"Tower defence"},
    {"id":3,"Name":"Minecraft","genre":"Adventure"}
];

app.get("/games", (req,res) =>(
    res.json(games)
));

app.get("/games2", (req,res) =>(
    res.json(games)
));

app.listen(PORT , () => (  //Arrow function
    console.log("App is running on a PORT: " + PORT)
));