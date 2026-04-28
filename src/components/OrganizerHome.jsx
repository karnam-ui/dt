import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Users, Eye, TrendingUp, Calendar as CalendarIcon } from 'lucide-react';

const OrganizerHome = () => {
  const { events, requests } = useAppContext();

  const activeEvents = events.length;
  const pendingRequests = requests.filter(r => r.status === 'pending').length;

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-2">Welcome Back, Organizer!</h1>
      <p className="text-muted mb-8">Here's what's happening with your events today.</p>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="glass-card">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-full bg-primary/20 text-primary" style={{ background: 'rgba(99,102,241,0.2)' }}>
              <CalendarIcon size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold">{activeEvents}</div>
              <div className="text-sm text-muted">Active Events</div>
            </div>
          </div>
        </div>
        
        <div className="glass-card">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-full bg-accent/20 text-accent" style={{ background: 'rgba(16,185,129,0.2)' }}>
              <Users size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold">{pendingRequests}</div>
              <div className="text-sm text-muted">Pending Connections</div>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-full bg-secondary/20 text-secondary" style={{ background: 'rgba(236,72,153,0.2)' }}>
              <Eye size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold">1.2k</div>
              <div className="text-sm text-muted">Profile Views</div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">Recent Connection Requests</h2>
      <div className="glass-panel p-6">
        {requests.length > 0 ? (
          requests.map(req => (
            <div key={req.id} className="flex justify-between items-center p-4 border-b border-glass-border last:border-0" style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <div>
                <div className="font-semibold text-lg">Request from Sponsor #{req.fromId}</div>
                <div className="text-sm text-muted mt-1">{req.message}</div>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-primary btn-sm">Accept</button>
                <button className="btn btn-outline btn-sm">Decline</button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-muted py-8">No recent requests.</div>
        )}
      </div>
    </div>
  );
};

export default OrganizerHome;
