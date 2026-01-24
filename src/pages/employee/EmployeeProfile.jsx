import React, { useState } from 'react';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    Calendar,
    Shield,
    Camera,
    CheckCircle2,
    Clock,
    FileText,
    Download,
    AlertCircle,
    ChevronDown,
    MoreHorizontal
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const EmployeeProfile = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');

    const onboardingSteps = [
        { id: 1, title: 'Profile Completion', description: 'Personal and contact details updated.', status: 'Completed' },
        { id: 2, title: 'Documents Uploaded', description: 'Aadhaar, PAN, and Offer Letter.', status: 'In Progress' },
        { id: 3, title: 'Department Training', description: 'Initial department orientation.', status: 'Pending' },
        { id: 4, title: 'IT Systems Access', description: 'Credentials and email setup.', status: 'Pending' },
    ];

    const documents = [
        { name: 'Aadhaar Card', status: 'Verified', date: 'Oct 15, 2025', icon: Shield },
        { name: 'PAN Card', status: 'Verified', date: 'Oct 15, 2025', icon: Shield },
        { name: 'Offer Letter', status: 'Pending', date: 'Oct 16, 2025', icon: Clock },
        { name: 'NDA Agreement', status: 'Missing', date: '-', icon: AlertCircle },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Profile Header */}
            <div className="glass-layer p-12 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="relative flex flex-col md:flex-row items-center gap-10">
                    <div className="relative">
                        <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-600 text-white flex items-center justify-center text-5xl font-black shadow-2xl shadow-indigo-600/30">
                            {user?.name?.charAt(0)}
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white shadow-lg border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-all">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="text-center md:text-left">
                        <h1 className="text-4xl font-[900] text-slate-800 tracking-tight mb-2">{user?.name}</h1>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                            <span className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em]">{user?.role}</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Engineering Department</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100`}>
                                Active
                            </span>
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex items-center gap-8 border-t border-slate-50 pt-10">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`text-[11px] font-black uppercase tracking-widest pb-4 transition-all relative ${activeTab === 'overview' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Overview
                        {activeTab === 'overview' && <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-600 rounded-full"></div>}
                    </button>
                    <button
                        onClick={() => setActiveTab('documents')}
                        className={`text-[11px] font-black uppercase tracking-widest pb-4 transition-all relative ${activeTab === 'documents' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Documents
                        {activeTab === 'documents' && <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-600 rounded-full"></div>}
                    </button>
                    <button
                        onClick={() => setActiveTab('onboarding')}
                        className={`text-[11px] font-black uppercase tracking-widest pb-4 transition-all relative ${activeTab === 'onboarding' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Onboarding
                        {activeTab === 'onboarding' && <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-600 rounded-full"></div>}
                    </button>
                </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="glass-layer p-10">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight mb-8">Personal Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <DetailItem icon={Mail} label="Email Address" value={user?.email} />
                                <DetailItem icon={Phone} label="Phone Number" value="+91 94522 XXXXX" />
                                <DetailItem icon={Briefcase} label="Designation" value="Frontend Developer" />
                                <DetailItem icon={MapPin} label="Work Mode" value="Hybrid / Pune Office" />
                                <DetailItem icon={Calendar} label="Joining Date" value="Oct 12, 2025" />
                                <DetailItem icon={Clock} label="Current Shift" value="General (09:00 - 18:00)" />
                            </div>
                        </div>

                        <div className="glass-layer p-10">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight mb-8">Activity Timeline</h3>
                            <div className="space-y-10 relative before:absolute before:inset-0 before:ml-[19px] before:-z-10 before:h-full before:w-px before:bg-slate-100">
                                <TimelineItem
                                    date="Oct 16, 2025"
                                    title="Orientation Completed"
                                    desc="Successfully completed the general orientation session with HR department."
                                />
                                <TimelineItem
                                    date="Oct 14, 2025"
                                    title="Work Station Assigned"
                                    desc="Assigned to Bay A-42, Engineering Block. MacBook Air M2 issued."
                                />
                                <TimelineItem
                                    date="Oct 12, 2025"
                                    title="Joined the Workforce"
                                    desc="Onboarded as Frontend Developer under the engineering division."
                                    last
                                />
                            </div>
                        </div>
                    </div>

                    <div className="glass-layer p-10 bg-indigo-600/5 h-fit">
                        <h3 className="text-xl font-black text-slate-800 tracking-tight mb-8">Role & Security</h3>
                        <div className="p-6 bg-white/60 rounded-2xl border border-white mb-6">
                            <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">Access Role</div>
                            <div className="text-lg font-black text-slate-800">{user?.role}</div>
                        </div>
                        <div className="p-6 bg-white/60 rounded-2xl border border-white">
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Credentials Management</div>
                            <button className="w-full py-4 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:scale-[1.02] active:scale-95 transition-all mb-3">
                                Change Password
                            </button>
                            <button className="w-full py-4 bg-slate-50 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:text-indigo-600 transition-all">
                                Enable 2FA Auth
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'documents' && (
                <div className="glass-layer p-12">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Compliance Documents</h3>
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Upload and manage your official documents.</div>
                        </div>
                        <button className="btn-primary h-12 px-6 rounded-xl text-xs font-black uppercase tracking-widest">
                            Upload New
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {documents.map((doc, idx) => (
                            <div key={idx} className="p-8 bg-slate-50/50 rounded-3xl border border-slate-100 flex items-center justify-between group hover:bg-white transition-all">
                                <div className="flex items-center gap-6">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${doc.status === 'Verified' ? 'bg-emerald-50 text-emerald-600' :
                                            doc.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                                        }`}>
                                        <doc.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-base font-black text-slate-800 tracking-tight">{doc.name}</div>
                                        <div className="text-[11px] font-bold text-slate-400 mt-0.5">{doc.status} • {doc.date}</div>
                                    </div>
                                </div>
                                <button className="w-12 h-12 bg-white rounded-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm">
                                    <Download className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'onboarding' && (
                <div className="glass-layer p-12">
                    <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-12 text-center md:text-left">Onboarding Checklist</h3>
                    <div className="space-y-4">
                        {onboardingSteps.map((step) => (
                            <div key={step.id} className="p-8 bg-white/40 rounded-[2.5rem] border border-white hover:shadow-2xl hover:shadow-indigo-500/5 transition-all group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-8">
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${step.status === 'Completed' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
                                            }`}>
                                            {step.status === 'Completed' ? <CheckCircle2 className="w-6 h-6" /> : <span className="text-sm font-black">{step.id}</span>}
                                        </div>
                                        <div>
                                            <div className="text-xl font-black text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">{step.title}</div>
                                            <div className="text-sm text-slate-400 font-medium mt-1">{step.description}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-6 md:pt-0">
                                        <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${step.status === 'Completed' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400'
                                            }`}>
                                            {step.status}
                                        </span>
                                        <button className="w-10 h-10 flex items-center justify-center bg-white rounded-xl border border-slate-100 text-slate-400">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 group hover:bg-white transition-all">
        <div className="flex items-center gap-3 mb-3">
            <Icon className="w-3.5 h-3.5 text-indigo-400 group-hover:text-indigo-600 transition-colors" />
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</div>
        </div>
        <div className="text-sm font-bold text-slate-700">{value}</div>
    </div>
);

const TimelineItem = ({ date, title, desc, last }) => (
    <div className="relative pl-12">
        <div className="absolute top-0 left-0 w-10 h-10 rounded-2xl bg-white border border-slate-100 flex items-center justify-center z-10 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-indigo-400" />
        </div>
        <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">{date}</div>
        <h4 className="text-base font-black text-slate-800 tracking-tight mb-2">{title}</h4>
        <p className="text-sm text-slate-400 leading-relaxed max-w-xl">{desc}</p>
    </div>
);

export default EmployeeProfile;
