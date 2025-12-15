import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LayoutDashboard, GraduationCap, Users, FileText, Search, Bell, UserCog, LogOut, Shield } from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const { theme, colorScheme } = useTheme();
    const navigate = useNavigate();

    const colorValues = { Indigo: '#6366F1', Blue: '#3B82F6', Purple: '#A855F7', Green: '#10B981', Orange: '#F97316' };
    const primaryColor = colorValues[colorScheme];
    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';

    const handleLogout = () => { logout(); navigate('/login'); };

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: GraduationCap, label: 'Courses', path: '/dashboard/courses' },
        { icon: Users, label: 'Manual Attendance', path: '/dashboard/attendance' },
        { icon: FileText, label: 'Reports', path: '/dashboard/reports' },
        { icon: Search, label: 'Search', path: '/dashboard/search' },
        { icon: Bell, label: 'Alerts', path: '/dashboard/alerts' },
        { icon: UserCog, label: 'Manage Accounts', path: '/dashboard/accounts' },
    ];

    return (
        <div style={{ width: '220px', height: '100vh', background: bgCard, borderRight: `1px solid ${borderColor}`, display: 'flex', flexDirection: 'column', position: 'fixed', left: 0, top: 0, transition: 'background 0.3s, border 0.3s' }}>
            <div style={{ padding: '24px 20px', borderBottom: `1px solid ${borderColor}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', background: primaryColor, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Shield size={18} color="white" />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '16px', fontWeight: '700', color: primaryColor, margin: 0 }}>FaceMark</h2>
                        <p style={{ fontSize: '11px', color: textMuted, margin: 0 }}>Intelligent Attendance</p>
                    </div>
                </div>
            </div>
            <div style={{ padding: '20px', borderBottom: `1px solid ${borderColor}` }}>
                <p style={{ color: textMuted, fontSize: '12px', marginBottom: '4px' }}>Welcome,</p>
                <p style={{ color: textMain, fontSize: '16px', fontWeight: '600', marginBottom: '2px' }}>{user?.username || 'Guest'}</p>
                <p style={{ color: primaryColor, fontSize: '12px' }}>Admin Portal</p>
            </div>
            <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
                {menuItems.map((item) => (
                    <NavLink key={item.path} to={item.path} end={item.path === '/dashboard'}
                        style={({ isActive }) => ({ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderRadius: '10px', marginBottom: '4px', textDecoration: 'none', background: isActive ? primaryColor : 'transparent', color: isActive ? 'white' : textMuted, fontSize: '14px', fontWeight: isActive ? '600' : '500', transition: 'all 0.2s' })}>
                        <item.icon size={18} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div style={{ padding: '16px 12px', borderTop: `1px solid ${borderColor}` }}>
                <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', width: '100%', background: 'none', border: 'none', borderRadius: '10px', color: textMuted, fontSize: '14px', cursor: 'pointer', textAlign: 'left' }}>
                    <LogOut size={18} />
                    Sign Out
                </button>
            </div>
        </div>
    );
};
export default Sidebar;
