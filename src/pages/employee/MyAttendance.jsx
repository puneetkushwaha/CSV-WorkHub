import React from 'react';
import {
    Clock,
    Calendar,
    ArrowUpRight,
    TrendingUp,
    MoreHorizontal,
    PlayCircle,
    CheckCircle2
} from 'lucide-react';

const MyAttendance = () => {
    const attendanceData = [
        { date: '24 Jan 2026', checkIn: '09:05 AM', checkOut: '06:12 PM', hours: '09h 07m', status: 'On-Time' },
        { date: '23 Jan 2026', checkIn: '09:12 AM', checkOut: '06:30 PM', hours: '09h 18m', status: 'On-Time' },
        { date: '22 Jan 2026', checkIn: '08:55 AM', checkOut: '05:55 PM', hours: '09h 00m', status: 'On-Time' },
        { date: '21 Jan 2026', checkIn: '09:45 AM', checkOut: '06:45 PM', hours: '09h 00m', status: 'Late' },
        { date: '20 Jan 2026', checkIn: '09:02 AM', checkOut: '06:05 PM', hours: '09h 03m', status: 'On-Time' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Attendance <span className="text-indigo-600">Logs.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1 uppercase tracking-widest text-[10px] font-black">Track your daily work hours & consistency</div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="h-12 px-8 rounded-xl bg-emerald-500 text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 flex items-center gap-3 hover:scale-105 active:scale-95 transition-all">
                        <PlayCircle className="w-4 h-4" /> Clock In Now
                    </button>
                </div>
            </div>

            {/* Attendance Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="Monthly Attendance" value="94.2%" sub="Target: 90%" icon={Clock} color="indigo" />
                <StatCard label="Total Work Hours" value="164h" sub="This Month" icon={Clock} color="emerald" />
                <StatCard label="Late Arrivals" value="02" sub="Action Needed" icon={Clock} color="rose" />
                <StatCard label="Overtime" value="12h" sub="Bonus Applied" icon={Clock} color="amber" />
            </div>

            {/* Attendance Table */}
            <div className="glass-layer overflow-hidden border-white/60">
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-100/50">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Work Date</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Check In</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Check Out</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Duration</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                                <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100/50">
                            {attendanceData.map((log, idx) => (
                                <tr key={idx} className="hover:bg-white/40 transition-all group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <Calendar className="w-4 h-4 text-slate-300" />
                                            <span className="text-sm font-bold text-slate-700">{log.date}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 transition-all">
                                        <div className="text-sm font-black text-slate-800 tracking-tight">{log.checkIn}</div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <div className="text-sm font-black text-slate-800 tracking-tight">{log.checkOut}</div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <div className="text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg inline-block uppercase tracking-tight">{log.hours}</div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wide uppercase border ${log.status === 'On-Time' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'
                                            }`}>
                                            {log.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 rounded-xl hover:bg-white hover:text-indigo-600 transition-all shadow-sm border border-transparent hover:border-slate-100">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ label, value, sub, color }) => (
    <div className="glass-layer p-8 flex flex-col group hover:border-white transition-all duration-500 shadow-sm">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-${color}-600 bg-${color}-50 mb-6 transition-transform duration-500 group-hover:scale-110`}>
            <Clock className="w-6 h-6" />
        </div>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</div>
        <div className="text-3xl font-[900] text-slate-800 tracking-tight mb-2">{value}</div>
        <div className="text-[11px] font-bold text-slate-500 tracking-tight">{sub}</div>
    </div>
);

export default MyAttendance;
