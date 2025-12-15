import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Zap, User, BarChart3, CheckCircle2 } from 'lucide-react';

const DesignGuidelines = () => {
    const navigate = useNavigate();

    return (
        <div style={{ minHeight: '100vh', padding: '40px 80px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '64px' }}>
                <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94A3B8', marginBottom: '40px', fontSize: '14px' }}>
                    <ArrowLeft size={16} /> Back to Home
                </button>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', padding: '12px', background: 'linear-gradient(135deg, #3B82F6, #4F46E5)', borderRadius: '16px', marginBottom: '24px', boxShadow: '0 8px 16px rgba(59, 130, 246, 0.2)' }}>
                        <Shield size={32} color="white" />
                    </div>
                    <h1 style={{ fontSize: '40px', fontWeight: '700', color: 'white', marginBottom: '12px' }}>Design Guidelines</h1>
                    <p style={{ color: '#94A3B8', fontSize: '18px' }}>FaceMark System Principles & Standards</p>
                </div>
            </div>
            <div style={{ background: 'linear-gradient(145deg, #1E1B4B 0%, #172554 100%)', borderRadius: '24px', padding: '48px', marginBottom: '64px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '8px', borderRadius: '8px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#60A5FA', border: '2px solid white' }}></div>
                    </div>
                    <h2 style={{ fontSize: '24px', fontWeight: '600', color: 'white' }}>Our Mission</h2>
                </div>
                <p style={{ color: '#CBD5E1', lineHeight: '1.7', marginBottom: '24px', fontSize: '16px' }}>FaceMark is committed to revolutionizing attendance management in educational institutions through innovative facial recognition technology. Our mission is to significantly reduce human errors, streamline administrative processes, and provide accurate, real-time attendance data.</p>
                <p style={{ color: '#CBD5E1', lineHeight: '1.7', fontSize: '16px' }}>By leveraging cutting-edge AI and machine learning algorithms, we aim to achieve a <span style={{ color: '#60A5FA', fontWeight: '600' }}>99.8% accuracy rate</span>, eliminating traditional attendance issues such as proxy attendance, manual entry errors, and time consumption. Our system empowers educational institutions to focus on what truly matters: delivering quality education.</p>
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: '600', color: 'white', marginBottom: '32px' }}>Core Principles</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '64px' }}>
                <PrincipleCard icon={<Shield size={24} color="#60A5FA" />} title="Security First" desc="All biometric data is encrypted end-to-end with industry-standard protocols. We prioritize user privacy and comply with international data protection regulations." />
                <PrincipleCard icon={<Zap size={24} color="#60A5FA" />} title="Performance Excellence" desc="Our system processes facial recognition in under 2 seconds, ensuring minimal disruption to class schedules while maintaining maximum accuracy." />
                <PrincipleCard icon={<User size={24} color="#60A5FA" />} title="User-Centric Design" desc="Intuitive interfaces tailored for students, staff, and administrators. Each role has customized dashboards with relevant information and controls." />
                <PrincipleCard icon={<BarChart3 size={24} color="#60A5FA" />} title="Continuous Improvement" desc="Regular system updates and machine learning model refinements ensure our accuracy rates improve over time, adapting to changing environments." />
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: '600', color: 'white', marginBottom: '32px' }}>System Benefits</h2>
            <div style={{ background: '#161B28', borderRadius: '24px', padding: '40px', border: '1px solid #1E293B', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px 48px', marginBottom: '64px' }}>
                <BenefitItem text="Reduce attendance errors by 98%" />
                <BenefitItem text="Save up to 15 minutes per class session" />
                <BenefitItem text="Eliminate proxy attendance completely" />
                <BenefitItem text="Real-time attendance synchronization" />
                <BenefitItem text="Automated report generation" />
                <BenefitItem text="Comprehensive analytics dashboard" />
                <BenefitItem text="Multi-device accessibility" />
                <BenefitItem text="Scalable for institutions of any size" />
                <BenefitItem text="Integration with existing systems" />
                <BenefitItem text="Historical data tracking and analysis" />
                <BenefitItem text="24/7 system availability" />
                <BenefitItem text="Minimal training required for users" />
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: '600', color: 'white', marginBottom: '32px' }}>Design Standards</h2>
            <div style={{ background: 'linear-gradient(180deg, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.3) 100%)', borderRadius: '16px', border: '1px solid #1E293B', padding: '32px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                    <div style={{ color: '#FBBF24' }}>💡</div>
                    <h3 style={{ fontSize: '18px', color: 'white', fontWeight: '600' }}>Color Palette</h3>
                </div>
                <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
                    <ColorSwatch color="#1E1B4B" name="Primary Dark" />
                    <ColorSwatch color="#2563EB" name="Primary Blue" />
                    <ColorSwatch color="#6366F1" name="Primary Indigo" />
                    <ColorSwatch color="#1F2937" name="Neutral Dark" />
                    <ColorSwatch color="#4B5563" name="Neutral Medium" />
                </div>
                <p style={{ color: '#94A3B8', fontSize: '14px' }}>Our color system uses deep indigo and blue tones to convey trust, professionalism, and technological sophistication.</p>
            </div>
            <div style={{ background: 'linear-gradient(180deg, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.3) 100%)', borderRadius: '16px', border: '1px solid #1E293B', padding: '32px', marginBottom: '64px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                    <div style={{ color: '#FBBF24' }}>💡</div>
                    <h3 style={{ fontSize: '18px', color: 'white', fontWeight: '600' }}>Interface Principles</h3>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <PrincipleItem label="Clarity" text="Every interface element should have a clear purpose and be easily understandable" />
                    <PrincipleItem label="Consistency" text="Maintain uniform design patterns across all user roles and features" />
                    <PrincipleItem label="Efficiency" text="Minimize clicks and steps required to complete common tasks" />
                    <PrincipleItem label="Feedback" text="Provide immediate visual feedback for all user actions" />
                    <PrincipleItem label="Accessibility" text="Ensure all features are accessible to users with different abilities" />
                </ul>
            </div>
            <div style={{ background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)', borderRadius: '24px', padding: '64px', textAlign: 'center', border: '1px solid #1E293B' }}>
                <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '16px', color: 'white' }}>Ready to Experience FaceMark?</h2>
                <p style={{ color: '#C7D2FE', fontSize: '16px', marginBottom: '32px' }}>Access your dashboard and start managing attendance efficiently</p>
                <button onClick={() => navigate('/login')} className="btn-primary" style={{ padding: '14px 32px' }}>Sign In to Dashboard</button>
            </div>
        </div>
    );
};

const PrincipleCard = ({ icon, title, desc }) => (
    <div style={{ background: '#161B28', padding: '32px', borderRadius: '16px', border: '1px solid #1E293B' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>{icon}</div>
        <h3 style={{ color: 'white', fontSize: '18px', fontWeight: '600', marginBottom: '12px' }}>{title}</h3>
        <p style={{ color: '#94A3B8', fontSize: '14px', lineHeight: '1.6' }}>{desc}</p>
    </div>
);

const BenefitItem = ({ text }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ background: '#10B981', borderRadius: '50%', padding: '2px' }}><CheckCircle2 size={12} color="#064E3B" strokeWidth={3} /></div>
        <span style={{ color: '#E2E8F0', fontSize: '14px' }}>{text}</span>
    </div>
);

const ColorSwatch = ({ color, name }) => (
    <div style={{ flex: 1 }}>
        <div style={{ height: '64px', backgroundColor: color, borderRadius: '8px', marginBottom: '8px', border: '1px solid rgba(255,255,255,0.1)' }}></div>
        <p style={{ color: '#94A3B8', fontSize: '12px', textAlign: 'center' }}>{name}</p>
    </div>
);

const PrincipleItem = ({ label, text }) => (
    <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#CBD5E1', fontSize: '15px' }}>
        <div style={{ width: '4px', height: '4px', background: '#3B82F6', borderRadius: '50%' }}></div>
        <span><strong style={{ color: 'white', fontWeight: '600' }}>{label}:</strong> {text}</span>
    </li>
);

export default DesignGuidelines;
