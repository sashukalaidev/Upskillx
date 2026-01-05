
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 MongoDB connection (WITH DB NAME)
mongoose.connect(
  "mongodb+srv://23ugbca17dkgac_db_user:nFbxaiw7EysNEWWV@cluster0.2ujolgr.mongodb.net/learnDB",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
)
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log("Mongo Error ❌", err));

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

const User = require("./models/User");

app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.json({ message: "Signup success ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
