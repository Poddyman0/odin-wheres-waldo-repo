    // save position to DB and item. if wrong error message
    const mongoose = require("mongoose");

    const Schema = mongoose.Schema;
    
    const GameSchema = new Schema({
        userID: { type: Schema.Types.ObjectId, ref: "User"},
        startedAt: { type: Date, default: Date.now },
        endedAt: {type: Date},
        items: [{type: Schema.Types.ObjectId, ref: "Items"}]
    })


    module.exports = mongoose.model("Game", GameSchema);