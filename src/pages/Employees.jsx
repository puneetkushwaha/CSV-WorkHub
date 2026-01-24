import React, { useState, useEffect } from 'react';
import {
    Users,
    Search,
    Plus,
    Filter,
    MoreHorizontal,
    Mail,
    LayoutGrid,
    List,
    Download,
    X,
    UserCircle,
    DownloadCloud,
    Trash2,
    ShieldAlert,
    Eye,
    History,
    MessageSquare
} from 'lucide-react';

const Employees = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All Departments');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [workModeFilter, setWorkModeFilter] = useState('All Modes');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [viewType, setViewType] = useState('list');
    const [employees, setEmployees] = useState([]);

    // Form State
    const [newName, setNewName] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [newPhone, setNewPhone] = useState('');
    const [newDept, setNewDept] = useState('Engineering');
    const [newDesignation, setNewDesignation] = useState('');
    const [newMode, setNewMode] = useState('Office');
    const [newShift, setNewShift] = useState('General (10:00 - 19:00)');
    const [newJoiningDate, setNewJoiningDate] = useState(new Date().toISOString().split('T')[0]);
    const [newStatus, setNewStatus] = useState('Active');

    useEffect(() => {
        const saved = localStorage.getItem('cvs_employees');
        if (saved) setEmployees(JSON.parse(saved));
        else {
            const defaultEmployees = [
                { id: 1, name: 'Aditya Raj', email: 'aditya@workhub.in', department: 'Engineering', designation: 'Sr. Frontend Developer', status: 'Active', workMode: 'Remote', avatar: 'A', phone: '+91 98765 43210', shift: 'General (10:00 - 19:00)', joiningDate: '2025-10-12' },
                { id: 2, name: 'Priya Joshi', email: 'priya@workhub.in', department: 'HR', designation: 'Talent Acquisition', status: 'Active', workMode: 'Office', avatar: 'P', phone: '+91 98765 43211', shift: 'General (10:00 - 19:00)', joiningDate: '2025-11-05' },
                { id: 3, name: 'Rahul Verma', email: 'rahul@workhub.in', department: 'Product', designation: 'Product Manager', status: 'Active', workMode: 'Hybrid', avatar: 'R', phone: '+91 98765 43212', shift: 'Morning (08:00 - 17:00)', joiningDate: '2025-12-01' },
                { id: 4, name: 'Sneha Kapur', email: 'sneha@workhub.in', department: 'Marketing', designation: 'Content Strategist', status: 'Active', workMode: 'Office', avatar: 'S', phone: '+91 98765 43213', shift: 'General (10:00 - 19:00)', joiningDate: '2026-01-10' },
                { id: 5, name: 'Vikram Singh', email: 'vikram@workhub.in', department: 'Sales', designation: 'Business Development', status: 'Active', workMode: 'Remote', avatar: 'V', phone: '+91 98765 43214', shift: 'Night (22:00 - 07:00)', joiningDate: '2026-01-15' },
                { id: 6, name: 'Ishita Dayal', email: 'ishita@workhub.in', department: 'Design', designation: 'UI/UX Designer', status: 'Active', workMode: 'Hybrid', avatar: 'I', phone: '+91 98765 43215', shift: 'General (10:00 - 19:00)', joiningDate: '2026-01-20' },
            ];
            setEmployees(defaultEmployees);
            localStorage.setItem('cvs_employees', JSON.stringify(defaultEmployees));
        }
    }, []);

    const handleAddOrEditEmployee = (e) => {
        e.preventDefault();
        if (isEditMode && selectedEmployee) {
            const updated = employees.map(emp =>
                emp.id === selectedEmployee.id
                    ? { ...emp, name: newName, email: newEmail, phone: newPhone, department: newDept, designation: newDesignation, workMode: newMode, shift: newShift, joiningDate: newJoiningDate, status: newStatus, avatar: newName.charAt(0).toUpperCase() }
                    : emp
            );
            setEmployees(updated);
            localStorage.setItem('cvs_employees', JSON.stringify(updated));
            setIsModalOpen(false);
            setIsDetailsModalOpen(true);
            setSelectedEmployee({ ...selectedEmployee, name: newName, email: newEmail, phone: newPhone, department: newDept, designation: newDesignation, workMode: newMode, shift: newShift, joiningDate: newJoiningDate, status: newStatus });
        } else {
            const newEmp = {
                id: Date.now(),
                name: newName,
                email: newEmail,
                phone: newPhone,
                department: newDept,
                designation: newDesignation,
                status: newStatus,
                workMode: newMode,
                shift: newShift,
                joiningDate: newJoiningDate,
                avatar: newName.charAt(0).toUpperCase()
            };

            const updated = [...employees, newEmp];
            setEmployees(updated);
            localStorage.setItem('cvs_employees', JSON.stringify(updated));
            setIsModalOpen(false);
        }

        resetForm();
    };

    const resetForm = () => {
        setNewName('');
        setNewEmail('');
        setNewPhone('');
        setNewDesignation('');
        setNewDept('Engineering');
        setNewMode('Office');
        setNewShift('General (10:00 - 19:00)');
        setNewJoiningDate(new Date().toISOString().split('T')[0]);
        setNewStatus('Active');
    };

    const openEditModal = (emp) => {
        setIsEditMode(true);
        setSelectedEmployee(emp);
        setNewName(emp.name);
        setNewEmail(emp.email);
        setNewPhone(emp.phone || '');
        setNewDept(emp.department);
        setNewDesignation(emp.designation);
        setNewMode(emp.workMode);
        setNewShift(emp.shift || 'General (10:00 - 19:00)');
        setNewJoiningDate(emp.joiningDate || new Date().toISOString().split('T')[0]);
        setNewStatus(emp.status);
        setIsModalOpen(true);
    };

    const openDetailsModal = (emp) => {
        setSelectedEmployee(emp);
        setIsDetailsModalOpen(true);
    };

    const handleCSVExport = () => {
        const headers = ['ID', 'Name', 'Email', 'Department', 'Designation', 'Status', 'Work Mode'];
        const rows = employees.map(e => [
            `EID-${e.id.toString().slice(-6)}`,
            e.name,
            e.email,
            e.department,
            e.designation,
            e.status,
            e.workMode
        ]);

        const csvContent = [headers, ...rows].map(r => r.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CVS_Workforce_Export_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to terminate this asset registry?')) {
            const updated = employees.filter(e => e.id !== id);
            setEmployees(updated);
            localStorage.setItem('cvs_employees', JSON.stringify(updated));
        }
    };

    const filteredEmployees = employees.filter(emp => {
        const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = departmentFilter === 'All Departments' || emp.department === departmentFilter;
        const matchesStatus = statusFilter === 'All Status' || emp.status === statusFilter;
        const matchesMode = workModeFilter === 'All Modes' || emp.workMode === workModeFilter;
        return matchesSearch && matchesDept && matchesStatus && matchesMode;
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header Section */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Employee <span className="text-indigo-600">Directory.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Manage and monitor employee profiles and status.</div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex bg-white/60 p-1.5 rounded-2xl border border-white shadow-sm">
                        <button
                            className={`p-2.5 rounded-xl transition-all ${viewType === 'list' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                            onClick={() => setViewType('list')}
                        >
                            <List className="w-5 h-5" />
                        </button>
                        <button
                            className={`p-2.5 rounded-xl transition-all ${viewType === 'grid' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                            onClick={() => setViewType('grid')}
                        >
                            <LayoutGrid className="w-5 h-5" />
                        </button>
                    </div>
                    <button className="btn btn-primary h-12 px-6 rounded-xl text-sm" onClick={() => { setIsEditMode(false); setIsModalOpen(true); }}>
                        <Plus className="w-5 h-5 mr-2" /> Add Employee
                    </button>
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                <div className="relative w-full lg:w-96 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search employees by name or title..."
                        className="w-full bg-white/60 focus:bg-white border border-transparent focus:border-indigo-100 rounded-2xl pl-12 pr-4 py-3.5 text-sm font-bold shadow-sm outline-none transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-4 w-full lg:w-auto">
                    <select
                        className="h-12 px-5 bg-white border border-slate-100 rounded-xl text-sm font-bold text-slate-700 focus:border-indigo-200 focus:outline-none transition-all cursor-pointer min-w-[160px]"
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                    >
                        <option>All Departments</option>
                        <option>Engineering</option>
                        <option>HR</option>
                        <option>Product</option>
                        <option>Marketing</option>
                        <option>Sales</option>
                        <option>Design</option>
                    </select>
                    <select
                        className="h-12 px-5 bg-white border border-slate-100 rounded-xl text-sm font-bold text-slate-700 focus:border-indigo-200 focus:outline-none transition-all cursor-pointer min-w-[140px]"
                        value={workModeFilter}
                        onChange={(e) => setWorkModeFilter(e.target.value)}
                    >
                        <option>All Modes</option>
                        <option>Office</option>
                        <option>Remote</option>
                        <option>Hybrid</option>
                    </select>
                    <select
                        className="h-12 px-5 bg-white border border-slate-100 rounded-xl text-sm font-bold text-slate-700 focus:border-indigo-200 focus:outline-none transition-all cursor-pointer min-w-[140px]"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>
                    <button
                        onClick={handleCSVExport}
                        className="h-12 w-12 flex items-center justify-center bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm group"
                        title="Download CSV"
                    >
                        <DownloadCloud className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Content Display */}
            {viewType === 'list' ? (
                <div className="glass-layer overflow-hidden shadow-sm border-white/60">
                    <div className="overflow-x-auto custom-scrollbar">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50 border-b border-slate-100/50">
                                <tr>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Employee Name</th>
                                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Department</th>
                                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Role</th>
                                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                                    <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">Management</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100/50">
                                {filteredEmployees.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-8 py-10 text-center text-slate-400 font-bold text-sm uppercase tracking-widest">No matching employees found in registry.</td>
                                    </tr>
                                ) : (
                                    filteredEmployees.map((emp) => (
                                        <tr key={emp.id} className="hover:bg-white/40 transition-all group cursor-pointer" onClick={() => openDetailsModal(emp)}>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-lg shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                                                        {emp.avatar}
                                                    </div>
                                                    <div>
                                                        <div className="text-[15px] font-[800] text-slate-800 leading-tight">{emp.name}</div>
                                                        <div className="text-[11px] text-slate-400 font-bold tracking-tight">{emp.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-6 font-bold text-sm text-slate-700">
                                                {emp.department}
                                            </td>
                                            <td className="px-6 py-6 font-bold">
                                                <div className="text-[11px] text-indigo-600 font-black uppercase tracking-tight">{emp.designation}</div>
                                                <div className="flex items-center gap-1.5 mt-1 border-t border-slate-50 pt-1">
                                                    <span className="text-[9px] text-slate-400 uppercase tracking-tight">{emp.workMode}</span>
                                                    <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                                                    <span className="text-[9px] text-slate-400 uppercase tracking-tight">{emp.shift?.split(' ')[0]}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-6 font-bold text-sm text-slate-600">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-2 h-2 rounded-full ${emp.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : emp.status === 'On Notice' ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]' : 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]'}`}></div>
                                                    <span className="text-xs">{emp.status}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); openDetailsModal(emp); }}
                                                        className="w-10 h-10 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                                                        title="View Details"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); openEditModal(emp); }}
                                                        className="w-10 h-10 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                                                        title="Edit Profile"
                                                    >
                                                        <MoreHorizontal className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); handleDelete(emp.id); }}
                                                        className="w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                                                        title="Disable Account"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredEmployees.map((emp) => (
                        <div key={emp.id} onClick={() => openDetailsModal(emp)} className="card p-8 flex flex-col items-center text-center group hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-500/5 transition-all cursor-pointer">
                            <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-2xl mb-6 shadow-sm group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                                {emp.avatar}
                            </div>
                            <h4 className="text-xl font-black text-slate-800 tracking-tight leading-none mb-2">{emp.name}</h4>
                            <div className="text-[11px] font-black text-indigo-600 uppercase tracking-widest mb-6">{emp.designation}</div>

                            <div className="flex flex-col gap-2 w-full mb-8 font-bold">
                                <div className="px-4 py-2 bg-slate-50 rounded-xl text-[10px] text-slate-400 tracking-wider uppercase">{emp.department}</div>
                                <div className="px-4 py-2 bg-slate-50 rounded-xl text-[10px] text-slate-400 tracking-wider uppercase border border-slate-100/50">{emp.workMode} Entity</div>
                            </div>

                            <div className="w-full pt-6 border-t border-slate-100/50 grid grid-cols-2 gap-3">
                                <button onClick={(e) => { e.stopPropagation(); openEditModal(emp); }} className="py-2.5 bg-slate-50 hover:bg-indigo-600 hover:text-white rounded-xl transition-all text-[10px] font-black uppercase tracking-widest">Edit</button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleDelete(emp.id); }}
                                    className="py-2.5 bg-slate-50 hover:bg-rose-600 hover:text-white rounded-xl transition-all text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
                    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-500" onClick={() => setIsModalOpen(false)}></div>
                    <form onSubmit={handleAddOrEditEmployee} className="bg-white/95 modal-theme rounded-[2.5rem] shadow-2xl w-full max-w-2xl relative z-10 border border-white p-2 animate-in zoom-in-95 duration-300 overflow-hidden">
                        <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{isEditMode ? 'Edit Employee' : 'Add Employee'}</h3>
                                <div className="text-slate-400 font-bold mt-1 text-[10px] uppercase tracking-widest font-black">Employee Information System</div>
                            </div>
                            <button type="button" onClick={() => setIsModalOpen(false)} className="w-12 h-12 bg-white border border-slate-100 hover:bg-rose-50 hover:text-rose-500 rounded-xl flex items-center justify-center transition-all shadow-sm group">
                                <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                            </button>
                        </div>

                        <div className="p-10 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="label">Full Name</label>
                                    <input
                                        type="text"
                                        className="input font-bold"
                                        placeholder="Enter name"
                                        required
                                        value={newName}
                                        onChange={(e) => setNewName(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="label">Email Address</label>
                                    <input
                                        type="email"
                                        className="input font-bold"
                                        placeholder="email@company.com"
                                        required
                                        value={newEmail}
                                        onChange={(e) => setNewEmail(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="label">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="input font-bold"
                                        placeholder="+91 XXXXX XXXXX"
                                        value={newPhone}
                                        onChange={(e) => setNewPhone(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="label">Department</label>
                                    <select
                                        className="input appearance-none bg-slate-50 font-bold"
                                        value={newDept}
                                        onChange={(e) => setNewDept(e.target.value)}
                                    >
                                        <option>Engineering</option>
                                        <option>HR</option>
                                        <option>Product</option>
                                        <option>Marketing</option>
                                        <option>Sales</option>
                                        <option>Design</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="label">Designation</label>
                                    <input
                                        type="text"
                                        className="input font-bold"
                                        placeholder="Enter designation"
                                        required
                                        value={newDesignation}
                                        onChange={(e) => setNewDesignation(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="label">Work Mode</label>
                                    <select
                                        className="input appearance-none bg-slate-50 font-bold"
                                        value={newMode}
                                        onChange={(e) => setNewMode(e.target.value)}
                                    >
                                        <option>Office</option>
                                        <option>Remote</option>
                                        <option>Hybrid</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="label">Shift Timing</label>
                                    <select
                                        className="input appearance-none bg-slate-50 font-bold"
                                        value={newShift}
                                        onChange={(e) => setNewShift(e.target.value)}
                                    >
                                        <option>Morning (08:00 - 17:00)</option>
                                        <option>General (10:00 - 19:00)</option>
                                        <option>Night (22:00 - 07:00)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="label">Joining Date</label>
                                    <input
                                        type="date"
                                        className="input font-bold"
                                        value={newJoiningDate}
                                        onChange={(e) => setNewJoiningDate(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="label">Employment Status</label>
                                    <select
                                        className="input appearance-none bg-slate-50 font-bold"
                                        value={newStatus}
                                        onChange={(e) => setNewStatus(e.target.value)}
                                    >
                                        <option>Active</option>
                                        <option>On Notice</option>
                                        <option>Resigned</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-6 pt-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="text-xs font-black text-slate-400 hover:text-slate-900 transition-all uppercase tracking-widest">Cancel</button>
                                <button type="submit" className="btn-primary h-14 px-10 rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all text-xs font-black uppercase tracking-widest">
                                    {isEditMode ? 'Update Profile' : 'Save Employee'}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            {/* Details Modal */}
            {isDetailsModalOpen && selectedEmployee && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
                    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setIsDetailsModalOpen(false)}></div>
                    <div className="bg-white/95 modal-theme rounded-[3rem] shadow-2xl w-full max-w-2xl relative z-10 border border-white p-2 animate-in zoom-in-95 duration-300">
                        <div className="p-12">
                            <div className="flex justify-between items-start mb-10">
                                <div className="flex items-center gap-8">
                                    <div className="w-24 h-24 rounded-[2rem] bg-indigo-600 text-white flex items-center justify-center text-4xl font-black shadow-2xl shadow-indigo-600/30">
                                        {selectedEmployee.avatar}
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-[900] text-slate-800 tracking-tight">{selectedEmployee.name}</h2>
                                        <div className="flex items-center gap-3 mt-2">
                                            <span className="text-[11px] font-black text-indigo-600 uppercase tracking-widest">{selectedEmployee.designation}</span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{selectedEmployee.department}</span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => setIsDetailsModalOpen(false)} className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center hover:bg-rose-50 hover:text-rose-500 transition-all group">
                                    <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-6 mb-12">
                                <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Email Address</div>
                                    <div className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-slate-300" />
                                        {selectedEmployee.email}
                                    </div>
                                </div>
                                <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Phone Number</div>
                                    <div className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-slate-300" />
                                        {selectedEmployee.phone || '+91 94522 XXXXX'}
                                    </div>
                                </div>
                                <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Work Mode & Shift</div>
                                    <div className="text-sm font-bold text-slate-700">{selectedEmployee.workMode} • {selectedEmployee.shift || 'General'}</div>
                                </div>
                                <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Employee ID & Date</div>
                                    <div className="text-sm font-bold text-slate-700">EID-{selectedEmployee.id.toString().slice(-6)} • Join: {selectedEmployee.joiningDate || '2025-10-12'}</div>
                                </div>
                                <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 col-span-2">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Onboarding Status</div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-600 rounded-full w-[60%]"></div>
                                        </div>
                                        <span className="text-[10px] font-black text-indigo-600">60% COMPLETED</span>
                                    </div>
                                </div>
                                <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 col-span-2">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Employment Status</div>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${selectedEmployee.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : selectedEmployee.status === 'On Notice' ? 'bg-amber-500' : 'bg-rose-500'}`}></div>
                                        <span className="text-sm font-bold text-slate-700">{selectedEmployee.status}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-12">
                                <div className="flex items-center gap-2 mb-6">
                                    <History className="w-4 h-4 text-indigo-600" />
                                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Administrative Timeline</h3>
                                </div>
                                <div className="space-y-6 relative border-l-2 border-slate-100 ml-2 pl-8">
                                    <div className="relative">
                                        <div className="absolute -left-[37px] top-0 w-4 h-4 rounded-full bg-white border-4 border-indigo-600 shadow-sm"></div>
                                        <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">24 Jan 2026</div>
                                        <div className="text-xs font-black text-slate-800 tracking-tight">System Node Updated</div>
                                        <div className="text-[11px] text-slate-400 font-medium mt-1">Profile permissions sync for new Employee Module completed.</div>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[37px] top-0 w-4 h-4 rounded-full bg-white border-4 border-slate-200"></div>
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">20 Jan 2026</div>
                                        <div className="text-xs font-black text-slate-800 tracking-tight">Onboarding Phase Alpha</div>
                                        <div className="text-[11px] text-slate-400 font-medium mt-1">Initial credentials issued and department training scheduled.</div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-indigo-600/5 rounded-3xl border border-indigo-100 mb-12">
                                <div className="flex items-center gap-2 mb-4">
                                    <MessageSquare className="w-4 h-4 text-indigo-600" />
                                    <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Internal Management Notes</h4>
                                </div>
                                <textarea
                                    className="w-full bg-white border-white rounded-2xl p-4 text-sm font-medium text-slate-600 min-h-[100px] outline-none focus:border-indigo-100 transition-all shadow-sm placeholder:text-slate-300"
                                    placeholder="Add an internal note about this employee..."
                                ></textarea>
                                <div className="flex justify-end mt-4">
                                    <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20">Save Note</button>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => { setIsDetailsModalOpen(false); openEditModal(selectedEmployee); }}
                                    className="flex-1 btn-primary h-14 rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all text-sm font-black uppercase tracking-widest"
                                >
                                    Edit Profile
                                </button>
                                <button className="h-14 px-8 bg-slate-100 text-slate-400 rounded-2xl hover:bg-rose-600 hover:text-white transition-all text-xs font-black uppercase tracking-widest active:scale-95">
                                    Deactivate
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Employees;
