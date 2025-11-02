const express = require("express");
const app = express();

app.use(express.json());

app.post("/api/data", (req, res) => {
  console.log("✅ Received JSON from Python:");
  console.log(req.body);
  res.status(200).json({ status: "ok", itemsReceived: req.body.length });
});

module.exports = app;
