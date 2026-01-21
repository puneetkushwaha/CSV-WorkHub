import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, ArrowLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen zoho-bg-pattern flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background Decorative Blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-200/40 rounded-full blur-[120px] -ml-48 -mt-48 transition-all animate-pulse duration-[10s]"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[140px] -mr-64 -mb-64 transition-all duration-[8s] animate-pulse"></div>

            <div className="w-full max-w-xl z-10 space-y-8 animate-in fade-in zoom-in-95 duration-700">
                {/* Logo & Back Header */}
                <div className="flex flex-col items-center gap-4 text-center">
                    <Link to="/login" className="mb-4 inline-flex items-center gap-2 px-6 py-2 bg-white/60 hover:bg-white rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-all shadow-sm border border-white">
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Entry
                    </Link>
                    <div className="w-16 h-16 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-indigo-200/50 border border-white">
                        <Shield className="text-indigo-600 w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-[1000] text-slate-800 tracking-tighter leading-none">Access <span className="text-indigo-600">Recovery</span></h1>
                        <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.4em] mt-3">Reset Security Protocols</p>
                    </div>
                </div>

                {/* Card */}
                <div className="glass-layer p-10 sm:p-14 shadow-2xl shadow-indigo-600/10 border-white/80 bg-white/70">
                    {!submitted ? (
                        <>
                            <div className="mb-10 text-center sm:text-left">
                                <h3 className="text-2xl font-black text-slate-800 tracking-tight">Identity Verification</h3>
                                <p className="text-slate-400 font-medium text-sm mt-1">Enter your registered email to receive a secure recovery link.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-2">
                                    <label className="label">Registered Email</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-indigo-600 transition-colors" />
                                        <input
                                            type="email"
                                            className="input pl-12"
                                            placeholder="name@company.systems"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full btn-primary h-14 rounded-2xl text-sm uppercase tracking-[0.2em] font-black shadow-xl shadow-indigo-600/20 active:scale-95 transition-all mt-4"
                                >
                                    Transmit Recovery Key
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-500">
                            <div className="w-20 h-20 bg-emerald-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-emerald-100 shadow-xl shadow-emerald-500/10">
                                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                            </div>
                            <h3 className="text-2xl font-[900] text-slate-800 tracking-tight mb-2">Transmission Successful</h3>
                            <div className="bg-slate-50/50 p-4 rounded-xl mb-10 border border-slate-100">
                                <p className="text-slate-400 text-sm font-medium">
                                    A recovery link has been dispatched to:
                                </p>
                                <div className="text-slate-800 font-black text-sm mt-1">{email}</div>
                            </div>
                            <Link to="/login" className="btn-primary h-14 px-10 rounded-2xl inline-flex items-center gap-3 active:scale-95 transition-all shadow-xl shadow-indigo-600/20 uppercase tracking-widest text-xs font-black">
                                Return to Security Terminal
                            </Link>
                        </div>
                    )}
                </div>

                <div className="text-center text-slate-400 text-[10px] font-bold tracking-widest uppercase opacity-60">
                    Nexus Recovery Protocol • v2.1.0
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
