import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppRoute } from './types';
import Login from './pages/Login';
import Home from './pages/Home';
import CraftsmanProfile from './pages/CraftsmanProfile';
import Chat from './pages/Chat';
import Payment from './pages/Payment';
import JobComplete from './pages/JobComplete';
import HomeownerProfile from './pages/HomeownerProfile';
import CraftsmanDashboard from './pages/CraftsmanDashboard';
import Verification from './pages/Verification';
import VerificationStatus from './pages/VerificationStatus';
import BottomNav from './components/BottomNav';
import ProtectedRoute from './components/ProtectedRoute';

const App: React.FC = () => {
    return (
        <AuthProvider>
            <Router>
                <div className="font-display text-gray-900 dark:text-white min-h-screen bg-gray-100 dark:bg-black flex justify-center">
                    <div className="w-full bg-white dark:bg-[#101922] shadow-2xl min-h-screen max-w-md relative overflow-hidden">
                        <Routes>
                            <Route path={AppRoute.LOGIN} element={<Login />} />
                            
                            {/* Protected Routes */}
                            <Route path={AppRoute.HOME} element={
                                <ProtectedRoute><Home /></ProtectedRoute>
                            } />
                            <Route path={AppRoute.CRAFTSMAN_PROFILE} element={
                                <ProtectedRoute><CraftsmanProfile /></ProtectedRoute>
                            } />
                            <Route path={AppRoute.CHAT} element={
                                <ProtectedRoute><Chat /></ProtectedRoute>
                            } />
                            <Route path={AppRoute.PAYMENT} element={
                                <ProtectedRoute><Payment /></ProtectedRoute>
                            } />
                            <Route path={AppRoute.JOB_COMPLETE} element={
                                <ProtectedRoute><JobComplete /></ProtectedRoute>
                            } />
                            <Route path={AppRoute.HOMEOWNER_PROFILE} element={
                                <ProtectedRoute><HomeownerProfile /></ProtectedRoute>
                            } />
                            <Route path={AppRoute.CRAFTSMAN_DASHBOARD} element={
                                <ProtectedRoute><CraftsmanDashboard /></ProtectedRoute>
                            } />
                            <Route path={AppRoute.VERIFICATION} element={
                                <ProtectedRoute><Verification /></ProtectedRoute>
                            } />
                            <Route path={AppRoute.VERIFICATION_STATUS} element={
                                <ProtectedRoute><VerificationStatus /></ProtectedRoute>
                            } />
                            
                            <Route path="*" element={<Navigate to={AppRoute.LOGIN} replace />} />
                        </Routes>
                        <BottomNav />
                    </div>
                </div>
            </Router>
        </AuthProvider>
    );
};

export default App;