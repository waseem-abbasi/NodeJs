// server.js
const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());


app.use(cors({
  origin: "http://localhost:3000", // React app ka origin
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

const signupRoutes = require("./routes/signup.routes");
const homeRoutes = require("./routes/home.routes");
const taskRoutes = require("./routes/task.routes");
const mailRoutes = require("./routes/mail.routes"); 

app.use("/users", signupRoutes);
app.use("/tasks", taskRoutes);
app.use("/users", homeRoutes);
app.use("/", mailRoutes);


app.get("/test", (req, res) => {
  res.json({ message: "CORS is working!" });
});


const PORT = 2000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
