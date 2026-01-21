import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Globe, CheckCircle2, AlertCircle, PlayCircle, StopCircle, RefreshCcw } from 'lucide-react';

const Attendance = () => {
    const [employees, setEmployees] = useState([]);
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
    const [activeCount, setActiveCount] = useState(0);

    useEffect(() => {
        const savedEmps = localStorage.getItem('cvs_employees');
        let emps = savedEmps ? JSON.parse(savedEmps) : [];

        if (emps.length === 0) {
            emps = [
                { id: 101, name: 'Aditya Raj', designation: 'Sr. Engineer', department: 'Engineering' },
                { id: 102, name: 'Priya Joshi', designation: 'UI Designer', department: 'Design' },
                { id: 103, name: 'Rahul Verma', designation: 'Product Manager', department: 'Operations' },
            ];
        }

        // Mock statuses for demonstration
        const statusMap = {
            101: 'Online',
            102: 'Offline',
            103: 'Online',
        };

        const enrichedEmps = emps.map((e) => ({
            ...e,
            status: statusMap[e.id] || (Math.random() > 0.5 ? 'Online' : 'Offline'),
            punchIn: e.id === 101 ? '09:12 AM' : e.id === 103 ? '10:05 AM' : '--:--',
            location: Math.random() > 0.7 ? 'Remote' : 'Office'
        }));

        setEmployees(enrichedEmps);
        setActiveCount(enrichedEmps.filter((e) => e.status === 'Online').length);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleSync = () => {
        // Mock sync effect
        window.location.reload();
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Attendance <span className="text-indigo-600">Monitor.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Real-time attendance tracking and employee logs.</div>
                </div>
                <div className="flex items-center gap-6 glass-layer p-2 px-6 shadow-sm border-white/60">
                    <div className="text-right">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Time</div>
                        <div className="text-xl font-mono font-bold text-slate-800">{currentTime}</div>
                    </div>
                    <div className="h-8 w-px bg-slate-100"></div>
                    <button
                        onClick={handleSync}
                        className="h-12 px-8 rounded-xl font-black text-sm bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 active:scale-95 transition-all flex items-center gap-3 hover:bg-indigo-700"
                    >
                        <RefreshCcw className="w-5 h-5" /> Sync Monitor
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2 bg-indigo-50/50 self-start px-4 py-1.5 rounded-full border border-indigo-100">
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></div>
                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest">Real-time Attendance Monitor Active</span>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card p-8 flex items-center gap-6 group hover:border-indigo-100">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-inner">
                        <Globe className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Live Workforce</div>
                        <h3 className="text-2xl font-black text-slate-800 tracking-tight font-mono">{activeCount} / {employees.length}</h3>
                    </div>
                </div>
                <div className="card p-8 flex items-center gap-6 group hover:border-emerald-100">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-inner">
                        <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Average Punctuality</div>
                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">88%</h3>
                    </div>
                </div>
                <div className="card p-8 flex items-center gap-6 group hover:border-rose-100">
                    <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-inner">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Offline</div>
                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">{employees.length - activeCount}</h3>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="glass-layer overflow-hidden shadow-sm border-white/60">
                <div className="p-6 border-b border-slate-100/50 flex items-center justify-between bg-slate-50/30">
                    <h3 className="font-black text-slate-800 text-[11px] uppercase tracking-[0.2em]">Attendance Logs</h3>
                    <button className="flex items-center gap-2 text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-800 transition-colors">
                        <RefreshCcw className="w-3 h-3" /> Sync Data
                    </button>
                </div>
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left">
                        <thead className="bg-white/40 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100/50">
                            <tr>
                                <th className="px-8 py-5">Employee Name</th>
                                <th className="px-6 py-5">Designation</th>
                                <th className="px-6 py-5">Punch-In Time</th>
                                <th className="px-6 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Location</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100/50">
                            {employees.map((emp, i) => (
                                <tr key={i} className="hover:bg-white/60 transition-all group font-bold">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-black text-xs">
                                                {emp.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="text-sm text-slate-800">{emp.name}</div>
                                                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">{emp.department}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 text-sm text-slate-500">{emp.designation}</td>
                                    <td className="px-6 py-6 text-sm font-black text-slate-800">{emp.punchIn}</td>
                                    <td className="px-6 py-6">
                                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black tracking-widest uppercase border ${emp.status === 'Online' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                            'bg-rose-50 text-rose-700 border-rose-100'
                                            }`}>
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col items-end gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                                            <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-slate-300" /> {emp.location}</div>
                                        </div>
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

export default Attendance;
