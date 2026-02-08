require("dotenv").config();
const express = require("express");

const connectMongo = require("./config/mongoDB");
require("./config/mysqlDB");

const mongoRoutes = require("./routes/mongoRoutes");
const sqlRoutes = require("./routes/sqlRoutes");

const app = express();
app.use(express.json());

connectMongo();

app.use("/mongo", mongoRoutes);
app.use("/sql", sqlRoutes);

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
