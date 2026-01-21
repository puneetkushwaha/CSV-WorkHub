import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RoleGuard from './routes/RoleGuard';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';

// Auth Pages
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import AccessDenied from './pages/AccessDenied';
import Signup from './pages/Signup';

// HR Pages
import HRDashboard from './pages/HRDashboard';
import Employees from './pages/Employees';
import Attendance from './pages/Attendance';
import Leaves from './pages/Leaves';
import Documents from './pages/Documents';
import Settings from './pages/Settings';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import RolesPermissions from './pages/admin/RolesPermissions';
import Approvals from './pages/admin/Approvals';
import Security from './pages/admin/Security';
import AuditLogs from './pages/admin/AuditLogs';
import AdminSettings from './pages/admin/AdminSettings';

function App() {
    return (
        <AuthProvider>
            <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/access-denied" element={<AccessDenied />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* Admin Routes - Only for Admin role */}
                    <Route
                        path="/admin"
                        element={
                            <RoleGuard allowedRoles={['Admin']}>
                                <AdminLayout />
                            </RoleGuard>
                        }
                    >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="user-management" element={<UserManagement />} />
                        <Route path="roles-permissions" element={<RolesPermissions />} />
                        <Route path="approvals" element={<Approvals />} />
                        <Route path="security" element={<Security />} />
                        <Route path="audit-logs" element={<AuditLogs />} />
                        <Route path="settings" element={<AdminSettings />} />
                    </Route>

                    {/* HR Routes - For HR, Manager, Sales roles */}
                    <Route
                        path="/hr"
                        element={
                            <ProtectedRoute allowedRoles={['HR', 'Admin', 'Manager', 'Sales']}>
                                <DashboardLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<HRDashboard />} />
                        <Route path="employees" element={<Employees />} />
                        <Route path="attendance" element={<Attendance />} />
                        <Route path="leaves" element={<Leaves />} />
                        <Route path="documents" element={<Documents />} />
                        <Route path="settings" element={<Settings />} />
                    </Route>

                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
                                    <div className="max-w-md w-full card p-10 text-center">
                                        <h2 className="text-2xl font-bold mb-4 text-slate-800">Employee Profile</h2>
                                        <p className="text-slate-500 mb-8">Role-based content for standard employees will appear here soon.</p>
                                        <button className="btn btn-secondary" onClick={() => (window.location.href = '/login')}>Sign Out</button>
                                    </div>
                                </div>
                            </ProtectedRoute>
                        }
                    />

                    {/* Default Redirects */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="*" element={<div className="p-20 text-center">404 - Page Not Found</div>} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
