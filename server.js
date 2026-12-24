require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const listingRoutes = require("./routes/listingRoutes");
const auth = require("./middleware/auth"); 

const PORT = process.env.PORT || 3000;
const uri = process.env.MONGO_URL;

const app = express();


const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "x-api-key"]
}));

app.use(express.json());

// Public health check endpoint
app.get("/", (req, res) => {
    res.send("Express API is running!");
});

// Protect all /listings routes (cors runs first so OPTIONS preflight passes)
app.use("/listings", auth, listingRoutes);

async function startServer() {
    if (!uri) {
        console.error("MONGO_URL is missing in .env");
        process.exit(1);
    }

    if (!process.env.API_KEY) {
        console.error("API_KEY is missing in .env");
        process.exit(1);
    }

    try {
        await mongoose.connect(uri);
        console.log("DB connected!");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error("DB connection error:", err.message);
        process.exit(1);
    }
}

startServer();
