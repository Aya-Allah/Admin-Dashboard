import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Shield, Check } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [error, setError] = useState('');
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [resetEmail, setResetEmail] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const [validations, setValidations] = useState({ length: false, uppercase: false, lowercase: false, number: false, special: false });

    useEffect(() => {
        setValidations({
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        });
    }, [password]);

    const getStrength = () => Object.values(validations).filter(Boolean).length;
    const getStrengthColor = () => ['#EF4444', '#EF4444', '#F97316', '#EAB308', '#22C55E', '#10B981'][getStrength()];
    const getStrengthLabel = () => ['Very Weak', 'Very Weak', 'Weak', 'Medium', 'Strong', 'Very Strong'][getStrength()];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!username) { setError('Please enter a username'); return; }
        if (getStrength() < 3) { setError('Password is too weak'); return; }
        if (login(username, password)) { navigate('/dashboard'); } else { setError('Login failed'); }
    };

    const handleResetPassword = () => {
        if (resetEmail) { alert('Reset link sent to ' + resetEmail); setShowForgotPassword(false); setResetEmail(''); }
    };

    const ValidationItem = ({ met, text }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: met ? '#10B981' : 'transparent', border: met ? 'none' : '1px solid #475569', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {met && <Check size={12} color="white" />}
            </div>
            <span style={{ color: met ? '#10B981' : '#64748B', fontSize: '13px' }}>{text}</span>
        </div>
    );

    return (
        <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0F111A 0%, #1E1B4B 50%, #312E81 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>

            {/* Forgot Password Modal */}
            {showForgotPassword && (
                <>
                    <div onClick={() => setShowForgotPassword(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} />
                    <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(22, 27, 40, 0.95)', backdropFilter: 'blur(20px)', border: '1px solid #1E293B', borderRadius: '24px', padding: '40px', width: '400px', zIndex: 100, textAlign: 'center' }}>
                        <div style={{ width: '56px', height: '56px', background: 'linear-gradient(135deg, #3B82F6, #6366F1)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                            <Shield size={28} color="white" />
                        </div>
                        <h2 style={{ color: 'white', fontSize: '22px', fontWeight: '700', marginBottom: '4px' }}>
                            <span style={{ color: 'white' }}>Face</span><span style={{ color: '#60A5FA' }}>Mark</span>
                        </h2>
                        <p style={{ color: '#64748B', fontSize: '13px', marginBottom: '24px' }}>Face Recognition Technology</p>
                        <h3 style={{ color: 'white', fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Reset Password</h3>
                        <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '24px' }}>Enter your email to receive reset instructions</p>
                        <div style={{ textAlign: 'left', marginBottom: '20px' }}>
                            <label style={{ color: 'white', fontSize: '14px', display: 'block', marginBottom: '8px' }}>Email</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={resetEmail}
                                onChange={(e) => setResetEmail(e.target.value)}
                                style={{ width: '100%', padding: '14px 16px', background: '#1E293B', border: '1px solid #334155', borderRadius: '12px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }}
                            />
                        </div>
                        <button onClick={handleResetPassword} style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #3B82F6, #6366F1)', border: 'none', borderRadius: '12px', color: 'white', fontSize: '16px', fontWeight: '600', cursor: 'pointer', marginBottom: '16px' }}>
                            Send Reset Link
                        </button>
                        <button onClick={() => setShowForgotPassword(false)} style={{ background: 'none', border: 'none', color: '#60A5FA', fontSize: '14px', cursor: 'pointer' }}>
                            Back to Login
                        </button>
                    </div>
                </>
            )}

            <div style={{ background: 'rgba(22, 27, 40, 0.8)', backdropFilter: 'blur(20px)', border: '1px solid #1E293B', borderRadius: '24px', padding: '48px', width: '100%', maxWidth: '440px' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{ width: '64px', height: '64px', background: 'linear-gradient(135deg, #3B82F6, #6366F1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                        <Shield size={32} color="white" />
                    </div>
                    <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}><span style={{ color: 'white' }}>Face</span><span style={{ color: '#60A5FA' }}>Mark</span></h1>
                    <p style={{ color: '#64748B', fontSize: '14px' }}>Face Recognition Technology</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ color: '#94A3B8', fontSize: '14px', display: 'block', marginBottom: '8px' }}>Username</label>
                        <div style={{ position: 'relative' }}>
                            <User size={18} color="#64748B" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                            <input type="text" placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: '14px 14px 14px 44px', background: '#0F111A', border: '1px solid #1E293B', borderRadius: '12px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }} />
                        </div>
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ color: '#94A3B8', fontSize: '14px', display: 'block', marginBottom: '8px' }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} color="#64748B" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                            <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '14px 14px 14px 44px', background: '#0F111A', border: '1px solid #1E293B', borderRadius: '12px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }} />
                        </div>
                    </div>

                    {password && (
                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                                {[1, 2, 3, 4, 5].map((i) => <div key={i} style={{ flex: 1, height: '4px', borderRadius: '2px', background: i <= getStrength() ? getStrengthColor() : '#334155' }} />)}
                            </div>
                            <p style={{ color: getStrengthColor(), fontSize: '13px', marginBottom: '12px' }}>Password Strength: {getStrengthLabel()}</p>
                            <div style={{ background: '#0F111A', borderRadius: '12px', padding: '14px' }}>
                                <ValidationItem met={validations.length} text="At least 8 characters" />
                                <ValidationItem met={validations.uppercase} text="One uppercase letter (A-Z)" />
                                <ValidationItem met={validations.lowercase} text="One lowercase letter (a-z)" />
                                <ValidationItem met={validations.number} text="One number (0-9)" />
                                <ValidationItem met={validations.special} text="One special character (!@#$%)" />
                            </div>
                        </div>
                    )}

                    <div style={{ marginBottom: '24px' }}>
                        <label style={{ color: '#94A3B8', fontSize: '14px', display: 'block', marginBottom: '12px' }}>Select Your Role</label>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            {['student', 'staff', 'admin'].map((r) => (
                                <button key={r} type="button" onClick={() => setRole(r)} style={{ flex: 1, padding: '10px 16px', background: role === r ? 'rgba(59, 130, 246, 0.2)' : '#1E293B', border: role === r ? '2px solid #3B82F6' : '1px solid #334155', borderRadius: '10px', color: role === r ? '#60A5FA' : '#94A3B8', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: role === r ? '2px solid #3B82F6' : '2px solid #64748B', background: role === r ? '#3B82F6' : 'transparent' }} />
                                    {r.charAt(0).toUpperCase() + r.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {error && <p style={{ color: '#EF4444', fontSize: '14px', marginBottom: '16px', textAlign: 'center' }}>{error}</p>}

                    <div style={{ textAlign: 'right', marginBottom: '20px' }}>
                        <button type="button" onClick={() => setShowForgotPassword(true)} style={{ color: '#60A5FA', background: 'none', border: 'none', fontSize: '14px', cursor: 'pointer' }}>Forgot Password?</button>
                    </div>

                    <button type="submit" style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #3B82F6, #6366F1)', border: 'none', borderRadius: '12px', color: 'white', fontSize: '16px', fontWeight: '600', cursor: 'pointer' }}>Sign In</button>
                </form>
            </div>
        </div>
    );
};
export default Login;
