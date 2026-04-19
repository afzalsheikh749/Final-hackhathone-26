import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/landing.jsx';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Explore from './pages/Explore.jsx';
import CreateRequest from './pages/CreateRequest.jsx';
import Profile from './pages/Profile.jsx';
import Messaging from './pages/Messaging.jsx';
import Navbar from './component/navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(224,242,241,0.45),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(255,243,224,0.55),transparent_40%),linear-gradient(180deg,#ecfdf5_0%,#fff8ec_100%)] text-slate-950">
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Auth />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/explore" element={<Explore />} />
          <Route path="/messages" element={<Messaging />} />
          <Route path="/create" element={<CreateRequest />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App; 
  