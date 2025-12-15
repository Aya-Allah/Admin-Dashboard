import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Users, Plus, Trash2, ChevronDown } from 'lucide-react';

const ManageAccountsPage = () => {
    const { theme, colorScheme } = useTheme();
    const [showModal, setShowModal] = useState(false);
    const [editingAccount, setEditingAccount] = useState(null);
    const [accounts, setAccounts] = useState([
        { id: '2021001', name: 'Ahmed Hassan', email: 'ahmed@university.edu', role: 'Student', status: 'Active' },
        { id: 'STAFF001', name: 'Dr. Sara Mohamed', email: 'sara@university.edu', role: 'Staff', status: 'Active' },
        { id: '2021003', name: 'Omar Ali', email: 'omar@university.edu', role: 'Student', status: 'Active' },
        { id: 'ADMIN001', name: 'Admin User', email: 'admin@university.edu', role: 'Admin', status: 'Active' },
    ]);

    const [formData, setFormData] = useState({ id: '', name: '', email: '', role: 'Student', status: 'Active' });

    const colorValues = { Indigo: '#6366F1', Blue: '#3B82F6', Purple: '#A855F7', Green: '#10B981', Orange: '#F97316' };
    const primaryColor = colorValues[colorScheme];
    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';
    const inputBg = theme === 'dark' ? '#1E293B' : '#F1F5F9';

    const getRoleColor = (role) => ({ Student: '#3B82F6', Staff: '#8B5CF6', Admin: '#10B981' }[role] || '#64748B');

    const openAddModal = () => { setEditingAccount(null); setFormData({ id: '', name: '', email: '', role: 'Student', status: 'Active' }); setShowModal(true); };
    const openEditModal = (acc) => { setEditingAccount(acc); setFormData({ id: acc.id, name: acc.name, email: acc.email, role: acc.role, status: acc.status }); setShowModal(true); };

    const handleSave = () => {
        if (formData.name && formData.email) {
            if (editingAccount) {
                setAccounts(accounts.map(a => a.id === editingAccount.id ? { ...formData } : a));
            } else {
                setAccounts([...accounts, { ...formData, id: formData.id || `NEW${Date.now()}` }]);
            }
            setShowModal(false);
        }
    };

    const handleDelete = (id) => setAccounts(accounts.filter(a => a.id !== id));

    const stats = [
        { value: '2,450', label: 'Student Accounts', color: '#3B82F6' },
        { value: '124', label: 'Staff Accounts', color: '#10B981' },
        { value: '8', label: 'Admin Accounts', color: '#8B5CF6' },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h1 style={{ color: textMain, fontSize: '28px', fontWeight: '600' }}>Manage Accounts</h1>
                <button onClick={openAddModal} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', background: primaryColor, color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                    <Plus size={18} /> Add Account
                </button>
            </div>

            {showModal && (
                <>
                    <div onClick={() => setShowModal(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} />
                    <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '20px', padding: '32px', width: '500px', zIndex: 100 }}>
                        <h2 style={{ color: textMain, fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>{editingAccount ? 'Edit Account' : 'Add Account'}</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Name</label>
                                <input placeholder="Full name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Email</label>
                                <input placeholder="email@university.edu" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Role</label>
                                <div style={{ position: 'relative' }}>
                                    <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', appearance: 'none' }}>
                                        <option>Student</option><option>Staff</option><option>Admin</option>
                                    </select>
                                    <ChevronDown size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>
                            <div>
                                <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Status</label>
                                <div style={{ position: 'relative' }}>
                                    <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', appearance: 'none' }}>
                                        <option>Active</option><option>Inactive</option>
                                    </select>
                                    <ChevronDown size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                            <button onClick={handleSave} style={{ padding: '12px 24px', background: primaryColor, color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>{editingAccount ? 'Save Changes' : 'Add Account'}</button>
                            <button onClick={() => setShowModal(false)} style={{ padding: '12px 24px', background: '#334155', color: textMain, border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
                        </div>
                    </div>
                </>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '24px' }}>
                {stats.map((s, i) => (
                    <div key={i} style={{ background: bgCard, border: `1px solid ${s.color}40`, borderRadius: '16px', padding: '20px' }}>
                        <Users size={24} color={s.color} style={{ marginBottom: '12px' }} />
                        <h3 style={{ color: textMain, fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>{s.value}</h3>
                        <p style={{ color: s.color, fontSize: '14px' }}>{s.label}</p>
                    </div>
                ))}
            </div>

            <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: `1px solid ${borderColor}` }}>
                            {['ID', 'Name', 'Email', 'Role', 'Status', 'Actions'].map(h => <th key={h} style={{ padding: '16px 20px', textAlign: 'left', color: textMuted, fontSize: '13px', fontWeight: '600' }}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {accounts.map((a, i) => (
                            <tr key={i} style={{ borderBottom: `1px solid ${borderColor}` }}>
                                <td style={{ padding: '16px 20px', color: textMuted, fontSize: '14px' }}>{a.id}</td>
                                <td style={{ padding: '16px 20px', color: textMain, fontSize: '14px', fontWeight: '600' }}>{a.name}</td>
                                <td style={{ padding: '16px 20px', color: textMuted, fontSize: '14px' }}>{a.email}</td>
                                <td style={{ padding: '16px 20px' }}><span style={{ padding: '4px 12px', background: `${getRoleColor(a.role)}20`, color: getRoleColor(a.role), borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{a.role}</span></td>
                                <td style={{ padding: '16px 20px' }}><span style={{ padding: '4px 12px', background: '#10B98120', color: '#10B981', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{a.status}</span></td>
                                <td style={{ padding: '16px 20px' }}>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button onClick={() => openEditModal(a)} style={{ padding: '6px 12px', background: `${primaryColor}20`, color: primaryColor, border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}>Edit</button>
                                        <button onClick={() => handleDelete(a.id)} style={{ padding: '6px 10px', background: '#EF444420', color: '#EF4444', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Trash2 size={14} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default ManageAccountsPage;
