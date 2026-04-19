import React from 'react';

const Sidebar = () => {
  return (
    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 sticky top-8">
      <p className="text-[10px] font-black text-[#0ca38a] uppercase tracking-[2px] mb-2">Filters</p>
      <h2 className="text-3xl font-bold text-[#1a1d1f] mb-8">Refine the feed</h2>
      
      <div className="space-y-8">
        <div>
          <label className="block text-sm font-bold text-gray-800 mb-3">Category</label>
          <select className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0ca38a] text-sm font-medium">
            <option>All categories</option>
            <option>Web Development</option>
            <option>UI/UX Design</option>
            <option>Mobile Apps</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-800 mb-3">Urgency Level</label>
          <div className="space-y-2">
            {['High', 'Medium', 'Low'].map((level) => (
              <label key={level} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors">
                <input type="checkbox" className="w-4 h-4 accent-[#0ca38a]" />
                <span className="text-sm font-medium text-gray-600">{level}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;