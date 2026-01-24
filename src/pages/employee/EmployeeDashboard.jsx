import React from 'react';
import {
    Clock,
    Calendar,
    FileCheck,
    Zap,
    ArrowUpRight,
    TrendingUp,
    CheckCircle2,
    Shield,
    Camera,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    AlertCircle,
    Download,
    Eye,
    UploadCloud,
    History,
    PlayCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const attendanceData = [
    { name: 'Mon', hours: 8.5 },
    { name: 'Tue', hours: 9.2 },
    { name: 'Wed', hours: 8.8 },
    { name: 'Thu', hours: 9.5 },
    { name: 'Fri', hours: 8.0 },
    { name: 'Sat', hours: 0 },
    { name: 'Sun', hours: 0 },
];

const EmployeeDashboard = () => {
    const { user } = useAuth();

    const stats = [
        { label: 'Attendance Rate', value: '94%', trend: '+2.1%', icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { label: 'Leave Balance', value: '12 Days', trend: '2 Pending', icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Onboarding', value: '60%', trend: '3/6 steps', icon: FileCheck, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Task Pulse', value: 'Stable', trend: 'Lvl 1 Clear', icon: Zap, color: 'text-rose-600', bg: 'bg-rose-50' },
    ];

    const onboardingTasks = [
        { id: 1, title: 'Profile completed', status: 'Completed', date: 'Oct 12' },
        { id: 2, title: 'Documents uploaded', status: 'Completed', date: 'Oct 12' },
        { id: 3, title: 'Department assigned', status: 'Completed', date: 'Oct 14' },
        { id: 4, title: 'Shift assigned', status: 'In Progress', date: 'Pending' },
        { id: 5, title: 'Work mode set', status: 'Pending', date: '-' },
        { id: 6, title: 'Credentials issued', status: 'Pending', date: '-' },
    ];

    const documents = [
        { name: 'Aadhaar upload', status: 'Verified', date: 'Oct 12', size: '1.2 MB' },
        { name: 'PAN upload', status: 'Verified', date: 'Oct 12', size: '0.9 MB' },
        { name: 'Offer Letter upload', status: 'Pending', date: 'Oct 15', size: '2.4 MB' },
        { name: 'NDA upload', status: 'Pending', date: 'Oct 15', size: '1.1 MB' },
    ];

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
            {/* Professional Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Employee <span className="text-indigo-600">Module.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1 uppercase tracking-widest text-[10px] font-black">
                        Nexus Systems • Secure Role Access • {user?.name || 'Authorized Personnel'}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="h-12 px-6 bg-white border border-slate-100 rounded-xl text-xs font-black uppercase tracking-widest text-slate-600 hover:text-indigo-600 transition-all shadow-sm flex items-center gap-2 active:scale-95">
                        <PlayCircle className="w-4 h-4" /> Shift Check-In
                    </button>
                    <button className="btn-primary h-12 px-8 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 active:scale-95">
                        View Profile
                    </button>
                </div>
            </div>

            {/* Stats Grid - Mirroring HR Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="glass-layer p-8 group hover:border-white transition-all duration-500 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-slate-100 rounded-full translate-x-12 -translate-y-12 transition-transform group-hover:scale-110"></div>
                        <div className="flex justify-between items-start mb-6 relative z-10">
                            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-white/60 rounded-lg border border-slate-50">
                                <TrendingUp className="w-3 h-3 text-emerald-500" />
                                <span className="text-[10px] font-black text-slate-600">{stat.trend}</span>
                            </div>
                        </div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 relative z-10">{stat.label}</div>
                        <div className="text-3xl font-[1000] text-slate-800 tracking-tight relative z-10">{stat.value}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Personal Performance Chart */}
                <div className="lg:col-span-2 glass-layer p-10 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="flex items-center justify-between mb-10 relative z-10">
                        <div>
                            <h3 className="text-xl font-[900] text-slate-800 tracking-tight">Attendance & Workload</h3>
                            <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mt-1">Weekly Service Hours Overview</div>
                        </div>
                        <div className="flex bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                            <button className="px-4 py-1.5 bg-white rounded-lg text-xs font-black text-indigo-600 shadow-sm transition-all uppercase tracking-tighter">Week</button>
                            <button className="px-4 py-1.5 text-xs font-black text-slate-400 hover:text-slate-600 transition-all uppercase tracking-tighter">Month</button>
                        </div>
                    </div>

                    <div className="h-[300px] relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={attendanceData}>
                                <defs>
                                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 900 }}
                                    dy={15}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 900 }}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '16px', fontWeight: 900, fontSize: '12px' }}
                                />
                                <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorHours)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Onboarding Checklist Sidebar */}
                <div className="glass-layer p-10 bg-indigo-600/5 border-indigo-200/20">
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-xl font-[900] text-slate-800 tracking-tight uppercase tracking-widest text-xs">Onboarding Lifecycle</h3>
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 opacity-20" />
                    </div>

                    <div className="space-y-4">
                        {onboardingTasks.map((task) => (
                            <div key={task.id} className="flex items-center justify-between p-4 bg-white/40 border border-transparent hover:border-white rounded-2xl transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${task.status === 'Completed' ? 'bg-emerald-500 text-white' :
                                            task.status === 'In Progress' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
                                        }`}>
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className={`text-xs font-black tracking-tight ${task.status === 'Pending' ? 'text-slate-400' : 'text-slate-800'}`}>
                                            {task.title}
                                        </div>
                                        <div className="text-[9px] font-bold text-slate-400 mt-0.5 uppercase tracking-widest">{task.date}</div>
                                    </div>
                                </div>
                                <div className={`text-[9px] font-black uppercase tracking-widest ${task.status === 'Completed' ? 'text-emerald-500' :
                                        task.status === 'In Progress' ? 'text-indigo-500' : 'text-slate-300'
                                    }`}>
                                    {task.status === 'Completed' ? 'Sync Ready' : task.status}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Compliance Vault Table */}
                <div className="lg:col-span-2 glass-layer p-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                        <div>
                            <h3 className="text-xl font-[900] text-slate-800 tracking-tight">Compliance & Registry</h3>
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Official Asset Verification Protocols</div>
                        </div>
                        <button className="h-12 px-6 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 shadow-lg shadow-indigo-600/20 active:scale-95">
                            <UploadCloud className="w-4 h-4" /> Initialize Upload
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="border-b border-slate-50">
                                <tr>
                                    <th className="pb-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Registry Item</th>
                                    <th className="pb-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Node Status</th>
                                    <th className="pb-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Asset Info</th>
                                    <th className="pb-5 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">Protocol</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {documents.map((doc, i) => (
                                    <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                                        <td className="py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white rounded-xl border border-slate-100 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                                                    <FileCheck className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-black text-slate-800 tracking-tight">{doc.name}</div>
                                                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Type: System Asset</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${doc.status === 'Verified' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]'}`}></div>
                                                <span className={`text-[10px] font-black uppercase tracking-widest ${doc.status === 'Verified' ? 'text-emerald-600' : 'text-amber-600'}`}>{doc.status}</span>
                                            </div>
                                        </td>
                                        <td className="py-6">
                                            <div className="text-xs font-black text-slate-700 tracking-tight">{doc.date}</div>
                                            <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{doc.size}</div>
                                        </td>
                                        <td className="py-6 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                                <button className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 rounded-xl hover:bg-white hover:text-indigo-600 transition-all border border-transparent hover:border-slate-100"><Eye className="w-4 h-4" /></button>
                                                <button className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 rounded-xl hover:bg-white hover:text-indigo-600 transition-all border border-transparent hover:border-slate-100"><Download className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* History & Timeline - Sidebar Style */}
                <div className="glass-layer p-10 h-fit bg-slate-900 border-slate-800 relative group overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
                    <div className="flex items-center gap-3 mb-10 relative z-10">
                        <div className="p-2 bg-indigo-500/20 rounded-lg">
                            <History className="w-5 h-5 text-indigo-400" />
                        </div>
                        <h3 className="text-lg font-[900] text-white tracking-tight">Service Timeline</h3>
                    </div>

                    <div className="space-y-10 relative before:absolute before:inset-0 before:ml-[23px] before:h-full before:w-px before:bg-white/10 before:z-0">
                        <TimelineStep
                            title="Notes: Performance Cycle"
                            desc="Target compliance exceeded for engineering node Q4."
                            date="Dec 2025"
                            color="bg-indigo-400"
                        />
                        <TimelineStep
                            title="Active: HR Orientation"
                            desc="System-wide orientation and protocol training complete."
                            date="Oct 2025"
                            color="bg-emerald-400"
                        />
                        <TimelineStep
                            title="Status: Joined Workforce"
                            desc="Initial node authorization and credentials activated."
                            date="Oct 12, 2025"
                            color="bg-white"
                            last
                        />
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/5 relative z-10 text-center">
                        <div className="text-[9px] font-black text-white/40 uppercase tracking-[0.4em] mb-4">Registry Node EID-9452</div>
                        <button className="w-full py-4 bg-white/5 hover:bg-white text-white hover:text-indigo-900 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all border border-white/10">Archive Logs</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const TimelineStep = ({ title, desc, date, color, last }) => (
    <div className={`relative pl-14 ${last ? '' : 'pb-2'}`}>
        <div className={`absolute top-0 left-0 w-12 h-12 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center z-10 shadow-sm`}>
            <div className={`w-3 h-3 rounded-full ${color} shadow-[0_0_15px_rgba(255,255,255,0.2)]`}></div>
        </div>
        <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">{date}</div>
        <div className="text-sm font-black text-white tracking-tight mb-1">{title}</div>
        <p className="text-[11px] text-white/50 font-medium leading-relaxed">{desc}</p>
    </div>
);

export default EmployeeDashboard;
