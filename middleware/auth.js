const crypto = require("crypto");

const auth = (req, res, next) => {
    const expectedKey = process.env.API_KEY;

    if (!expectedKey) {
        console.error("API_KEY is missing in environment variables");
        return res.status(500).json({
            message: "Server configuration error"
        });
    }

    const apiKey = req.header("x-api-key");

    if (!apiKey) {
        return res.status(401).json({
            message: "Unauthorized: Invalid or missing API key"
        });
    }

    const providedBuf = Buffer.from(apiKey, "utf8");
    const expectedBuf = Buffer.from(expectedKey, "utf8");

    const isValid =
        providedBuf.length === expectedBuf.length &&
        crypto.timingSafeEqual(providedBuf, expectedBuf);

    if (!isValid) {
        return res.status(401).json({
            message: "Unauthorized: Invalid or missing API key"
        });
    }

    next();
};

module.exports = auth;
