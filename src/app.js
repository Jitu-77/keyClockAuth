const express = require("express");
const authRoutes = require("./routes/auth.route.js");
const app = express();
app.use(express.json());
app.get("/health", (req, res) => {
  res.send("Hello World");
});
app.use("/auth", authRoutes);
app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});