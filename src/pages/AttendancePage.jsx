import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Eye, Calendar, ChevronDown, X } from 'lucide-react';

const AttendancePage = () => {
    const { theme, colorScheme } = useTheme();
    const [course, setCourse] = useState('Mathematics');
    const [section, setSection] = useState('Section A');
    const [showDetails, setShowDetails] = useState(false);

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
    const inputBg = theme === 'dark' ? '#1E293B' : '#F1F5F9';

    const recentRecords = [
        { course: 'Mathematics - Section A', date: 'Dec 10, 2024', students: '195/201', percentage: '97%' },
        { course: 'Physics - Section B', date: 'Dec 9, 2024', students: '182/190', percentage: '96%' },
        { course: 'Chemistry - Section A', date: 'Dec 8, 2024', students: '192/200', percentage: '96%' },
    ];

    const studentDetails = [
        { id: '2021001', name: 'Ahmed Hassan Mohamed', status: 'Present' },
        { id: '2021002', name: 'Sara Mohamed Ali', status: 'Present' },
        { id: '2021003', name: 'Omar Ali Khaled', status: 'Absent' },
        { id: '2021004', name: 'Fatima Mahmoud Ibrahim', status: 'Present' },
        { id: '2021005', name: 'Khaled Ibrahim Nasser', status: 'Late' },
        { id: '2021006', name: 'Layla Youssef Ahmed', status: 'Present' },
        { id: '2021007', name: 'Hassan Nasser Omar', status: 'Present' },
        { id: '2021008', name: 'Nour Adel Mohamed', status: 'Excused' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Present': return '#10B981';
            case 'Absent': return '#EF4444';
            case 'Late': return '#F59E0B';
            case 'Excused': return '#8B5CF6';
            default: return '#64748B';
        }
    };

    return (
        <div>
            <h1 style={{ color: textMain, fontSize: '28px', fontWeight: '600', marginBottom: '24px' }}>Manual Attendance Management</h1>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                    <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Course</label>
                    <div style={{ position: 'relative' }}>
                        <select
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            style={{
                                width: '100%', padding: '12px 40px 12px 16px', background: inputBg,
                                border: `1px solid ${borderColor}`, borderRadius: '10px',
                                color: textMain, fontSize: '14px', appearance: 'none', cursor: 'pointer'
                            }}
                        >
                            <option>Mathematics</option>
                            <option>Physics</option>
                            <option>Chemistry</option>
                            <option>Computer Science</option>
                        </select>
                        <ChevronDown size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Section</label>
                    <div style={{ position: 'relative' }}>
                        <select
                            value={section}
                            onChange={(e) => setSection(e.target.value)}
                            style={{
                                width: '100%', padding: '12px 40px 12px 16px', background: inputBg,
                                border: `1px solid ${borderColor}`, borderRadius: '10px',
                                color: textMain, fontSize: '14px', appearance: 'none', cursor: 'pointer'
                            }}
                        >
                            <option>Section A</option>
                            <option>Section B</option>
                            <option>Section C</option>
                            <option>Section D</option>
                        </select>
                        <ChevronDown size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Date</label>
                    <div style={{ position: 'relative' }}>
                        <input
                            type="text"
                            placeholder="mm / dd / yyyy"
                            style={{
                                width: '100%', padding: '12px 40px 12px 16px', background: inputBg,
                                border: `1px solid ${borderColor}`, borderRadius: '10px',
                                color: textMain, fontSize: '14px', boxSizing: 'border-box'
                            }}
                        />
                        <Calendar size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    </div>
                </div>

                <button
                    onClick={() => setShowDetails(true)}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        padding: '12px 24px', background: primaryColor, color: 'white',
                        border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer'
                    }}
                >
                    <Eye size={18} /> View Details
                </button>
            </div>

            {/* Student Details Modal */}
            {showDetails && (
                <>
                    <div onClick={() => setShowDetails(false)} style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.5)', zIndex: 99
                    }} />
                    <div style={{
                        position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                        background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '20px',
                        padding: '32px', width: '800px', maxHeight: '80vh', overflowY: 'auto', zIndex: 100
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ color: textMain, fontSize: '20px', fontWeight: '600' }}>Student Attendance Details</h2>
                            <button onClick={() => setShowDetails(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: textMuted }}>
                                <X size={24} />
                            </button>
                        </div>

                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: `1px solid ${borderColor}` }}>
                                    <th style={{ padding: '12px 16px', textAlign: 'left', color: textMuted, fontSize: '13px', fontWeight: '600' }}>Student ID</th>
                                    <th style={{ padding: '12px 16px', textAlign: 'left', color: textMuted, fontSize: '13px', fontWeight: '600' }}>Student Name</th>
                                    <th style={{ padding: '12px 16px', textAlign: 'left', color: textMuted, fontSize: '13px', fontWeight: '600' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {studentDetails.map((student, i) => (
                                    <tr key={i} style={{ borderBottom: `1px solid ${borderColor}` }}>
                                        <td style={{ padding: '14px 16px', color: textMuted, fontSize: '14px' }}>{student.id}</td>
                                        <td style={{ padding: '14px 16px', color: textMain, fontSize: '14px', fontWeight: '500' }}>{student.name}</td>
                                        <td style={{ padding: '14px 16px' }}>
                                            <span style={{
                                                padding: '4px 12px',
                                                background: `${getStatusColor(student.status)}20`,
                                                color: getStatusColor(student.status),
                                                borderRadius: '20px',
                                                fontSize: '12px',
                                                fontWeight: '600'
                                            }}>{student.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}

            {/* Recent Records */}
            <div style={{
                background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px',
                padding: '24px', transition: 'all 0.3s'
            }}>
                <h3 style={{ color: textMain, fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Recent Records</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {recentRecords.map((record, i) => (
                        <div key={i} style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '16px 20px', background: theme === 'dark' ? '#1E293B' : '#F8FAFC',
                            borderRadius: '12px', border: `1px solid ${borderColor}`
                        }}>
                            <div>
                                <p style={{ color: textMain, fontSize: '15px', fontWeight: '600', marginBottom: '4px' }}>{record.course}</p>
                                <p style={{ color: textMuted, fontSize: '13px' }}>{record.date}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ color: textMuted, fontSize: '14px', marginBottom: '4px' }}>{record.students} students</p>
                                <p style={{ color: '#10B981', fontSize: '14px', fontWeight: '600' }}>{record.percentage} attendance</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AttendancePage;
