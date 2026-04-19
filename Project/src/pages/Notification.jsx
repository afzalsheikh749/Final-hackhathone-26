import React from 'react';

const Notification = () => {
  const alerts = [
    { id: 1, type: 'match', text: 'New expert match found for your "React Help" request.', time: '2 mins ago', unread: true },
    { id: 2, type: 'system', text: 'Your Trust Score increased to 85%! Keep helping.', time: '1 hour ago', unread: false },
    { id: 3, type: 'message', text: 'Zain Ahmed sent you a message regarding your project.', time: '5 hours ago', unread: false },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Recent Updates</h2>
        <button className="text-sm font-bold text-brand-teal hover:underline">Mark all as read</button>
      </div>

      {alerts.map((alert) => (
        <div 
          key={alert.id} 
          className={`p-6 rounded-[28px] border transition-all flex items-start gap-4 ${alert.unread ? 'bg-white border-teal-100 shadow-md' : 'bg-gray-50/50 border-gray-100'}`}
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${alert.unread ? 'bg-teal-50' : 'bg-gray-100'}`}>
            {alert.type === 'match' ? '✨' : alert.type === 'system' ? '📈' : '💬'}
          </div>
          <div className="flex-1">
            <p className={`text-sm md:text-base ${alert.unread ? 'font-bold text-gray-900' : 'font-medium text-gray-500'}`}>
              {alert.text}
            </p>
            <p className="text-xs text-gray-400 mt-1">{alert.time}</p>
          </div>
          {alert.unread && <div className="w-2 h-2 bg-brand-teal rounded-full mt-2"></div>}
        </div>
      ))}
    </div>
  );
};

export default Notification;