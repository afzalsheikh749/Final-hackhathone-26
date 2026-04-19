import React from 'react';
import Navbar from './navbar.jsx'; // Fixed import path
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();

  // Route ke hisab se Header set karne ke liye logic
  const getHeaderContent = () => {
    switch(location.pathname) {
      case '/dashboard':
        return {
          category: 'User / Insights',
          title: 'Welcome back, Afzal! Your community activity at a glance.',
          description: 'View active help requests, connection stats, and AI recommendations.'
        };
      case '/explore':
        return {
          category: 'Explore / Feed',
          title: 'Browse help requests with filterable community context.',
          description: 'Filter by category, urgency, skills, and location to surface the best matches.'
        };
      case '/create':
        return {
          category: 'Request / New',
          title: 'Turn a rough problem into a clear help request.',
          description: 'Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.'
        };
      case '/leaderboard':
        return {
          category: 'Community / Recognition',
          title: 'Recognize the people who keep the community moving.',
          description: 'Trust score, contribution count, and badges create visible momentum for reliable helpers.'
        };
      default:
        return null; // Landing/Login pages may not have this banner
    }
  };

  const header = getHeaderContent();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50"> {/* Fixed background */}
      <Navbar />
      
   
      {header && (
        <header className="bg-slate-900 text-white p-12 md:p-16 rounded-3xl mb-12 max-w-7xl mx-auto shadow-xl">
          <p className="text-xs font-black text-emerald-400 uppercase tracking-[0.35em] mb-3">
            {header.category}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold max-w-3xl leading-tight">
            {header.title}
          </h1>
          <p className="mt-5 text-slate-300 text-sm md:text-base max-w-2xl font-medium">
            {header.description}
          </p>
        </header>
      }

      {/* Main Content Area - This is where pages go */}
      <main className="max-w-7xl mx-auto px-6 pb-20">
        {children}
      </main>
    </div>
  );
};

export default Layout;