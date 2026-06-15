const User = require("../models/userModel")
const Game = require("../models/gameModel")
const Item = require("../models/itemModel")
const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");
const { trusted } = require("mongoose");

// POST request for creating profile
exports.user_create_post = [
    body("username", "username contain at least 1 characters")
    .trim()
    .isLength({ min: 1 })
    .withMessage("username must contain at least 1 characters")
    .escape(),
    asyncHandler(async (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
              errors: errors.array(),
              msg: "Validation errors occurred",
            });
        } else {
            const aUser = new User({
                username: req.body.username,              
            });
      
            await aUser.save();
            res.json({
              msg: "Profile Created Successfully",
            });
        }
    })
]

// GET request to get a profile
exports.user_get = asyncHandler(async (req, res, next) => {
    const aUser = await User.findById(req.params.id).exec();
    if (!aUser) {
        res.json({
            profile: aUser,
            msg: "Profile get unsuccessfull as profile does not exist"
        })
    } else {

        res.json({
            profile: aUser,
            msg: "Profile get successfull"
        })
    }
})


// GET request to get all profiles.
exports.users_get = asyncHandler(async (req, res, next) => {
    const allUsers = await User.find({}).exec();
    if (!allUsers) {
        res.json({
            profile: allUsers,
            msg: "Profile get unsuccessfull as profile does not exist"
        })
    } else {

        res.json({
            profile: allUsers,
            msg: "Profile get successfull"
        })
    }
})


