const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const saveLink = new Schema(
  {
    name: { type: String, required: true },
    methodURL: { type: String, required: true },
    userId: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Link", saveLink);
