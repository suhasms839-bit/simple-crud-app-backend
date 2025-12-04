const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const Product = require("./models/product.model");
const ProductRoutes = require("./routes/product.route");
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
//routes
app.use("/api/products", require("./routes/product.route"));

app.get("/", (req, res) => {
  res.send("Hello from Node API with nodemon");
});

mongoose
  .connect(
    "mongodb+srv://swamymara85_db_user:r7Bi7rNQ%24cyPVJ6@cluster0.gfp0wll.mongodb.net/myFirstDatabase?retryWrites=true&w=majority"
  )
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => {
      console.log("Example app listening on port 3000");
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB", err);
  });
