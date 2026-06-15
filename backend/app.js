const createError = require("http-errors");
const express = require('express');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const indexRouter = require('./routes/index');
const spotTheDifferenceApp = require('./routes/spotTheDifferenceApp'); 
const RateLimit = require("express-rate-limit");
const app = express();
require('dotenv').config()


const mongoose = require("mongoose");
mongoose.set("strictQuery", false);
const mongoDB = "mongodb+srv://Poddyman0:Gzcbsjs5@cluster0.ey9rk4y.mongodb.net/odin-wheres-waldo?appName=Cluster0"
// may need to change node version
main().catch((err) => console.log(err));
async function main() {
  await mongoose.connect(mongoDB);
}



const limiter = RateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 60,
});
// Apply rate limiter to all requests

app.use(limiter);




app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));








  app.use('/', indexRouter);
  app.use("/spotTheDifferenceApp", spotTheDifferenceApp);

  // catch 404 and forward to error handler
app.use((err, req, res, next) => {
  next(createError(404));
});


   // Use PORT provided in environment or default to 3000
const port = process.env.PORT || 3000;

// Listen on `port` and 0.0.0.0
app.listen(port, "0.0.0.0", function () {
  // ...
});
    
  
module.exports = app;