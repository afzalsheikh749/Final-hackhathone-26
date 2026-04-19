import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const navItems = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Explore', href: '/explore' },
  { label: 'Messages', href: '/messages' },
  { label: 'Profile', href: '/profile' },
];

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/70 backdrop-blur-xl shadow-[0_15px_60px_-30px_rgba(15,23,42,0.25)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 md:px-6">
        <NavLink to={user ? "/dashboard" : "/"} className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[1.5rem] bg-emerald-700 text-lg font-bold text-white shadow-lg shadow-emerald-700/20">
            H
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">HelpHub AI</p>
            <p className="text-lg font-extrabold tracking-tight text-slate-950">Community support</p>
          </div>
        </NavLink>

        <nav className="flex flex-wrap items-center gap-2">
          {user ? (
            <>
              {navItems.map(item => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-700/20'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                onClick={handleLogout}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className="rounded-full px-4 py-2 text-sm font-semibold bg-emerald-700 text-white shadow-sm shadow-emerald-700/20 hover:bg-emerald-800 transition"
            >
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;