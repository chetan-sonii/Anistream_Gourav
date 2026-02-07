import React, { useState } from 'react';
import { IoSearchOutline } from "react-icons/io5";
import { useSelector, useDispatch } from 'react-redux';
import { logout, updateSubscription } from '../redux/userSlice';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Modal, Button } from 'antd';

const Header = () => {
    const { user } = useSelector(store => store.app);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    const handleTryPro = async (success) => {
        if (success && user) {
            try {
                // Assuming API running on port 8080
                const res = await axios.post("http://localhost:8080/api/v1/user/subscribe", { userId: user._id });
                if(res.data.success) {
                    dispatch(updateSubscription("yes"));
                    alert("Subscription Activated!");
                }
            } catch (err) { console.log(err); }
        }
        setIsModalOpen(false);
    };

    return (
        <div className="absolute z-50 flex w-full items-center justify-between px-6 py-4 bg-gradient-to-b from-black/90 to-transparent">
            {/* Logo */}
            <h1 className="text-6xl text-violet-800 font-medium cursor-pointer" onClick={()=>navigate("/browse")}>
                Anistream
            </h1>

            {/* Right Side Components */}
            <div className="flex items-center gap-6">
                
                {/* Search Bar */}
                <div className="flex items-center bg-gray-800 border border-violet-700 rounded-full px-4 py-2">
                    <input 
                        type="text" 
                        placeholder="Search Anime/Genre..." 
                        className="bg-transparent text-white outline-none w-64"
                        value={searchQuery}
                        onChange={(e)=>setSearchQuery(e.target.value)}
                    />
                    <IoSearchOutline className="text-white text-xl" />
                </div>

                {/* User Info Badge */}
                {user && (
                    <div className="group relative">
                        <div className="border border-violet-700 text-white px-4 py-2 rounded cursor-pointer">
                            {user.fullname}
                        </div>
                        {/* Hover/Click details */}
                        <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-violet-700 rounded p-4 hidden group-hover:block">
                            <p className="text-sm text-gray-300">{user.email}</p>
                            <p className="text-sm text-violet-400">Subscribed: {user.subscribed}</p>
                        </div>
                    </div>
                )}

                {/* Try Pro Button */}
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-violet-700 text-white px-4 py-2 rounded hover:bg-violet-800 transition"
                >
                    Try Pro
                </button>

                {/* Logout Button */}
                <button 
                    onClick={handleLogout}
                    className="bg-violet-700 text-white px-4 py-2 rounded hover:bg-violet-800 transition"
                >
                    Logout
                </button>
            </div>

            {/* Subscription Modal */}
            <Modal 
                title={<div className="text-2xl text-violet-700 font-bold">Subscription-panel</div>}
                open={isModalOpen} 
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                centered
            >
                <div className="flex flex-col gap-4 text-center">
                    <p>User: {user?.fullname}</p>
                    <p>Email: {user?.email}</p>
                    <p>Current Status: {user?.subscribed}</p>
                    <div className="flex justify-center gap-4 mt-4">
                        <button onClick={() => handleTryPro(true)} className="bg-green-600 text-white px-6 py-2 rounded">Success</button>
                        <button onClick={() => handleTryPro(false)} className="bg-red-600 text-white px-6 py-2 rounded">Fail</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Header;