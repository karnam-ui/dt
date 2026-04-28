import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, Filter, Send } from 'lucide-react';

const EventsList = ({ isOrganizer }) => {
  const { events, user, addEvent, sendRequest } = useAppContext();
  
  // For Organizer adding an event
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', category: '', audienceSize: '', coverage: '', description: '' });

  // For Sponsor connecting
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [message, setMessage] = useState('');

  const displayEvents = isOrganizer 
    ? events.filter(e => e.organizerId === user.id)
    : events;

  const handleAddEvent = (e) => {
    e.preventDefault();
    addEvent({ ...newEvent, image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1000' });
    setShowAddForm(false);
    setNewEvent({ title: '', category: '', audienceSize: '', coverage: '', description: '' });
  };

  const handleSendRequest = (eventId, organizerId) => {
    sendRequest(organizerId, eventId, message);
    setSelectedEventId(null);
    setMessage('');
    alert('Request Sent Successfully!');
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">{isOrganizer ? 'My Events' : 'Discover Events'}</h1>
          <p className="text-muted">
            {isOrganizer ? 'Manage your events and attract sponsors.' : 'Find the perfect event to sponsor.'}
          </p>
        </div>
        {isOrganizer && (
          <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
            <Plus size={20} /> Post New Event
          </button>
        )}
        {!isOrganizer && (
          <button className="btn btn-outline">
            <Filter size={20} /> Filters
          </button>
        )}
      </div>

      {showAddForm && isOrganizer && (
        <div className="glass-panel p-6 mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold mb-4">Post a New Event</h2>
          <form onSubmit={handleAddEvent}>
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label>Event Title</label>
                <input type="text" className="input-field" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Category</label>
                <select className="input-field" value={newEvent.category} onChange={e => setNewEvent({...newEvent, category: e.target.value})} required>
                  <option value="">Select...</option>
                  <option value="Technology">Technology</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Music">Music</option>
                  <option value="Business">Business</option>
                </select>
              </div>
              <div className="input-group">
                <label>Audience Size</label>
                <input type="text" className="input-field" placeholder="e.g. 10,000+" value={newEvent.audienceSize} onChange={e => setNewEvent({...newEvent, audienceSize: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Media Coverage</label>
                <input type="text" className="input-field" placeholder="e.g. Local TV, Social Media" value={newEvent.coverage} onChange={e => setNewEvent({...newEvent, coverage: e.target.value})} required />
              </div>
            </div>
            <div className="input-group mt-2">
              <label>Description</label>
              <textarea className="input-field" rows="3" value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} required></textarea>
            </div>
            <div className="flex justify-end gap-4 mt-4">
              <button type="button" className="btn btn-ghost" onClick={() => setShowAddForm(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Publish Event</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        {displayEvents.map(event => (
          <div key={event.id} className="glass-card flex flex-col justify-between">
            <div>
              <div className="h-48 rounded-lg mb-4 bg-cover bg-center" style={{ backgroundImage: `url(${event.image})` }}></div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{event.title}</h3>
                <span className="badge">{event.category}</span>
              </div>
              <p className="text-muted text-sm mb-4">{event.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 rounded-lg" style={{ background: 'rgba(0,0,0,0.2)' }}>
                  <div className="text-xs text-muted mb-1">Audience Size</div>
                  <div className="font-semibold">{event.audienceSize}</div>
                </div>
                <div className="p-3 rounded-lg" style={{ background: 'rgba(0,0,0,0.2)' }}>
                  <div className="text-xs text-muted mb-1">Media Coverage</div>
                  <div className="font-semibold">{event.coverage}</div>
                </div>
              </div>
            </div>

            {!isOrganizer && (
              selectedEventId === event.id ? (
                <div className="mt-4 p-4 rounded-lg border border-primary animate-fade-in" style={{ background: 'rgba(99,102,241,0.05)' }}>
                  <textarea 
                    className="input-field mb-2" 
                    rows="2" 
                    placeholder="Hi, we would love to sponsor..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                  <div className="flex gap-2">
                    <button className="btn btn-primary flex-1" onClick={() => handleSendRequest(event.id, event.organizerId)}>Send Request</button>
                    <button className="btn btn-ghost" onClick={() => setSelectedEventId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <button className="btn btn-primary w-full mt-4" onClick={() => setSelectedEventId(event.id)}>
                  <Send size={18} /> Connect to Sponsor
                </button>
              )
            )}
            
            {isOrganizer && (
              <div className="flex gap-2 mt-4 border-t pt-4 border-glass-border" style={{ borderTop: '1px solid var(--glass-border)' }}>
                <button className="btn btn-outline flex-1">Edit</button>
                <button className="btn btn-ghost">View Analytics</button>
              </div>
            )}
          </div>
        ))}

        {displayEvents.length === 0 && (
          <div className="col-span-2 text-center py-12 glass-panel">
            <h3 className="text-xl font-semibold mb-2">No events found</h3>
            <p className="text-muted">Get started by creating your first event.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsList;
