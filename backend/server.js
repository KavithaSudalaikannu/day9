const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// middleware
app.use(express.json());
app.use(cors()); // allows requests from React (localhost:3000)

// connect MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/schoolDB", { autoIndex: true })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("Mongo error:", err.message));

// routes
app.use("/students", studentRoutes);

// start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
