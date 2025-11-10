// npm i express mongoose cors dotenv moment
// https://www.youtube.com/watch?v=pn-_IBiZ8pg&t=3795s&ab_channel=HarshPathak
require("dotenv").config();
const exprees = require("express");
const app = exprees();
const cors = require("cors");
const PORT = 5000;

app.use(cors());

app.use(exprees.json());

//get response

app.get("/", (req, res) => {
  res.status(200).json("server start ");
});
app.listen(PORT, () => {
  console.log("server started....");
});
