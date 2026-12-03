const express = require("express");
const cors = require("cors");
const path = require("path");
const api = require("./routes/api");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", api);
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/api/health", (req, res) => res.json({ status: "ok", app: "FoodHub" }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || "Internal server error." });
});

module.exports = app;
