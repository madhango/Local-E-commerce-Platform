const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());

const products = JSON.parse(fs.readFileSync("products.json"));

app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});