import React from 'react';
import {
    Calendar,
    Plus,
    Clock,
    CheckCircle2,
    XCircle,
    MoreVertical,
    AlertCircle
} from 'lucide-react';

const MyLeaves = () => {
    const leaveQuota = [
        { type: 'Privilege Leave', total: 18, used: 4, color: 'indigo' },
        { type: 'Sick Leave', total: 12, used: 2, color: 'emerald' },
        { type: 'Casual Leave', total: 10, used: 3, color: 'rose' },
    ];

    const leaveHistory = [
        { date: '15 Jan 2026 - 16 Jan 2026', total: 2, type: 'Casual Leave', reason: 'Family event at home', status: 'Approved' },
        { date: '10 Jan 2026', total: 1, type: 'Sick Leave', reason: 'Health issues/Flu', status: 'Approved' },
        { date: '05 Jan 2026', total: 1, type: 'Privilege Leave', reason: 'Personal work', status: 'Rejected', note: 'Rejected due to critical project release.' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Leave <span className="text-indigo-600">Planner.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1 uppercase tracking-widest text-[10px] font-black">Manage your time off requests & balances</div>
                </div>

                <button className="btn-primary h-12 px-8 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 flex items-center gap-3">
                    <Plus className="w-4 h-4" /> Request Time Off
                </button>
            </div>

            {/* Quota Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {leaveQuota.map((leave, idx) => (
                    <div key={idx} className="glass-layer p-10 group hover:border-white transition-all duration-500 shadow-sm relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-${leave.color}-600/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-${leave.color}-600/10 transition-colors`}></div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">{leave.type}</div>
                        <div className="flex items-end justify-between relative z-10">
                            <div>
                                <div className="text-4xl font-[900] text-slate-800 tracking-tight leading-none mb-2">{leave.total - leave.used}</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Days Available</div>
                            </div>
                            <div className="text-right">
                                <div className="text-base font-black text-slate-800 tracking-tight leading-none mb-2">{leave.used}</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Days Used</div>
                            </div>
                        </div>
                        <div className="mt-8 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full bg-${leave.color}-600 rounded-full`}
                                style={{ width: `${(leave.used / leave.total) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Leave History */}
            <div className="glass-layer p-10">
                <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-10">Recent Leave Requests</h3>
                <div className="space-y-6">
                    {leaveHistory.map((leave, idx) => (
                        <div key={idx} className="p-8 bg-white/40 rounded-[2.5rem] border border-white hover:shadow-2xl hover:shadow-indigo-500/5 transition-all group">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                                <div className="flex items-center gap-8">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${leave.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' :
                                            leave.status === 'Rejected' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                                        }`}>
                                        {leave.status === 'Approved' ? <CheckCircle2 className="w-6 h-6" /> :
                                            leave.status === 'Rejected' ? <XCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                                    </div>
                                    <div>
                                        <div className="text-xl font-black text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors uppercase">{leave.type}</div>
                                        <div className="text-sm font-bold text-slate-400 mt-1">{leave.date} • {leave.total} Day(s)</div>
                                    </div>
                                </div>
                                <div className="flex-1 lg:max-w-md">
                                    <div className="text-sm text-slate-500 font-medium leading-relaxed italic">"{leave.reason}"</div>
                                    {leave.note && <div className="mt-2 text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-2">
                                        <AlertCircle className="w-3 h-3" /> MANAGER NOTE: {leave.note}
                                    </div>}
                                </div>
                                <div className="flex items-center justify-between lg:justify-end gap-6 border-t lg:border-t-0 pt-6 lg:pt-0">
                                    <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${leave.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                            leave.status === 'Rejected' ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                                        }`}>
                                        {leave.status}
                                    </span>
                                    <button className="w-10 h-10 flex items-center justify-center bg-white rounded-xl border border-slate-100 text-slate-400">
                                        <MoreVertical className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyLeaves;
