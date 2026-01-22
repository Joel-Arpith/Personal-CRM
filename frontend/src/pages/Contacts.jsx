import React from 'react';

const Contacts = () => {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Contacts</h1>
            </div>
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                <p>Contact list will be fetched from Postgres via n8n.</p>
                <button className="btn btn-primary" style={{ marginTop: '1rem' }}>Add Contact</button>
            </div>
        </div>
    );
};

export default Contacts;
