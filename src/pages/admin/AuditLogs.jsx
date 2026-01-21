import React, { useState, useEffect } from 'react';
import { Filter, Search, Download } from 'lucide-react';
import { formatDateTime } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [moduleFilter, setModuleFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const { addToast } = useToast();

    useEffect(() => {
        loadLogs();
        // Refresh logs every 5 seconds to show real-time updates
        const interval = setInterval(loadLogs, 5000);
        return () => clearInterval(interval);
    }, []);

    const loadLogs = () => {
        try {
            const savedLogs = JSON.parse(localStorage.getItem('cvs_audit_logs') || '[]');
            setLogs(savedLogs);
        } catch (error) {
            console.error('Failed to load audit logs:', error);
        }
    };

    const exportLogs = () => {
        const dataStr = JSON.stringify(filteredLogs, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `audit_logs_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        addToast('Audit logs exported successfully!', 'success');
    };

    const filteredLogs = logs
        .filter(log => moduleFilter === 'All' || log.module === moduleFilter)
        .filter(log =>
            log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.details.toLowerCase().includes(searchTerm.toLowerCase())
        );

    const modules = ['All', ...new Set(logs.map(log => log.module))];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Audit <span className="text-indigo-600">Logs.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Track all system activities and changes in real-time.</div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search logs..."
                            className="input pl-12 pr-4 h-12"
                        />
                    </div>
                    <select
                        value={moduleFilter}
                        onChange={(e) => setModuleFilter(e.target.value)}
                        className="btn btn-secondary px-6 h-12 rounded-xl"
                    >
                        {modules.map(module => (
                            <option key={module} value={module}>{module}</option>
                        ))}
                    </select>
                    <button onClick={exportLogs} className="btn btn-secondary px-6 h-12 rounded-xl">
                        <Download className="w-4 h-4 mr-2" /> Export
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Logs</div>
                    <div className="text-3xl font-extrabold text-slate-800">{logs.length}</div>
                </div>
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Today</div>
                    <div className="text-3xl font-extrabold text-indigo-600">
                        {logs.filter(l => new Date(l.timestamp).toDateString() === new Date().toDateString()).length}
                    </div>
                </div>
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Filtered Results</div>
                    <div className="text-3xl font-extrabold text-emerald-600">{filteredLogs.length}</div>
                </div>
            </div>

            {/* Audit Logs Table */}
            <div className="glass-layer p-8 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">User</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Action</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Module</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Details</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Timestamp</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">IP Address</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLogs.map((log) => (
                                <tr key={log.id} className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors">
                                    <td className="py-4 px-4 text-sm font-bold text-slate-800">{log.id}</td>
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                                                {log.user.charAt(0)}
                                            </div>
                                            <span className="text-sm font-bold text-slate-800">{log.user}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-bold">
                                            {log.action}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-slate-600">{log.module}</td>
                                    <td className="py-4 px-4 text-sm text-slate-600 max-w-xs truncate">{log.details}</td>
                                    <td className="py-4 px-4 text-sm text-slate-600">{formatDateTime(log.timestamp)}</td>
                                    <td className="py-4 px-4 text-sm text-slate-600 font-mono">{log.ip}</td>
                                </tr>
                            ))}
                            {filteredLogs.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="text-center py-12 text-slate-400 italic">No logs found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AuditLogs;
