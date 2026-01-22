import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, MessageSquare, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Users, label: 'Contacts', path: '/contacts' },
        { icon: MessageSquare, label: 'Chat w/ AI', path: '/chat' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <div className="sidebar glass-panel">
            <div style={{ marginBottom: '3rem', padding: '0 0.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.025em' }}>
                    Personal<span style={{ color: 'var(--accent-color)' }}>CRM</span>
                </h2>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `btn ${isActive ? 'btn-primary' : 'btn-ghost'}`
                        }
                        style={{ justifyContent: 'flex-start', width: '100%' }}
                    >
                        <item.icon size={18} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'flex-start' }}>
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
