const User = require("../models/userModel")
const Game = require("../models/gameModel")
const Item = require("../models/itemModel")
const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");
const { trusted } = require("mongoose");

exports.game_create_post = [
  
    asyncHandler(async (req, res, next) => {
        const aGame = new Game({

          });
            await aGame.save();
          console.log("aGame", aGame)
            res.json({
                game: aGame,
                msg: "Game Created Successfully and Timer",
            })
    })
]


exports.game_update_post_items = [
    body("itemName", "itemName must contain at least 1 characters")
        .isLength({ min: 1 }).withMessage('itemName must have at least 1 character'),
    body("coordinates", "coordinates must contain at least 1 characters")
        .isLength({ min: 1 }).withMessage('coordinates must have at least 1 character'),

    asyncHandler(async (req, res, next) => {
        const errors = validationResult(req);
        const aItem = new Item({
            itemName: req.body.itemName,
            coordinates: req.body.coordinates 
        });
        await aItem.save();

        const aGame = await Game.findById(req.params.id).exec();
        aGame.items.push(aItem._id)
      
      
      if (!errors.isEmpty()) {
        res.json({
            errors: errors.array(),
            msg: "errors",
        }) 
      } else {
        await Game.findByIdAndUpdate(req.params.id, aGame, {});
        //
        

        //logic
        if (req.body.itemName === "flower") {
            if (req.body.coordinates === "7,7" || req.body.coordinates === "8,6" || req.body.coordinates ===  "8,7" || req.body.coordinates ===  "9,6" || req.body.coordinates ===  "9,7" || req.body.coordinates === "7,6") {
                res.json({
                    item: "flower",
                    isFound: true,
                }) 
            } else {
                res.json({
                    item: "flower",
                    isFound: false,
                }) 
            }
        }
        if (req.body.itemName === "house") {
            if (req.body.coordinates === "5,3" || req.body.coordinates === "5,2" || req.body.coordinates === "5,1" || req.body.coordinates === "3,2" || req.body.coordinates === "4,1" || req.body.coordinates === "4,2" || req.body.coordinates === "4,3") {
                res.json({
                    item: "house",
                    isFound: true,
                }) 
            } else {
                res.json({
                    item: "house",
                    isFound: false,
                }) 
            }
        }
        if (req.body.itemName === "sun") {
            if (req.body.coordinates === "0,1" || req.body.coordinates === "0,2" || req.body.coordinates === "0,3" || req.body.coordinates === "1,3" || req.body.coordinates === "1,2" || req.body.coordinates === "1,1" || req.body.coordinates === "1,0" || req.body.coordinates === "2,0" || req.body.coordinates === "2,1" || req.body.coordinates === "2,2" || req.body.coordinates === "2,3") {
                res.json({
                    item: "sun",
                    isFound: true,
                }) 
            } else {
                res.json({
                    item: "sun",
                    isFound: false,
                }) 
            }
        }
        if (req.body.itemName === "cloud") {
            if (req.body.coordinates === "3,0" || req.body.coordinates === "3,1" || req.body.coordinates ==="1,4" || req.body.coordinates === "1,5" || req.body.coordinates === "0,4" || req.body.coordinates === "0,5") {
                res.json({
                    item: "cloud",
                    isFound: true,
                }) 
            } else {
                res.json({
                    item: "cloud",
                    isFound: false,
                }) 
            }
        }
        if (req.body.itemName === "path") {
            if (req.body.coordinates === "7,4" || req.body.coordinates === "7,5" || req.body.coordinates === "6,5") {
                res.json({
                    item: "path",
                    isFound: true,
                }) 
            } else {
                res.json({
                    item: "path",
                    isFound: false,
                }) 
            }
        }
        if (req.body.itemName === "hill") {
            if (req.body.coordinates === "6,6" || req.body.coordinates === "6,7" || req.body.coordinates === "6,8" || req.body.coordinates === "6,9") {
                res.json({
                    item: "hill",
                    isFound: true,
                }) 
            } else {
                res.json({
                    item: "hill",
                    isFound: false,
                }) 
            }
        }
        if (req.body.itemName === "grass") {
            if (req.body.coordinates === "7,3" || req.body.coordinates === "9,1" || req.body.coordinates === "9,0" || req.body.coordinates === "9,2" ) {
                res.json({
                    item: "grass",
                    isFound: true,
                }) 
            } else {
                res.json({
                    item: "grass",
                    isFound: false,
                }) 
            }
        }
      } 
    })
]

