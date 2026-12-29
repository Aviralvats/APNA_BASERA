const router = require("express").Router();
const Property = require("../models/Property");

router.get("/", async (req, res) => {
    try {
        const properties = await Property.find();
        res.json(properties);
    } catch (err) {
        res.status(500).json({ error: "Could not fetch properties" });
    }
});

router.post("/", async (req, res) => {
    try {
        const property = await Property.create(req.body);
        res.status(201).json(property);
    } catch (err) {
        res.status(400).json({ error: "Could not add property" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ error: "Property not found" });
        res.json(property);
    } catch (err) {
        res.status(400).json({ error: "Invalid property ID" });
    }
});

module.exports = router;
