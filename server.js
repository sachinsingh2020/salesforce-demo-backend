import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

import auth from "./routes/auth.js";

app.use("/auth", auth);

app.get("/", (req, res) => {
  console.log("server called");
  res.send("Salesforce OAuth Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
