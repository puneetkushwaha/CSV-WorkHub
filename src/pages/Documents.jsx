import React, { useState, useEffect, useRef } from 'react';
import {
    FileText,
    Upload,
    Search,
    CheckCircle2,
    Clock,
    ShieldCheck,
    Download,
    MoreVertical,
    ExternalLink,
    Trash2,
    Filter,
    Shield,
    X,
    Loader2,
    Eye,
    FileCheck,
    AlertCircle
} from 'lucide-react';

const Documents = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [docs, setDocs] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [selectedDoc, setSelectedDoc] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const fileInputRef = useRef(null);

    useEffect(() => {
        const saved = localStorage.getItem('cvs_documents');
        if (saved) setDocs(JSON.parse(saved));
        else {
            const defaultDocs = [
                { id: 'DOC-01', name: 'Identity Proof', type: 'Aadhar Card', size: '1.2 MB', date: 'Oct 15, 2024', status: 'Verified', owner: 'John Doe' },
                { id: 'DOC-02', name: 'PAN Card', type: 'Government ID', size: '850 KB', date: 'Oct 15, 2024', status: 'Verified', owner: 'John Doe' },
                { id: 'DOC-03', name: 'Offer Letter', type: 'Employment', size: '3.4 MB', date: 'Oct 16, 2024', status: 'Pending', owner: 'Jane Smith' },
                { id: 'DOC-04', name: 'Qualification Cert', type: 'Education', size: '2.1 MB', date: 'Oct 18, 2024', status: 'Pending', owner: 'Robert Brown' },
            ];
            setDocs(defaultDocs);
            localStorage.setItem('cvs_documents', JSON.stringify(defaultDocs));
        }
    }, []);

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        setUploadProgress(0);

        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        const newDoc = {
                            id: `DOC-${Math.floor(Math.random() * 1000)}`,
                            name: file.name.split('.')[0],
                            type: file.name.split('.').pop()?.toUpperCase() || 'DATA',
                            size: (file.size / 1024 / 1024).toFixed(1) + ' MB',
                            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
                            status: 'Pending',
                            owner: 'Current User'
                        };
                        const updated = [newDoc, ...docs];
                        setDocs(updated);
                        localStorage.setItem('cvs_documents', JSON.stringify(updated));
                        setIsUploading(false);
                    }, 500);
                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this document?')) {
            const updated = docs.filter(d => d.id !== id);
            setDocs(updated);
            localStorage.setItem('cvs_documents', JSON.stringify(updated));
        }
    };

    const handleVerify = (id) => {
        const updated = docs.map(d => d.id === id ? { ...d, status: 'Verified' } : d);
        setDocs(updated);
        localStorage.setItem('cvs_documents', JSON.stringify(updated));
        if (selectedDoc && selectedDoc.id === id) {
            setSelectedDoc({ ...selectedDoc, status: 'Verified' });
        }
    };

    const handleHold = (id) => {
        const updated = docs.map(d => d.id === id ? { ...d, status: 'On Hold' } : d);
        setDocs(updated);
        localStorage.setItem('cvs_documents', JSON.stringify(updated));
        if (selectedDoc && selectedDoc.id === id) {
            setSelectedDoc({ ...selectedDoc, status: 'On Hold' });
        }
    };

    const openPreview = (doc) => {
        setSelectedDoc(doc);
        setIsViewModalOpen(true);
    };

    const filteredDocs = docs.filter(d => {
        const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.type.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const verifiedCount = docs.filter(d => d.status === 'Verified').length;
    const pendingCount = docs.filter(d => d.status === 'Pending').length;
    const holdCount = docs.filter(d => d.status === 'On Hold').length;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Document <span className="text-indigo-600">Repository.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Secure storage for all company and employee files.</div>
                </div>
                <div className="flex items-center gap-3">
                    <input
                        type="file"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                    />
                    <button
                        onClick={handleUploadClick}
                        disabled={isUploading}
                        className="btn btn-primary h-12 px-8 rounded-xl flex items-center gap-2 disabled:bg-slate-100 disabled:text-slate-400"
                    >
                        {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
                        {isUploading ? `Uploading ${uploadProgress}%` : 'Upload File'}
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2 bg-indigo-50/50 self-start px-4 py-1.5 rounded-full border border-indigo-100">
                <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest leading-none">Safe Document Storage</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Stats & Categories */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="card p-8">
                        <div className="flex items-center gap-2 mb-6 text-indigo-600 font-black text-[10px] uppercase tracking-widest">
                            <Shield className="w-4 h-4" /> Storage Status
                        </div>
                        <div className="space-y-5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 font-bold">
                                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <span className="text-sm text-slate-600">Verified</span>
                                </div>
                                <span className="text-lg font-black text-slate-800">{verifiedCount}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 font-bold">
                                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                                        <Clock className="w-4 h-4" />
                                    </div>
                                    <span className="text-sm text-slate-600">Pending</span>
                                </div>
                                <span className="text-lg font-black text-slate-800">{pendingCount}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 font-bold">
                                    <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                                        <AlertCircle className="w-4 h-4" />
                                    </div>
                                    <span className="text-sm text-slate-600">On Hold</span>
                                </div>
                                <span className="text-lg font-black text-slate-800">{holdCount}</span>
                            </div>
                            <div className="pt-6 mt-6 border-t border-slate-100/50">
                                <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                                    <span>Verification</span>
                                    <span>{docs.length > 0 ? Math.round((verifiedCount / docs.length) * 100) : 0}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner font-bold">
                                    <div
                                        className="h-full bg-indigo-600 transition-all duration-1000"
                                        style={{ width: `${docs.length > 0 ? (verifiedCount / docs.length) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card p-8 font-bold">
                        <h3 className="font-black text-slate-800 mb-6 text-[10px] uppercase tracking-widest">Categories</h3>
                        <div className="space-y-2">
                            {['Onboarding', 'Legal', 'Performance', 'Certificates'].map((cat, i) => (
                                <button key={i} className="w-full text-left px-4 py-3 rounded-xl text-xs text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all flex items-center justify-between group">
                                    <span>{cat}</span>
                                    <span className="text-[10px] font-black text-slate-300 group-hover:text-indigo-400 transition-colors">12</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Documents Table */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="glass-layer p-4 flex flex-col md:flex-row gap-4 items-center justify-between border-white/60">
                        <div className="relative flex-1 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search files by name..."
                                className="w-full h-12 bg-white/60 focus:bg-white border border-transparent focus:border-indigo-100 rounded-xl pl-12 pr-6 text-sm font-bold outline-none transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Filter by Status</span>
                            <select
                                className="bg-white/60 focus:bg-white border border-transparent focus:border-indigo-100 h-12 rounded-xl px-6 text-xs font-black uppercase tracking-widest outline-none transition-all"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Status</option>
                                <option value="Verified">Verified</option>
                                <option value="Pending">Pending</option>
                                <option value="On Hold">On Hold</option>
                            </select>
                        </div>
                    </div>

                    <div className="glass-layer overflow-hidden shadow-sm border-white/60">
                        <div className="overflow-x-auto custom-scrollbar font-bold">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50/30 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100/50">
                                    <tr>
                                        <th className="px-8 py-5">File Name</th>
                                        <th className="px-6 py-5">Owner</th>
                                        <th className="px-6 py-5">Size</th>
                                        <th className="px-6 py-5">Status</th>
                                        <th className="px-8 py-5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100/50">
                                    {filteredDocs.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-10 text-center text-slate-400 font-bold text-sm tracking-widest uppercase">No files found.</td>
                                        </tr>
                                    ) : (
                                        filteredDocs.map((doc, i) => (
                                            <tr key={i} className="hover:bg-white/60 transition-all group">
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                                                            <FileText className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <div className="text-[15px] font-[800] text-slate-800 leading-tight">{doc.name}</div>
                                                            <div className="text-[11px] text-slate-400 font-black uppercase tracking-widest mt-1">{doc.type}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-6 text-sm text-slate-600">
                                                    {doc.owner}
                                                </td>
                                                <td className="px-6 py-6 text-[11px] text-slate-400 uppercase tracking-widest">
                                                    {doc.size}
                                                </td>
                                                <td className="px-6 py-6">
                                                    <div className="flex items-center gap-2">
                                                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black tracking-widest uppercase border ${doc.status === 'Verified' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                            doc.status === 'On Hold' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                                                'bg-amber-50 text-amber-700 border-amber-100 animate-pulse font-black'
                                                            }`}>
                                                            {doc.status}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6 text-right">
                                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                                        <button
                                                            onClick={() => openPreview(doc)}
                                                            className="w-10 h-10 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                                                            title="Quick View"
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                        </button>
                                                        <button className="w-10 h-10 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                                                            <Download className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(doc.id)}
                                                            className="w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            {/* Preview Modal */}
            {isViewModalOpen && selectedDoc && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
                    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setIsViewModalOpen(false)}></div>
                    <div className="bg-white/95 modal-theme rounded-[3rem] shadow-2xl w-full max-w-4xl relative z-10 border border-white p-2 animate-in zoom-in-95 duration-300">
                        <div className="flex flex-col lg:flex-row min-h-[500px]">
                            {/* Preview Area */}
                            <div className="flex-[1.5] bg-slate-100 rounded-[2.5rem] m-4 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="px-6 py-3 bg-white/90 backdrop-blur rounded-full text-indigo-600 font-black text-xs uppercase tracking-widest shadow-xl">Secure Preview Mode</div>
                                </div>
                                <div className="text-center p-12">
                                    <FileText className="w-32 h-32 text-indigo-200 mx-auto mb-6" />
                                    <h4 className="text-xl font-black text-slate-400 uppercase tracking-widest">{selectedDoc.type} Preview</h4>
                                    <div className="text-slate-400 font-bold mt-2">Displaying placeholder for {selectedDoc.name}</div>
                                </div>
                            </div>

                            {/* Info Area */}
                            <div className="flex-1 p-10 flex flex-col">
                                <div className="flex justify-between items-start mb-10">
                                    <div>
                                        <h2 className="text-3xl font-[900] text-slate-800 tracking-tight leading-tight">{selectedDoc.name}</h2>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="text-[11px] font-black text-indigo-600 uppercase tracking-widest">{selectedDoc.id}</span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{selectedDoc.size}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => setIsViewModalOpen(false)} className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center hover:bg-rose-50 hover:text-rose-500 transition-all group">
                                        <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                    </button>
                                </div>

                                <div className="space-y-6 flex-1">
                                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Original Owner</div>
                                        <div className="text-sm font-bold text-slate-700">{selectedDoc.owner}</div>
                                    </div>
                                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Upload Date</div>
                                        <div className="text-sm font-bold text-slate-700">{selectedDoc.date}</div>
                                    </div>
                                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Verification Status</div>
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${selectedDoc.status === 'Verified' ? 'bg-emerald-500' : selectedDoc.status === 'On Hold' ? 'bg-rose-500' : 'bg-amber-500 animate-pulse'}`}></div>
                                            <span className="text-sm font-bold text-slate-700">{selectedDoc.status}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10 flex flex-col gap-3">
                                    {selectedDoc.status === 'Pending' && (
                                        <div className="grid grid-cols-2 gap-3">
                                            <button
                                                onClick={() => handleVerify(selectedDoc.id)}
                                                className="btn-primary h-14 rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all text-sm font-black uppercase tracking-widest flex items-center justify-center gap-2"
                                            >
                                                <FileCheck className="w-5 h-5" />
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleHold(selectedDoc.id)}
                                                className="bg-amber-500 text-white h-14 rounded-2xl shadow-xl shadow-amber-600/20 active:scale-95 transition-all text-sm font-black uppercase tracking-widest flex items-center justify-center gap-2"
                                            >
                                                <AlertCircle className="w-5 h-5" />
                                                On Hold
                                            </button>
                                        </div>
                                    )}
                                    {selectedDoc.status === 'On Hold' && (
                                        <button
                                            onClick={() => handleVerify(selectedDoc.id)}
                                            className="w-full btn-primary h-14 rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all text-sm font-black uppercase tracking-widest flex items-center justify-center gap-2"
                                        >
                                            <FileCheck className="w-5 h-5" />
                                            Release & Approve
                                        </button>
                                    )}
                                    <div className="grid grid-cols-2 gap-3">
                                        <button className="h-14 bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-500 rounded-2xl transition-all text-[11px] font-black uppercase tracking-widest active:scale-95 flex items-center justify-center gap-2">
                                            <Download className="w-4 h-4" />
                                            Download
                                        </button>
                                        <button
                                            onClick={() => { handleDelete(selectedDoc.id); setIsViewModalOpen(false); }}
                                            className="h-14 bg-rose-50 hover:bg-rose-600 text-rose-500 hover:text-white rounded-2xl transition-all text-[11px] font-black uppercase tracking-widest active:scale-95 flex items-center justify-center gap-2"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            Reject
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Documents;
