const express = require('express');
const router = express.Router();
const user_controller = require("../controllers/userController");
const game_controller = require("../controllers/gameController");

// POST request for creating profile
router.post("/user/post",
user_controller.user_create_post
)

// GET request to get all profiles.
router.get("/users/get", 
user_controller.users_get
)

// GET request to get a profile.
router.get("/user/get/:id", 
user_controller.user_get
)

//  
// POST request to create a game.
router.post("/game/post",
game_controller.game_create_post
)
//done
// GET request to get a game.
router.get("/game/get/:id/agame",
game_controller.game_get
)
//done
// POST request to update a game with item and coordinates
router.post("/game/put/:id/gameupdateitems",
game_controller.game_update_post_items
)

//GET request to assess if all items have been found
router.post("/game/put/:id/getitemsfound",
game_controller.game_get_all_items_found
)

// POST request to update a game endtime
router.post("/game/put/:id/gameupdateendtime",
game_controller.game_update_post_stop_game
)

// POST request to update a game with username
router.post("/game/put/:id/gameupdateusername",
game_controller.game_update_post_username
)


module.exports = router;