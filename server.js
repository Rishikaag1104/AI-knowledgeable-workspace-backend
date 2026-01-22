const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const docRoutes = require("./routes/docRoutes");


dotenv.config();

const app = express();

app.use(cors({
  origin: "*", 
}));
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ Mongo Error:", err));

app.get("/api/health", (req, res) => {
  res.json({ status: "Backend running" });
});
app.use("/api/documents", docRoutes);
app.use("/api/insights", require("./routes/insights"));

app.use("/api/chat", require("./routes/chat"));




const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
