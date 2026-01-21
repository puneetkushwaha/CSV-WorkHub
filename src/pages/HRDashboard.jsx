import React from 'react';
import {
    Users,
    UserPlus,
    CalendarCheck,
    Clock,
    ArrowRight,
    Plus,
    Filter,
    Activity,
    Shield,
    Zap
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import KPICard from '../components/KPICard';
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
    { name: 'Mon', count: 145 },
    { name: 'Tue', count: 132 },
    { name: 'Wed', count: 148 },
    { name: 'Thu', count: 152 },
    { name: 'Fri', count: 140 },
    { name: 'Sat', count: 65 },
    { name: 'Sun', count: 42 },
];

const leaveRequests = [
    { id: 1, name: 'Aditya Raj', type: 'Sick Leave', duration: '2 Days', avatar: 'A' },
    { id: 2, name: 'Priya Joshi', type: 'Casual Leave', duration: '1 Day', avatar: 'P' },
    { id: 3, name: 'Rahul Verma', type: 'WFH', duration: '3 Days', avatar: 'R' },
];

const HRDashboard = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All Divisions');
    const [stats, setStats] = useState({
        totalEmployees: 0,
        newHires: 0,
        attendanceRate: '0%',
        pendingAlerts: 0
    });
    const [pendingLeaves, setPendingLeaves] = useState([]);
    const [chartData, setChartData] = useState(attendanceData);

    useEffect(() => {
        // Load data from localStorage safely
        let employees = [];
        let logs = [];
        let leaves = [];

        try {
            employees = JSON.parse(localStorage.getItem('cvs_employees') || '[]');
            logs = JSON.parse(localStorage.getItem('cvs_attendance_logs') || '[]');
            leaves = JSON.parse(localStorage.getItem('cvs_leave_history') || '[]');
        } catch (e) {
            console.error('Data load failure', e);
        }

        // Filter logic
        const filteredEmps = filter === 'All Divisions' ? employees : employees.filter((e) => e.department === filter);
        const filteredLogs = filter === 'All Divisions' ? logs : logs.filter((l) => {
            const emp = employees.find((e) => e.id === l.id);
            return emp && emp.department === filter;
        });
        const filteredLeaves = filter === 'All Divisions' ? leaves : leaves.filter((l) => {
            const emp = employees.find((e) => e.name === l.name);
            return emp && emp.department === filter;
        });

        const pending = filteredLeaves.filter((l) => l.status === 'Pending');
        const activeSessions = filteredLogs.filter((log) => log.status === 'Active').length;
        const rate = filteredEmps.length > 0 ? Math.round((activeSessions / filteredEmps.length) * 100) : 0;

        setStats({
            totalEmployees: filteredEmps.length,
            newHires: Math.floor(filteredEmps.length * 0.15),
            attendanceRate: `${rate}%`,
            pendingAlerts: pending.length
        });

        setPendingLeaves(pending.slice(0, 3));

        const dynamicChart = attendanceData.map(d => ({
            ...d,
            count: Math.round(filteredEmps.length * (d.count / 150))
        }));
        setChartData(dynamicChart);
    }, [filter]);

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Professional Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        HR <span className="text-indigo-600">Dashboard.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Real-time workspace overview and key metrics.</div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="btn btn-secondary px-6 h-12 rounded-xl appearance-none cursor-pointer pr-10"
                        >
                            <option>All Departments</option>
                            <option>Engineering</option>
                            <option>Design</option>
                            <option>Operations</option>
                            <option>Sales</option>
                            <option>HR</option>
                            <option>Product</option>
                            <option>Marketing</option>
                        </select>
                        <Filter className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
                    </div>
                    <button
                        onClick={() => navigate('/hr/employees')}
                        className="btn btn-primary px-8 h-12 rounded-xl"
                    >
                        <Plus className="w-5 h-5 mr-2" /> Add Employee
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Total Employees"
                    value={stats.totalEmployees.toString()}
                    icon={Users}
                    trend="+8.4%"
                    trendType="up"
                    color="bg-indigo-600"
                />
                <KPICard
                    title="New Hires"
                    value={stats.newHires.toString()}
                    icon={UserPlus}
                    trend="+5"
                    trendType="up"
                    color="bg-purple-600"
                />
                <KPICard
                    title="Attendance Rate"
                    value={stats.attendanceRate}
                    icon={Activity}
                    trend={parseInt(stats.attendanceRate) > 80 ? "+2.1%" : "-2.1%"}
                    trendType={parseInt(stats.attendanceRate) > 80 ? "up" : "down"}
                    color="bg-emerald-600"
                />
                <KPICard
                    title="Pending Requests"
                    value={stats.pendingAlerts.toString().padStart(2, '0')}
                    icon={Zap}
                    trend={stats.pendingAlerts > 5 ? "Action Required" : "Normal"}
                    trendType={stats.pendingAlerts > 5 ? "down" : "up"}
                    color="bg-rose-600"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Performance Chart */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-layer p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h3 className="text-xl font-bold text-slate-800">Attendance Overview</h3>
                                <div className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Weekly participation</div>
                            </div>
                            <div className="flex bg-slate-100 p-1.5 rounded-xl">
                                <button className="px-4 py-1.5 bg-white rounded-lg text-xs font-bold text-indigo-600 shadow-sm transition-all">Weekly</button>
                                <button className="px-4 py-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 transition-all">Monthly</button>
                            </div>
                        </div>

                        <div className="h-[350px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#e2e8f0" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
                                        dy={15}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="count"
                                        stroke="#4f46e5"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorCount)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Queue Sidebar */}
                <div className="space-y-8">
                    <div className="glass-layer p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-bold text-slate-800">Review Queue</h3>
                            <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-all" onClick={() => navigate('/hr/leaves')}>View All</button>
                        </div>

                        <div className="space-y-4">
                            {pendingLeaves.length > 0 ? (
                                pendingLeaves.map((req, index) => (
                                    <div key={index} className="p-4 rounded-2xl bg-white/50 border border-slate-100 hover:border-indigo-100 transition-all group cursor-pointer hover:shadow-lg hover:shadow-indigo-500/5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold shadow-sm transition-transform group-hover:scale-105">
                                                {req.name?.charAt(0) || 'U'}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-sm font-bold text-slate-800 truncate">{req.name}</div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{req.type}</div>
                                            </div>
                                            <button
                                                onClick={() => navigate('/hr/leaves')}
                                                className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
                                            >
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-slate-400 italic text-sm">No pending requests</div>
                            )}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 rounded-[2rem] p-8 text-white relative overflow-hidden group shadow-xl transition-all hover:scale-[1.02]">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6 backdrop-blur-md border border-white/20">
                                <Shield className="w-7 h-7" />
                            </div>
                            <h4 className="text-xl font-bold mb-2">Verification Hub</h4>
                            <div className="text-xs text-indigo-200 font-medium mb-6 leading-relaxed opacity-80">System-wide verification active. Check all pending employee requests.</div>
                            <button className="w-full py-4 bg-white text-indigo-700 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-slate-50 transition-all active:scale-95" onClick={() => navigate('/hr/documents')}>
                                Start Verification
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HRDashboard;
