import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Search as SearchIcon, ChevronDown } from 'lucide-react';

const SearchPage = () => {
    const { theme, colorScheme } = useTheme();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);

    const colorValues = { Indigo: '#6366F1', Blue: '#3B82F6', Purple: '#A855F7', Green: '#10B981', Orange: '#F97316' };
    const primaryColor = colorValues[colorScheme];
    const bgCard = theme === 'dark' ? '#161B28' : '#FFFFFF';
    const borderColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
    const textMain = theme === 'dark' ? '#FFFFFF' : '#0F172A';
    const textMuted = theme === 'dark' ? '#64748B' : '#94A3B8';
    const inputBg = theme === 'dark' ? '#1E293B' : '#F1F5F9';

    const allStudents = [
        { id: '2021001', name: 'Ahmed Hassan Mohamed', course: 'Mathematics', status: 'Active' },
        { id: '2021002', name: 'Sara Mohamed Ali', course: 'Physics', status: 'Active' },
        { id: '2021003', name: 'Omar Ali Khaled', course: 'Chemistry', status: 'Inactive' },
    ];

    const handleSearch = () => {
        if (!query.trim()) { setResults([]); return; }
        setResults(allStudents.filter(s => s.name.toLowerCase().includes(query.toLowerCase()) || s.id.includes(query)));
    };

    return (
        <div>
            <h1 style={{ color: textMain, fontSize: '28px', fontWeight: '600', marginBottom: '24px' }}>Search System</h1>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                <input type="text" placeholder="Search by student name, ID, course, or instructor..." value={query}
                    onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    style={{ flex: 1, padding: '14px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px' }} />
                <button onClick={handleSearch} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 24px', background: primaryColor, color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                    <SearchIcon size={18} /> Search
                </button>
            </div>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
                {['Search Type', 'Filter By', 'Sort By'].map((label, i) => (
                    <div key={i} style={{ flex: 1 }}>
                        <label style={{ color: textMuted, fontSize: '13px', display: 'block', marginBottom: '8px' }}>{label}</label>
                        <div style={{ position: 'relative' }}>
                            <select style={{ width: '100%', padding: '12px 40px 12px 16px', background: inputBg, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textMain, fontSize: '14px', appearance: 'none' }}>
                                {i === 0 && <><option>Students</option><option>Courses</option></>}
                                {i === 1 && <><option>All</option><option>Active</option></>}
                                {i === 2 && <><option>Name (A-Z)</option><option>Name (Z-A)</option></>}
                            </select>
                            <ChevronDown size={18} color={textMuted} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                        </div>
                    </div>
                ))}
            </div>
            <div style={{ background: bgCard, border: `1px solid ${borderColor}`, borderRadius: '16px', padding: '24px' }}>
                <h3 style={{ color: textMain, fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Search Results</h3>
                {results.length === 0 ? <p style={{ color: textMuted, textAlign: 'center', padding: '40px 0' }}>Enter a search query to view results</p> :
                    results.map((r, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 20px', background: inputBg, borderRadius: '12px', marginBottom: '12px' }}>
                            <div><p style={{ color: textMain, fontWeight: '600' }}>{r.name}</p><p style={{ color: textMuted, fontSize: '13px' }}>ID: {r.id} • {r.course}</p></div>
                            <span style={{ padding: '4px 12px', background: r.status === 'Active' ? '#10B98120' : '#EF444420', color: r.status === 'Active' ? '#10B981' : '#EF4444', borderRadius: '20px', fontSize: '12px' }}>{r.status}</span>
                        </div>
                    ))}
            </div>
        </div>
    );
};
export default SearchPage;
