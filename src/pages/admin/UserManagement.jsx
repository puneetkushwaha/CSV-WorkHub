import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, Power, PowerOff, Key, X, Copy, Download, Mail, Check } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { logAction, ACTIONS, MODULES } from '../../utils/auditLogger';
import { validateUserForm, validateEmail } from '../../utils/validators';
import { generateSecurePassword } from '../../utils/helpers';
import ConfirmModal from '../../components/ConfirmModal';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isCredentialsModalOpen, setIsCredentialsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [newCredentials, setNewCredentials] = useState(null);
    const { addToast } = useToast();

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'Employee',
        department: '',
        designation: ''
    });
    const [formErrors, setFormErrors] = useState({});

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = () => {
        try {
            const savedUsers = JSON.parse(localStorage.getItem('cvs_users') || '[]');
            setUsers(savedUsers);
        } catch (error) {
            console.error('Failed to load users:', error);
            addToast('Failed to load users', 'error');
        }
    };

    const saveUsers = (updatedUsers) => {
        try {
            localStorage.setItem('cvs_users', JSON.stringify(updatedUsers));
            setUsers(updatedUsers);
            return true;
        } catch (error) {
            console.error('Failed to save users:', error);
            addToast('Failed to save changes', 'error');
            return false;
        }
    };

    const handleCreateUser = (e) => {
        e.preventDefault();

        // Validate form
        const validation = validateUserForm(formData, users);
        if (!validation.isValid) {
            setFormErrors(validation.errors);
            addToast('Please fix form errors', 'error');
            return;
        }

        // Generate password
        const password = generateSecurePassword();

        // Create new user
        const newUser = {
            id: `user_${Date.now()}`,
            name: formData.name.trim(),
            email: formData.email.trim().toLowerCase(),
            role: formData.role,
            department: formData.department.trim() || 'General',
            designation: formData.designation.trim() || 'Staff',
            status: 'Active',
            createdAt: new Date().toISOString()
        };

        // Save to localStorage
        const updatedUsers = [...users, newUser];
        if (saveUsers(updatedUsers)) {
            // Log action
            logAction(ACTIONS.USER_CREATED, MODULES.USER_MANAGEMENT, `Created user: ${newUser.name} (${newUser.email})`);

            // Show credentials
            setNewCredentials({
                email: newUser.email,
                password: password
            });
            setIsAddModalOpen(false);
            setIsCredentialsModalOpen(true);

            // Reset form
            setFormData({ name: '', email: '', role: 'Employee', department: '', designation: '' });
            setFormErrors({});

            addToast(`User ${newUser.name} created successfully!`, 'success');
        }
    };

    const handleEditUser = () => {
        if (!selectedUser) return;

        const updatedUsers = users.map(u =>
            u.id === selectedUser.id ? { ...selectedUser } : u
        );

        if (saveUsers(updatedUsers)) {
            logAction(ACTIONS.USER_UPDATED, MODULES.USER_MANAGEMENT, `Updated user: ${selectedUser.name}`);
            setIsEditModalOpen(false);
            setSelectedUser(null);
            addToast('User updated successfully!', 'success');
        }
    };

    const handleToggleUserStatus = (user) => {
        const newStatus = user.status === 'Active' ? 'Disabled' : 'Active';
        const updatedUsers = users.map(u =>
            u.id === user.id ? { ...u, status: newStatus } : u
        );

        if (saveUsers(updatedUsers)) {
            const action = newStatus === 'Disabled' ? ACTIONS.USER_DISABLED : ACTIONS.USER_ENABLED;
            logAction(action, MODULES.USER_MANAGEMENT, `${newStatus === 'Disabled' ? 'Disabled' : 'Enabled'} user: ${user.name}`);
            addToast(`User ${newStatus === 'Disabled' ? 'disabled' : 'enabled'} successfully!`, 'success');
        }
    };

    const handleDeleteUser = () => {
        if (!selectedUser) return;

        const updatedUsers = users.filter(u => u.id !== selectedUser.id);
        if (saveUsers(updatedUsers)) {
            logAction(ACTIONS.USER_DELETED, MODULES.USER_MANAGEMENT, `Deleted user: ${selectedUser.name}`);
            setIsDeleteModalOpen(false);
            setSelectedUser(null);
            addToast('User deleted successfully!', 'success');
        }
    };

    const handleResetPassword = (user) => {
        const newPassword = generateSecurePassword();

        setNewCredentials({
            email: user.email,
            password: newPassword
        });
        setIsCredentialsModalOpen(true);

        logAction(ACTIONS.PASSWORD_RESET, MODULES.USER_MANAGEMENT, `Reset password for: ${user.name}`);
        addToast('New password generated!', 'success');
    };

    const copyToClipboard = (text, label) => {
        navigator.clipboard.writeText(text);
        addToast(`${label} copied to clipboard!`, 'success');
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const roleColors = {
        Admin: 'bg-rose-100 text-rose-700 border-rose-200',
        HR: 'bg-purple-100 text-purple-700 border-purple-200',
        Manager: 'bg-blue-100 text-blue-700 border-blue-200',
        Sales: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        Employee: 'bg-slate-100 text-slate-700 border-slate-200'
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                <div>
                    <h1 className="text-2xl md:text-4xl font-[900] text-slate-800 tracking-tight">
                        User <span className="text-indigo-600">Management.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1 text-sm md:text-base">Create, edit, and manage user accounts.</div>
                </div>

                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                    <div className="relative">
                        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search users..."
                            className="input pl-12 pr-4 h-12 w-full md:w-64"
                        />
                    </div>
                    <button onClick={() => setIsAddModalOpen(true)} className="btn btn-primary px-8 h-12 rounded-xl w-full md:w-auto shadow-lg shadow-indigo-500/20 active:scale-95 transition-transform">
                        <Plus className="w-5 h-5 mr-2" /> Add User
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <div className="card p-4 md:p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Users</div>
                    <div className="text-2xl md:text-3xl font-extrabold text-slate-800">{users.length}</div>
                </div>
                <div className="card p-4 md:p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Active</div>
                    <div className="text-2xl md:text-3xl font-extrabold text-emerald-600">{users.filter(u => u.status === 'Active').length}</div>
                </div>
                <div className="card p-4 md:p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Disabled</div>
                    <div className="text-2xl md:text-3xl font-extrabold text-rose-600">{users.filter(u => u.status === 'Disabled').length}</div>
                </div>
                <div className="card p-4 md:p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Admins</div>
                    <div className="text-2xl md:text-3xl font-extrabold text-indigo-600">{users.filter(u => u.role === 'Admin').length}</div>
                </div>
            </div>

            {/* Users List - Responsive */}
            <div className="glass-layer p-4 md:p-8 shadow-sm">

                {/* Desktop Table View */}
                <div className="hidden lg:block overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Name</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Email</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Role</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Department</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                <th className="text-right py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors">
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-800">{user.name}</div>
                                                <div className="text-xs text-slate-500">{user.designation}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-slate-600 font-mono">{user.email}</td>
                                    <td className="py-4 px-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${roleColors[user.role] || roleColors.Employee}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-slate-600">{user.department}</td>
                                    <td className="py-4 px-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                                            }`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => { setSelectedUser(user); setIsEditModalOpen(true); }} className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all" title="Edit">
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleToggleUserStatus(user)} className={`p-2 rounded-lg transition-all ${user.status === 'Active' ? 'bg-rose-100 text-rose-600 hover:bg-rose-200' : 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200'}`} title={user.status === 'Active' ? 'Disable' : 'Enable'}>
                                                {user.status === 'Active' ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
                                            </button>
                                            <button onClick={() => handleResetPassword(user)} className="p-2 bg-amber-100 text-amber-600 rounded-lg hover:bg-amber-200 transition-all" title="Reset Password">
                                                <Key className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => { setSelectedUser(user); setIsDeleteModalOpen(true); }} className="p-2 bg-rose-100 text-rose-600 rounded-lg hover:bg-rose-200 transition-all" title="Delete">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Card View */}
                <div className="lg:hidden space-y-4">
                    {filteredUsers.map((user) => (
                        <div key={user.id} className="bg-white/40 backdrop-blur-xl p-5 rounded-[1.5rem] border border-white/40 shadow-xl shadow-indigo-500/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4">
                                <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-wider uppercase ${user.status === 'Active' ? 'bg-emerald-400/10 text-emerald-700' : 'bg-rose-400/10 text-rose-700'
                                    }`}>
                                    {user.status}
                                </span>
                            </div>

                            <div className="flex items-center gap-5 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/30">
                                    {user.name.charAt(0)}
                                </div>
                                <div className="pr-12">
                                    <div className="text-lg font-black text-slate-800 leading-tight tracking-tight">{user.name}</div>
                                    <div className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wide">{user.designation}</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="p-3 rounded-2xl bg-white/40 border border-white/40">
                                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Role</div>
                                    <div className="text-sm font-bold text-slate-700">{user.role}</div>
                                </div>
                                <div className="p-3 rounded-2xl bg-white/40 border border-white/40">
                                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Department</div>
                                    <div className="text-sm font-bold text-slate-700">{user.department}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button onClick={() => { setSelectedUser(user); setIsEditModalOpen(true); }} className="flex-1 py-3.5 bg-white/60 hover:bg-white text-indigo-600 rounded-xl text-xs font-black uppercase tracking-wider transition-all border border-white/60 shadow-sm flex items-center justify-center gap-2">
                                    <Edit2 className="w-4 h-4" /> Edit
                                </button>
                                <button onClick={() => handleToggleUserStatus(user)} className={`flex-1 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider transition-colors border border-white/60 shadow-sm flex items-center justify-center gap-2 ${user.status === 'Active' ? 'bg-white/60 hover:bg-white text-rose-600' : 'bg-white/60 hover:bg-white text-emerald-600'}`}>
                                    {user.status === 'Active' ? <><PowerOff className="w-4 h-4" /> Disable</> : <><Power className="w-4 h-4" /> Enable</>}
                                </button>
                                <button onClick={() => { setSelectedUser(user); setIsDeleteModalOpen(true); }} className="p-3.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors border border-rose-100">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                    {filteredUsers.length === 0 && (
                        <div className="text-center py-12 text-slate-400 italic">No users found</div>
                    )}
                </div>
            </div>

            {/* Add User Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl max-w-2xl w-full p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-slate-800">Add New User</h2>
                            <button onClick={() => { setIsAddModalOpen(false); setFormErrors({}); }} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                                <X className="w-5 h-5 text-slate-600" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateUser} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="label">Full Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className={`input w-full ${formErrors.name ? 'border-rose-500' : ''}`}
                                        placeholder="John Doe"
                                    />
                                    {formErrors.name && <p className="text-rose-600 text-xs mt-1">{formErrors.name}</p>}
                                </div>

                                <div>
                                    <label className="label">Email Address *</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className={`input w-full ${formErrors.email ? 'border-rose-500' : ''}`}
                                        placeholder="john@company.com"
                                    />
                                    {formErrors.email && <p className="text-rose-600 text-xs mt-1">{formErrors.email}</p>}
                                </div>

                                <div>
                                    <label className="label">Role *</label>
                                    <select
                                        required
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        className="input w-full"
                                    >
                                        <option value="Employee">Employee</option>
                                        <option value="Sales">Sales/CRM User</option>
                                        <option value="Manager">Manager</option>
                                        <option value="HR">HR</option>
                                        <option value="Admin">Admin</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="label">Department</label>
                                    <input
                                        type="text"
                                        value={formData.department}
                                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                        className="input w-full"
                                        placeholder="Engineering"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="label">Designation</label>
                                    <input
                                        type="text"
                                        value={formData.designation}
                                        onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                                        className="input w-full"
                                        placeholder="Software Engineer"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => { setIsAddModalOpen(false); setFormErrors({}); }} className="btn btn-secondary flex-1 py-3">
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary flex-1 py-3">
                                    Create User
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Credentials Modal */}
            {isCredentialsModalOpen && newCredentials && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl max-w-md w-full p-8">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Check className="w-8 h-8 text-emerald-600" />
                            </div>
                            <h2 className="text-2xl font-black text-slate-800">Credentials Created!</h2>
                            <p className="text-slate-600 mt-2 text-sm">Save these credentials securely. Password won't be shown again.</p>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="label">Email</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newCredentials.email}
                                        readOnly
                                        className="input flex-1"
                                    />
                                    <button onClick={() => copyToClipboard(newCredentials.email, 'Email')} className="btn btn-secondary px-4">
                                        <Copy className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="label">Generated Password</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newCredentials.password}
                                        readOnly
                                        className="input flex-1 font-mono font-bold text-indigo-600"
                                    />
                                    <button onClick={() => copyToClipboard(newCredentials.password, 'Password')} className="btn btn-secondary px-4">
                                        <Copy className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button onClick={() => addToast('Download feature coming soon!', 'info')} className="btn btn-secondary flex-1 py-3">
                                <Download className="w-4 h-4 mr-2" /> Download
                            </button>
                            <button onClick={() => addToast('Email sent! (Mock)', 'success')} className="btn btn-secondary flex-1 py-3">
                                <Mail className="w-4 h-4 mr-2" /> Send Email
                            </button>
                        </div>

                        <button onClick={() => { setIsCredentialsModalOpen(false); setNewCredentials(null); }} className="btn btn-primary w-full py-3 mt-3">
                            Done
                        </button>
                    </div>
                </div>
            )}

            {/* Edit User Modal */}
            {isEditModalOpen && selectedUser && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl max-w-2xl w-full p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-slate-800">Edit User</h2>
                            <button onClick={() => { setIsEditModalOpen(false); setSelectedUser(null); }} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                                <X className="w-5 h-5 text-slate-600" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="label">Full Name</label>
                                    <input
                                        type="text"
                                        value={selectedUser.name}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                                        className="input w-full"
                                    />
                                </div>

                                <div>
                                    <label className="label">Email (Read-only)</label>
                                    <input
                                        type="email"
                                        value={selectedUser.email}
                                        disabled
                                        className="input w-full bg-slate-100 cursor-not-allowed"
                                    />
                                </div>

                                <div>
                                    <label className="label">Role</label>
                                    <select
                                        value={selectedUser.role}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                                        className="input w-full"
                                    >
                                        <option value="Employee">Employee</option>
                                        <option value="Sales">Sales/CRM User</option>
                                        <option value="Manager">Manager</option>
                                        <option value="HR">HR</option>
                                        <option value="Admin">Admin</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="label">Department</label>
                                    <input
                                        type="text"
                                        value={selectedUser.department}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, department: e.target.value })}
                                        className="input w-full"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="label">Designation</label>
                                    <input
                                        type="text"
                                        value={selectedUser.designation}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, designation: e.target.value })}
                                        className="input w-full"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button onClick={() => { setIsEditModalOpen(false); setSelectedUser(null); }} className="btn btn-secondary flex-1 py-3">
                                    Cancel
                                </button>
                                <button onClick={handleEditUser} className="btn btn-primary flex-1 py-3">
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => { setIsDeleteModalOpen(false); setSelectedUser(null); }}
                onConfirm={handleDeleteUser}
                title="Delete User?"
                message={`Are you sure you want to delete ${selectedUser?.name}? This action cannot be undone.`}
                confirmText="Delete"
                type="danger"
            />
        </div>
    );
};

export default UserManagement;
