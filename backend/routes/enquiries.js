const router = require("express").Router();
const Enquiry = require("../models/Enquiry");

router.post("/", async (req, res) => {
    try {
        const enquiry = await Enquiry.create(req.body);
        res.status(201).json(enquiry);
    } catch (err) {
        res.status(400).json({ error: "Could not submit enquiry" });
    }
});

router.get("/", async (req, res) => {
    try {
        const enquiries = await Enquiry.find();
        res.json(enquiries);
    } catch (err) {
        res.status(500).json({ error: "Could not fetch enquiries" });
    }
});

module.exports = router;
