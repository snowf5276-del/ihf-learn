
import React from 'react';
import { recordAdClick } from '../services/api';

const AdBanner: React.FC = () => {
    const handleAdClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // Prevent navigation for this simulation
        recordAdClick();
        alert('Thank you for your interest! Ad click revenue has been recorded.');
    };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-gradient-to-r from-gray-800 to-blue-900 dark:from-gray-700 dark:to-blue-900 rounded-lg p-6 text-center text-white shadow-lg overflow-hidden relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500 rounded-full opacity-20"></div>
            <div className="absolute -bottom-8 -left-2 w-32 h-32 bg-indigo-500 rounded-full opacity-20"></div>
            
            <p className="font-bold text-xl md:text-2xl mb-2 relative z-10">
                🚀 Supercharge Your Career with AI! 🚀
            </p>
            <p className="text-blue-200 dark:text-blue-300 relative z-10">
                Enroll in our new "AI for Business" course and get <span className="font-bold text-yellow-300">50% OFF</span>. Limited time offer!
            </p>
            <a 
                href="#"
                onClick={handleAdClick} 
                className="mt-4 inline-block bg-yellow-400 text-gray-900 font-bold py-2 px-6 rounded-full hover:bg-yellow-300 transition duration-300 transform hover:scale-105 relative z-10"
            >
                Learn More
            </a>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3 relative z-10">Advertisement</p>
        </div>
    </div>
  );
};

export default AdBanner;
