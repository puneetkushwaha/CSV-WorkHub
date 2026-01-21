import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
    Shield,
    Mail,
    Lock,
    User,
    ArrowRight,
    CheckCircle2,
    Star,
    Zap,
    Globe,
    ChevronLeft
} from 'lucide-react';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { theme } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call for premium feel
        await new Promise(resolve => setTimeout(resolve, 2000));
        navigate('/login');
    };

    const containerVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { staggerChildren: 0.1, duration: 0.6, ease: "easeOut" }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div data-theme={theme} className={`min-h-screen flex ${theme === 'glass' ? 'bg-[#f5f3ff]' : 'dark:bg-[#030712] bg-white'} transition-colors duration-500 font-sans overflow-x-hidden`}>
            {/* Left Side: Visual & Brand */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-slate-900 p-16 flex-col justify-between text-white">
                {/* Abstract Background */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950"></div>
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, 0],
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute top-[-20%] left-[-20%] w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px]"
                    />
                    <motion.div
                        animate={{
                            scale: [1.1, 1, 1.1],
                            rotate: [0, -5, 0],
                        }}
                        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px]"
                    />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay"></div>
                </div>

                <div className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 mb-12"
                    >
                        <div className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20">
                            <Shield className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-black tracking-tight">Nexus Hub.</span>
                    </motion.div>

                    <div className="max-w-lg">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-[10px] font-black uppercase tracking-widest mb-8 backdrop-blur-sm">
                                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                Premium Network Access
                            </div>
                            <h1 className="text-6xl font-[1000] tracking-tighter leading-[0.9] mb-8">
                                Scalable <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                                    Enterprise.
                                </span>
                            </h1>
                            <p className="text-lg text-white/80 font-medium leading-relaxed mb-12">
                                Join the next generation of corporate agility. Automated workflows, zero-trust security.
                            </p>

                            <div className="grid grid-cols-2 gap-y-8 gap-x-12">
                                {[
                                    { icon: Zap, text: 'Instant Access' },
                                    { icon: Globe, text: 'Global Reach' },
                                    { icon: Shield, text: 'Vault Protection' },
                                    { icon: CheckCircle2, text: 'Live Reporting' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 text-white/70 font-bold text-sm tracking-tight">
                                        <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                                            <item.icon className="w-4 h-4 text-indigo-400" />
                                        </div>
                                        {item.text}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-10">
                    <div className="flex -space-x-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-12 h-12 rounded-2xl border-4 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-black shadow-2xl">
                                {String.fromCharCode(64 + i)}
                            </div>
                        ))}
                    </div>
                    <div className="text-right">
                        <div className="text-3xl font-[1000] text-white tracking-tighter">4.9/5</div>
                        <div className="text-[10px] text-white/60 font-black uppercase tracking-[0.2em]">Industry Grade</div>
                    </div>
                </div>
            </div>

            {/* Right Side: Signup Form */}
            <div className={`w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 ${theme === 'glass' ? 'bg-[#f5f3ff]/80 backdrop-blur-xl' : 'bg-slate-50 dark:bg-slate-950'} relative overflow-y-auto`}>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-xl space-y-10 relative z-10 my-auto"
                >
                    <motion.div variants={itemVariants} className="text-center lg:text-left space-y-3">
                        <Link to="/login" className={`inline-flex items-center gap-2 text-[10px] font-black ${theme === 'glass' ? 'text-indigo-600' : 'text-indigo-600'} uppercase tracking-widest hover:gap-3 transition-all mb-4`}>
                            <ChevronLeft className="w-4 h-4" /> Back to Entry
                        </Link>
                        <h2 className={`text-5xl font-black ${theme === 'glass' ? 'text-slate-900' : 'text-slate-900 dark:text-white'} tracking-tighter`}>New Registry</h2>
                        <p className={`font-medium ${theme === 'glass' ? 'text-slate-700' : 'text-slate-500 dark:text-slate-400'}`}>Initialize your enterprise profile on the node.</p>
                    </motion.div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <motion.div variants={itemVariants} className="space-y-2 group">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-purple-600 transition-colors">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="text"
                                        className="w-full h-16 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[1.5rem] pl-16 pr-6 text-sm font-bold text-slate-800 dark:text-white focus:border-purple-600 outline-none transition-all shadow-inner shadow-slate-200/5 placeholder:text-slate-300"
                                        placeholder="John Doe"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            </motion.div>

                            <motion.div variants={itemVariants} className="space-y-2 group">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-purple-600 transition-colors">Credential Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="email"
                                        className="w-full h-16 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[1.5rem] pl-16 pr-6 text-sm font-bold text-slate-800 dark:text-white focus:border-purple-600 outline-none transition-all shadow-inner shadow-slate-200/5 placeholder:text-slate-300"
                                        placeholder="john@nexus.sys"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </motion.div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <motion.div variants={itemVariants} className="space-y-2 group">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-purple-600 transition-colors">Secret Key</label>
                                <div className="relative">
                                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="password"
                                        className="w-full h-16 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[1.5rem] pl-16 pr-6 text-sm font-bold text-slate-800 dark:text-white focus:border-purple-600 outline-none transition-all shadow-inner shadow-slate-200/5 placeholder:text-slate-300"
                                        placeholder="••••••••"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </motion.div>

                            <motion.div variants={itemVariants} className="space-y-2 group">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-purple-600 transition-colors">Confirm Key</label>
                                <div className="relative">
                                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="password"
                                        className="w-full h-16 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[1.5rem] pl-16 pr-6 text-sm font-bold text-slate-800 dark:text-white focus:border-purple-600 outline-none transition-all shadow-inner shadow-slate-200/5 placeholder:text-slate-300"
                                        placeholder="••••••••"
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                            </motion.div>
                        </div>

                        <motion.div variants={itemVariants} className="p-6 bg-indigo-50/50 dark:bg-white/5 rounded-[1.5rem] border border-indigo-100 dark:border-white/10 flex items-start gap-4">
                            <div className="mt-1">
                                <input type="checkbox" className="w-5 h-5 rounded-lg border-indigo-300 dark:border-slate-800 text-purple-600 focus:ring-purple-600/20 bg-white dark:bg-slate-900" required />
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-bold">
                                Agree to <span className="text-purple-600 font-black">Security Protocols</span> and privacy encryption standards.
                            </div>
                        </motion.div>

                        <motion.button
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full h-16 ${theme === 'glass' ? 'bg-indigo-600' : 'bg-slate-900 dark:bg-purple-700'} text-white rounded-[1.5rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl ${theme === 'glass' ? 'shadow-indigo-500/30' : 'shadow-indigo-600/20'} active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-70 disabled:cursor-not-allowed group`}
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    Initialize Registry <ArrowRight className="w-5 h-5 group-hover:translate-x-3 transition-transform" />
                                </>
                            )}
                        </motion.button>
                    </form>

                    <motion.div variants={itemVariants} className={`pt-10 border-t ${theme === 'glass' ? 'border-indigo-100' : 'border-slate-100 dark:border-slate-900'} text-center`}>
                        <p className={`font-medium text-sm ${theme === 'glass' ? 'text-slate-700' : 'text-slate-500 dark:text-slate-400'}`}>
                            Already identified?
                            <Link to="/login" className="font-black text-purple-600 hover:text-purple-700 uppercase tracking-widest ml-3">
                                Sign In
                            </Link>
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;
