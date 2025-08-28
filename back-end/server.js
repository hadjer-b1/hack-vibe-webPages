const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/login", (req, res) => {
  const { userId, password } = req.body;
  if (userId && password) {
    console.log("Login successful for user:", userId);
    res.status(200).json({ message: "Login successful", userId });
  }
  console.log("Message received form front-end:", userId);
  console.log("Hour:", new Date().toLocaleTimeString());
  console.log("in header:", req.headers);
  res.json({ userId , password });
  //console.log("Response sent to front-end:", res.json());
  res.json("Message received successfully!");
});

app.listen(PORT, () => {
  console.log(` the server works on http://localhost:${PORT}`);
});
