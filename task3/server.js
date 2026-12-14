const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo:27017/ete_db";

app.get("/", (req, res) => {
  res.json({
    status: "running",
    app: "ETE Node.js + MongoDB App",
    mongoUri: MONGO_URI,
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
