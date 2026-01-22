import React from 'react';
import { Users, UserPlus, Activity, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon }) => (
    <div className="glass-panel stat-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>{title}</p>
                <h3 className="stat-value">{value}</h3>
            </div>
            <div style={{ padding: '0.5rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '0.5rem', color: 'var(--accent-color)' }}>
                <Icon size={24} />
            </div>
        </div>
        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
            <span style={{ color: '#4ade80', display: 'flex', alignItems: 'center' }}>
                <TrendingUp size={14} style={{ marginRight: '0.25rem' }} />
                {change}
            </span>
            <span style={{ color: 'var(--text-secondary)' }}>vs last month</span>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Dashboard</h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                    Welcome back, Joel. Here's what's happening with your network.
                </p>
            </div>

            <div className="stats-grid">
                <StatCard title="Total Contacts" value="1,248" change="+12%" icon={Users} />
                <StatCard title="New Connections" value="45" change="+5%" icon={UserPlus} />
                <StatCard title="Interactions" value="89" change="+24%" icon={Activity} />
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '1rem', minHeight: '300px' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Recent Activity</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Activity feed loaded via n8n webhook would go here...</p>
            </div>
        </div>
    );
};

export default Dashboard;
