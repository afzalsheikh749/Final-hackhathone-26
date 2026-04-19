import React, { useState } from 'react';

const CreateRequest = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [urgency, setUrgency] = useState('Medium');
  const [tags, setTags] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ title, description, category, urgency, tags });
    alert('Request created successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-10 border border-gray-100 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-700">Create Request</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950">
          Turn a rough problem into a clear help request.
        </h1>
        <p className="mt-4 text-base text-slate-600">
          Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.
        </p>
      </div>

      <div className="mt-8 grid lg:grid-cols-[1fr_340px] gap-8">
        <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Need review on my JavaScript quiz app before submission"
              className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful."
              rows="6"
              className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option>Web Development</option>
                <option>Design</option>
                <option>Career</option>
                <option>Research</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">Urgency</label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">Tags</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="JavaScript, Debugging, Review"
              className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Publish request
          </button>
        </form>

        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-100 shadow-sm h-fit">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-700">AI Assistant</p>
          <h2 className="mt-3 text-xl font-extrabold text-slate-950">Smart request guidance</h2>
          <div className="mt-5 space-y-4">
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-[0.25em]">Suggested category</p>
              <p className="mt-2 text-sm font-semibold text-slate-900">Community</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-[0.25em]">Detected urgency</p>
              <p className="mt-2 text-sm font-semibold text-slate-900">Low</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-[0.25em]">Suggested tags</p>
              <button className="mt-2 text-sm font-semibold text-emerald-700 hover:underline">Add more detail for smarter tags</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRequest;

