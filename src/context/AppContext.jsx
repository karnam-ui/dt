import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // Mock Data
  const [user, setUser] = useState(null); // null if not logged in
  
  // Initial Mock Events
  const [events, setEvents] = useState([
    { 
      id: 1, 
      title: 'Tech Innovators Summit 2026', 
      organizerId: 101, 
      category: 'Technology', 
      audienceSize: '5000+', 
      coverage: 'Global Tech Media', 
      description: 'Annual summit for tech enthusiasts.', 
      tags: ['Tech', 'AI', 'Startups'], 
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000' 
    },
    { 
      id: 2, 
      title: 'Global E-sports Championship', 
      organizerId: 102, 
      category: 'Gaming', 
      audienceSize: '100k+ Online', 
      coverage: 'Twitch Frontpage', 
      description: 'The biggest e-sports tournament of the year.', 
      tags: ['Gaming', 'GenZ'], 
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000' 
    }
  ]);

  // Initial Mock Offers from Sponsors
  const [offers, setOffers] = useState([
    { id: 1, sponsorId: 201, title: 'Gold Tier Sponsorship', amount: '$10,000', requirements: 'Tech events with 1000+ attendees' },
    { id: 2, sponsorId: 202, title: 'Beverage Partner', amount: 'In-kind', requirements: 'Outdoor festivals' }
  ]);

  // Connection Requests
  const [requests, setRequests] = useState([
    { id: 1, fromId: 201, toId: 101, eventId: 1, status: 'pending', message: 'Hi, we are interested in sponsoring your tech summit.' }
  ]);

  // Messages between connections
  const [messages, setMessages] = useState([]);

  // Users lookup (for displaying names)
  const [users, setUsers] = useState({
    101: { id: 101, name: 'TechEvents Inc', role: 'organizer' },
    102: { id: 102, name: 'ESports Global', role: 'organizer' },
    201: { id: 201, name: 'CloudCorp', role: 'sponsor' },
    202: { id: 202, name: 'EnergyDrink Co', role: 'sponsor' }
  });

  const login = (email, password) => {
    // Mock login logic based on email text
    if (email.includes('sponsor')) {
      setUser({ id: 201, name: 'CloudCorp', role: 'sponsor', email });
    } else if (email.includes('organizer')) {
      setUser({ id: 101, name: 'TechEvents Inc', role: 'organizer', email });
    } else {
      // Default to sponsor
      setUser({ id: 201, name: 'Demo Sponsor', role: 'sponsor', email });
    }
  };

  const signup = (name, email, role) => {
    const newId = Date.now();
    const newUser = { id: newId, name, role, email };
    setUsers({ ...users, [newId]: newUser });
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const addEvent = (event) => {
    setEvents([{ ...event, id: Date.now(), organizerId: user.id }, ...events]);
  };

  const sendRequest = (toId, eventId, message) => {
    setRequests([...requests, { id: Date.now(), fromId: user.id, toId, eventId, status: 'pending', message }]);
  };

  return (
    <AppContext.Provider value={{
      user, login, signup, logout,
      events, addEvent,
      offers,
      requests, sendRequest,
      messages,
      users
    }}>
      {children}
    </AppContext.Provider>
  );
};
