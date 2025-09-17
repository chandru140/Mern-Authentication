import React, { useContext } from 'react';
import { AppContent } from '../context/AppContext';
import headerImg from '../assets/header_img.png';
import handWave from '../assets/hand_wave.png';

const Header = () => {
  const { userData, loading } = useContext(AppContent);

  if (loading) return <div className="text-center mt-20">Loading user info...</div>;

  return (
    <div className="flex flex-col items-center mt-20 px-4 text-center text-gray-800">
      <img
        src={headerImg}
        alt="Header"
        className="w-36 h-36 rounded-full mb-6"
      />

      <h1 className="flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2">
        Hey {(userData?.name ) || 'Developer'}!
        <img className="w-8 aspect-square" src={handWave} alt="Wave" />
      </h1>

      <h2 className="text-3xl sm:text-5xl font-semibold mb-4">
        Welcome to Our Turf
      </h2>
      <p className="mb-8 max-w-md">
        Let's start with a quick product tour and we’ll have you up and running in no time.
      </p>
      <button className="border border-gray-500 rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all">
        Get Started
      </button>
    </div>
  );
};

export default Header;
