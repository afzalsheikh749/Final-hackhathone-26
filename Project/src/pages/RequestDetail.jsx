import React, { useState } from 'react';

const RequestDetail = () => {
  const [isHelping, setIsHelping] = useState(false);

  const request = {
    id: '1',
    title: 'Need help making my portfolio responsive before demo day',
    description: 'My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening. The main issues are with the navigation menu collapsing and the grid layout not adapting properly. I have a deadline tomorrow morning and would really appreciate any help!',
    category: 'Web Development',
    urgency: 'High',
    tags: ['HTML/CSS', 'Responsive', 'Portfolio'],
    requester: 'Sara Noor',
    location: 'Karachi',
    status: 'Open',
    createdAt: '2 hours ago',
    helpers: [
      { name: 'Ayesha Khan', status: 'interested' },
      { name: 'Hassan Ali', status: 'helping' },
    ]
  };

  const handleHelpClick = () => {
    setIsHelping(!isHelping);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Main Content */}
        <div className="space-y-8">
          {/* Request Header */}
          <section className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
                  {request.category}
                </span>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
                  {request.urgency}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600">
                  {request.status}
                </span>
              </div>
              <button
                onClick={handleHelpClick}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                  isHelping
                    ? 'bg-slate-700 text-white hover:bg-slate-800'
                    : 'bg-emerald-700 text-white hover:bg-emerald-800'
                }`}
              >
                {isHelping ? 'I can help' : 'I can help'}
              </button>
            </div>

            <h1 className="text-4xl font-extrabold text-slate-950 mb-4">{request.title}</h1>
            <p className="text-lg leading-8 text-slate-600 mb-6">{request.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {request.tags.map(tag => (
                <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 text-sm text-slate-500">
              <div>
                <p className="font-semibold text-slate-900">{request.requester}</p>
                <p>{request.location} · {request.createdAt}</p>
              </div>
            </div>
          </section>

          {/* AI Summary */}
          <section className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-gray-100 shadow-sm">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-700">AI Analysis</p>
            <h2 className="mt-4 text-2xl font-extrabold text-slate-950">Problem Summary</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900 mb-2">Key Issues Identified:</p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Navigation menu not responsive on tablets</li>
                  <li>• Grid layout breaking at medium screen sizes</li>
                  <li>• CSS media queries may be missing or incorrect</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-4">
                <p className="text-sm font-semibold text-emerald-900 mb-2">Suggested Solutions:</p>
                <ul className="text-sm text-emerald-700 space-y-1">
                  <li>• Add CSS media queries for tablet breakpoints</li>
                  <li>• Use CSS Grid or Flexbox for responsive layouts</li>
                  <li>• Test on multiple device sizes</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Helpers List */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-100 shadow-sm">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-700">Community Support</p>
            <h3 className="mt-4 text-xl font-extrabold text-slate-950">People who can help</h3>
            <div className="mt-6 space-y-4">
              {request.helpers.map((helper, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <span className="text-sm font-semibold text-emerald-700">
                      {helper.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{helper.name}</p>
                    <p className="text-xs text-slate-500 capitalize">{helper.status}</p>
                  </div>
                  <button className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800">
                    Message
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Similar Requests */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-100 shadow-sm">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-700">Related</p>
            <h3 className="mt-4 text-xl font-extrabold text-slate-950">Similar requests</h3>
            <div className="mt-6 space-y-3">
              <div className="p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition">
                <p className="text-sm font-semibold text-slate-900">Need help with CSS Grid responsive design</p>
                <p className="text-xs text-slate-500 mt-1">2 hours ago</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition">
                <p className="text-sm font-semibold text-slate-900">Portfolio website mobile optimization</p>
                <p className="text-xs text-slate-500 mt-1">5 hours ago</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default RequestDetail;