import React, { useState } from 'react';
import { Shield, Save, CheckCircle } from 'lucide-react';

const RolesPermissions = () => {
    const [selectedRole, setSelectedRole] = useState('Admin');
    const [permissions, setPermissions] = useState({
        Admin: {
            viewEmployees: true,
            editEmployees: true,
            approveLeaves: true,
            approveAttendance: true,
            viewCRM: true,
            exportReports: true,
            editSettings: true,
            viewSecurityLogs: true
        },
        HR: {
            viewEmployees: true,
            editEmployees: true,
            approveLeaves: true,
            approveAttendance: true,
            viewCRM: false,
            exportReports: true,
            editSettings: false,
            viewSecurityLogs: false
        },
        Manager: {
            viewEmployees: true,
            editEmployees: false,
            approveLeaves: true,
            approveAttendance: false,
            viewCRM: true,
            exportReports: false,
            editSettings: false,
            viewSecurityLogs: false
        },
        Sales: {
            viewEmployees: false,
            editEmployees: false,
            approveLeaves: false,
            approveAttendance: false,
            viewCRM: true,
            exportReports: false,
            editSettings: false,
            viewSecurityLogs: false
        },
        Employee: {
            viewEmployees: false,
            editEmployees: false,
            approveLeaves: false,
            approveAttendance: false,
            viewCRM: false,
            exportReports: false,
            editSettings: false,
            viewSecurityLogs: false
        }
    });

    const roles = ['Admin', 'HR', 'Manager', 'Sales', 'Employee'];

    const permissionLabels = {
        viewEmployees: 'View Employees',
        editEmployees: 'Edit Employees',
        approveLeaves: 'Approve Leaves',
        approveAttendance: 'Approve Attendance',
        viewCRM: 'View CRM',
        exportReports: 'Export Reports',
        editSettings: 'Edit Settings',
        viewSecurityLogs: 'View Security Logs'
    };

    const handleToggle = (permission) => {
        setPermissions({
            ...permissions,
            [selectedRole]: {
                ...permissions[selectedRole],
                [permission]: !permissions[selectedRole][permission]
            }
        });
    };

    const handleSave = () => {
        localStorage.setItem('cvs_permissions', JSON.stringify(permissions));
        alert('Permissions saved successfully!');
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Roles & <span className="text-indigo-600">Permissions.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Configure role-based access controls.</div>
                </div>

                <button onClick={handleSave} className="btn btn-primary px-8 h-12 rounded-xl">
                    <Save className="w-5 h-5 mr-2" /> Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Role Selection */}
                <div className="glass-layer p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Select Role</h3>
                    <div className="space-y-2">
                        {roles.map((role) => (
                            <button
                                key={role}
                                onClick={() => setSelectedRole(role)}
                                className={`w-full text-left px-5 py-4 rounded-2xl transition-all font-bold ${selectedRole === role
                                        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20'
                                        : 'bg-white/50 text-slate-600 hover:bg-white hover:text-indigo-600'
                                    }`}
                            >
                                {role}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Permissions Panel */}
                <div className="lg:col-span-2 glass-layer p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">Permissions for {selectedRole}</h3>
                            <div className="text-xs text-slate-500 mt-1">Toggle permissions for this role</div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {Object.entries(permissionLabels).map(([key, label]) => (
                            <div key={key} className="flex items-center justify-between p-4 bg-white/50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all">
                                <div className="flex items-center gap-3">
                                    {permissions[selectedRole][key] && (
                                        <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                                            <CheckCircle className="w-4 h-4" />
                                        </div>
                                    )}
                                    <div>
                                        <div className="text-sm font-bold text-slate-800">{label}</div>
                                        <div className="text-xs text-slate-500">
                                            {permissions[selectedRole][key] ? 'Enabled' : 'Disabled'}
                                        </div>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={permissions[selectedRole][key]}
                                        onChange={() => handleToggle(key)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RolesPermissions;
