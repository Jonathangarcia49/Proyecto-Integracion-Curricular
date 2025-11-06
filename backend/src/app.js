const express = require("express");
const cors = require("cors");
const productsRoute = require("./routes/products");
const authRoute = require("./routes/auth");
const ordersRoute = require("./routes/orders");

const app = express();

app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.get("/", (req, res) => res.send("API TransPartes - E-commerce"));

app.use("/api/auth", authRoute);
app.use("/api/products", productsRoute);
app.use("/api/orders", ordersRoute);

module.exports = app;
