import React, { useState } from 'react';
import RequestCard from '../component/RequestCard.jsx';

const sampleRequests = [
  {
    id: '1',
    title: 'Need help making my portfolio responsive before demo day',
    description: 'My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.',
    category: 'Web Development',
    urgency: 'High',
    tags: ['HTML/CSS', 'Responsive', 'Portfolio'],
    requester: 'Sara Noor',
    location: 'Karachi',
    status: 'Solved',
  },
  {
    id: '2',
    title: 'Looking for Figma feedback on a volunteer event poster',
    description: 'I have a draft poster for a campus event and want sharper hierarchy, spacing, and CTA copy.',
    category: 'Design',
    urgency: 'Medium',
    tags: ['Figma', 'Poster', 'Design Review'],
    requester: 'Ayesha Khan',
    location: 'Lahore',
    status: 'Open',
  },
  {
    id: '3',
    title: 'Need mock interview support for internship applications',
    description: 'Applying to frontend internships and need someone to practice behavioral and technical questions with me.',
    category: 'Career',
    urgency: 'Low',
    tags: ['Interview Prep', 'Career', 'Frontend'],
    requester: 'Hassan Ali',
    location: 'Remote',
    status: 'Open',
  },
];

const Explore = () => {
  const [category, setCategory] = useState('All categories');
  const [urgency, setUrgency] = useState('All urgency levels');

  const filteredRequests = sampleRequests.filter(req => {
    const catMatch = category === 'All categories' || req.category === category;
    const urgMatch = urgency === 'All urgency levels' || req.urgency === urgency;
    return catMatch && urgMatch;
  });

  return (
    <div className="bg-gradient-to-br from-emerald-50 via-white to-orange-50 min-h-screen p-4 md:p-8">
      {/* Header Banner */}
      <header className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl mb-8 max-w-7xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300 mb-2">Explore / Feed</p>
        <h1 className="text-3xl md:text-5xl font-bold max-w-2xl leading-tight">
          Browse help requests with filterable community context.
        </h1>
        <p className="mt-4 text-slate-300 text-sm md:text-base">
          Filter by category, urgency, skills, and location to surface the best matches.
        </p>
      </header>

      <div className="max-w-7xl mx-auto flex flex-col md:grid md:grid-cols-12 gap-8">
        {/* Filters Sidebar */}
        <aside className="md:col-span-3 space-y-6">
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xs font-bold text-emerald-700 uppercase mb-4 tracking-[0.35em]">Filters</h2>
            <h3 className="text-3xl font-bold mb-8 text-slate-950">Refine the feed</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option>All categories</option>
                  <option>Web Development</option>
                  <option>Design</option>
                  <option>Career</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3">Urgency</label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option>All urgency levels</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Feed Section */}
        <main className="md:col-span-9 space-y-6">
          {filteredRequests.length > 0 ? (
            filteredRequests.map((req) => (
              <RequestCard key={req.id} data={req} />
            ))
          ) : (
            <div className="text-center py-20 bg-white/80 backdrop-blur-md rounded-3xl border border-gray-100">
              <p className="text-gray-600 font-semibold">No requests match your filters. Try expanding the criteria.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Explore;