import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
    User,
    Bell,
    Shield,
    Monitor,
    Save,
    Camera,
    Mail,
    Lock,
    Smartphone,
    Palette,
    Globe,
    Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
    const { user, theme, setTheme } = useAuth();
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState('profile');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab && (tab === 'profile' || tab === 'notifications' || tab === 'security' || tab === 'system')) {
            setActiveTab(tab);
        }
    }, [searchParams]);

    const tabs = [
        { id: 'profile', label: 'Profile Protocol', icon: User },
        { id: 'notifications', label: 'Alert Center', icon: Bell },
        { id: 'security', label: 'Security Vault', icon: Shield },
        { id: 'system', label: 'System Workspace', icon: Monitor },
    ];

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 1500);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] border border-indigo-100/50">
                        <SettingsIcon className="w-3 h-3" />
                        Workspace Configuration
                    </div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight">System Settings</h1>
                    <p className="text-slate-500 font-bold max-w-xl">Configure your personal preferences, security protocols, and platform interface.</p>
                </div>

                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="btn-primary h-14 px-8 rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all flex items-center gap-3 group relative overflow-hidden"
                >
                    {isSaving ? (
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span className="text-[11px] font-black uppercase tracking-widest">Syncing...</span>
                        </div>
                    ) : (
                        <>
                            <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span className="text-[11px] font-black uppercase tracking-widest">Update Preferences</span>
                        </>
                    )}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Tab Navigation */}
                <div className="lg:col-span-1 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group relative ${activeTab === tab.id
                                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20'
                                : 'bg-white/60 hover:bg-white text-slate-500 border border-transparent hover:border-indigo-100 shadow-sm'
                                }`}
                        >
                            <tab.icon className="w-5 h-5 shrink-0" />
                            <span className="text-[11px] font-black uppercase tracking-widest leading-none">{tab.label}</span>
                            {activeTab === tab.id && (
                                <div className="absolute right-4 w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="lg:col-span-3">
                    <div className="glass-layer modal-theme p-10 border-white/60 shadow-2xl shadow-indigo-200/5 min-h-[600px]">
                        {activeTab === 'profile' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div>
                                    <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Profile Information</h3>
                                    <p className="text-sm text-slate-500 font-bold">Update your identity and workspace presence.</p>
                                </div>

                                <div className="flex flex-col md:flex-row gap-10 items-start">
                                    <div className="relative group">
                                        <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-indigo-700 text-white flex items-center justify-center text-4xl font-black shadow-2xl shadow-indigo-500/30 overflow-hidden">
                                            {user?.name?.charAt(0)}
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Camera className="w-8 h-8 text-white" />
                                            </div>
                                        </div>
                                        <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white border border-slate-100 rounded-xl shadow-lg flex items-center justify-center text-slate-600 hover:text-indigo-600 transition-all active:scale-95">
                                            <Camera className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Full Identity</label>
                                            <div className="relative group">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                                <input
                                                    type="text"
                                                    defaultValue={user?.name}
                                                    className="w-full h-14 bg-slate-50/50 border border-transparent focus:border-indigo-100 rounded-2xl pl-12 pr-6 text-sm font-bold outline-none transition-all shadow-inner shadow-slate-200/5"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Contact Email</label>
                                            <div className="relative group">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                                <input
                                                    type="email"
                                                    defaultValue={user?.email}
                                                    className="w-full h-14 bg-slate-50/50 border border-transparent focus:border-indigo-100 rounded-2xl pl-12 pr-6 text-sm font-bold outline-none transition-all shadow-inner shadow-slate-200/5"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Organizational Role</label>
                                            <input
                                                type="text"
                                                defaultValue={user?.role}
                                                disabled
                                                className="w-full h-14 bg-slate-100/50 border border-slate-100 rounded-2xl px-6 text-sm font-bold cursor-not-allowed uppercase tracking-widest"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Department</label>
                                            <input
                                                type="text"
                                                defaultValue="HR Management"
                                                disabled
                                                className="w-full h-14 bg-slate-100/50 border border-slate-100 rounded-2xl px-6 text-sm font-bold cursor-not-allowed uppercase tracking-widest"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div>
                                    <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Alert Center</h3>
                                    <p className="text-sm text-slate-500 font-bold">Manage how you receive updates and communications.</p>
                                </div>

                                <div className="space-y-4">
                                    {[
                                        { title: 'Email Notifications', desc: 'Receive daily pulse reports and system alerts via email.', icon: Mail },
                                        { title: 'Push Protocol', desc: 'Get real-time browser notifications for urgent actions.', icon: Bell },
                                        { title: 'Security Alerts', desc: 'Critical alerts regarding your workspace access.', icon: Shield, locked: true },
                                        { title: 'SMS Gateway', desc: 'Receive primary verification codes via mobile.', icon: Smartphone },
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-2xl border border-slate-100/50 group hover:bg-white transition-all shadow-sm">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-all">
                                                    <item.icon className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-black text-slate-700 uppercase tracking-widest">{item.title}</div>
                                                    <div className="text-xs text-slate-500 font-bold mt-1">{item.desc}</div>
                                                </div>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer group">
                                                <input type="checkbox" className="sr-only peer" defaultChecked={item.locked || idx === 0} disabled={item.locked} />
                                                <div className="w-14 h-8 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-indigo-600"></div>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div>
                                    <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Security Vault</h3>
                                    <p className="text-sm text-slate-500 font-bold">Enhance your workspace protection with advanced protocols.</p>
                                </div>

                                <div className="space-y-8">
                                    <div className="space-y-6">
                                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <Lock className="w-3 h-3" />
                                            Authentication Override
                                        </h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1 uppercase">Current Password</label>
                                                <input type="password" placeholder="••••••••" className="w-full h-14 bg-slate-50/50 focus:bg-white border border-transparent focus:border-indigo-100 rounded-2xl px-6 text-sm font-bold outline-none transition-all shadow-inner shadow-slate-200/5 placeholder:text-slate-300" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1 uppercase">New Security Code</label>
                                                <input type="password" placeholder="Min. 8 characters" className="w-full h-14 bg-slate-50/50 focus:bg-white border border-transparent focus:border-indigo-100 rounded-2xl px-6 text-sm font-bold outline-none transition-all shadow-inner shadow-slate-200/5 placeholder:text-slate-300" />
                                            </div>
                                        </div>
                                        <button className="h-12 px-6 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] active:scale-95 transition-all shadow-lg shadow-slate-900/10">Authorize Password Change</button>
                                    </div>

                                    <div className="pt-8 border-t border-slate-100/50">
                                        <div className="flex items-center justify-between p-6 bg-rose-50/30 rounded-2xl border border-rose-100/50">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-white border border-rose-100 flex items-center justify-center text-rose-500">
                                                    <Shield className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-black text-rose-900 uppercase tracking-widest">Terminate All Sessions</div>
                                                    <div className="text-xs text-rose-600 font-bold mt-1">Force logout from all devices except this one.</div>
                                                </div>
                                            </div>
                                            <button className="h-12 px-6 bg-rose-600 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] active:scale-95 transition-all shadow-lg shadow-rose-600/20">Execute Override</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'system' && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div>
                                    <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-2">System Workspace</h3>
                                    <p className="text-sm text-slate-500 font-bold">Customize your visual interface and regional settings.</p>
                                </div>

                                <div className="space-y-8">
                                    <div className="space-y-6">
                                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <Palette className="w-3 h-3" />
                                            Visual Preset
                                        </h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {[
                                                { id: 'dark', name: 'Premium Black', color: 'bg-[#030712] border-slate-800' },
                                                { id: 'glass', name: 'Amethyst Purple', color: 'bg-indigo-600/40 border-indigo-200/50' },
                                            ].map((t) => (
                                                <button
                                                    key={t.id}
                                                    onClick={() => setTheme(t.id)}
                                                    className={`p-10 rounded-3xl border flex flex-col items-center gap-6 transition-all group relative overflow-hidden ${theme === t.id
                                                        ? 'bg-white border-indigo-200 shadow-2xl shadow-indigo-500/10'
                                                        : 'bg-slate-50/50 border-slate-100/50 hover:bg-white'
                                                        }`}
                                                >
                                                    <div className={`w-20 h-20 rounded-2xl shadow-2xl border ${t.color} relative transform group-hover:scale-110 transition-transform duration-500`}>
                                                        {theme === t.id && (
                                                            <div className="absolute -top-3 -right-3 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-600/40 z-10">
                                                                <Check className="w-5 h-5" />
                                                            </div>
                                                        )}
                                                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"></div>
                                                    </div>
                                                    <div className="text-sm font-black uppercase tracking-[0.2em] text-slate-600 group-hover:text-indigo-600 transition-colors">{t.name}</div>
                                                    {theme === t.id && (
                                                        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-indigo-600"></div>
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6 pt-8 border-t border-slate-100/50">
                                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <Globe className="w-3 h-3" />
                                            Regional Protocol
                                        </h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1 uppercase">Primary Language</label>
                                                <select className="w-full h-14 bg-slate-50/50 focus:bg-white border border-transparent focus:border-indigo-100 rounded-2xl px-6 text-sm font-bold outline-none transition-all shadow-inner shadow-slate-200/5 cursor-pointer appearance-none">
                                                    <option>English (International)</option>
                                                    <option>Hindi (Standard)</option>
                                                    <option>Japanese (Nihongo)</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 tracking-widest ml-1 uppercase">Time Chronology</label>
                                                <select className="w-full h-14 bg-slate-50/50 focus:bg-white border border-transparent focus:border-indigo-100 rounded-2xl px-6 text-sm font-bold outline-none transition-all shadow-inner shadow-slate-200/5 cursor-pointer appearance-none">
                                                    <option>UTC +05:30 (India Standard Time)</option>
                                                    <option>UTC +00:00 (Greenwich Mean Time)</option>
                                                    <option>UTC -08:00 (Pacific Time)</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Internal component for the header icon
const SettingsIcon = ({ className }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

export default Settings;
