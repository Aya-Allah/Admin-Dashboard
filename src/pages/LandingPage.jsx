import React from 'react';
import { ArrowRight, Shield, Zap, BarChart3, Users, CheckCircle2, Lock, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const LandingPage = ({ onOpenSettings }) => {
    const navigate = useNavigate();
    const { theme, colorScheme } = useTheme();

    const colorValues = { Indigo: '#6366F1', Blue: '#3B82F6', Purple: '#A855F7', Green: '#10B981', Orange: '#F97316' };
    const primaryColor = colorValues[colorScheme];
    const bgMain = theme === 'dark' ? '#0F111A' : '#F8FAFC';
    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';
    const textSecondary = theme === 'dark' ? '#94A3B8' : '#475569';

    return (
        <div style={{ minHeight: '100vh', background: bgMain, position: 'relative', overflowX: 'hidden', transition: 'background 0.3s' }}>
            <Navbar onOpenSettings={onOpenSettings} />
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '140px 80px 80px', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '520px', paddingTop: '40px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '20px', marginBottom: '32px' }}>
                        <span style={{ fontSize: '14px' }}>✨</span>
                        <span style={{ fontSize: '14px', color: '#A5B4FC', fontWeight: '500' }}>AI-Powered Recognition Technology</span>
                    </div>
                    <h1 style={{ fontSize: '56px', fontWeight: '600', lineHeight: '1.15', marginBottom: '24px' }}>
                        <span style={{ color: textMain }}>Transform Your</span><br />
                        <span style={{ color: '#60A5FA' }}>Attendance</span><br />
                        <span style={{ color: '#60A5FA' }}>System</span>
                    </h1>
                    <p style={{ fontSize: '16px', color: textSecondary, lineHeight: '1.7', marginBottom: '40px' }}>
                        Experience the future of attendance management with FaceMark's cutting-edge facial recognition technology. Achieve <span style={{ color: primaryColor, fontWeight: '600' }}>99.8% accuracy</span> and save up to <span style={{ color: primaryColor, fontWeight: '600' }}>90% time</span> on administrative tasks.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
                        <button onClick={() => navigate('/login')} style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}dd)`, color: 'white', border: 'none', padding: '14px 28px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            Get Started Free <ArrowRight size={18} />
                        </button>
                        <button onClick={() => navigate('/design-guidelines')} style={{ background: 'transparent', color: textMain, border: `1px solid ${borderColor}`, padding: '14px 28px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
                            View Documentation
                        </button>
                    </div>
                    <div style={{ display: 'flex', gap: '32px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 color="#10B981" size={18} /><span style={{ color: textSecondary, fontSize: '14px' }}>ISO 27001 Certified</span></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Lock color={primaryColor} size={18} /><span style={{ color: textSecondary, fontSize: '14px' }}>GDPR Compliant</span></div>
                    </div>
                </div>
                <div style={{ position: 'relative', marginTop: '20px' }}>
                    <div style={{ position: 'absolute', top: '-15px', left: '20px', background: `linear-gradient(90deg, ${primaryColor}, ${primaryColor}dd)`, padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', color: 'white', zIndex: 2 }}>
                        <span>✨</span> Real-time Processing
                    </div>
                    <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '20px', padding: '20px', width: '420px', transition: 'background 0.3s, border 0.3s' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                            <div style={{ background: theme === 'dark' ? '#1E293B' : '#F1F5F9', borderRadius: '16px', padding: '20px' }}>
                                <div style={{ width: '40px', height: '40px', background: '#EAB308', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}><Zap size={22} color="#0F111A" fill="#0F111A" /></div>
                                <h3 style={{ fontSize: '32px', fontWeight: '700', color: textMain, marginBottom: '4px' }}>99.8%</h3>
                                <p style={{ fontSize: '13px', color: textMuted }}>Accuracy Rate</p>
                            </div>
                            <div style={{ background: '#064E3B', borderRadius: '16px', padding: '20px' }}>
                                <div style={{ width: '40px', height: '40px', background: '#10B981', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}><Clock size={22} color="white" /></div>
                                <h3 style={{ fontSize: '32px', fontWeight: '700', color: 'white', marginBottom: '4px' }}>&lt;2s</h3>
                                <p style={{ fontSize: '13px', color: '#6EE7B7' }}>Recognition Time</p>
                            </div>
                        </div>
                        <div style={{ background: `linear-gradient(135deg, ${primaryColor}30, ${primaryColor}50)`, borderRadius: '16px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <div>
                                <div style={{ width: '40px', height: '40px', background: `${primaryColor}30`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}><Users size={22} color={primaryColor} /></div>
                                <h3 style={{ fontSize: '32px', fontWeight: '700', color: textMain, marginBottom: '4px' }}>10,000+</h3>
                                <p style={{ fontSize: '13px', color: primaryColor }}>Active Users Worldwide</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }}></div>
                                <span style={{ fontSize: '12px', color: '#10B981' }}>Live</span>
                            </div>
                        </div>
                    </div>
                    <div style={{ position: 'absolute', bottom: '-10px', right: '-10px', background: '#10B981', padding: '8px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', color: 'white' }}>
                        <Lock size={14} /> Secure & Private
                    </div>
                </div>
            </div>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 80px' }}>
                <div style={{ textAlign: 'center', marginBottom: '56px' }}>
                    <h2 style={{ fontSize: '36px', fontWeight: '600', color: textMain, marginBottom: '12px' }}>Why Choose FaceMark?</h2>
                    <p style={{ color: textMuted, fontSize: '16px' }}>Experience the future of attendance management</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                    <FeatureCard icon={<Shield size={24} color="#60A5FA" />} iconBg="rgba(96, 165, 250, 0.15)" iconBorder="1px solid rgba(96, 165, 250, 0.3)" title="Maximum Security" desc="Advanced encryption and biometric authentication ensure data protection and privacy compliance." bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                    <FeatureCard icon={<Zap size={24} color="#EAB308" />} iconBg="rgba(234, 179, 8, 0.15)" iconBorder="1px solid rgba(234, 179, 8, 0.3)" title="Lightning Fast" desc="Real-time face recognition processes hundreds of students in seconds with minimal hardware requirements." bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                    <FeatureCard icon={<BarChart3 size={24} color="#818CF8" />} iconBg="rgba(129, 140, 248, 0.15)" iconBorder="1px solid rgba(129, 140, 248, 0.3)" title="Insightful Analytics" desc="Comprehensive reporting and visualization tools provide actionable insights into attendance patterns." bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                    <FeatureCard icon={<Users size={24} color="#2DD4BF" />} iconBg="rgba(45, 212, 191, 0.15)" iconBorder="1px solid rgba(45, 212, 191, 0.3)" title="Multi-Role Access" desc="Customized dashboards for students, staff, and administrators with role-based permissions." bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                    <FeatureCard icon={<CheckCircle2 size={24} color="#94A3B8" />} iconBg="rgba(148, 163, 184, 0.15)" iconBorder="1px solid rgba(148, 163, 184, 0.3)" title="Error Reduction" desc="Eliminate human errors in attendance recording with 99.8% accuracy rate and automated verification." bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                    <FeatureCard icon={<Clock size={24} color="#F97316" />} iconBg="rgba(249, 115, 22, 0.15)" iconBorder="1px solid rgba(249, 115, 22, 0.3)" title="Time Efficiency" desc="Save valuable class time with instant attendance marking, reducing administrative overhead by 90%." bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                </div>
            </div>
            <div style={{ padding: '0 80px 100px' }}>
                <div style={{ background: `linear-gradient(135deg, ${primaryColor}20 0%, ${primaryColor}40 50%, ${primaryColor}60 100%)`, borderRadius: '24px', padding: '80px', textAlign: 'center', maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '36px', fontWeight: '600', color: textMain, marginBottom: '16px' }}>Ready to Get Started?</h2>
                    <p style={{ color: textSecondary, fontSize: '16px', marginBottom: '32px' }}>Join thousands of institutions already using FaceMark</p>
                    <button onClick={() => navigate('/login')} style={{ background: primaryColor, color: 'white', border: 'none', padding: '14px 32px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        Access Your Dashboard <ArrowRight size={18} />
                    </button>
                </div>
            </div>
            <div style={{ borderTop: `1px solid ${borderColor}`, padding: '24px 80px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: textMuted, fontSize: '14px' }}>© 2025 FaceMark. All rights reserved.</span>
                <div style={{ display: 'flex', gap: '32px' }}>
                    <button onClick={() => navigate('/design-guidelines')} style={{ color: textSecondary, background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px' }}>Guidelines</button>
                    <button onClick={() => navigate('/login')} style={{ color: textSecondary, background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px' }}>Sign In</button>
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, iconBg, iconBorder, title, desc, bgCard, borderColor, textMain, textMuted }) => (
    <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', padding: '28px', transition: 'background 0.3s, border 0.3s' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: iconBg, border: iconBorder, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>{icon}</div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: textMain, marginBottom: '10px' }}>{title}</h3>
        <p style={{ fontSize: '14px', color: textMuted, lineHeight: '1.6' }}>{desc}</p>
    </div>
);

export default LandingPage;
