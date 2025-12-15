import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Plus, Trash2, ChevronDown } from 'lucide-react';

const CoursesPage = () => {
    const { theme, colorScheme } = useTheme();
    const [showModal, setShowModal] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [courses, setCourses] = useState([
        { code: 'MATH101', name: 'Mathematics', instructor: 'Dr. Ahmed Hassan', students: 201, sections: 4 },
        { code: 'PHYS101', name: 'Physics', instructor: 'Dr. Sara Mohamed', students: 190, sections: 4 },
        { code: 'CHEM101', name: 'Chemistry', instructor: 'Dr. Omar Ali', students: 200, sections: 4 },
        { code: 'CS101', name: 'Computer Science', instructor: 'Dr. Fatima Mahmoud', students: 190, sections: 4 },
    ]);

    const [formData, setFormData] = useState({ name: '', code: '', instructor: '', sections: '', credits: '', semester: 'Fall 2024' });

    const colorValues = { Indigo: '#6366F1', Blue: '#3B82F6', Purple: '#A855F7', Green: '#10B981', Orange: '#F97316' };
    const primaryColor = colorValues[colorScheme];
    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';
    const inputBg = theme === 'dark' ? '#1E293B' : '#F1F5F9';

    const openAddModal = () => { setEditingCourse(null); setFormData({ name: '', code: '', instructor: '', sections: '', credits: '', semester: 'Fall 2024' }); setShowModal(true); };
    const openEditModal = (course) => { setEditingCourse(course); setFormData({ name: course.name, code: course.code, instructor: course.instructor, sections: course.sections.toString(), credits: '3', semester: 'Fall 2024' }); setShowModal(true); };

    const handleSave = () => {
        if (formData.name && formData.code) {
            if (editingCourse) {
                setCourses(courses.map(c => c.code === editingCourse.code ? { ...c, name: formData.name, code: formData.code, instructor: formData.instructor || 'TBD', sections: parseInt(formData.sections) || 1 } : c));
            } else {
                setCourses([...courses, { code: formData.code, name: formData.name, instructor: formData.instructor || 'TBD', students: 0, sections: parseInt(formData.sections) || 1 }]);
            }
            setShowModal(false);
        }
    };

    const handleDelete = (code) => setCourses(courses.filter(c => c.code !== code));

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h1 style={{ color: textMain, fontSize: '28px', fontWeight: '600' }}>Manage Courses</h1>
                <button onClick={openAddModal} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', background: primaryColor, color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                    <Plus size={18} /> Add New Course
                </button>
            </div>

            {showModal && (
                <>
                    <div onClick={() => setShowModal(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} />
                    <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '20px', padding: '32px', width: '700px', zIndex: 100 }}>
                        <h2 style={{ color: textMain, fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>{editingCourse ? 'Edit Course' : 'Add New Course'}</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div>
                                <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Course Name</label>
                                <input placeholder="e.g., Advanced Mathematics" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Course Code</label>
                                <input placeholder="e.g., MATH201" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Instructor</label>
                                <div style={{ position: 'relative' }}>
                                    <select value={formData.instructor} onChange={(e) => setFormData({ ...formData, instructor: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', appearance: 'none' }}>
                                        <option value="">Select Instructor</option>
                                        <option>Dr. Ahmed Hassan</option><option>Dr. Sara Mohamed</option><option>Dr. Omar Ali</option><option>Dr. Fatima Mahmoud</option>
                                    </select>
                                    <ChevronDown size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>
                            <div>
                                <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>Number of Sections</label>
                                <input type="number" placeholder="e.g., 4" value={formData.sections} onChange={(e) => setFormData({ ...formData, sections: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', boxSizing: 'border-box' }} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
                            <button onClick={handleSave} style={{ padding: '12px 24px', background: primaryColor, color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>{editingCourse ? 'Save Changes' : 'Add Course'}</button>
                            <button onClick={() => setShowModal(false)} style={{ padding: '12px 24px', background: '#334155', color: textMain, border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
                        </div>
                    </div>
                </>
            )}

            <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: `1px solid ${borderColor}` }}>
                            {['Course Code', 'Name', 'Instructor', 'Students', 'Sections', 'Actions'].map(h => <th key={h} style={{ padding: '16px 20px', textAlign: 'left', color: textMuted, fontSize: '13px', fontWeight: '600' }}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map((c, i) => (
                            <tr key={i} style={{ borderBottom: `1px solid ${borderColor}` }}>
                                <td style={{ padding: '16px 20px', color: textMuted, fontSize: '14px' }}>{c.code}</td>
                                <td style={{ padding: '16px 20px', color: textMain, fontSize: '14px', fontWeight: '600' }}>{c.name}</td>
                                <td style={{ padding: '16px 20px', color: textMuted, fontSize: '14px' }}>{c.instructor}</td>
                                <td style={{ padding: '16px 20px', color: textMuted, fontSize: '14px' }}>{c.students}</td>
                                <td style={{ padding: '16px 20px', color: textMuted, fontSize: '14px' }}>{c.sections}</td>
                                <td style={{ padding: '16px 20px' }}>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button onClick={() => openEditModal(c)} style={{ padding: '6px 12px', background: `${primaryColor}20`, color: primaryColor, border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}>Edit</button>
                                        <button onClick={() => handleDelete(c.code)} style={{ padding: '6px 10px', background: '#EF444420', color: '#EF4444', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Trash2 size={14} /></button>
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
export default CoursesPage;
