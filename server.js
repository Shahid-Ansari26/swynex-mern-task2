require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const listingRoutes = require("./routes/listingRoutes"); // fixed import

const PORT = process.env.PORT || 3000;
const uri = process.env.MONGO_URL;

const app = express();

app.use(express.json());
app.use("/listings", listingRoutes);

app.get("/", (req, res) => {
    res.send("Express API is running!");
});

async function startServer() {
    if (!uri) {
        console.error("MONGO_URL is missing in .env");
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
