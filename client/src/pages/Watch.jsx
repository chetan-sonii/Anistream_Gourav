/*C:\Users\Lenovo\Downloads\Anistream\client\src\pages\Watch.jsx*/
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { IoArrowBack, IoWarning } from "react-icons/io5";

const Watch = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [anime, setAnime] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [error, setError] = useState(false);

  // UPDATED but nothing removed
  const fetchData = async () => {
    try {
      // ❌ Reject non-YouTube playlist IDs
      if (!id.startsWith("PL")) {
        setError(true);
        return;
      }

      // 🔹 Fetch episodes ONLY from official backend
      const epRes = await axios.get(
        `http://localhost:8080/api/v1/stream/${id}`
      );

      if (!epRes.data || !epRes.data.episodes?.length) {
        setError(true);
        return;
      }

      setAnime(epRes.data.meta || { title: "Official Stream" });
      setEpisodes(epRes.data.episodes);

    } catch (err) {
      console.log(err);
      setError(true);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
        <IoWarning className="text-4xl text-red-500 mb-3" />
        <p>Official YouTube episodes not available.</p>
        <button
          onClick={() => navigate("/browse")}
          className="mt-4 px-4 py-2 bg-violet-600 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white">

      {/* Header */}
      <div className="flex items-center p-4 bg-black/90 border-b border-violet-800">
        <button onClick={() => navigate("/browse")}>
          <IoArrowBack className="text-2xl" />
        </button>
        <h1 className="ml-4 text-xl text-violet-400 font-bold">
          {anime?.title}
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-70px)]">

        {/* Player — PLAYLIST SAFE */}
        <div className="lg:w-3/4 w-full bg-black">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/videoseries?list=${id}&autoplay=1`}
            allowFullScreen
          />
        </div>

        {/* Episodes */}
        <div className="lg:w-1/4 w-full bg-[#111] overflow-y-auto">
          <h2 className="p-4 font-bold text-violet-400">
            Episodes ({episodes.length})
          </h2>

          {episodes.map((ep, index) => (
            <div
              key={ep.snippet?.resourceId?.videoId || index}
              className="p-3 border-b border-gray-800"
            >
              <p className="text-sm truncate">
                Episode {index + 1}: {ep.snippet?.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Watch;
