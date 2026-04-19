import React from 'react';

const RequestCard = ({ data }) => {
  // Urgency color logic
  const urgencyColor = data?.urgency === 'High' ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-600';

  return (
    <div className="bg-white p-6 rounded-[28px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 mb-4 hover:scale-[1.01] transition-transform">
      <div className="flex gap-2 mb-4">
        <span className="bg-emerald-50 text-[#0ca38a] px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">
          {data?.category || "General"}
        </span>
        <span className={`${urgencyColor} px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider`}>
          {data?.urgency || "Normal"}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-[#1a1d1f] mb-2">{data?.title || "Need help with project"}</h3>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">
        {data?.description || "Looking for someone to help me review my code..."}
      </p>
      
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-100"></div>
          <div>
            <p className="font-bold text-[13px] text-gray-800">Community Member</p>
            <p className="text-gray-400 text-[11px]">1 helper interested</p>
          </div>
        </div>
        <button className="bg-white border border-gray-200 px-5 py-2 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
          Open details
        </button>
      </div>
    </div>
  );
};

export default RequestCard;