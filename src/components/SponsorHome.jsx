import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Target, CheckCircle, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SponsorHome = () => {
  const { offers, requests, events } = useAppContext();

  const activeOffers = offers.length;
  const sentRequests = requests.length;

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-2">Welcome Back, Sponsor!</h1>
      <p className="text-muted mb-8">Here's an overview of your sponsorship portfolio.</p>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="glass-card">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-full text-primary" style={{ background: 'rgba(99,102,241,0.2)' }}>
              <Target size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold">{activeOffers}</div>
              <div className="text-sm text-muted">Active Offers</div>
            </div>
          </div>
        </div>
        
        <div className="glass-card">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-full text-accent" style={{ background: 'rgba(16,185,129,0.2)' }}>
              <CheckCircle size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold">{sentRequests}</div>
              <div className="text-sm text-muted">Sent Requests</div>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-full text-secondary" style={{ background: 'rgba(236,72,153,0.2)' }}>
              <Activity size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold">2</div>
              <div className="text-sm text-muted">Active Deals</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Featured Opportunities</h2>
        <Link to="/dashboard/discover" className="text-primary hover:underline flex items-center gap-1">
          View All <ArrowRight size={16} />
        </Link>
      </div>
      
      <div className="grid grid-cols-2 gap-6">
        {events.slice(0, 2).map(event => (
          <div key={event.id} className="glass-card flex flex-col justify-between h-full">
            <div>
              <div className="h-40 rounded-lg mb-4 bg-cover bg-center" style={{ backgroundImage: `url(${event.image})` }}></div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold">{event.title}</h3>
                <span className="badge">{event.category}</span>
              </div>
              <p className="text-muted text-sm mb-4 line-clamp-2">{event.description}</p>
              
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="p-2 rounded" style={{ background: 'rgba(0,0,0,0.2)' }}>
                  <div className="text-xs text-muted">Audience</div>
                  <div className="font-semibold text-sm">{event.audienceSize}</div>
                </div>
                <div className="p-2 rounded" style={{ background: 'rgba(0,0,0,0.2)' }}>
                  <div className="text-xs text-muted">Coverage</div>
                  <div className="font-semibold text-sm">{event.coverage}</div>
                </div>
              </div>
            </div>
            <Link to="/dashboard/discover" className="btn btn-outline w-full mt-4">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SponsorHome;
