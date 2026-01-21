import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Shield } from 'lucide-react';

const AccessDenied = () => {
    return (
        <div className="min-h-screen zoho-bg-pattern flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background Decorative Blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-rose-200/40 rounded-full blur-[120px] -ml-48 -mt-48 transition-all animate-pulse duration-[10s]"></div>

            <div className="w-full max-w-xl z-10 space-y-8 animate-in fade-in zoom-in-95 duration-700">
                {/* Logo Header */}
                <div className="flex flex-col items-center gap-4 text-center">
                    <div className="w-16 h-16 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-rose-200/50 border border-white">
                        <ShieldAlert className="text-rose-600 w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-[1000] text-slate-800 tracking-tighter leading-none">Access <span className="text-rose-600">Restricted</span></h1>
                        <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.4em] mt-3">Security Protocol Exception</p>
                    </div>
                </div>

                {/* Card */}
                <div className="glass-layer p-10 sm:p-14 shadow-2xl shadow-rose-600/10 border-white/80 bg-white/70 text-center">
                    <div className="w-20 h-20 bg-rose-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-rose-100 shadow-xl shadow-rose-500/10">
                        <ShieldAlert className="w-10 h-10 text-rose-500" />
                    </div>

                    <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-4">Insufficient Clearance</h3>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed mb-10 max-w-xs mx-auto">
                        Your current identity protocol does not have authorization to access this sector of the Nexus environment.
                    </p>

                    <div className="flex flex-col gap-4">
                        <Link to="/" className="w-full btn-primary h-14 rounded-2xl text-xs uppercase tracking-[0.2em] font-black shadow-xl shadow-indigo-600/20 active:scale-95 transition-all flex items-center justify-center gap-3">
                            <Shield className="w-4 h-4" /> Request Authorization
                        </Link>
                        <Link to="/login" className="w-full flex items-center justify-center gap-2 h-14 text-sm font-black text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest text-[11px]">
                            <ArrowLeft className="w-4 h-4" /> Return to Terminal
                        </Link>
                    </div>
                </div>

                <div className="text-center text-slate-400 text-[10px] font-bold tracking-widest uppercase opacity-60">
                    Security Fault ID: 403-NX-BLOCK
                </div>
            </div>
        </div>
    );
};

export default AccessDenied;
