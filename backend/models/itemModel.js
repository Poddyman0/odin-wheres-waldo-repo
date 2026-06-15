const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const ItemSchema = new Schema({
    itemName: {type: String, required: true},
    coordinates: []
})


module.exports = mongoose.model("Item", ItemSchema);