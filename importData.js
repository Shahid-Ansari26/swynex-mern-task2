const path = require("path");
const fs = require("fs");
const csv = require("csv-parser");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const Listing = require("./models/listingSchema"); 

const CSV_PATH = path.join(__dirname, "data", "practice-data (1).csv"); 

function readListingsFromCsv(filePath) {
    return new Promise((resolve, reject) => {
        const listings = [];

        const readStream = fs.createReadStream(filePath);
        const parser = csv({
            mapHeaders: ({ header }) => header.replace(/^\uFEFF/, "").trim()
        });

        readStream.on("error", reject);
        parser.on("error", reject);

        readStream
            .pipe(parser)
            .on("data", (row) => {
                const rawPrice = row.price?.trim();
                listings.push({
                    listing_id: row.listing_id?.trim(),
                    provider: row.provider?.trim(),
                    category: row.category?.trim(),
                    price: rawPrice === undefined || rawPrice === "" ? undefined : Number(rawPrice),
                    status: row.status?.trim()
                });
            })
            .on("end", () => resolve(listings));
    });
}

async function importData() {
    const uri = process.env.MONGO_URL;
    if (!uri) {
        console.error("MONGO_URL is missing in .env");
        process.exitCode = 1;
        return;
    }

    try {
        const listings = await readListingsFromCsv(CSV_PATH);

        if (listings.length === 0) {
            console.log("No rows found in CSV; nothing imported.");
            return;
        }

        await mongoose.connect(uri);
        console.log("MongoDB connected");

        const result = await Listing.insertMany(listings, { ordered: false });
        console.log(`${result.length} listings imported successfully`);
    } catch (error) {
        if (error.name === "MongoBulkWriteError" || error.code === 11000) {
            const insertedCount = Array.isArray(error.insertedDocs)
                ? error.insertedDocs.length
                : null;
            if (insertedCount !== null) {
                console.log(`${insertedCount} new listings inserted; duplicate/invalid rows skipped.`);
            }
            console.error("Some rows failed or already exist:", error.message);
        } else {
            console.error("Import error:", error.message);
        }
        process.exitCode = 1;
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log("MongoDB disconnected");
        }
    }
}

importData();
