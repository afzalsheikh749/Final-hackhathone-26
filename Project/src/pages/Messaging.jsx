import React, { useState } from 'react';

const Messaging = () => {
  const [message, setMessage] = useState('');
  const [recipient, setRecipient] = useState('Ayesha Khan');

  const conversations = [
    {
      id: '1',
      title: 'Ayesha Khan → Sara Noor',
      message: 'I checked your portfolio request. Share the breakpoint screenshots and I can suggest fixes.',
      time: '09:45 AM',
    },
    {
      id: '2',
      title: 'Hassan Ali → Ayesha Khan',
      message: 'Your event poster concept is solid. I would tighten the CTA and reduce the background texture.',
      time: '11:10 AM',
    },
  ];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Sending message:', { recipient, message });
      setMessage('');
      alert('Message sent successfully!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <section className="bg-white/80 backdrop-blur-md rounded-3xl p-10 border border-gray-100 shadow-sm mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-700">Interaction / Messaging</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          Keep support moving through direct communication.
        </h1>
        <p className="mt-4 text-base leading-8 text-slate-600">
          Basic messaging gives helpers and requesters a clear follow-up path once a match happens.
        </p>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-100 shadow-sm">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Conversation stream</p>
          <h2 className="mt-4 text-2xl font-extrabold text-slate-950">Recent messages</h2>
          <div className="mt-6 space-y-4">
            {conversations.map(chat => (
              <div key={chat.id} className="rounded-3xl border border-gray-100 bg-slate-50 p-5">
                <p className="font-semibold text-slate-900">{chat.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{chat.message}</p>
                <span className="mt-4 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">{chat.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-100 shadow-sm">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Send message</p>
          <h2 className="mt-4 text-2xl font-extrabold text-slate-950">Start a conversation</h2>
          <form onSubmit={handleSendMessage} className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-slate-700">To</label>
            <select
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full rounded-3xl border border-gray-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            >
              <option>Ayesha Khan</option>
              <option>Sara Noor</option>
              <option>Hassan Ali</option>
            </select>
            <label className="block text-sm font-medium text-slate-700">Message</label>
            <textarea
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-3xl border border-gray-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none"
              placeholder="Share support details, ask for files, or suggest next steps."
            />
            <button
              type="submit"
              className="w-full rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Messaging;