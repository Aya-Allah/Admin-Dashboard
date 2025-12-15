import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FileText, Download } from 'lucide-react';

const ReportsPage = () => {
    const { theme, colorScheme } = useTheme();

    const colorValues = {
        Indigo: '#6366F1',
        Blue: '#3B82F6',
        Purple: '#A855F7',
        Green: '#10B981',
        Orange: '#F97316'
    };
    const primaryColor = colorValues[colorScheme];

    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';

    const reportTypes = [
        { title: 'Attendance Report', desc: 'Comprehensive attendance statistics', color: '#3B82F6', borderColor: '#3B82F6' },
        { title: 'Performance Report', desc: 'Student performance analytics', color: '#10B981', borderColor: '#10B981' },
        { title: 'System Report', desc: 'System usage and accuracy metrics', color: '#8B5CF6', borderColor: '#8B5CF6' },
    ];

    const recentReports = [
        { title: 'Monthly Attendance Summary - November 2024', date: 'Dec 1, 2024', size: '2.4 MB' },
        { title: 'Semester Performance Report - Fall 2024', date: 'Nov 25, 2024', size: '3.8 MB' },
        { title: 'System Accuracy Report - Q4 2024', date: 'Nov 20, 2024', size: '1.2 MB' },
    ];

    return (
        <div>
            <h1 style={{ color: textMain, fontSize: '28px', fontWeight: '600', marginBottom: '24px' }}>Generate Reports</h1>

            {/* Report Type Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '32px' }}>
                {reportTypes.map((report, i) => (
                    <div key={i} style={{
                        background: bgCard,
                        border: `1px solid ${report.borderColor}40`,
                        borderRadius: '16px',
                        padding: '24px',
                        transition: 'all 0.3s'
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            background: `${report.color}20`,
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px'
                        }}>
                            <FileText size={24} color={report.color} />
                        </div>
                        <h3 style={{ color: textMain, fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>{report.title}</h3>
                        <p style={{ color: textMuted, fontSize: '14px', marginBottom: '20px' }}>{report.desc}</p>
                        <button style={{
                            padding: '10px 20px',
                            background: report.color,
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer'
                        }}>Generate</button>
                    </div>
                ))}
            </div>

            {/* Recent Reports */}
            <div style={{
                background: bgCard,
                border: `1px solid ${borderColor}`,
                borderRadius: '16px',
                padding: '24px',
                transition: 'all 0.3s'
            }}>
                <h3 style={{ color: textMain, fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Recent Reports</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {recentReports.map((report, i) => (
                        <div key={i} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '16px 20px',
                            background: theme === 'dark' ? '#1E293B' : '#F8FAFC',
                            borderRadius: '12px',
                            border: `1px solid ${borderColor}`
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: `${primaryColor}20`,
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <FileText size={20} color={primaryColor} />
                                </div>
                                <div>
                                    <p style={{ color: textMain, fontSize: '14px', fontWeight: '600', marginBottom: '2px' }}>{report.title}</p>
                                    <p style={{ color: textMuted, fontSize: '12px' }}>{report.date} • {report.size}</p>
                                </div>
                            </div>
                            <button style={{
                                padding: '8px 16px',
                                background: theme === 'dark' ? '#334155' : '#E2E8F0',
                                color: textMain,
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '13px',
                                fontWeight: '500',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}>
                                Download
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReportsPage;
