import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, TrendingUp } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page">
      <nav className="container flex justify-between items-center" style={{ padding: '24px' }}>
        <div className="text-2xl font-bold text-gradient">SponsorConnect</div>
        <div className="flex gap-4">
          <Link to="/login" className="btn btn-ghost">Login</Link>
          <Link to="/signup" className="btn btn-primary">Sign Up</Link>
        </div>
      </nav>

      <main className="container mt-8">
        <div className="flex flex-col items-center text-center mt-8 mb-8 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">
            Connect <span className="text-gradient">Visionary Events</span><br/> with Leading Sponsors
          </h1>
          <p className="text-xl text-muted mb-8" style={{ maxWidth: '600px' }}>
            The premier platform for event organizers to find funding and for companies to discover high-impact sponsorship opportunities.
          </p>
          <div className="flex gap-4">
            <Link to="/signup" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Get Started <Sparkles size={20} />
            </Link>
            <Link to="/login" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Browse Opportunities
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-8" style={{ marginTop: '80px' }}>
          <div className="glass-card flex flex-col items-center text-center">
            <div className="mb-4 text-primary" style={{ padding: '16px', background: 'rgba(99,102,241,0.1)', borderRadius: '50%' }}>
              <Calendar size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">For Organizers</h3>
            <p className="text-muted text-sm">Post your events, highlight your audience metrics, and attract the right sponsors to fund your vision.</p>
          </div>
          
          <div className="glass-card flex flex-col items-center text-center">
            <div className="mb-4 text-secondary" style={{ padding: '16px', background: 'rgba(236,72,153,0.1)', borderRadius: '50%' }}>
              <TrendingUp size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">For Sponsors</h3>
            <p className="text-muted text-sm">Discover high-ROI events that match your brand values and reach your target audience effortlessly.</p>
          </div>

          <div className="glass-card flex flex-col items-center text-center">
            <div className="mb-4 text-accent" style={{ padding: '16px', background: 'rgba(16,185,129,0.1)', borderRadius: '50%' }}>
              <Sparkles size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Seamless Connection</h3>
            <p className="text-muted text-sm">Send connection requests, negotiate terms in real-time, and manage your sponsorship portfolio.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
