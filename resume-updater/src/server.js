require("dotenv").config();
const express = require("express");
const cors = require("cors");
const generateRoutes = require("./routes/generate");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/generate", generateRoutes);

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
