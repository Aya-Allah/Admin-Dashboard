import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Bell, X, ChevronDown } from 'lucide-react';

const AlertsPage = () => {
    const { theme, colorScheme } = useTheme();
    const [alerts, setAlerts] = useState([
        { id: 1, title: 'Low Attendance Alert', desc: '125 students across all courses have attendance below 75%', time: '1 hour ago', color: '#EF4444' },
        { id: 2, title: 'Camera Offline', desc: 'Camera in Lab 305 is not responding. Manual attendance required.', time: '3 hours ago', color: '#F59E0B' },
        { id: 3, title: 'System Update Available', desc: 'New facial recognition model with 98.5% accuracy is ready for deployment', time: '1 day ago', color: '#3B82F6' },
        { id: 4, title: 'Backup Completed', desc: 'Database backup successfully completed. All data secured.', time: '2 days ago', color: '#10B981' },
    ]);
    const [message, setMessage] = useState('');

    const colorValues = { Indigo: '#6366F1', Blue: '#3B82F6', Purple: '#A855F7', Green: '#10B981', Orange: '#F97316' };
    const primaryColor = colorValues[colorScheme];
    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';
    const inputBg = theme === 'dark' ? '#1E293B' : '#F1F5F9';

    const clearAll = () => setAlerts([]);
    const dismissAlert = (id) => setAlerts(alerts.filter(a => a.id !== id));
    const sendAlert = () => { if (message.trim()) { alert('Alert sent!'); setMessage(''); } };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h1 style={{ color: textMain, fontSize: '28px', fontWeight: '600' }}>System Alerts</h1>
                <button onClick={clearAll} style={{ padding: '10px 20px', background: '#EF4444', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                    Clear All Notifications
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                {alerts.length === 0 ? <p style={{ color: textMuted, textAlign: 'center', padding: '40px' }}>No alerts</p> :
                    alerts.map(a => (
                        <div key={a.id} style={{ background: `${a.color}15`, border: `1px solid ${a.color}30`, borderRadius: '12px', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ display: 'flex', gap: '14px' }}>
                                <Bell size={20} color={a.color} style={{ marginTop: '2px' }} />
                                <div>
                                    <p style={{ color: textMain, fontWeight: '600', marginBottom: '4px' }}>{a.title}</p>
                                    <p style={{ color: textMuted, fontSize: '14px', marginBottom: '4px' }}>{a.desc}</p>
                                    <p style={{ color: a.color, fontSize: '12px' }}>{a.time}</p>
                                </div>
                            </div>
                            <button onClick={() => dismissAlert(a.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: textMuted }}><X size={18} /></button>
                        </div>
                    ))}
            </div>

            <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', padding: '24px' }}>
                <h3 style={{ color: textMain, fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Broadcast Alert</h3>
                <div style={{ marginBottom: '16px' }}>
                    <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Alert Type</label>
                    <div style={{ position: 'relative' }}>
                        <select style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', appearance: 'none' }}>
                            <option>Information</option><option>Warning</option><option>Critical</option>
                        </select>
                        <ChevronDown size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>
                </div>
                <div style={{ marginBottom: '16px' }}>
                    <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Recipients</label>
                    <div style={{ position: 'relative' }}>
                        <select style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', appearance: 'none' }}>
                            <option>All Users</option><option>Students Only</option><option>Staff Only</option>
                        </select>
                        <ChevronDown size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Message</label>
                    <textarea
                        placeholder="Type your message here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', minHeight: '100px', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' }}
                    />
                </div>
                <button onClick={sendAlert} style={{ padding: '12px 24px', background: primaryColor, color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                    Send Alert
                </button>
            </div>
        </div>
    );
};
export default AlertsPage;
