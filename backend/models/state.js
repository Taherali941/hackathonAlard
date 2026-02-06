const mongoose = require("mongoose");

const stateSchema = new mongoose.Schema({
  people: { type: [String], default: [] },
  balances: { type: Object, default: {} }
});

module.exports = mongoose.model("State", stateSchema);
