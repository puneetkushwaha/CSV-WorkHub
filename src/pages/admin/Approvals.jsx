import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Eye, Filter, Download, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { logAction, ACTIONS, MODULES } from '../../utils/auditLogger';
import { formatDateTime } from '../../utils/helpers';

const Approvals = () => {
    const [approvalList, setApprovalList] = useState([]);
    const [typeFilter, setTypeFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('Pending');
    const [selectedApproval, setSelectedApproval] = useState(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const { addToast } = useToast();

    useEffect(() => {
        loadApprovals();
    }, []);

    const loadApprovals = () => {
        try {
            const stored = JSON.parse(localStorage.getItem('cvs_approvals') || '[]');
            setApprovalList(stored);
        } catch (error) {
            console.error('Failed to load approvals:', error);
            addToast('Failed to load approvals', 'error');
        }
    };

    const saveApprovals = (updated) => {
        try {
            localStorage.setItem('cvs_approvals', JSON.stringify(updated));
            setApprovalList(updated);
            return true;
        } catch (error) {
            console.error('Failed to save approvals:', error);
            addToast('Failed to save changes', 'error');
            return false;
        }
    };

    const handleApprove = (approval) => {
        const updated = approvalList.map(a =>
            a.id === approval.id ? {
                ...a,
                status: 'Approved',
                approvedAt: new Date().toISOString()
            } : a
        );

        if (saveApprovals(updated)) {
            logAction(
                ACTIONS.APPROVAL_APPROVED,
                MODULES.APPROVALS,
                `Approved ${approval.type} request from ${approval.requestedBy}: ${approval.reason}`
            );
            addToast(`${approval.type} request approved!`, 'success');
        }
    };

    const handleReject = (approval) => {
        const updated = approvalList.map(a =>
            a.id === approval.id ? {
                ...a,
                status: 'Rejected',
                rejectedAt: new Date().toISOString()
            } : a
        );

        if (saveApprovals(updated)) {
            logAction(
                ACTIONS.APPROVAL_REJECTED,
                MODULES.APPROVALS,
                `Rejected ${approval.type} request from ${approval.requestedBy}: ${approval.reason}`
            );
            addToast(`${approval.type} request rejected!`, 'success');
        }
    };

    const exportApprovals = () => {
        const dataStr = JSON.stringify(filteredApprovals, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `approvals_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        addToast('Approvals exported successfully!', 'success');
    };

    const filteredApprovals = approvalList
        .filter(a => typeFilter === 'All' || a.type === typeFilter)
        .filter(a => statusFilter === 'All' || a.status === statusFilter);

    const stats = {
        total: approvalList.length,
        pending: approvalList.filter(a => a.status === 'Pending').length,
        approved: approvalList.filter(a => a.status === 'Approved').length,
        rejected: approvalList.filter(a => a.status === 'Rejected').length
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Approval <span className="text-indigo-600">Queue.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Review and approve pending requests.</div>
                </div>

                <div className="flex items-center gap-3">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="btn btn-secondary px-6 h-12 rounded-xl"
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="btn btn-secondary px-6 h-12 rounded-xl"
                    >
                        <option value="All">All Types</option>
                        <option value="Attendance">Attendance</option>
                        <option value="Leave">Leave</option>
                        <option value="Document">Document</option>
                    </select>

                    <button onClick={exportApprovals} className="btn btn-secondary px-6 h-12 rounded-xl">
                        <Download className="w-4 h-4 mr-2" /> Export
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Requests</div>
                    <div className="text-3xl font-extrabold text-slate-800">{stats.total}</div>
                </div>
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Pending</div>
                    <div className="text-3xl font-extrabold text-amber-600">{stats.pending}</div>
                </div>
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Approved</div>
                    <div className="text-3xl font-extrabold text-emerald-600">{stats.approved}</div>
                </div>
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Rejected</div>
                    <div className="text-3xl font-extrabold text-rose-600">{stats.rejected}</div>
                </div>
            </div>

            {/* Approvals Table */}
            <div className="glass-layer p-8 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Requested By</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Department</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Reason</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                <th className="text-right py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredApprovals.map((approval) => (
                                <tr key={approval.id} className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors">
                                    <td className="py-4 px-4 text-sm font-bold text-slate-800">{approval.id}</td>
                                    <td className="py-4 px-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${approval.type === 'Attendance' ? 'bg-blue-100 text-blue-600' :
                                                approval.type === 'Leave' ? 'bg-purple-100 text-purple-600' :
                                                    'bg-amber-100 text-amber-600'
                                            }`}>
                                            {approval.type}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4 text-sm font-bold text-slate-800">{approval.requestedBy}</td>
                                    <td className="py-4 px-4 text-sm text-slate-600">{approval.department}</td>
                                    <td className="py-4 px-4 text-sm text-slate-600 max-w-xs truncate">{approval.reason}</td>
                                    <td className="py-4 px-4 text-sm text-slate-600">{approval.date || formatDateTime(approval.requestedOn)}</td>
                                    <td className="py-4 px-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${approval.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' :
                                                approval.status === 'Rejected' ? 'bg-rose-100 text-rose-600' :
                                                    'bg-amber-100 text-amber-600'
                                            }`}>
                                            {approval.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4">
                                        {approval.status === 'Pending' ? (
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleApprove(approval)}
                                                    className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-all"
                                                    title="Approve"
                                                >
                                                    <CheckCircle className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleReject(approval)}
                                                    className="p-2 bg-rose-100 text-rose-600 rounded-lg hover:bg-rose-200 transition-all"
                                                    title="Reject"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => { setSelectedApproval(approval); setIsDetailsModalOpen(true); }}
                                                    className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-all"
                                                    title="View Details"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="text-right text-xs text-slate-400 font-semibold">
                                                {approval.status === 'Approved' && approval.approvedAt && `Approved on ${formatDateTime(approval.approvedAt).split(' ')[0]}`}
                                                {approval.status === 'Rejected' && approval.rejectedAt && `Rejected on ${formatDateTime(approval.rejectedAt).split(' ')[0]}`}
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {filteredApprovals.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="text-center py-12 text-slate-400 italic">No approvals found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Details Modal */}
            {isDetailsModalOpen && selectedApproval && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl max-w-2xl w-full p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-slate-800">Approval Details</h2>
                            <button onClick={() => { setIsDetailsModalOpen(false); setSelectedApproval(null); }} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                                <X className="w-5 h-5 text-slate-600" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Request ID</div>
                                    <div className="text-sm font-bold text-slate-800">{selectedApproval.id}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Type</div>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold inline-block ${selectedApproval.type === 'Attendance' ? 'bg-blue-100 text-blue-600' :
                                            selectedApproval.type === 'Leave' ? 'bg-purple-100 text-purple-600' :
                                                'bg-amber-100 text-amber-600'
                                        }`}>
                                        {selectedApproval.type}
                                    </span>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Requested By</div>
                                    <div className="text-sm font-bold text-slate-800">{selectedApproval.requestedBy}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Department</div>
                                    <div className="text-sm font-bold text-slate-800">{selectedApproval.department}</div>
                                </div>
                                <div className="col-span-2">
                                    <div className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Reason</div>
                                    <div className="text-sm text-slate-800">{selectedApproval.reason}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Date</div>
                                    <div className="text-sm text-slate-800">{selectedApproval.date}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Status</div>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold inline-block ${selectedApproval.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' :
                                            selectedApproval.status === 'Rejected' ? 'bg-rose-100 text-rose-600' :
                                                'bg-amber-100 text-amber-600'
                                        }`}>
                                        {selectedApproval.status}
                                    </span>
                                </div>
                            </div>

                            {selectedApproval.status === 'Pending' && (
                                <div className="flex gap-3 pt-4 border-t border-slate-100">
                                    <button
                                        onClick={() => { handleApprove(selectedApproval); setIsDetailsModalOpen(false); }}
                                        className="btn btn-primary flex-1 py-3"
                                    >
                                        <CheckCircle className="w-4 h-4 mr-2" /> Approve
                                    </button>
                                    <button
                                        onClick={() => { handleReject(selectedApproval); setIsDetailsModalOpen(false); }}
                                        className="btn bg-rose-600 text-white hover:bg-rose-700 flex-1 py-3"
                                    >
                                        <XCircle className="w-4 h-4 mr-2" /> Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Approvals;
