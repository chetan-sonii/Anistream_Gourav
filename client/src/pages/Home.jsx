/*C:\Users\Lenovo\Downloads\Anistream\client\src\pages\Home.jsx*/
import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    // Video List for Hero Loop (UNCHANGED)
    const videos = [
        "/AGAINST_THE_GODS.webm",
        "/Jade_Dynasty_S3_trailer1.mp4",
        "/The_Great_Ruler.mp4",
        "/Solo_Leveling.mp4",
        "/TO_BE_HERO_X.mp4",
        "/Jade_Dynasty_S3_trailer2.mp4"
    ];

    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

    // Existing states (UNCHANGED)
    const [trendingAnime, setTrendingAnime] = useState([]);
    const [popularAnime, setPopularAnime] = useState([]);
    const [donghuaList, setDonghuaList] = useState([]);

    // ✅ Official auto-updated series
    const [officialAnime, setOfficialAnime] = useState([]);
    const [officialDonghua, setOfficialDonghua] = useState([]);

    // Video Loop Logic (UNCHANGED)
    const handleVideoEnded = () => {
        setCurrentVideoIndex((prev) => (prev + 1) % videos.length);
    };

    // EXISTING: Jikan fallback (UNCHANGED)
    const fetchAnimeFromJikan = async () => {
        try {
            const trendRes = await axios.get(`https://api.jikan.moe/v4/top/anime?filter=airing&limit=15`);
            setTrendingAnime(trendRes.data.data);

            const popRes = await axios.get(`https://api.jikan.moe/v4/top/anime?filter=bypopularity&limit=15`);
            setPopularAnime(popRes.data.data);

            const donghuaRes = await axios.get(`https://api.jikan.moe/v4/anime?q=donghua&type=ona&limit=15`);
            setDonghuaList(donghuaRes.data.data);
        } catch (error) {
            console.log("Error fetching anime from Jikan", error);
        }
    };

    // ✅ UPDATED: Fetch ONLY official YouTube-licensed playlists
    const fetchOfficialStreams = async () => {
        try {
            const res = await axios.get("http://localhost:8080/api/v1/stream");

            const anime = res.data
                .filter(item => item.type === "anime" && item.playlistId)
                .map(item => ({ ...item, isOfficial: true }));

            const donghua = res.data
                .filter(item => item.type === "donghua" && item.playlistId)
                .map(item => ({ ...item, isOfficial: true }));

            setOfficialAnime(anime);
            setOfficialDonghua(donghua);
        } catch (error) {
            console.log("Official streams not available yet, using Jikan fallback");
        }
    };

    useEffect(() => {
        fetchAnimeFromJikan();
        fetchOfficialStreams();
    }, []);

    return (
        <div className="bg-[#1f1f1f] min-h-screen text-white overflow-x-hidden">
            <Header />

            {/* HERO SECTION - Video Loop (UNCHANGED) */}
            <div className="relative w-screen h-screen">
                <video
                    src={videos[currentVideoIndex]}
                    autoPlay
                    muted
                    onEnded={handleVideoEnded}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-[#1f1f1f] via-transparent to-black/60"></div>
            </div>

            {/* CONTENT */}
            <div className="relative z-20 px-10 py-10">

                <Section
                    title="Official Anime (YouTube Licensed)"
                    data={officialAnime}
                />

                <Section
                    title="Most Popular (Info Only)"
                    data={popularAnime}
                    disableWatch
                />

                <Section
                    title="Official Donghua (YouTube Licensed)"
                    data={officialDonghua}
                />

            </div>
        </div>
    );
};

// Reusable Section (UPDATED but nothing removed)
const Section = ({ title, data, disableWatch = false }) => {
    const navigate = useNavigate();

    return (
        <div className="mb-10">
            <h2 className="text-3xl font-semibold mb-4 text-violet-400">{title}</h2>

            <div className="flex gap-4 overflow-x-scroll no-scrollbar scroll-smooth">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className={`min-w-[200px] relative group transition-transform duration-300 
                            ${disableWatch ? "opacity-60 cursor-not-allowed" : "cursor-pointer hover:scale-105"}`}
                        onClick={() => {
                            if (!disableWatch && item.playlistId) {
                                navigate(`/watch/${item.playlistId}`);
                            }
                        }}
                    >
                        <img
                            src={
                                item.thumbnail ||
                                item.images?.jpg?.large_image_url
                            }
                            alt={item.title}
                            className="w-full h-[300px] object-cover rounded-lg"
                        />

                        <p className="mt-2 text-center text-sm font-medium truncate">
                            {item.title}
                        </p>

                        <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end rounded-lg">
                            <p className="text-violet-400 font-bold">{item.title}</p>
                            <p className="text-xs">
                                {disableWatch ? "Info Only" : "YouTube Official"}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
