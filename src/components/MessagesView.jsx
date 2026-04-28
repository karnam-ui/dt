import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Send, User } from 'lucide-react';

const MessagesView = () => {
  const { user, requests, users, events } = useAppContext();
  const [selectedChat, setSelectedChat] = useState(null);
  const [reply, setReply] = useState('');

  // Filter requests that involve the current user
  const userRequests = requests.filter(r => r.fromId === user.id || r.toId === user.id);

  const getOtherParty = (req) => {
    const otherId = req.fromId === user.id ? req.toId : req.fromId;
    return users[otherId];
  };

  const getEventTitle = (eventId) => {
    return events.find(e => e.id === eventId)?.title || 'Unknown Event';
  };

  return (
    <div className="h-full flex flex-col animate-fade-in" style={{ height: 'calc(100vh - 80px)' }}>
      <h1 className="text-3xl font-bold mb-6">Messages</h1>

      <div className="flex gap-6 flex-1 min-h-0">
        {/* Chat List */}
        <div className="w-1/3 glass-panel overflow-y-auto">
          {userRequests.length === 0 ? (
            <div className="p-8 text-center text-muted">No messages yet.</div>
          ) : (
            userRequests.map(req => {
              const otherUser = getOtherParty(req);
              return (
                <div 
                  key={req.id} 
                  className={`p-4 border-b border-glass-border cursor-pointer transition-colors ${selectedChat?.id === req.id ? 'bg-primary/10 border-l-4 border-l-primary' : 'hover:bg-glass-bg'}`}
                  style={{ 
                    borderBottom: '1px solid var(--glass-border)',
                    background: selectedChat?.id === req.id ? 'rgba(99,102,241,0.1)' : '',
                    borderLeft: selectedChat?.id === req.id ? '4px solid var(--primary)' : '4px solid transparent'
                  }}
                  onClick={() => setSelectedChat(req)}
                >
                  <div className="font-semibold">{otherUser?.name || 'User'}</div>
                  <div className="text-xs text-primary mb-1">{getEventTitle(req.eventId)}</div>
                  <div className="text-sm text-muted truncate">{req.message}</div>
                </div>
              );
            })
          )}
        </div>

        {/* Chat Window */}
        <div className="w-2/3 glass-panel flex flex-col">
          {selectedChat ? (
            <>
              <div className="p-4 border-b border-glass-border flex justify-between items-center" style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-glass-bg flex items-center justify-center">
                    <User size={20} />
                  </div>
                  <div>
                    <div className="font-semibold">{getOtherParty(selectedChat)?.name}</div>
                    <div className="text-xs text-muted">{getEventTitle(selectedChat.eventId)} - Status: {selectedChat.status}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 p-6 overflow-y-auto">
                {/* Initial Message */}
                <div className={`flex flex-col mb-4 ${selectedChat.fromId === user.id ? 'items-end' : 'items-start'}`}>
                  <div className="text-xs text-muted mb-1">
                    {selectedChat.fromId === user.id ? 'You' : getOtherParty(selectedChat)?.name}
                  </div>
                  <div className={`px-4 py-2 rounded-2xl max-w-[70%] ${selectedChat.fromId === user.id ? 'bg-primary text-white rounded-br-sm' : 'bg-glass-bg text-text-primary rounded-bl-sm'}`} style={{ background: selectedChat.fromId === user.id ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}>
                    {selectedChat.message}
                  </div>
                </div>
                {/* Simulated Replies would go here */}
              </div>

              <div className="p-4 border-t border-glass-border" style={{ borderTop: '1px solid var(--glass-border)' }}>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    className="input-field mb-0" 
                    placeholder="Type your message..." 
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    style={{ marginBottom: 0 }}
                  />
                  <button className="btn btn-primary px-4" onClick={() => { setReply(''); alert('Message sent (Mock)'); }}>
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesView;
