require("dotenv").config();

console.log(process.env.DB_USER);
console.log(process.env.DB_HOST);
console.log(process.env.DB_NAME);

const express = require("express");
const cors = require("cors");
const menuRoutes = require("./routes/menuRoutes");

const db = require("./config/database");


const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/menu", menuRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Backend Ropang Story Berjalan 🚀",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});