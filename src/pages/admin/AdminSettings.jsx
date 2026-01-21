import React, { useState, useEffect } from 'react';
import { Save, Building, Clock, Calendar, Mail, Shield, Palette, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { logAction, ACTIONS, MODULES } from '../../utils/auditLogger';

const AdminSettings = () => {
    const { theme, setTheme } = useAuth();
    const { addToast } = useToast();
    const [settings, setSettings] = useState({
        companyName: 'CVS WorkHub',
        companyEmail: 'contact@workhub.codevirussec.in',
        companyPhone: '+91 9696029771',
        workingHoursStart: '09:00',
        workingHoursEnd: '18:00',
        weekendDays: ['Saturday', 'Sunday'],
        lateEntryThreshold: '15',
        annualLeaves: '12',
        sickLeaves: '10',
        casualLeaves: '10',
        smtpHost: 'smtp.gmail.com',
        smtpPort: '587',
        smtpUser: '',
        exportAccess: 'Admin'
    });

    useEffect(() => {
        // Load settings from localStorage
        try {
            const saved = localStorage.getItem('cvs_admin_settings');
            if (saved) {
                setSettings(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Failed to load settings:', error);
        }
    }, []);

    const handleSave = () => {
        try {
            localStorage.setItem('cvs_admin_settings', JSON.stringify(settings));
            logAction(
                ACTIONS.SETTINGS_UPDATED,
                MODULES.SETTINGS,
                `Updated admin settings: Company (${settings.companyName}), Working hours (${settings.workingHoursStart}-${settings.workingHoursEnd})`
            );
            addToast('Settings saved successfully!', 'success');
        } catch (error) {
            console.error('Failed to save settings:', error);
            addToast('Failed to save settings', 'error');
        }
    };

    const handleChange = (key, value) => {
        setSettings({ ...settings, [key]: value });
    };

    const handleThemeChange = (newTheme) => {
        setTheme(newTheme);
        logAction(ACTIONS.THEME_CHANGED, MODULES.SETTINGS, `Changed theme to: ${newTheme}`);
        addToast(`Theme changed to ${newTheme === 'dark' ? 'Premium Black' : 'Amethyst Purple'}!`, 'success');
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Admin <span className="text-indigo-600">Settings.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Configure system-wide settings and policies.</div>
                </div>

                <button onClick={handleSave} className="btn btn-primary px-8 h-12 rounded-xl">
                    <Save className="w-5 h-5 mr-2" /> Save All Changes
                </button>
            </div>

            {/* Company Profile */}
            <div className="glass-layer p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
                        <Building className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Company Profile</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="label">Company Name</label>
                        <input
                            type="text"
                            value={settings.companyName}
                            onChange={(e) => handleChange('companyName', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Contact Email</label>
                        <input
                            type="email"
                            value={settings.companyEmail}
                            onChange={(e) => handleChange('companyEmail', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Contact Phone</label>
                        <input
                            type="text"
                            value={settings.companyPhone}
                            onChange={(e) => handleChange('companyPhone', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                </div>
            </div>

            {/* Working Hours */}
            <div className="glass-layer p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center">
                        <Clock className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Working Hours & Attendance</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="label">Start Time</label>
                        <input
                            type="time"
                            value={settings.workingHoursStart}
                            onChange={(e) => handleChange('workingHoursStart', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                    <div>
                        <label className="label">End Time</label>
                        <input
                            type="time"
                            value={settings.workingHoursEnd}
                            onChange={(e) => handleChange('workingHoursEnd', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Late Entry Threshold (minutes)</label>
                        <input
                            type="number"
                            value={settings.lateEntryThreshold}
                            onChange={(e) => handleChange('lateEntryThreshold', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                </div>
            </div>

            {/* Leave Policy */}
            <div className="glass-layer p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Leave Policy</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="label">Annual Leaves (days/year)</label>
                        <input
                            type="number"
                            value={settings.annualLeaves}
                            onChange={(e) => handleChange('annualLeaves', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Sick Leaves (days/year)</label>
                        <input
                            type="number"
                            value={settings.sickLeaves}
                            onChange={(e) => handleChange('sickLeaves', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Casual Leaves (days/year)</label>
                        <input
                            type="number"
                            value={settings.casualLeaves}
                            onChange={(e) => handleChange('casualLeaves', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                </div>
            </div>

            {/* SMTP Configuration */}
            <div className="glass-layer p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                        <Mail className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">SMTP Configuration</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="label">SMTP Host</label>
                        <input
                            type="text"
                            value={settings.smtpHost}
                            onChange={(e) => handleChange('smtpHost', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                    <div>
                        <label className="label">SMTP Port</label>
                        <input
                            type="text"
                            value={settings.smtpPort}
                            onChange={(e) => handleChange('smtpPort', e.target.value)}
                            className="input w-full"
                        />
                    </div>
                    <div>
                        <label className="label">SMTP User</label>
                        <input
                            type="email"
                            value={settings.smtpUser}
                            onChange={(e) => handleChange('smtpUser', e.target.value)}
                            className="input w-full"
                            placeholder="noreply@company.com"
                        />
                    </div>
                </div>
            </div>

            {/* Theme Settings */}
            <div className="glass-layer p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center">
                        <Palette className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Color Theme</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { id: 'dark', name: 'Premium Black', color: 'bg-[#030712] border-slate-800', desc: 'Advanced dark mode' },
                        { id: 'glass', name: 'Amethyst Purple', color: 'bg-indigo-600/40 border-indigo-200/50', desc: 'Light glassmorphism' },
                    ].map((t) => (
                        <button
                            key={t.id}
                            onClick={() => handleThemeChange(t.id)}
                            className={`p-8 rounded-3xl border flex flex-col items-center gap-6 transition-all group relative overflow-hidden ${theme === t.id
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
                            <div>
                                <div className="text-sm font-black uppercase tracking-[0.2em] text-slate-600 group-hover:text-indigo-600 transition-colors text-center">{t.name}</div>
                                <div className="text-xs text-slate-500 mt-1 text-center">{t.desc}</div>
                            </div>
                            {theme === t.id && (
                                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-indigo-600"></div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Export Access Controls */}
            <div className="glass-layer p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
                        <Shield className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Export Access Controls</h3>
                </div>

                <div>
                    <label className="label">Who can export data?</label>
                    <select
                        value={settings.exportAccess}
                        onChange={(e) => handleChange('exportAccess', e.target.value)}
                        className="input w-full md:w-1/3"
                    >
                        <option value="Admin">Admin Only</option>
                        <option value="Admin,HR">Admin & HR</option>
                        <option value="All">All Roles</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
