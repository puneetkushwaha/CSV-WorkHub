import React from 'react';
import {
    Shield,
    FileText,
    UploadCloud,
    CheckCircle2,
    Clock,
    AlertCircle,
    Download,
    Eye
} from 'lucide-react';

const MyDocuments = () => {
    const documents = [
        { id: 1, type: 'Aadhaar Card', status: 'Verified', date: '12 Oct 2025', size: '1.2 MB', icon: Shield },
        { id: 2, type: 'PAN Card', status: 'Verified', date: '12 Oct 2025', size: '0.8 MB', icon: Shield },
        { id: 3, type: 'Offer Letter', status: 'Pending', date: '14 Oct 2025', size: '2.4 MB', icon: FileText },
        { id: 4, type: 'NDA Document', status: 'Rejected', date: '15 Oct 2025', size: '1.1 MB', icon: FileText, reason: 'Signature missing on page 4' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Compliance <span className="text-indigo-600">Vault.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1 uppercase tracking-widest text-[10px] font-black">Secure Document Storage & Verification</div>
                </div>

                <button className="btn-primary h-12 px-8 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 flex items-center gap-3">
                    <UploadCloud className="w-4 h-4" /> Upload New Asset
                </button>
            </div>

            {/* Document Status Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatusCard label="Total Uploaded" value="06" color="indigo" />
                <StatusCard label="Verified Assets" value="04" color="emerald" />
                <StatusCard label="Action Required" value="01" color="rose" />
            </div>

            {/* Documents List */}
            <div className="glass-layer overflow-hidden border-white/60">
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-100/50">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Document Name</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Verification Date</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">File Info</th>
                                <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100/50">
                            {documents.map((doc) => (
                                <tr key={doc.id} className="hover:bg-white/40 transition-all group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg shadow-sm transition-all duration-300 ${doc.status === 'Verified' ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white' :
                                                    doc.status === 'Pending' ? 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white' :
                                                        'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white'
                                                }`}>
                                                <doc.icon className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-[15px] font-[800] text-slate-800 leading-tight">{doc.type}</div>
                                                <div className="text-[11px] text-slate-400 font-bold tracking-tight">ASSET-ID: DOC-{doc.id}009</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${doc.status === 'Verified' ? 'bg-emerald-500' :
                                                        doc.status === 'Pending' ? 'bg-amber-500' : 'bg-rose-500'
                                                    }`}></div>
                                                <span className={`text-xs font-black uppercase tracking-widest ${doc.status === 'Verified' ? 'text-emerald-600' :
                                                        doc.status === 'Pending' ? 'text-amber-600' : 'text-rose-600'
                                                    }`}>{doc.status}</span>
                                            </div>
                                            {doc.reason && <div className="text-[10px] text-rose-400 font-medium italic">{doc.reason}</div>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 transition-all">
                                        <div className="text-sm font-bold text-slate-600">{doc.date}</div>
                                    </td>
                                    <td className="px-6 py-6 font-bold">
                                        <div className="text-xs text-slate-400 font-black uppercase tracking-tight">PDF • {doc.size}</div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                            <button className="w-10 h-10 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 rounded-xl hover:bg-white hover:text-indigo-600 transition-all shadow-sm border border-transparent hover:border-slate-100">
                                                <Download className="w-4 h-4" />
                                            </button>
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

const StatusCard = ({ label, value, color }) => (
    <div className="glass-layer p-8 flex items-center justify-between group hover:border-white transition-all duration-500 shadow-sm">
        <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</div>
            <div className="text-3xl font-[900] text-slate-800 tracking-tight">{value}</div>
        </div>
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-${color}-600 bg-${color}-50 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
            <FileText className="w-6 h-6" />
        </div>
    </div>
);

export default MyDocuments;
