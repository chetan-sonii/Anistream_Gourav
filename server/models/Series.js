/* server/models/Series.js*/
const mongoose = require("mongoose");

const seriesSchema = new mongoose.Schema(
  {
    title: String,
    type: { type: String, enum: ["anime", "donghua"] },
    channelId: String,
    playlistId: String,
    thumbnail: String,
    episodeCount: Number,
    language: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Series", seriesSchema);