exports.game_get_all_items_found = [
    asyncHandler(async (req, res, next) => {

        const aGame = await Game.findById(req.params.id).exec();
        const allItems = await Item.find({}).exec();

        let aGameCopy = {
            userID: aGame.userID,
            startedAt: aGame.startedAt,
            items: [],
        }
        aGame.items.forEach(itemID => {
            allItems.forEach(itemDetails => {

                if (`${itemID}` === `${itemDetails._id}`) {
                    aGameCopy.items.push(itemDetails)
                }
            })
        })
        let allItemsFound = {
            flower: false,
            house: false,
            sun: false,
            cloud: false,
            path: false,
            hill: false,
            grass: false
        }

        aGameCopy.items.forEach(itemDetail => {
            if (itemDetail.itemName === "flower") {

                if (`${itemDetail.coordinates}` === "7,7" || `${itemDetail.coordinates}` === "8,6" || `${itemDetail.coordinates}` ===  "8,7" || `${itemDetail.coordinates}` ===  "9,6" || `${itemDetail.coordinates}` ===  "9,7" || `${itemDetail.coordinates}` === "7,6") {
                    allItemsFound.flower = true
                } 
            }
            if (itemDetail.itemName === "house") {
                if (`${itemDetail.coordinates}` === "5,3" || `${itemDetail.coordinates}` === "5,2" || `${itemDetail.coordinates}` === "5,1" || `${itemDetail.coordinates}` === "3,2" || `${itemDetail.coordinates}` === "4,1" || `${itemDetail.coordinates}` === "4,2" || `${itemDetail.coordinates}` === "4,3") {
                    allItemsFound.house = true
        
                } 
            }
            if (itemDetail.itemName === "sun") {
                if (`${itemDetail.coordinates}` === "0,1" || `${itemDetail.coordinates}` === "0,2" || `${itemDetail.coordinates}` === "0,3" || `${itemDetail.coordinates}` === "1,3" || `${itemDetail.coordinates}` === "1,2" || `${itemDetail.coordinates}` === "1,1" || `${itemDetail.coordinates}` === "1,0" || `${itemDetail.coordinates}` === "2,0" || `${itemDetail.coordinates}` === "2,1" || `${itemDetail.coordinates}` === "2,2" || `${itemDetail.coordinates}` === "2,3") {
                    allItemsFound.sun = true
        
                }
            }
            if (itemDetail.itemName === "cloud") {
                if (`${itemDetail.coordinates}` === "3,0" || `${itemDetail.coordinates}` === "3,1" || `${itemDetail.coordinates}` ==="1,4" || `${itemDetail.coordinates}` === "1,5" || `${itemDetail.coordinates}` === "0,4" || `${itemDetail.coordinates}` === "0,5") {
                    allItemsFound.cloud = true
                }
            }
            if (itemDetail.itemName === "path") {
                if (`${itemDetail.coordinates}` === "7,4" || `${itemDetail.coordinates}` === "7,5" || `${itemDetail.coordinates}` === "6,5") {
                    allItemsFound.path = true
        
                }
            }
            if (itemDetail.itemName === "hill") {
                if (`${itemDetail.coordinates}` === "6,6" || `${itemDetail.coordinates}` === "6,7" || `${itemDetail.coordinates}` === "6,8" || `${itemDetail.coordinates}` === "6,9") {
                    allItemsFound.hill = true
        
                } 
            }
            if (itemDetail.itemName === "grass") {
                if (`${itemDetail.coordinates}` === "7,3" || `${itemDetail.coordinates}` === "9,1" || `${itemDetail.coordinates}` === "9,0" || `${itemDetail.coordinates}` === "9,2" ) {
                    allItemsFound.grass = true
        
                }
            }
        })
        console.log("allItemsFound", allItemsFound)
        res.json({
            itemsFound: allItemsFound,
        }) 
    })
]

exports.game_update_post_stop_game = [
    asyncHandler(async (req, res, next) => {
        const aGame = await Game.findById(req.params.id).exec();

        aGame.endedAt = new Date();
        await aGame.save();

        // milliseconds elapsed
        let stopwatchTimeMs = aGame.endedAt - aGame.startedAt;

        // convert to seconds
        let stopwatchTimeSeconds = stopwatchTimeMs / 1000;

        console.log("aGame.startedAt", aGame.startedAt);
        console.log("aGame.endedAt", aGame.endedAt);
        console.log("stopwatchTimeSeconds", stopwatchTimeSeconds);

        res.json({
            msg: "Game End Time Updated Successfully",
            time: stopwatchTimeSeconds,
        });
    })
]

exports.game_update_post_username = [
    body("name", "name must contain at least 1 characters")
        .isLength({ min: 1 }).withMessage('name must have at least 1 character'),
    asyncHandler(async (req, res, next) => {

        const aUser = new User({
            name: req.body.name,
        });
        await aUser.save();

        const aGame = await Game.findById(req.params.id).exec();
        aGame.userID = aUser._id,
        await aGame.save();
        const errors = validationResult(req);

      if (!errors.isEmpty()) {
        res.json({
            errors: errors.array(),
            msg: "errors",
        }) 
      } else {
        res.json({
            msg: "Game Name Updated Successfully",
        })
      } 
    })
]

// games get for leaderboard.

exports.game_get = asyncHandler(async (req, res, next) => {
    const aGame = await Game.findById(req.params.id).exec();
    const allUsers = await User.find({}).exec();
    const allItems = await Item.finr({}).exec()
    let aGameCopy = {
        userID: "",
        startedAt: aGame.startedAt,
        endedAt: aGame.endedAt,
        items: []
    }
    allUsers.forEach(user => {
        if (`${user._id}` === `${aGame.userID}`) {
            aGameCopy.userID = user;
        }
    });
    allItems.forEach(item => {
        aGame.items.forEach(gameItem => {
            if (item._id === gameItem) {
                aGameCopy.items.push(item)
            }
        })
    })
    if (!aGame) {
        res.json({
            message: aGameCopy,
            msg: "Game get unsuccessfull as game does not exist"
        })
    } else {
        res.json({
            message: aGameCopy,
            msg: "Game get successfull"
        })
    }
})
