const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/properties", require("./routes/properties"));
app.use("/api/enquiries", require("./routes/enquiries"));

app.get("/", (req, res) => {
    res.send("APNA BASERA Backend is running");
});

const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error("Database connection failed:", err.message);
        process.exit(1);
    });
