import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('organizer');
  
  const { signup } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(name, email, role);
    navigate('/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '40px' }}>
        <h2 className="text-3xl font-bold text-center mb-2">Create an Account</h2>
        <p className="text-center text-muted mb-8">Join the premier sponsorship network</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>I am a...</label>
            <div className="flex gap-4 mt-2 mb-4">
              <label className={`flex-1 glass-card text-center cursor-pointer ${role === 'organizer' ? 'border-primary' : ''}`} style={{ padding: '16px', borderColor: role === 'organizer' ? 'var(--primary)' : 'var(--glass-border)', background: role === 'organizer' ? 'rgba(99,102,241,0.1)' : 'var(--glass-bg)' }}>
                <input type="radio" name="role" value="organizer" checked={role === 'organizer'} onChange={() => setRole('organizer')} className="hidden" style={{ display: 'none' }} />
                <div className="font-semibold">Event Organizer</div>
                <div className="text-xs text-muted mt-1">Seeking sponsorships</div>
              </label>
              
              <label className={`flex-1 glass-card text-center cursor-pointer ${role === 'sponsor' ? 'border-primary' : ''}`} style={{ padding: '16px', borderColor: role === 'sponsor' ? 'var(--primary)' : 'var(--glass-border)', background: role === 'sponsor' ? 'rgba(99,102,241,0.1)' : 'var(--glass-bg)' }}>
                <input type="radio" name="role" value="sponsor" checked={role === 'sponsor'} onChange={() => setRole('sponsor')} className="hidden" style={{ display: 'none' }} />
                <div className="font-semibold">Sponsor</div>
                <div className="text-xs text-muted mt-1">Looking for events</div>
              </label>
            </div>
          </div>

          <div className="input-group">
            <label>Company / Organization Name</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. TechEvents Inc" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="input-field" 
              placeholder="name@company.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group mb-8">
            <label>Password</label>
            <input 
              type="password" 
              className="input-field" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-full text-lg">Create Account</button>
        </form>
        
        <div className="text-center mt-6 text-sm text-muted">
          Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
