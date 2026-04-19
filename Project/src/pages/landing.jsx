
import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4">
      <span className="bg-emerald-50 text-[#0ca38a] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-100">
        The Future of Learning
      </span>
      <h1 className="text-5xl md:text-7xl font-black text-[#1a1d1f] max-w-4xl leading-[1.1] mb-8">
        Connect with experts. <br />
        <span className="text-[#0ca38a]">Master your craft.</span>
      </h1>
      <p className="text-gray-500 text-lg md:text-xl max-w-2xl mb-12 font-medium">
        Helplytics AI is the community platform where learners find answers and experts build authority through peer-to-peer support.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/login" className="bg-[#1a1d1f] text-white px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl">
          Get Started
        </Link>
        <Link to="/explore" className="bg-white border border-gray-200 text-gray-700 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-colors">
          Browse Feed
        </Link>
      </div>
      
      {/* Floating UI Element Preview */}
      <div className="mt-20 w-full max-w-5xl bg-white p-4 rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden">
         <div className="bg-gray-50 rounded-[30px] h-[400px] flex items-center justify-center text-gray-300 font-bold italic">
            Dashboard Preview Here
         </div>
      </div>
    </div>
  );
};

export default  Landing;
