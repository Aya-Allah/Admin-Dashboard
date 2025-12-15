import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import LandingPage from './pages/LandingPage';
import SettingsModal from './components/SettingsModal';
import DesignGuidelines from './pages/DesignGuidelines';
import CoursesPage from './pages/CoursesPage';
import AttendancePage from './pages/AttendancePage';
import ReportsPage from './pages/ReportsPage';
import SearchPage from './pages/SearchPage';
import AlertsPage from './pages/AlertsPage';
import ManageAccountsPage from './pages/ManageAccountsPage';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    return children;
};

const App = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    return (
        <ThemeProvider>
            <AuthProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<LandingPage onOpenSettings={() => setIsSettingsOpen(true)} />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/design-guidelines" element={<DesignGuidelines />} />
                        <Route path="/dashboard/*" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                            <Route index element={<Dashboard />} />
                            <Route path="courses" element={<CoursesPage />} />
                            <Route path="attendance" element={<AttendancePage />} />
                            <Route path="reports" element={<ReportsPage />} />
                            <Route path="search" element={<SearchPage />} />
                            <Route path="alerts" element={<AlertsPage />} />
                            <Route path="accounts" element={<ManageAccountsPage />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </ThemeProvider>
    );
};

export default App;
