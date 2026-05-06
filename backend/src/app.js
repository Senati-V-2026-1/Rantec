const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const logger = require("./middlewares/logger.middleware");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.get("/api", (req, res) => {
  res.json({ message: "API Funcional" });
});

app.use("/api", routes);

app.use(errorHandler);

module.exports = app;