const express = require("express");
const app = express();

app.use(express.json());

// Webhook endpoint
app.post("/api/v1/hackrx/run", (req, res) => {
  console.log("Webhook data received:", req.body);

  res.json({
    status: "success",
    message: "Webhook received successfully",
    receivedData: req.body
  });
});

module.exports = app;
