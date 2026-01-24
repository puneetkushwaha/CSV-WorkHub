import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import {
    Shield,
    Mail,
    Lock,
    UserCircle,
    ChevronRight,
    ArrowRight,
    Activity,
    Zap,
    ShieldCheck
} from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Admin');
    const [isLoading, setIsLoading] = useState(false);
    const { login, theme } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 1200));

        const derivedName = email.split('@')[0]
            .split(/[._]/)[0]
            .replace(/\b\w/g, c => c.toUpperCase());

        login(email, role, derivedName || 'Workspace User');
        setIsLoading(false);

        // Role-based redirects
        if (role === 'Admin') {
            navigate('/admin/dashboard');
        } else if (role === 'HR' || role === 'Manager' || role === 'Sales') {
            navigate('/hr/dashboard');
        } else if (role === 'Employee') {
            navigate('/employee/dashboard');
        } else {
            navigate('/profile');
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
    };

    return (
        <div data-theme={theme} className={`min-h-screen flex ${theme === 'glass' ? 'bg-[#f5f3ff]' : 'dark:bg-[#030712] bg-white'} transition-colors duration-500 overflow-hidden font-sans`}>
            {/* Left Side: Brand & Visuals */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-slate-900 group">
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 opacity-100"></div>
                    <motion.div
                        animate={{ scale: [1, 1.15, 1], rotate: [0, 5, 0] }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-500/15 rounded-full blur-[140px]"
                    />
                    <motion.div
                        animate={{ scale: [1.1, 1, 1.1], rotate: [0, -5, 0] }}
                        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]"
                    />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-25 mix-blend-overlay"></div>
                </div>

                <div className="relative z-10 w-full flex flex-col justify-between p-16">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white/10 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl">
                            <Shield className="text-white w-7 h-7" />
                        </div>
                        <span className="text-2xl font-[1000] tracking-tighter text-white">Nexus Hub.</span>
                    </motion.div>

                    <div className="max-w-md">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-[10px] font-black uppercase tracking-[0.3em] mb-8 backdrop-blur-md">
                                <Activity className="w-4 h-4 text-indigo-400" /> System Protocols Verified
                            </div>
                            <h1 className="text-6xl font-black text-white tracking-tighter leading-none mb-6">
                                Secure <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Entrance.</span>
                            </h1>
                            <p className="text-white/80 text-lg font-medium leading-relaxed mb-12">
                                Access your enterprise workspace with military-grade encryption and real-time synchronization.
                            </p>

                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { icon: Zap, label: "Instant Sync", desc: "Live updates" },
                                    { icon: ShieldCheck, label: "Protected", desc: "256-bit AES" },
                                ].map((item, idx) => (
                                    <div key={idx} className="space-y-3 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-default group/item">
                                        <item.icon className="w-6 h-6 text-indigo-400 group-hover/item:scale-110 transition-transform" />
                                        <div>
                                            <div className="text-white font-black text-[10px] uppercase tracking-widest">{item.label}</div>
                                            <div className="text-white/70 text-[10px] font-bold mt-1">{item.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    <div className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">© 2024 CVS OPS CENTER</div>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className={`w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 ${theme === 'glass' ? 'bg-[#f5f3ff]/80 backdrop-blur-xl' : 'bg-slate-50 dark:bg-slate-950'} overflow-y-auto`}>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-md space-y-10"
                >
                    <motion.div variants={itemVariants} className="text-center lg:text-left space-y-3">
                        <h2 className={`text-5xl font-black ${theme === 'glass' ? 'text-slate-900' : 'text-slate-900 dark:text-white'} tracking-tighter`}>Identity Scan</h2>
                        <p className={`font-medium ${theme === 'glass' ? 'text-slate-700' : 'text-slate-500 dark:text-slate-400'}`}>Initialize your credentials to access the node.</p>
                    </motion.div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <motion.div variants={itemVariants} className="space-y-2 group">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-indigo-600 transition-colors">Access Portal (Email)</label>
                            <div className="relative">
                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="agent@nexus.systems"
                                    className="w-full h-16 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[1.5rem] pl-16 pr-6 text-sm font-bold text-slate-800 dark:text-white focus:border-indigo-600 outline-none transition-all shadow-inner shadow-slate-200/5 placeholder:text-slate-300"
                                />
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="space-y-2 group">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-indigo-600 transition-colors">Security Key (Password)</label>
                            <div className="relative">
                                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full h-16 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[1.5rem] pl-16 pr-6 text-sm font-bold text-slate-800 dark:text-white focus:border-indigo-600 outline-none transition-all shadow-inner shadow-slate-200/5 placeholder:text-slate-300"
                                />
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="space-y-2 group">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-indigo-600 transition-colors">Operational Protocol (Role)</label>
                            <div className="relative">
                                <UserCircle className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full h-16 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[1.5rem] pl-16 pr-6 text-sm font-bold text-slate-800 dark:text-white focus:border-indigo-600 outline-none transition-all shadow-inner shadow-slate-200/5 appearance-none cursor-pointer"
                                >
                                    <option value="Admin">Admin (Full Control)</option>
                                    <option value="HR">HR (Management)</option>
                                    <option value="Employee">Employee (Personal Portal)</option>
                                    <option value="Sales">Sales/CRM User</option>
                                    <option value="Manager">Manager (Team Lead)</option>
                                </select>
                                <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex items-center justify-between">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative">
                                    <input type="checkbox" className="peer sr-only" />
                                    <div className="w-5 h-5 border-2 border-slate-200 dark:border-slate-800 rounded-lg group-hover:border-indigo-600 transition-all peer-checked:bg-indigo-600 peer-checked:border-indigo-600"></div>
                                    <div className="absolute inset-0 flex items-center justify-center text-white scale-0 peer-checked:scale-100 transition-transform">
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                </div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-600 transition-colors">Trusted Hardware</span>
                            </label>
                            <Link to="/forgot-password" disable="true" className="text-[10px] font-black text-indigo-600 hover:text-indigo-700 tracking-[0.2em] uppercase">
                                Recover Key
                            </Link>
                        </motion.div>

                        <motion.button
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={isLoading}
                            className={`w-full h-16 ${theme === 'glass' ? 'bg-indigo-600' : 'bg-slate-900 dark:bg-indigo-600'} text-white rounded-[1.5rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl ${theme === 'glass' ? 'shadow-indigo-500/30' : 'shadow-indigo-600/20'} flex items-center justify-center gap-4 transition-all`}
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>Verify & Sync <ArrowRight className="w-5 h-5" /></>
                            )}
                        </motion.button>
                    </form>

                    <motion.div variants={itemVariants} className={`pt-10 border-t ${theme === 'glass' ? 'border-indigo-100' : 'border-slate-100 dark:border-slate-900'} text-center`}>
                        <p className={`text-xs ${theme === 'glass' ? 'text-slate-600' : 'text-slate-500 dark:text-slate-400'} font-medium`}>
                            Don't have an account?{' '}
                            <Link to="/signup" className={`font-black ${theme === 'glass' ? 'text-indigo-600' : 'text-slate-900 dark:text-white'} hover:underline uppercase tracking-wider ml-1`}>
                                Join the Team
                            </Link>
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
