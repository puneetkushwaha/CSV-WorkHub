import React, { useState, useEffect } from 'react';
import {
    Users,
    UserPlus,
    CalendarCheck,
    TrendingUp,
    Clock,
    AlertCircle,
    Plus,
    Download,
    Shield,
    Activity,
    DollarSign,
    CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import KPICard from '../../components/KPICard';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import dashboardStats from '../../mock/admin/dashboardStats.json';
import approvals from '../../mock/admin/approvals.json';
import securityStats from '../../mock/admin/securityStats.json';
import auditLogs from '../../mock/admin/auditLogs.json';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState(dashboardStats);
    const [pendingApprovals, setPendingApprovals] = useState([]);
    const [recentAudit, setRecentAudit] = useState([]);

    useEffect(() => {
        // Load pending approvals
        setPendingApprovals(approvals.filter(a => a.status === 'Pending').slice(0, 5));

        // Load recent audit logs
        setRecentAudit(auditLogs.slice(0, 5));
    }, []);

    const handleApprove = (id) => {
        setPendingApprovals(prev => prev.filter(a => a.id !== id));
        // Mock: would update localStorage here
    };

    const handleReject = (id) => {
        setPendingApprovals(prev => prev.filter(a => a.id !== id));
        // Mock: would update localStorage here
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Admin <span className="text-indigo-600">Dashboard.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Overview, approvals, security controls, and system monitoring.</div>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={() => navigate('/admin/user-management')} className="btn btn-secondary px-6 h-12 rounded-xl">
                        <Plus className="w-5 h-5 mr-2" /> Add User
                    </button>
                    <button onClick={() => navigate('/admin/roles-permissions')} className="btn btn-secondary px-6 h-12 rounded-xl">
                        Manage Roles
                    </button>
                    <button className="btn btn-primary px-6 h-12 rounded-xl">
                        <Download className="w-5 h-5 mr-2" /> Export Report
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <KPICard
                    title="Total Users"
                    value={stats.totalUsers.toString()}
                    icon={Users}
                    trend="+12.5%"
                    trendType="up"
                    color="bg-indigo-600"
                />
                <KPICard
                    title="Active Employees"
                    value={stats.activeEmployees.toString()}
                    icon={Activity}
                    trend="+8.2%"
                    trendType="up"
                    color="bg-emerald-600"
                />
                <KPICard
                    title="Active Interns"
                    value={stats.activeInterns.toString()}
                    icon={UserPlus}
                    trend="+3"
                    trendType="up"
                    color="bg-purple-600"
                />
                <KPICard
                    title="Total Leads"
                    value={stats.totalLeads.toString()}
                    icon={TrendingUp}
                    trend="+23"
                    trendType="up"
                    color="bg-blue-600"
                />
                <KPICard
                    title="Attendance Today"
                    value={`${stats.attendanceToday}%`}
                    icon={CalendarCheck}
                    trend={stats.attendanceToday > 90 ? "+2.5%" : "-1.5%"}
                    trendType={stats.attendanceToday > 90 ? "up" : "down"}
                    color="bg-cyan-600"
                />
                <KPICard
                    title="Pending Approvals"
                    value={stats.pendingApprovals.toString().padStart(2, '0')}
                    icon={AlertCircle}
                    trend={stats.pendingApprovals > 5 ? "High" : "Normal"}
                    trendType={stats.pendingApprovals > 5 ? "down" : "up"}
                    color="bg-rose-600"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Pending Approvals */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-layer p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-slate-800">Pending Approvals</h3>
                                <div className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Requires your action</div>
                            </div>
                            <button onClick={() => navigate('/admin/approvals')} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-all">View All</button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-slate-100">
                                        <th className="text-left py-3 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                                        <th className="text-left py-3 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">User</th>
                                        <th className="text-left py-3 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Reason</th>
                                        <th className="text-left py-3 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                                        <th className="text-right py-3 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pendingApprovals.map((approval) => (
                                        <tr key={approval.id} className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors">
                                            <td className="py-4 px-4">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${approval.type === 'Attendance' ? 'bg-blue-100 text-blue-600' :
                                                        approval.type === 'Leave' ? 'bg-purple-100 text-purple-600' :
                                                            'bg-amber-100 text-amber-600'
                                                    }`}>
                                                    {approval.type}
                                                </span>
                                            </td>
                                            <td className="py-4 px-4 text-sm font-bold text-slate-800">{approval.requestedBy}</td>
                                            <td className="py-4 px-4 text-sm text-slate-600">{approval.reason}</td>
                                            <td className="py-4 px-4 text-sm text-slate-600">{approval.date || new Date(approval.requestedOn).toLocaleDateString()}</td>
                                            <td className="py-4 px-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button onClick={() => handleApprove(approval.id)} className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all">
                                                        Approve
                                                    </button>
                                                    <button onClick={() => handleReject(approval.id)} className="px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-all">
                                                        Reject
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {pendingApprovals.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="text-center py-8 text-slate-400 italic text-sm">No pending approvals</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Attendance Trend Chart */}
                    <div className="glass-layer p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h3 className="text-xl font-bold text-slate-800">Attendance Trend (7 Days)</h3>
                                <div className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Daily attendance percentage</div>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-center">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Late Logins</div>
                                    <div className="text-2xl font-extrabold text-rose-600">{stats.lateLoginsCount}</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">WFH Users</div>
                                    <div className="text-2xl font-extrabold text-indigo-600">{stats.wfhUsersCount}</div>
                                </div>
                            </div>
                        </div>

                        <div className="h-[250px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={stats.attendanceTrend}>
                                    <defs>
                                        <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#e2e8f0" />
                                    <XAxis
                                        dataKey="day"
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
                                        dataKey="attendance"
                                        stroke="#4f46e5"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorAttendance)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Security Snapshot */}
                    <div className="glass-layer p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-800">Security Snapshot</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 rounded-2xl bg-white/50 border border-slate-100">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Failed Logins Today</div>
                                <div className="text-2xl font-extrabold text-rose-600">{securityStats.failedLoginsToday}</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/50 border border-slate-100">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Blocked IP Attempts</div>
                                <div className="text-2xl font-extrabold text-amber-600">{securityStats.blockedIPAttempts}</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/50 border border-slate-100">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">2FA Enabled Users</div>
                                <div className="text-2xl font-extrabold text-emerald-600">{securityStats.twoFAEnabledUsers}</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/50 border border-slate-100">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Session Timeout</div>
                                <div className="text-2xl font-extrabold text-indigo-600">{securityStats.sessionTimeoutMinutes}m</div>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-2">
                            <button onClick={() => navigate('/admin/security')} className="flex-1 btn btn-secondary py-3 rounded-xl text-xs">
                                Manage Security
                            </button>
                        </div>
                    </div>

                    {/* CRM Summary */}
                    <div className="glass-layer p-8 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-800 mb-6">CRM Summary</h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-600">New Leads</span>
                                <span className="text-lg font-bold text-slate-800">{stats.crmSummary.newLeads}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-600">Converted</span>
                                <span className="text-lg font-bold text-emerald-600">{stats.crmSummary.convertedLeads}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-600">Pipeline Value</span>
                                <span className="text-lg font-bold text-indigo-600">{stats.crmSummary.pipelineValue}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-600">Followups Due</span>
                                <span className="text-lg font-bold text-rose-600">{stats.crmSummary.followupsDue}</span>
                            </div>
                        </div>
                    </div>

                    {/* Recent Audit Activity */}
                    <div className="glass-layer p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-800">Recent Activity</h3>
                            <button onClick={() => navigate('/admin/audit-logs')} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-all">View All</button>
                        </div>

                        <div className="space-y-3">
                            {recentAudit.map((log) => (
                                <div key={log.id} className="p-3 rounded-xl bg-white/50 border border-slate-100 hover:border-indigo-100 transition-all">
                                    <div className="text-xs font-bold text-slate-800">{log.action}</div>
                                    <div className="text-[10px] text-slate-500 mt-1">{log.user} • {log.module}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-layer p-8 shadow-sm">
                <h3 className="text-xl font-bold text-slate-800 mb-6">Quick Actions</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    <button onClick={() => navigate('/admin/user-management')} className="p-4 rounded-2xl bg-white/50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group">
                        <UserPlus className="w-6 h-6 text-indigo-600 mb-2 group-hover:scale-110 transition-transform" />
                        <div className="text-xs font-bold text-slate-700">Add User</div>
                    </button>
                    <button className="p-4 rounded-2xl bg-white/50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group">
                        <Plus className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
                        <div className="text-xs font-bold text-slate-700">Add Department</div>
                    </button>
                    <button className="p-4 rounded-2xl bg-white/50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group">
                        <Clock className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                        <div className="text-xs font-bold text-slate-700">Working Hours</div>
                    </button>
                    <button className="p-4 rounded-2xl bg-white/50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group">
                        <CalendarCheck className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
                        <div className="text-xs font-bold text-slate-700">Leave Policy</div>
                    </button>
                    <button className="p-4 rounded-2xl bg-white/50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group">
                        <Shield className="w-6 h-6 text-amber-600 mb-2 group-hover:scale-110 transition-transform" />
                        <div className="text-xs font-bold text-slate-700">Setup SMTP</div>
                    </button>
                    <button onClick={() => navigate('/admin/security')} className="p-4 rounded-2xl bg-white/50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group">
                        <Shield className="w-6 h-6 text-rose-600 mb-2 group-hover:scale-110 transition-transform" />
                        <div className="text-xs font-bold text-slate-700">IP Restrictions</div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
