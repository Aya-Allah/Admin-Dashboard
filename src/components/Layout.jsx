import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useTheme } from '../context/ThemeContext';

const Layout = ({ onOpenSettings }) => {
    const { theme } = useTheme();

    const bgMain = theme === 'dark' ? '#0F111A' : '#F8FAFC';

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: bgMain, transition: 'background 0.3s' }}>
            <Sidebar />
            <main style={{ marginLeft: '220px', flex: 1, padding: '24px 32px', overflowY: 'auto' }}>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
