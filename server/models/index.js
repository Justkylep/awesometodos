const mongoose = require("mongoose");

const getCollection = () => {
  const db = mongoose.connection.db;
  const collection = db.collection("todos");
  return collection;
};

module.exports = { getCollection };