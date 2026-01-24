import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RoleGuard from './routes/RoleGuard';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import EmployeeLayout from './layouts/EmployeeLayout';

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

// Employee Portal Pages
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import EmployeeProfile from './pages/employee/EmployeeProfile';
import MyAttendance from './pages/employee/MyAttendance';
import MyLeaves from './pages/employee/MyLeaves';
import MyDocuments from './pages/employee/MyDocuments';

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

                    {/* Employee Portal Routes - For Standard Employees */}
                    <Route
                        path="/employee"
                        element={
                            <ProtectedRoute allowedRoles={['Employee', 'Admin']}>
                                <EmployeeLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<EmployeeDashboard />} />
                        <Route path="profile" element={<EmployeeProfile />} />
                        <Route path="attendance" element={<MyAttendance />} />
                        <Route path="leaves" element={<MyLeaves />} />
                        <Route path="documents" element={<MyDocuments />} />
                    </Route>

                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Navigate to="/employee/profile" replace />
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
