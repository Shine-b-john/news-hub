const mongoose = require("mongoose");

const NewsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please enter a title"],
    },
    summary: {
      type: String,
      required: [true, "Please enter a summary"],
    },
    image: {
      type: String,
      default: "",
    },
    url: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const NewsModel = mongoose.model("News", NewsSchema);
module.exports = NewsModel;