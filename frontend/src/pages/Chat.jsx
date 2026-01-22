import React from 'react';
import { Send } from 'lucide-react';

const Chat = () => {
    return (
        <div className="animate-fade-in" style={{ height: 'calc(100vh - 4rem)', display: 'flex', flexDirection: 'column' }}>
            <div className="page-header">
                <h1 className="page-title">AI Assistant</h1>
            </div>

            <div className="glass-panel" style={{ flex: 1, marginBottom: '1rem', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                <p>Chat history with Ollama...</p>
            </div>

            <div className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '1rem' }}>
                <input
                    type="text"
                    placeholder="Ask about your contacts or draft an email..."
                    style={{
                        flex: 1,
                        background: 'rgba(0,0,0,0.2)',
                        border: '1px solid var(--glass-border)',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        color: 'white',
                        outline: 'none'
                    }}
                />
                <button className="btn btn-primary">
                    <Send size={18} />
                    Send
                </button>
            </div>
        </div>
    );
};

export default Chat;
