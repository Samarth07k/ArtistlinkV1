import React, { useState, useEffect, useRef } from 'react';
import { useApp, Message, ChatThread } from '../context/AppContext';
import { Search, Send, Pin, ShieldCheck, HelpCircle, Eye, Calendar, Sparkles } from 'lucide-react';

export const MessagingSystem: React.FC = () => {
  const { 
    chatThreads, 
    sendMessage, 
    handleInviteAction, 
    currentUserId,
    activeRole
  } = useApp();

  const [activeThreadId, setActiveThreadId] = useState<string>(chatThreads[0]?.id || '');
  const [typedMessage, setTypedMessage] = useState('');
  const [chatSearch, setChatSearch] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeThread = chatThreads.find(t => t.id === activeThreadId) || chatThreads[0];

  // Auto-scroll chat to bottom when message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages, activeThread?.typing]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeThread) return;
    sendMessage(activeThread.id, typedMessage);
    setTypedMessage('');
  };

  const filteredThreads = chatThreads.filter(t => 
    t.partnerName.toLowerCase().includes(chatSearch.toLowerCase()) || 
    t.lastMessage.toLowerCase().includes(chatSearch.toLowerCase())
  );

  return (
    <div className="messaging-wrapper container animate-fade-in-up">
      <div className="chat-container">
        
        {/* Sidebar thread listing */}
        <aside className="chat-sidebar">
          <div className="chat-search-wrapper">
            <div className="search-bar-wrapper">
              <Search size={14} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="input-control search-input text-xs" 
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="chat-list">
            {filteredThreads.map((t) => (
              <div 
                key={t.id} 
                onClick={() => setActiveThreadId(t.id)}
                className={`chat-item ${t.id === activeThreadId ? 'active' : ''}`}
              >
                <div className="avatar-wrapper">
                  <img src={t.partnerAvatar} alt={t.partnerName} className="avatar" />
                  {t.online && <span className="online-dot" />}
                </div>

                <div className="chat-item-info">
                  <div className="chat-item-header">
                    <span className="chat-item-name">{t.partnerName}</span>
                    <span className="chat-item-time">{t.lastMessageTime}</span>
                  </div>
                  <p className="chat-item-preview">
                    {t.typing ? <span className="typing-text">typing...</span> : t.lastMessage}
                  </p>
                </div>
                {t.pinned && <Pin size={10} className="pin-icon" />}
                {t.unreadCount > 0 && <span className="unread-badge">{t.unreadCount}</span>}
              </div>
            ))}
            {filteredThreads.length === 0 && (
              <span className="empty-threads-hint">No chats found</span>
            )}
          </div>
        </aside>

        {/* Main Conversation Window */}
        {activeThread ? (
          <main className="chat-main">
            {/* Top Partner Details Bar */}
            <div className="chat-header">
              <div className="chat-header-user">
                <img src={activeThread.partnerAvatar} alt={activeThread.partnerName} className="avatar" />
                <div>
                  <div className="chat-header-name-row">
                    <h4>{activeThread.partnerName}</h4>
                    <span className="badge badge-verified"><ShieldCheck size={10} /> Verified Partner</span>
                  </div>
                  <span className="chat-header-status">
                    {activeThread.online ? '🟢 Online' : '⚪ Offline'}
                  </span>
                </div>
              </div>
              
              {/* Context Tag widget */}
              <div className="chat-context-tag">
                <span>💬 Gig Negotiation Room</span>
              </div>
            </div>

            {/* Scrollable messages container */}
            <div className="chat-messages">
              {activeThread.messages.map((m) => {
                const isMe = m.senderId === currentUserId;
                return (
                  <div key={m.id} className={`msg-bubble-wrapper ${isMe ? 'sent' : 'received'}`}>
                    <div className="msg-author-name">{m.senderName}</div>
                    <div className="msg-bubble">
                      <p>{m.content}</p>

                      {/* Embedded Reference Offer widgets */}
                      {m.reference && m.reference.type === 'gig' && (
                        <div className="gig-offer-widget card-premium">
                          <div className="gow-header">
                            <Sparkles size={14} color="var(--primary-color)" />
                            <span>Gig Proposal: {m.reference.title}</span>
                          </div>
                          
                          {/* Options actions buttons */}
                          {m.reference.status === 'Invited' ? (
                            <div className="gow-actions">
                              <button 
                                onClick={() => handleInviteAction(activeThread.id, m.id, 'Apply')} 
                                className="btn btn-primary btn-xs"
                              >
                                Apply / Accept
                              </button>
                              <button 
                                onClick={() => handleInviteAction(activeThread.id, m.id, 'Decline')} 
                                className="btn btn-secondary btn-xs"
                              >
                                Decline
                              </button>
                              <button 
                                onClick={() => handleInviteAction(activeThread.id, m.id, 'Save For Later')} 
                                className="btn btn-accent btn-xs"
                              >
                                Save For Later
                              </button>
                            </div>
                          ) : (
                            <div className="gow-status-pill">
                              <span>Status: <strong>{m.reference.status}</strong></span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <span className="msg-meta">{m.timestamp}</span>
                  </div>
                );
              })}

              {/* Dynamic typing loader */}
              {activeThread.typing && (
                <div className="msg-bubble-wrapper received">
                  <div className="msg-bubble typing-bubble">
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input keyboard row */}
            <form onSubmit={handleSend} className="chat-footer">
              <input 
                type="text" 
                placeholder="Type your professional reply (coordinated soundchecks, scheduling details)..." 
                className="input-control" 
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={!typedMessage.trim()}>
                <Send size={16} />
              </button>
            </form>
          </main>
        ) : (
          <div className="chat-empty-panel text-center">
            <h4>No Conversation Selected</h4>
            <p>Select a thread from the roster list on the left to review gig briefs.</p>
          </div>
        )}
      </div>

      <style>{`
        .messaging-wrapper {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        .chat-header-name-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .chat-header-status {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }

        .chat-context-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
          background-color: var(--bg-color);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-sm);
        }

        .empty-threads-hint {
          display: block;
          text-align: center;
          padding: 2rem;
          color: var(--text-muted);
          font-size: 0.8rem;
        }

        .pin-icon {
          align-self: center;
          color: var(--text-muted);
        }

        .unread-badge {
          align-self: center;
          background-color: var(--primary-color);
          color: white;
          font-size: 0.7rem;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .msg-author-name {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 0.15rem;
        }

        .msg-bubble-wrapper.sent .msg-author-name {
          margin-right: 0.25rem;
        }

        .msg-bubble-wrapper.received .msg-author-name {
          margin-left: 0.25rem;
        }

        /* Gig Offer Embedded card */
        .gig-offer-widget {
          background-color: white;
          color: var(--dark-color);
          border: 1px solid var(--border-dark);
          padding: 1rem;
          margin-top: 0.75rem;
        }

        .gow-header {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          color: var(--primary-color);
          margin-bottom: 0.5rem;
        }

        .gow-actions {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }

        .btn-xs {
          font-size: 0.7rem;
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
        }

        .gow-status-pill {
          font-size: 0.75rem;
          background-color: var(--bg-color);
          padding: 0.35rem;
          border-radius: var(--radius-sm);
          text-align: center;
          margin-top: 0.5rem;
          border: 1px solid var(--border-color);
        }

        /* Typing indicator dots styling */
        .typing-bubble {
          display: flex;
          gap: 0.25rem;
          padding: 0.5rem 0.75rem;
          align-items: center;
          background-color: var(--bg-color);
        }

        .typing-bubble .dot {
          width: 6px;
          height: 6px;
          background-color: var(--text-secondary);
          border-radius: 50%;
          animation: bounce 1.4s infinite ease-in-out both;
        }

        .typing-bubble .dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-bubble .dot:nth-child(2) { animation-delay: -0.16s; }

        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }

        .chat-empty-panel {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: var(--text-muted);
        }

        .typing-text {
          font-style: italic;
          color: var(--primary-color);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};
