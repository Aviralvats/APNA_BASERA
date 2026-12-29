const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema({
    title: String,
    location: String,
    price: Number,
    description: String
});

module.exports = mongoose.model("Property", propertySchema);
