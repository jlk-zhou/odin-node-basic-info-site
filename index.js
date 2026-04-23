require("dotenv").config(); 
const express = require("express");
const path = require("path"); 
const app = express();

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/index.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "/about.html")); 
})

app.get("/contact-me", (req, res) => {
  res.sendFile(path.join(__dirname, "/contact-me.html")); 
})

app.use((req, res, next) => {
  res.sendFile(path.join(__dirname, "/404.html")); 
})

app.listen(process.env.PORT, (error) => {
  if (error) {
    throw error; 
  }
  console.log(`Basic Information Site - listening on ${process.env.PORT}`)
})