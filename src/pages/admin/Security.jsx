import React, { useState, useEffect } from 'react';
import { Plus, X, Copy, Trash2, AlertTriangle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { logAction, ACTIONS, MODULES } from '../../utils/auditLogger';
import { validateIP } from '../../utils/validators';
import ConfirmModal from '../../components/ConfirmModal';

const Security = () => {
    const [security, setSecurity] = useState({
        failedLoginsToday: 0,
        blockedIPAttempts: 0,
        twoFAEnabledUsers: 0,
        activeSessionsNow: 0,
        sessionTimeoutMinutes: 30,
        passwordPolicyStrength: 'Strong',
        ipRestrictions: []
    });
    const [isAddIPModalOpen, setIsAddIPModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedIP, setSelectedIP] = useState(null);
    const [newIP, setNewIP] = useState({ ip: '', status: 'Allowed', note: '' });
    const [formError, setFormError] = useState('');
    const { addToast } = useToast();

    useEffect(() => {
        loadSecurity();
    }, []);

    const loadSecurity = () => {
        try {
            const stored = JSON.parse(localStorage.getItem('cvs_security') || '{}');
            if (Object.keys(stored).length > 0) {
                setSecurity(stored);
            }
        } catch (error) {
            console.error('Failed to load security settings:', error);
        }
    };

    const saveSecurity = (updated) => {
        try {
            localStorage.setItem('cvs_security', JSON.stringify(updated));
            setSecurity(updated);
            return true;
        } catch (error) {
            console.error('Failed to save security settings:', error);
            addToast('Failed to save changes', 'error');
            return false;
        }
    };

    const handleAddIP = (e) => {
        e.preventDefault();
        setFormError('');

        // Validate IP
        if (!validateIP(newIP.ip)) {
            setFormError('Invalid IP address format');
            return;
        }

        // Check duplicate
        if (security.ipRestrictions.some(r => r.ip === newIP.ip)) {
            setFormError('IP address already exists');
            return;
        }

        const updated = {
            ...security,
            ipRestrictions: [...security.ipRestrictions, { ...newIP }]
        };

        if (saveSecurity(updated)) {
            logAction(ACTIONS.IP_ADDED, MODULES.SECURITY, `Added IP restriction: ${newIP.ip} (${newIP.status})`);
            setIsAddIPModalOpen(false);
            setNewIP({ ip: '', status: 'Allowed', note: '' });
            addToast('IP restriction added successfully!', 'success');
        }
    };

    const handleRemoveIP = () => {
        if (!selectedIP) return;

        const updated = {
            ...security,
            ipRestrictions: security.ipRestrictions.filter(r => r.ip !== selectedIP.ip)
        };

        if (saveSecurity(updated)) {
            logAction(ACTIONS.IP_REMOVED, MODULES.SECURITY, `Removed IP restriction: ${selectedIP.ip}`);
            setIsDeleteModalOpen(false);
            setSelectedIP(null);
            addToast('IP restriction removed successfully!', 'success');
        }
    };

    const handleUpdateSetting = (key, value) => {
        const updated = { ...security, [key]: value };
        if (saveSecurity(updated)) {
            logAction(ACTIONS.SECURITY_UPDATED, MODULES.SECURITY, `Updated ${key} to ${value}`);
            addToast('Setting updated successfully!', 'success');
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-[900] text-slate-800 tracking-tight">
                        Security <span className="text-indigo-600">Controls.</span>
                    </h1>
                    <div className="text-slate-500 font-medium mt-1">Manage security settings and access controls.</div>
                </div>

                <button onClick={() => setIsAddIPModalOpen(true)} className="btn btn-primary px-8 h-12 rounded-xl">
                    <Plus className="w-5 h-5 mr-2" /> Add IP Restriction
                </button>
            </div>

            {/* Security Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Failed Logins Today</div>
                    <div className="text-3xl font-extrabold text-rose-600">{security.failedLoginsToday}</div>
                </div>
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Blocked IP Attempts</div>
                    <div className="text-3xl font-extrabold text-amber-600">{security.blockedIPAttempts}</div>
                </div>
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">2FA Enabled Users</div>
                    <div className="text-3xl font-extrabold text-emerald-600">{security.twoFAEnabledUsers}</div>
                </div>
                <div className="card p-6">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Active Sessions</div>
                    <div className="text-3xl font-extrabold text-indigo-600">{security.activeSessionsNow}</div>
                </div>
            </div>

            {/* Settings */}
            <div className="glass-layer p-8 shadow-sm">
                <h3 className="text-xl font-bold text-slate-800 mb-6">Security Settings</h3>

                <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-2xl border border-slate-100">
                        <div>
                            <div className="text-sm font-bold text-slate-800">Two-Factor Authentication</div>
                            <div className="text-xs text-slate-500 mt-1">Enforce 2FA for all users</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>

                    <div className="p-4 bg-white/50 rounded-2xl border border-slate-100">
                        <label className="block text-sm font-bold text-slate-800 mb-3">Session Timeout (minutes)</label>
                        <select
                            value={security.sessionTimeoutMinutes}
                            onChange={(e) => handleUpdateSetting('sessionTimeoutMinutes', parseInt(e.target.value))}
                            className="input w-full"
                        >
                            <option value="15">15 minutes</option>
                            <option value="30">30 minutes</option>
                            <option value="60">60 minutes</option>
                            <option value="120">120 minutes</option>
                        </select>
                    </div>

                    <div className="p-4 bg-white/50 rounded-2xl border border-slate-100">
                        <label className="block text-sm font-bold text-slate-800 mb-3">Password Policy</label>
                        <select
                            value={security.passwordPolicyStrength}
                            onChange={(e) => handleUpdateSetting('passwordPolicyStrength', e.target.value)}
                            className="input w-full"
                        >
                            <option value="Weak">Weak</option>
                            <option value="Medium">Medium</option>
                            <option value="Strong">Strong</option>
                            <option value="Very Strong">Very Strong</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* IP Restrictions */}
            <div className="glass-layer p-8 shadow-sm">
                <h3 className="text-xl font-bold text-slate-800 mb-6">IP Restrictions ({security.ipRestrictions.length})</h3>

                {security.ipRestrictions.length > 0 ? (
                    <div className="space-y-3">
                        {security.ipRestrictions.map((restriction, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-white/50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all">
                                <div className="flex-1">
                                    <div className="text-sm font-bold text-slate-800 font-mono">{restriction.ip}</div>
                                    {restriction.note && <div className="text-xs text-slate-500 mt-1">{restriction.note}</div>}
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${restriction.status === 'Allowed' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                                        }`}>
                                        {restriction.status}
                                    </span>
                                    <button
                                        onClick={() => { setSelectedIP(restriction); setIsDeleteModalOpen(true); }}
                                        className="p-2 bg-rose-100 text-rose-600 rounded-lg hover:bg-rose-200 transition-all"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 text-slate-400 italic">
                        No IP restrictions configured. Click "Add IP Restriction" to get started.
                    </div>
                )}
            </div>

            {/* Add IP Modal */}
            {isAddIPModalOpen && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl max-w-md w-full p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-slate-800">Add IP Restriction</h2>
                            <button onClick={() => { setIsAddIPModalOpen(false); setFormError(''); }} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                                <X className="w-5 h-5 text-slate-600" />
                            </button>
                        </div>

                        <form onSubmit={handleAddIP} className="space-y-4">
                            <div>
                                <label className="label">IP Address / Range *</label>
                                <input
                                    type="text"
                                    required
                                    value={newIP.ip}
                                    onChange={(e) => setNewIP({ ...newIP, ip: e.target.value })}
                                    className={`input w-full ${formError ? 'border-rose-500' : ''}`}
                                    placeholder="192.168.1.0/24 or 192.168.1.100"
                                />
                                {formError && <p className="text-rose-600 text-xs mt-1">{formError}</p>}
                                <p className="text-xs text-slate-500 mt-1">Supports CIDR notation</p>
                            </div>

                            <div>
                                <label className="label">Status *</label>
                                <select
                                    value={newIP.status}
                                    onChange={(e) => setNewIP({ ...newIP, status: e.target.value })}
                                    className="input w-full"
                                >
                                    <option value="Allowed">Allowed</option>
                                    <option value="Blocked">Blocked</option>
                                </select>
                            </div>

                            <div>
                                <label className="label">Note (Optional)</label>
                                <input
                                    type="text"
                                    value={newIP.note}
                                    onChange={(e) => setNewIP({ ...newIP, note: e.target.value })}
                                    className="input w-full"
                                    placeholder="Office Network"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => { setIsAddIPModalOpen(false); setFormError(''); }} className="btn btn-secondary flex-1 py-3">
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary flex-1 py-3">
                                    Add Restriction
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => { setIsDeleteModalOpen(false); setSelectedIP(null); }}
                onConfirm={handleRemoveIP}
                title="Remove IP Restriction?"
                message={`Are you sure you want to remove the restriction for ${selectedIP?.ip}?`}
                confirmText="Remove"
                type="warning"
            />
        </div>
    );
};

export default Security;
