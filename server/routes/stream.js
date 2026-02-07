/*routes\stream.js*/
const express = require("express");
const axios = require("axios");
const Series = require("../models/Series");

const router = express.Router();
const YT_API = "https://www.googleapis.com/youtube/v3";

// All series
router.get("/", async (req, res) => {
  const list = await Series.find().sort({ updatedAt: -1 });
  res.json(list);
});

// Episodes (LIVE)
router.get("/:playlistId", async (req, res) => {
  try {
    const ytRes = await axios.get(`${YT_API}/playlistItems`, {
      params: {
        part: "snippet",
        maxResults: 50,
        playlistId: req.params.playlistId,
        key: process.env.YOUTUBE_API_KEY
      }
    });

    const episodes = ytRes.data.items.filter(
      i => i.snippet.title !== "Deleted video" &&
           i.snippet.title !== "Private video"
    );

    res.json({ episodes });
  } catch (err) {
    res.status(500).json({ message: "Episodes unavailable" });
  }
});

module.exports = router;
