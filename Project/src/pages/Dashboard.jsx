import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <section className="bg-white/80 backdrop-blur-md rounded-3xl p-10 border border-gray-100 shadow-sm mb-8">
        <h1 className="text-4xl font-extrabold text-slate-950 mb-4">
          Find help faster. Become help that matters.
        </h1>
        <p className="text-lg text-slate-600">
          Your personalized dashboard showing recent activity, trending requests, and community momentum.
        </p>
      </section>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-sm">
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-[0.25em]">Members</p>
          <p className="text-4xl font-black text-slate-950 mt-3">384+</p>
          <p className="text-sm text-slate-600 mt-2">Students, mentors, and helpers in the loop.</p>
        </div>
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-sm">
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-[0.25em]">Requests</p>
          <p className="text-4xl font-black text-slate-950 mt-3">72+</p>
          <p className="text-sm text-slate-600 mt-2">Support posts shared across the community.</p>
        </div>
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-sm">
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-[0.25em]">Solved</p>
          <p className="text-4xl font-black text-slate-950 mt-3">69+</p>
          <p className="text-sm text-slate-600 mt-2">Problems resolved through fast community action.</p>
        </div>
      </div>

      <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300">Live Product Feel</p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight">
          More than a form. More like an ecosystem.
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-300 max-w-2xl">
          A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, community notifications, and leaderboard momentum built directly in HTML, CSS, JavaScript, and LocalStorage.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-block rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold transition hover:bg-emerald-800"
        >
          Explore Requests →
        </Link>
      </section>
    </div>
  );
};

export default Dashboard;