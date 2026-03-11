require("dotenv").config();

const mongoose = require("mongoose");

const URL = process.env.MONGODB_URL;

const DataBaseConnection = async () => {
  try {
    const conn = await mongoose.connect(URL);
    if (conn) {
      console.log("Database Connected!");
    } else {
      console.log("Unable to connect the database");
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = DataBaseConnection
