const express = require("express");
const router = express.Router();
const Listing = require("../models/listingSchema"); 
const auth = require("../middleware/auth");

router.get("/:listing_id", async (req, res) => {
    try {
        const listing = await Listing.findOne({
            listing_id: req.params.listing_id.trim(),
        });

        if (!listing) {
            return res.status(404).json({
                message: "Listing not found",
            });
        }

        res.status(200).json(listing);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching listing",
            error: error.message,
        });
    }
});


router.post("/", auth, async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Request body cannot be empty"
            });
        }

        const { listing_id, provider, category, price, status } = req.body;

        const newListing = new Listing({
            listing_id,
            provider,
            category,
            price,
            status
        });

        const savedListing = await newListing.save();

        return res.status(201).json({
            message: "Listing created successfully",
            listing: savedListing
        });
    } catch (error) {
        
        if (error.code === 11000) {
            return res.status(409).json({
                message: "A listing with this listing_id already exists",
                error: error.message
            });
        }

        
        if (
            error.name === "ValidationError" ||
            error.name === "CastError" ||
            error.name === "StrictModeError"
        ) {
            return res.status(400).json({
                message: "Validation failed while creating listing",
                error: error.message
            });
        }

      
        return res.status(500).json({
            message: "Error creating listing",
            error: error.message
        });
    }
});


router.get("/", async (req, res) => {
    try {
        const listings = await Listing.find();
        return res.status(200).json(listings);
    } catch (error) {
        return res.status(500).json({
            message: "Error fetching listings",
            error: error.message
        });
    }
});


router.put("/:listing_id", auth, async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Request body cannot be empty"
            });
        }

        const allowedFields = ["provider", "category", "price", "status"];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Provide at least one updatable field: provider, category, price, status"
            });
        }

        const updatedListing = await Listing.findOneAndUpdate(
            { listing_id: req.params.listing_id.trim() },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!updatedListing) {
            return res.status(404).json({
                message: "Listing not found"
            });
        }

        return res.status(200).json({
            message: "Listing updated successfully",
            listing: updatedListing
        });
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                message: "Validation failed while updating listing",
                error: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Duplicate key error while updating listing",
                error: error.message
            });
        }

        return res.status(500).json({
            message: "Error updating listing",
            error: error.message
        });
    }
});


router.delete("/:listing_id", auth, async (req, res) => {
    try {
        const deletedListing = await Listing.findOneAndDelete({
            listing_id: req.params.listing_id.trim()
        });

        if (!deletedListing) {
            return res.status(404).json({
                message: "Listing not found"
            });
        }

        return res.status(200).json({
            message: "Listing deleted successfully",
            listing: deletedListing
        });
    } catch (error) {
        return res.status(500).json({
            message: "Error deleting listing",
            error: error.message
        });
    }
});




module.exports = router; 
