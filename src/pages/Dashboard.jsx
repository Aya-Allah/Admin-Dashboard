import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Users, GraduationCap, BookOpen, Activity, Plus, UserPlus, FileText, Bell } from 'lucide-react';

const Dashboard = () => {
    const { theme, colorScheme } = useTheme();
    const navigate = useNavigate();

    const colorValues = { Indigo: '#6366F1', Blue: '#3B82F6', Purple: '#A855F7', Green: '#10B981', Orange: '#F97316' };
    const primaryColor = colorValues[colorScheme];
    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';

    const stats = [
        { label: 'Total Students', value: '2,450', subtitle: 'Active accounts', color: '#3B82F6', icon: Users },
        { label: 'Total Staff', value: '124', subtitle: 'Teaching faculty', color: '#8B5CF6', icon: GraduationCap },
        { label: 'Active Courses', value: '48', subtitle: 'This semester', color: '#10B981', icon: BookOpen },
        { label: 'System Accuracy', value: '80%', subtitle: 'Recognition rate', color: '#F59E0B', icon: Activity },
    ];

    const systemStatus = [
        { name: 'Face Recognition Service', status: 'Online', color: '#10B981' },
        { name: 'Database Connection', status: 'Active', color: '#10B981' },
        { name: 'Camera Network', status: '42/45 Active', color: '#3B82F6' },
        { name: 'API Services', status: 'Running', color: '#10B981' },
    ];

    const recentActivity = [
        { text: 'New course added: Advanced ML', time: '15 minutes ago', color: '#3B82F6' },
        { text: '250 students marked present', time: '1 hour ago', color: '#10B981' },
        { text: 'System maintenance scheduled', time: '2 hours ago', color: '#F59E0B' },
        { text: 'New staff account created', time: '3 hours ago', color: '#8B5CF6' },
    ];

    const quickActions = [
        { icon: Plus, label: 'Add Course', subtitle: 'Create new course', color: '#64748B', path: '/dashboard/courses' },
        { icon: UserPlus, label: 'Add User', subtitle: 'Create account', color: '#F59E0B', path: '/dashboard/accounts' },
        { icon: FileText, label: 'Generate Report', subtitle: 'System analytics', color: '#10B981', path: '/dashboard/reports' },
        { icon: Bell, label: 'Send Alert', subtitle: 'Broadcast message', color: '#EF4444', path: '/dashboard/alerts' },
    ];

    return (
        <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '24px' }}>
                {stats.map((stat, i) => (
                    <div key={i} style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', padding: '20px' }}>
                        <p style={{ color: textMuted, fontSize: '13px', marginBottom: '8px' }}>{stat.label}</p>
                        <h3 style={{ color: textMain, fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>{stat.value}</h3>
                        <p style={{ color: stat.color, fontSize: '13px' }}>{stat.subtitle}</p>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', padding: '24px' }}>
                    <h3 style={{ color: textMain, fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>System Status</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {systemStatus.map((item, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: theme === 'dark' ? '#1E293B' : '#F1F5F9', borderRadius: '10px' }}>
                                <span style={{ color: textMain, fontSize: '14px' }}>{item.name}</span>
                                <span style={{ padding: '4px 12px', background: `${item.color}20`, color: item.color, borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{item.status}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', padding: '24px' }}>
                    <h3 style={{ color: textMain, fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Recent Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {recentActivity.map((item, i) => (
                            <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color, marginTop: '6px' }} />
                                <div>
                                    <p style={{ color: textMain, fontSize: '14px', marginBottom: '2px' }}>{item.text}</p>
                                    <p style={{ color: textMuted, fontSize: '12px' }}>{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', padding: '24px' }}>
                <h3 style={{ color: textMain, fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Quick Actions</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                    {quickActions.map((action, i) => (
                        <div
                            key={i}
                            onClick={() => navigate(action.path)}
                            style={{ background: theme === 'dark' ? '#1E293B' : '#F1F5F9', borderRadius: '12px', padding: '20px', cursor: 'pointer', transition: 'all 0.2s' }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <action.icon size={24} color={action.color} style={{ marginBottom: '12px' }} />
                            <p style={{ color: textMain, fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{action.label}</p>
                            <p style={{ color: textMuted, fontSize: '12px' }}>{action.subtitle}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
export default Dashboard;
