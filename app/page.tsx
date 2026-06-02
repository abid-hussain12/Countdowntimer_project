"use client";
import { useState, useEffect } from "react";
const Home: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [remainingTime, setremainingTime] = useState(0);
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && remainingTime > 0) {
      timer = setInterval(() => {
        setremainingTime((prev) => prev - 1);
      }, 1000);
    } else if (remainingTime === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(timer);
  }, [isRunning, remainingTime]);
  const handleStart = () => {
    if (time > 0) {
      setremainingTime(time);
      setIsRunning(true);
    }
  };
  const handlePause = () => {
    setIsRunning(false);
  };
  const handleReset = () => {
    setIsRunning(false);
    setremainingTime(0);
    setTime(0);
  };
  return (
    <div
      className="flex flex-col min-h-screen
    items-center justify-center bg-gradient-to-br from-black to-red-500"
    >
      <img
        src="../images/logo.jpg"
        alt="logo"
        className="mb-20 rounded-full top-4 absolute right-4 h-auto w-40"
      />
      <h1 className="text-4xl font-extrabold text-pink-200  mb-6 uppercase">
        Countdown-Timer
      </h1>
      <input
        type="number"
        className="border-2 border-white
      bg-transparent p-3 mb-6 text-pink-200 text-xl rounded
      "
        placeholder="Enter time in seconds"
        value={time > 0 ? time : ""}
        onChange={(e) => setTime(Number(e.target.value))}
      />
      <div className="uppercase text-white text-3xl font-semibold">
        {remainingTime} seconds remaining
      </div>
      <div>
        <button
          onClick={handleStart}
          className="text-white px-6 py-3 mt-6 rounded-lg 
        font-normal bg-gradient-to-r from-green-600 to-lime-200
        hover:from-green-500 hover:to-teal-500 
        "
        >
          Start
        </button>
        <button
          onClick={handlePause}
          className="text-white px-6 py-3 mt-6 rounded-lg 
        font-normal bg-gradient-to-r from-pink-400 to-orange-500
        hover:from-green-400 hover:to-yellow-400 
        "
        >
          Pause
        </button>
        <button
          onClick={handleReset}
          className="text-white px-6 py-3  mt-6 rounded-lg 
        font-normal bg-gradient-to-r from-red-500 to-lime-500
        hover:from-amber-400 hover:to-teal-600 
        "
        >
          Reset
        </button>
      </div>
    </div>
  );
};
export default Home;
