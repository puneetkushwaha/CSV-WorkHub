import React, { useState, useEffect } from 'react';
import { Plane, Calendar, Info, Clock, CheckCircle2, XCircle, MoreVertical, X, AlertTriangle } from 'lucide-react';

const Leaves = () => {
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [history, setHistory] = useState([]);
    const [statusFilter, setStatusFilter] = useState('All');
    const [quotas, setQuotas] = useState([]);

    // Form State
    const [leaveType, setLeaveType] = useState('Casual Leave');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [reason, setReason] = useState('');

    useEffect(() => {
        const savedHistory = localStorage.getItem('cvs_leave_history');
        const savedQuotas = localStorage.getItem('cvs_leave_quotas');

        if (savedHistory) setHistory(JSON.parse(savedHistory));
        else {
            const defaultHistory = [
                { id: 1, name: 'Aditya Raj', type: 'Sick Leave', range: 'Oct 10 - Oct 12', days: 3, status: 'Approved', appliedOn: 'Oct 08' },
                { id: 2, name: 'Priya Joshi', type: 'Casual Leave', range: 'Sep 24 - Sep 25', days: 2, status: 'Approved', appliedOn: 'Sep 20' },
                { id: 3, name: 'Rahul Verma', type: 'WFH Protocol', range: 'Sep 15', days: 1, status: 'Rejected', appliedOn: 'Sep 14' },
            ];
            setHistory(defaultHistory);
            localStorage.setItem('cvs_leave_history', JSON.stringify(defaultHistory));
        }

        if (savedQuotas) setQuotas(JSON.parse(savedQuotas));
        else {
            const defaultQuotas = [
                { label: 'Casual Balance', total: 12, used: 4, color: 'indigo' },
                { label: 'Sick Balance', total: 8, used: 2, color: 'emerald' },
                { label: 'Annual Balance', total: 15, used: 10, color: 'purple' },
                { label: 'WFH Allocation', total: 24, used: 5, color: 'amber' },
            ];
            setQuotas(defaultQuotas);
            localStorage.setItem('cvs_leave_quotas', JSON.stringify(defaultQuotas));
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!startDate || !endDate) return;

        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

        const newRequest = {
            id: Date.now(),
            name: 'Self (Employee)',
            type: leaveType,
            range: `${start.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}`,
            days: diffDays,
            status: 'Pending',
            appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
        };

        const updatedHistory = [newRequest, ...history];
        setHistory(updatedHistory);
        localStorage.setItem('cvs_leave_history', JSON.stringify(updatedHistory));

        // Update Quota (Optional: only if you want to subtract pending, but usually wait for approval)
        // For this demo, we'll update immediately to show functionality
        const quotaType = leaveType.split(' ')[0] + ' Balance';
        const updatedQuotas = quotas.map(q =>
            q.label === quotaType || (leaveType === 'WFH Protocol' && q.label === 'WFH Allocation')
                ? { ...q, used: q.used + diffDays }
                : q
        );
        setQuotas(updatedQuotas);
        localStorage.setItem('cvs_leave_quotas', JSON.stringify(updatedQuotas));

        setIsApplyModalOpen(false);
        setStartDate('');
        setEndDate('');
        setReason('');
    };

    const handleSimulateRequest = () => {
        const names = ['Sneha Kapur', 'Vikram Singh', 'Ishita Dayal', 'Rahul Sharma', 'Anjali Gupta'];
        const types = ['Sick Leave', 'Casual Leave', 'WFH Protocol'];

        const newRequests = [];
        for (let i = 0; i < 4; i++) {
            const name = names[Math.floor(Math.random() * names.length)];
            const type = types[Math.floor(Math.random() * types.length)];

            newRequests.push({
                id: Date.now() + i,
                name: name,
                type: type,
                range: `Nov 0${i + 1} - Nov 0${i + 3}`,
                days: 3,
                status: 'Pending',
                appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
            });
        }

        const updated = [...newRequests, ...history];
        setHistory(updated);
        localStorage.setItem('cvs_leave_history', JSON.stringify(updated));
        setIsReviewModalOpen(true);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Leave <span className="text-indigo-600">Management.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Manage employee time-off and leave requests.</div>
                </div>
                <div className="flex items-center gap-4">
                    {history.filter(h => h.status === 'Pending' && h.name !== 'Self (Employee)').length > 0 ? (
                        <button
                            onClick={() => setIsReviewModalOpen(true)}
                            className="btn btn-secondary h-12 px-6 rounded-xl text-xs font-black uppercase tracking-widest border-indigo-200 text-indigo-700 bg-indigo-50/50 hover:bg-indigo-100 transition-all flex items-center gap-3 animate-in zoom-in-95"
                        >
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-600"></span>
                            </span>
                            Review Requests ({history.filter(h => h.status === 'Pending' && h.name !== 'Self (Employee)').length})
                        </button>
                    ) : (
                        <button
                            onClick={handleSimulateRequest}
                            className="btn btn-secondary h-12 px-6 rounded-xl text-xs font-black uppercase tracking-widest border-indigo-100 text-indigo-600 hover:bg-indigo-50 transition-all"
                        >
                            Simulate Incoming Requests
                        </button>
                    )}
                    <button
                        onClick={() => setIsApplyModalOpen(true)}
                        className="btn btn-primary h-12 px-8 rounded-xl"
                    >
                        <Plane className="w-5 h-5 mr-2" /> Request Time Off
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2 bg-indigo-50/50 self-start px-4 py-1.5 rounded-full border border-indigo-100">
                <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest leading-none">Employee & HR Dashboard</span>
            </div>

            {/* Quotas */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {quotas.map((q, i) => (
                    <div key={i} className="card p-8 group hover:border-indigo-100 transition-all font-bold">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{q.label}</div>
                        <div className="flex items-end justify-between">
                            <div>
                                <span className="text-3xl font-[900] text-slate-800 tracking-tight">{Math.max(0, q.total - q.used)}</span>
                                <span className="text-slate-400 text-[10px] font-black uppercase ml-2 tracking-widest">Available</span>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-col gap-2">
                            <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <span>UNITS USED</span>
                                <span>{q.used} / {q.total}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                                <div
                                    className={`h-full transition-all duration-1000 ${q.color === 'indigo' ? 'bg-indigo-600' :
                                        q.color === 'emerald' ? 'bg-emerald-500' :
                                            q.color === 'purple' ? 'bg-purple-500' : 'bg-amber-500'
                                        }`}
                                    style={{ width: `${Math.min(100, (q.used / q.total) * 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-layer overflow-hidden shadow-sm border-white/60">
                    <div className="p-6 border-b border-slate-100/50 flex items-center justify-between bg-slate-50/30">
                        <h3 className="font-black text-slate-800 text-[11px] uppercase tracking-[0.2em]">Request History</h3>
                        <div className="flex gap-4 items-center">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</span>
                            <select
                                className="bg-white border border-slate-200 text-[10px] font-black uppercase rounded-lg px-4 py-1.5 outline-none tracking-widest"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Statuses</option>
                                <option value="Approved">Approved Only</option>
                                <option value="Declined">Declined Only</option>
                                <option value="On Hold">On Hold Only</option>
                            </select>
                            <select className="bg-white border border-slate-200 text-[10px] font-black uppercase rounded-lg px-4 py-1.5 outline-none tracking-widest ml-4">
                                <option>CYCLE 2024</option>
                                <option>CYCLE 2023</option>
                            </select>
                        </div>
                    </div>
                    <div className="overflow-x-auto custom-scrollbar">
                        <table className="w-full text-left">
                            <thead className="bg-white/40 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100/50">
                                <tr>
                                    <th className="px-8 py-5">Employee Name</th>
                                    <th className="px-6 py-5">Leave Type</th>
                                    <th className="px-6 py-5">Dates</th>
                                    <th className="px-6 py-5">Days</th>
                                    <th className="px-8 py-5 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100/50">
                                {history.filter(h => h.status !== 'Pending' && (statusFilter === 'All' || h.status === statusFilter)).length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-8 py-10 text-center text-slate-400 font-bold text-sm">No processed records found.</td>
                                    </tr>
                                ) : (
                                    history
                                        .filter(h => h.status !== 'Pending' && (statusFilter === 'All' || h.status === statusFilter))
                                        .slice(0, 10)
                                        .map((leave, i) => (
                                            <tr key={i} className="hover:bg-white/60 transition-all group font-bold">
                                                <td className="px-8 py-6">
                                                    <div className="text-[15px] font-[800] text-slate-800 leading-tight">{leave.name}</div>
                                                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Employee</div>
                                                </td>
                                                <td className="px-6 py-6 text-sm text-slate-500">{leave.type}</td>
                                                <td className="px-6 py-6 text-sm text-slate-500">{leave.range}</td>
                                                <td className="px-6 py-6 text-sm text-slate-800">{leave.days}D</td>
                                                <td className="px-8 py-6 text-right">
                                                    <span className={`px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest uppercase border ${leave.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                        leave.status === 'Rejected' || leave.status === 'Declined' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                                            'bg-amber-50 text-amber-700 border-amber-100 animate-pulse'
                                                        }`}>
                                                        {leave.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                )
                                }
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="card p-8 border-l-4 border-l-indigo-600">
                        <div className="flex gap-4">
                            <div className="shrink-0 w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                <Info className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-800 text-sm mb-1 uppercase tracking-tight">Holiday Pulse</h4>
                                <p className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-tighter">Next Cycle: Diwali (Oct 31)</p>
                                <button className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 tracking-widest uppercase">Full Timeline →</button>
                            </div>
                        </div>
                    </div>

                    <div className="card p-8">
                        <h4 className="font-black text-slate-800 text-[11px] uppercase tracking-widest mb-6">Protocol Guidelines</h4>
                        <ul className="space-y-4">
                            {[
                                { text: 'Apply 48h before casual leave.', icon: Clock },
                                { text: 'Medical certificate for 3+ sick days.', icon: Info },
                                { text: 'Manager approval for WFH.', icon: CheckCircle2 },
                            ].map((item, i) => (
                                <li key={i} className="flex gap-4 text-xs font-bold text-slate-500 leading-tight">
                                    <item.icon className="w-4 h-4 shrink-0 text-slate-300" />
                                    <span>{item.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Apply Leave Modal */}
            {isApplyModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
                    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-500" onClick={() => setIsApplyModalOpen(false)}></div>
                    <form onSubmit={handleSubmit} className="bg-white/95 modal-theme rounded-[2.5rem] shadow-2xl w-full max-w-xl relative z-10 border border-white p-2 animate-in zoom-in-95 duration-300 overflow-hidden">
                        <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Apply for Leave</h3>
                                <div className="text-slate-400 font-bold mt-1 text-[10px] uppercase tracking-widest">New Entry Request</div>
                            </div>
                            <button type="button" onClick={() => setIsApplyModalOpen(false)} className="w-12 h-12 bg-white border border-slate-100 hover:bg-rose-50 hover:text-rose-500 rounded-xl flex items-center justify-center transition-all shadow-sm group">
                                <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                            </button>
                        </div>

                        <div className="p-10 space-y-8">
                            <div className="space-y-2">
                                <label className="label">Leave Type</label>
                                <select
                                    className="input appearance-none bg-slate-50 font-bold"
                                    value={leaveType}
                                    onChange={(e) => setLeaveType(e.target.value)}
                                >
                                    <option>Casual Leave</option>
                                    <option>Sick Leave</option>
                                    <option>Annual Leave</option>
                                    <option>WFH Protocol</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="label">Start Date</label>
                                    <input
                                        type="date"
                                        className="input font-bold"
                                        required
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="label">End Date</label>
                                    <input
                                        type="date"
                                        className="input font-bold"
                                        required
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="label">Reason</label>
                                <textarea
                                    className="input h-32 resize-none pt-4 font-bold"
                                    placeholder="Brief explanation for leave..."
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <div className="flex items-center justify-end gap-6 pt-4">
                                <button type="button" onClick={() => setIsApplyModalOpen(false)} className="text-xs font-black text-slate-400 hover:text-slate-900 transition-all uppercase tracking-widest">Cancel</button>
                                <button type="submit" className="btn-primary h-14 px-10 rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all uppercase tracking-widest text-xs font-black">
                                    Submit Request
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            {/* Review Queue Modal */}
            {isReviewModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
                    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setIsReviewModalOpen(false)}></div>
                    <div className="bg-white modal-theme rounded-[2.5rem] shadow-2xl w-full max-w-4xl relative z-10 border border-white p-2 animate-in zoom-in-95 duration-300 overflow-hidden flex flex-col max-h-[80vh]">
                        <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Review Queue</h3>
                                <div className="text-indigo-600 font-bold mt-1 text-[10px] uppercase tracking-widest flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></div>
                                    {history.filter(h => h.status === 'Pending' && h.name !== 'Self (Employee)').length} Pending Requests
                                </div>
                            </div>
                            <button onClick={() => setIsReviewModalOpen(false)} className="w-12 h-12 bg-white border border-slate-100 hover:bg-rose-50 hover:text-rose-500 rounded-xl flex items-center justify-center transition-all shadow-sm group">
                                <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                            {history.filter(h => h.status === 'Pending' && h.name !== 'Self (Employee)').length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-20 text-center">
                                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                                        <CheckCircle2 className="w-10 h-10 text-slate-200" />
                                    </div>
                                    <h4 className="text-lg font-black text-slate-400 uppercase tracking-widest">All caught up!</h4>
                                    <p className="text-sm font-bold text-slate-300 mt-2">No pending requests to review.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {history.filter(h => h.status === 'Pending' && h.name !== 'Self (Employee)').map((req) => (
                                        <div key={req.id} className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-600/5 transition-all">
                                            <div className="flex items-center gap-6">
                                                <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-indigo-600 font-extrabold shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                                    {req.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="text-lg font-black text-slate-800">{req.name}</div>
                                                    <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                                                        <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{req.type}</span>
                                                        <span>•</span>
                                                        <span>{req.days} Days ({req.range})</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => {
                                                        const updated = history.map(h => h.id === req.id ? { ...h, status: 'Approved' } : h);
                                                        setHistory(updated);
                                                        localStorage.setItem('cvs_leave_history', JSON.stringify(updated));
                                                    }}
                                                    className="h-11 px-6 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 active:scale-95 transition-all"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        const updated = history.map(h => h.id === req.id ? { ...h, status: 'Declined' } : h);
                                                        setHistory(updated);
                                                        localStorage.setItem('cvs_leave_history', JSON.stringify(updated));
                                                    }}
                                                    className="h-11 px-6 bg-rose-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-700 shadow-lg shadow-rose-600/20 active:scale-95 transition-all"
                                                >
                                                    Decline
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex justify-center">
                            <button onClick={() => setIsReviewModalOpen(false)} className="text-xs font-black text-slate-400 hover:text-slate-900 transition-all uppercase tracking-widest">
                                Close Queue
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Leaves;
