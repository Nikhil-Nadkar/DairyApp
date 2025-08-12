const express = require("express");
require("dotenv").config();
require("./dbconnect.js");

const dairyRoute = require("./Routes/dairyRoutes.js");

const app = express();
const port = process.env.PORT;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/dairy", dairyRoute);
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
