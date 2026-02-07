// server/utils/youtubeSync.js
import axios from "axios";
import Stream from "../models/Stream.js";
import officialChannels from "../config/officialchannels.js";

const YT_API = "https://www.googleapis.com/youtube/v3";
const API_KEY = process.env.YOUTUBE_API_KEY;

async function fetchPlaylists(channelId) {
  const { data } = await axios.get(`${YT_API}/playlists`, {
    params: {
      part: "snippet,contentDetails",
      channelId,
      maxResults: 50,
      key: API_KEY,
    },
  });
  return data.items || [];
}

async function fetchPlaylistVideos(playlistId) {
  const { data } = await axios.get(`${YT_API}/playlistItems`, {
    params: {
      part: "snippet",
      playlistId,
      maxResults: 50,
      key: API_KEY,
    },
  });
  return data.items || [];
}

export default async function syncYouTube() {
  console.log("🔄 Syncing YouTube official channels...");

  for (const channel of officialChannels) {
    const playlists = await fetchPlaylists(channel.channelId);

    for (const playlist of playlists) {
      const videos = await fetchPlaylistVideos(
        playlist.id
      );

      for (const video of videos) {
        await Stream.updateOne(
          { videoId: video.snippet.resourceId.videoId },
          {
            title: video.snippet.title,
            thumbnail: video.snippet.thumbnails.high.url,
            channel: channel.name,
            videoId: video.snippet.resourceId.videoId,
          },
          { upsert: true }
        );
      }
    }
  }

  console.log("✅ YouTube sync completed");
}
