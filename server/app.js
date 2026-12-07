const express = require("express");
require("dotenv").config();

const db = require("./config/db");
const CategoryRouter = require("./routes/CategoryRoute");
const ProductRouter = require("./routes/ProductRoute");

const app = express();

app.use(express.json());
app.use("/categories", CategoryRouter);
app.use("/products", ProductRouter);

app.get("/", (req, res) => {
    res.send("NovaMart API is running!");
});

app.get("/test-db", async (req, res) => {
    try {
        const [result] = await db.query("SELECT 1 AS result");

        res.json({
            success: true,
            message: "MySQL connected successfully!",
            result: result[0].result
        });
    } catch (error) {
        console.error("Database error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`NovaMart server running on port ${PORT}`);
});