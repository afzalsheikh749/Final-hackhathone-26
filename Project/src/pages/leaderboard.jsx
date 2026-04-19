import React from 'react';

const Leaderboard = () => {
  const leaders = [
    { rank: '01', name: 'Zain Ahmed', points: '1,240', badges: '🏆' },
    { rank: '02', name: 'Sara Khan', points: '1,100', badges: '⭐' },
    { rank: '03', name: 'Ali Raza', points: '950', badges: '🛡️' },
  ];

  return (
    <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className="p-6 text-sm font-bold text-gray-400 uppercase tracking-wider">Rank</th>
            <th className="p-6 text-sm font-bold text-gray-400 uppercase tracking-wider">User</th>
            <th className="p-6 text-sm font-bold text-gray-400 uppercase tracking-wider">Trust Points</th>
            <th className="p-6 text-sm font-bold text-gray-400 uppercase tracking-wider text-right">Badges</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {leaders.map((user, i) => (
            <tr key={i} className="hover:bg-gray-50/50 transition-colors cursor-pointer">
              <td className="p-6 font-black text-xl text-gray-300">#{user.rank}</td>
              <td className="p-6 font-bold text-gray-800">{user.name}</td>
              <td className="p-6 font-medium text-emerald-600">{user.points}</td>
              <td className="p-6 text-right text-2xl">{user.badges}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;