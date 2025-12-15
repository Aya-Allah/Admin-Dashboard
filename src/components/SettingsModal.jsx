import React from 'react';
import { X, Moon, Sun, Check, ScanFace, Shield, Eye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const SettingsModal = ({ isOpen, onClose }) => {
    const { theme, setTheme, colorScheme, setColorScheme, logoStyle, setLogoStyle } = useTheme();
    const bgMain = theme === 'dark' ? '#0F111A' : '#F8FAFC';
    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';
    const colorValues = { Indigo: '#6366F1', Blue: '#3B82F6', Purple: '#A855F7', Green: '#10B981', Orange: '#F97316' };
    const activeColor = colorValues[colorScheme];

    return (
        <>
            <div onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', zIndex: 99, opacity: isOpen ? 1 : 0, visibility: isOpen ? 'visible' : 'hidden', transition: 'all 0.3s ease' }} />
            <div style={{ position: 'fixed', top: 0, right: 0, width: '340px', height: '100%', backgroundColor: bgMain, borderLeft: `1px solid ${borderColor}`, zIndex: 100, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '28px', transform: isOpen ? 'translateX(0)' : 'translateX(100%)', transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                        <div style={{ background: `linear-gradient(135deg, ${activeColor}, ${activeColor}dd)`, padding: '10px', borderRadius: '12px' }}><SettingsIcon /></div>
                        <div>
                            <h2 style={{ fontSize: '18px', fontWeight: '700', color: textMain, margin: 0 }}>Settings</h2>
                            <p style={{ color: textMuted, fontSize: '13px', margin: 0 }}>Customize your experience</p>
                        </div>
                    </div>
                    <button onClick={onClose} style={{ color: textMuted, background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={20} /></button>
                </div>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                        <span style={{ fontSize: '14px' }}>✨</span>
                        <span style={{ color: textMain, fontSize: '14px', fontWeight: '600' }}>Theme Mode</span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <ThemeButton active={theme === 'dark'} onClick={() => setTheme('dark')} icon={<Moon size={20} />} label="Dark" activeColor={activeColor} bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                        <ThemeButton active={theme === 'light'} onClick={() => setTheme('light')} icon={<Sun size={20} />} label="Light" activeColor={activeColor} bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                    </div>
                </div>
                <div>
                    <p style={{ color: textMain, fontSize: '14px', fontWeight: '600', marginBottom: '14px' }}>Color Scheme</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {Object.entries(colorValues).map(([name, color]) => (
                            <ColorOption key={name} color={color} label={name} active={colorScheme === name} onClick={() => setColorScheme(name)} activeColor={activeColor} bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                        ))}
                    </div>
                </div>
                <div>
                    <p style={{ color: textMain, fontSize: '14px', fontWeight: '600', marginBottom: '14px' }}>Logo Style</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <LogoOption active={logoStyle === 'shield'} onClick={() => setLogoStyle('shield')} icon={<div style={{ width: '36px', height: '36px', background: activeColor, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Shield size={18} color="white" /></div>} title="FaceMark" subtitle="Intelligent Attendance" activeColor={activeColor} bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                        <LogoOption active={logoStyle === 'box'} onClick={() => setLogoStyle('box')} icon={<div style={{ width: '36px', height: '36px', border: `1px solid ${textMuted}`, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: textMuted, fontWeight: '700', fontSize: '16px' }}>F</div>} title="FACEMARK" subtitle="SMART ATTENDANCE" uppercase activeColor={activeColor} bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                        <LogoOption active={logoStyle === 'scan'} onClick={() => setLogoStyle('scan')} icon={<div style={{ width: '36px', height: '36px', background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ScanFace size={18} color={activeColor} /></div>} title="FaceMark" subtitle="AI Recognition" bold activeColor={activeColor} bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                        <LogoOption active={logoStyle === 'eye'} onClick={() => setLogoStyle('eye')} icon={<div style={{ width: '36px', height: '36px', background: `linear-gradient(135deg, ${activeColor}, ${activeColor}dd)`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Eye size={18} color="white" /></div>} title="FACEMARK" subtitle="Biometric System" uppercase activeColor={activeColor} bgCard={bgCard} borderColor={borderColor} textMain={textMain} textMuted={textMuted} />
                    </div>
                </div>
                <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', padding: '20px' }}>
                    <p style={{ fontSize: '13px', color: textMuted, marginBottom: '16px', lineHeight: '1.5' }}><span style={{ color: '#F97316', fontWeight: '600' }}>Tip:</span> Your settings are saved automatically and will persist across sessions.</p>
                    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} style={{ width: '100%', background: `linear-gradient(135deg, ${activeColor}, ${activeColor}dd)`, color: 'white', border: 'none', padding: '14px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Quick Toggle Theme</button>
                </div>
            </div>
        </>
    );
};

const SettingsIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" /></svg>);

const ThemeButton = ({ active, onClick, icon, label, activeColor, bgCard, borderColor, textMain, textMuted }) => (
    <div onClick={onClick} style={{ flex: 1, padding: '16px', background: active ? `${activeColor}15` : bgCard, border: active ? `2px solid ${activeColor}` : `1px solid ${borderColor}`, borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s' }}>
        <div style={{ color: active ? activeColor : textMuted }}>{icon}</div>
        <span style={{ color: active ? textMain : textMuted, fontSize: '13px', fontWeight: '500' }}>{label}</span>
    </div>
);

const ColorOption = ({ color, label, active, onClick, activeColor, bgCard, borderColor, textMain, textMuted }) => (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px', background: active ? `${activeColor}15` : bgCard, border: active ? `2px solid ${activeColor}` : `1px solid ${borderColor}`, borderRadius: '14px', cursor: 'pointer', transition: 'all 0.2s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: color }} />
            <div>
                <p style={{ color: textMain, fontWeight: '600', fontSize: '14px', margin: 0 }}>{label}</p>
                <p style={{ color: textMuted, fontSize: '12px', margin: 0 }}>{active ? 'Active' : 'Click to apply'}</p>
            </div>
        </div>
        {active && (<div style={{ width: '22px', height: '22px', background: activeColor, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={12} color="white" /></div>)}
    </div>
);

const LogoOption = ({ active, onClick, icon, title, subtitle, uppercase, bold, activeColor, bgCard, borderColor, textMain, textMuted }) => (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px', background: active ? `${activeColor}15` : bgCard, border: active ? `2px solid ${activeColor}` : `1px solid ${borderColor}`, borderRadius: '14px', cursor: 'pointer', transition: 'all 0.2s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {icon}
            <div>
                <p style={{ color: active ? activeColor : textMain, fontWeight: bold ? '700' : '600', fontSize: uppercase ? '13px' : '15px', textTransform: uppercase ? 'uppercase' : 'none', letterSpacing: uppercase ? '1px' : 'normal', margin: 0 }}>{title}</p>
                <p style={{ color: textMuted, fontSize: '11px', textTransform: uppercase ? 'uppercase' : 'none', letterSpacing: uppercase ? '0.5px' : 'normal', margin: 0 }}>{subtitle}</p>
            </div>
        </div>
        {active && (<div style={{ width: '22px', height: '22px', background: activeColor, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={12} color="white" /></div>)}
    </div>
);

export default SettingsModal;
