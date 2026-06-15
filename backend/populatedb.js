#! /usr/bin/env node

console.log(
    'This script populates some test events and profiles into the database.'
  );
  
  // Get arguments passed on command line
  const userArgs = process.argv.slice(2);
  
  const Item = require("./models/itemModel");
  const User = require("./models/userModel");
  const Game = require("./models/gameModel");
  
  const items = [];
  const users = [];
  const games = []
  
  const mongoose = require("mongoose");
  mongoose.set("strictQuery", false);
  
  const mongoDB = userArgs[0];
  
  main().catch((err) => console.log(err));
  
  async function main() {
    console.log("Debug: About to connect");
    await mongoose.connect(mongoDB);
    console.log("Debug: Should be connected?");
    await createItems();
    await createUsers()
    await createGames();
    console.log("Debug: Closing mongoose");
    mongoose.connection.close();
  }
  

  async function itemCreate(index, itemName, coordinates) {
    const item = new Item({ 
      itemName: itemName,
      coordinates: coordinates

    });
    await item.save();
    items[index] = item;
    console.log(`Added item with itemName: ${itemName}`);
  }

  //here
  async function userCreate(index, name) {
    const user = new User ({ 
        name: name
    })

    await user.save();
    users[index] = user;
    console.log(`Added user with name: ${name}`);
  }
  
  async function gameCreate(index, userID, startedAt, endedAt, items) {
    const game = new Game ({ 
      userID: userID,
      startedAt: startedAt,
      endedAt: endedAt,
      items: items
    })

    await game.save();
    games[index] = game;
    console.log(`Added game with userID: ${userID}`);
  }


  //check if dates are right
  async function createItems() {
    console.log("Adding items");
    await Promise.all([
      itemCreate(0, "flower", ["7,7"]),
      itemCreate(1, "house", ["5,3"]),
      itemCreate(2, "sun", ["0,1"]),
      itemCreate(3, "cloud", ["3,0"]),
      itemCreate(4, "path", ["7,4"]),
      itemCreate(5, "hill", ["6,6"]),
      itemCreate(6, "grass", ["7,3"]),
    ]);
  }

  async function createUsers() {
    console.log("Adding users");
    await Promise.all([
      userCreate(0, "example user 1"),

    ]);
  }
  
  async function createGames() {
    console.log("Adding games");
    await Promise.all([
        gameCreate(0, users[0], "2026-05-22T10:00:00Z", "2026-05-22T10:03:42Z", [items[0], items[1], items[2], items[3], items[4], items[5], items[6]]),
    ]);
  }

 