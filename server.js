const express = require("express");
const cors = require("cors");
const session = require("express-session");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const classroomRoutes = require("./routes/classroomRoutes");

const app = express();

//  DB
connectDB();

// 🌐 Middlewares
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false
    }
  })
);

//  Routes
app.use("/api/auth", authRoutes);
app.use("/api/classroom", classroomRoutes);


app.post("/api/test", (req, res) => {
  console.log("Test endpoint hit with body:", req.body); // Debug log
  res.json({ message: "Test successful", data: req.body });
});



app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

const PORT =  5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
