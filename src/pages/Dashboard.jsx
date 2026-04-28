import React, { useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { LayoutDashboard, Calendar, Search, MessageSquare, LogOut } from 'lucide-react';

// Placeholder components - will create these next
import OrganizerHome from '../components/OrganizerHome';
import SponsorHome from '../components/SponsorHome';
import EventsList from '../components/EventsList';
import MessagesView from '../components/MessagesView';

const Dashboard = () => {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const isOrganizer = user.role === 'organizer';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = isOrganizer ? [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'My Events', path: '/dashboard/events', icon: <Calendar size={20} /> },
    { name: 'Find Sponsors', path: '/dashboard/find', icon: <Search size={20} /> },
    { name: 'Messages', path: '/dashboard/messages', icon: <MessageSquare size={20} /> },
  ] : [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Discover Events', path: '/dashboard/discover', icon: <Search size={20} /> },
    { name: 'My Offers', path: '/dashboard/offers', icon: <Calendar size={20} /> },
    { name: 'Messages', path: '/dashboard/messages', icon: <MessageSquare size={20} /> },
  ];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="text-xl font-bold text-gradient mb-8">SponsorConnect</div>
        
        <div className="flex items-center gap-3 mb-8 p-3 rounded-lg" style={{ background: 'rgba(0,0,0,0.2)' }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ background: 'var(--primary)' }}>
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="font-semibold text-sm">{user.name}</div>
            <div className="text-xs text-muted capitalize">{user.role}</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </nav>

        <button onClick={handleLogout} className="nav-item mt-auto bg-transparent text-left w-full" style={{ color: '#ef4444' }}>
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={isOrganizer ? <OrganizerHome /> : <SponsorHome />} />
          <Route path="/events" element={<EventsList isOrganizer={true} />} />
          <Route path="/discover" element={<EventsList isOrganizer={false} />} />
          <Route path="/find" element={<div className="animate-fade-in"><h1 className="text-3xl font-bold mb-6">Find Sponsors</h1><p className="text-muted">Browse active sponsorship offers...</p></div>} />
          <Route path="/offers" element={<div className="animate-fade-in"><h1 className="text-3xl font-bold mb-6">My Offers</h1><p className="text-muted">Manage your sponsorship offers...</p></div>} />
          <Route path="/messages" element={<MessagesView />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;
