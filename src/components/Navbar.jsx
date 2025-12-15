import React from 'react';
import { Settings, ArrowRight, ScanFace, Shield, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ onOpenSettings }) => {
    const navigate = useNavigate();
    const { theme, colorScheme, logoStyle } = useTheme();

    const colorValues = {
        Indigo: '#6366F1',
        Blue: '#3B82F6',
        Purple: '#A855F7',
        Green: '#10B981',
        Orange: '#F97316'
    };
    const primaryColor = colorValues[colorScheme];

    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';
    const bgHover = theme === 'dark' ? '#1E293B' : '#F1F5F9';
    const borderColor = theme === 'dark' ? '#334155' : '#E2E8F0';

    const renderLogo = () => {
        switch (logoStyle) {
            case 'shield':
                return (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ background: primaryColor, padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Shield size={20} color="white" />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '18px', fontWeight: '700', color: primaryColor, lineHeight: 1.2, margin: 0 }}>FaceMark</h2>
                            <p style={{ fontSize: '11px', color: textMuted, margin: 0 }}>Intelligent Attendance</p>
                        </div>
                    </div>
                );
            case 'box':
                return (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ border: `1px solid ${textMuted}`, padding: '6px 10px', borderRadius: '8px', color: textMuted, fontWeight: '700', fontSize: '16px' }}>F</div>
                        <div>
                            <h2 style={{ fontSize: '16px', fontWeight: '700', color: textMain, lineHeight: 1.2, margin: 0, letterSpacing: '1px' }}>FACEMARK</h2>
                            <p style={{ fontSize: '10px', color: textMuted, margin: 0, letterSpacing: '0.5px' }}>SMART ATTENDANCE</p>
                        </div>
                    </div>
                );
            case 'eye':
                return (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}dd)`, padding: '10px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Eye size={18} color="white" />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '16px', fontWeight: '800', color: textMain, lineHeight: 1.2, margin: 0, letterSpacing: '1px' }}>FACEMARK</h2>
                            <p style={{ fontSize: '11px', color: textMuted, margin: 0 }}>Biometric System</p>
                        </div>
                    </div>
                );
            case 'scan':
            default:
                return (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}dd)`,
                            padding: '10px',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <ScanFace size={22} color="white" />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '18px', fontWeight: '700', color: textMain, lineHeight: 1.2, margin: 0 }}>FaceMark</h2>
                            <p style={{ fontSize: '11px', color: textMuted, margin: 0 }}>AI Recognition</p>
                        </div>
                    </div>
                );
        }
    };

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 80px',
            position: 'absolute',
            width: '100%',
            top: 0,
            left: 0,
            zIndex: 10,
            boxSizing: 'border-box'
        }}>
            <div style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
                {renderLogo()}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <button
                    onClick={() => navigate('/design-guidelines')}
                    style={{
                        color: textMain,
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        background: 'none',
                        border: 'none'
                    }}
                >
                    Design Guidelines
                </button>

                <button
                    onClick={onOpenSettings}
                    style={{
                        padding: '10px',
                        backgroundColor: bgHover,
                        borderRadius: '10px',
                        color: textMuted,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${borderColor}`,
                        cursor: 'pointer'
                    }}
                >
                    <Settings size={18} />
                </button>

                <button
                    onClick={() => navigate('/login')}
                    style={{
                        background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}dd)`,
                        color: 'white',
                        border: 'none',
                        padding: '10px 20px',
                        borderRadius: '10px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}
                >
                    Sign In <ArrowRight size={16} />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
