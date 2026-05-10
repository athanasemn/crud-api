const express = require("express");
const mongoose = require("mongoose");

const itemRoutes = require("./routes/items");

const app = express();


// Middleware
app.use(express.json());


// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/crudDB")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log(error);
  });


// Routes
app.use("/items", itemRoutes);


// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});