
const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({

    listing_id: {
        type: String,
        required: true,
        unique: true,
        match: /^LISTING-\d{4}$/
    },

    provider: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true,
        enum: ["Electronics", "Office", "Home", "Accessories"]
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    status: {
        type: String,
        required: true,
        enum: ["open", "pending", "closed"]
    }

});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
