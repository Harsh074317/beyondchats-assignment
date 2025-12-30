require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const scrapeBlogs = require("./scraper");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/articles", require("./routes/articleRoutes"));

// Run scraper once
scrapeBlogs();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
