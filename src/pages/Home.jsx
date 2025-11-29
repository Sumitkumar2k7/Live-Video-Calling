import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const Home = () => {
  const [roomId, setRoomId] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  // Generate a random room ID
  const createRoom = () => {
    const newId = Math.random().toString(36).slice(2, 10);
    setRoomId(newId);
    toast.success("Room created. Now you can join!");
  };

  // Navigate to room page
  const joinRoom = () => {
    if (!roomId) return toast.error("Please enter Room ID");
    if (!name) return toast.error("Please enter your Name");

    navigate(`/room/${roomId}?name=${name}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex flex-col justify-center items-center px-5 text-white">
      <Toaster />

      <h1 className="text-3xl md:text-5xl font-semibold mb-6 text-center">
        Join Live Video Call
      </h1>

      <div className="w-full max-w-md flex flex-col gap-4">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:border-blue-500 outline-none"
        />

        <input
          type="text"
          placeholder="Enter Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:border-blue-500 outline-none"
        />

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
          <button
            onClick={joinRoom}
            className="w-full sm:w-40 p-3 rounded-xl bg-blue-600 font-semibold hover:bg-blue-700 transition"
          >
            Join Room
          </button>

          <button
            onClick={createRoom}
            className="w-full sm:w-40 p-3 rounded-xl border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white transition"
          >
            Create Room
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
