import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail01Icon, ArrowLeft01Icon } from 'hugeicons-react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

const ForgetPassword = () => {
    const [email, setEmail] = useState('');
    const { sendResetLink, message } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await sendResetLink(email);
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-[#F5F7FB] dark:bg-[#050C20] text-slate-900 dark:text-slate-100 transition-colors duration-300">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-md w-full bg-white/90 dark:bg-[#070c18] backdrop-blur-md rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden"
            >
                <div className="absolute -top-24 -right-24 w-60 h-60 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

                <Link 
                    to="/login" 
                    className="inline-flex items-center text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 mb-6 transition-colors text-sm font-medium"
                >
                    <ArrowLeft01Icon className="w-4 h-4 mr-2" />
                    Back to Login
                </Link>

                <div className="text-center mb-6">
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                        Forgot Password
                    </h1>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        Enter your email to receive a password reset link
                    </p>
                </div>

                {message && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`px-4 py-3 rounded-xl mb-6 text-sm ${
                            message.type === 'success' 
                                ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                                : 'bg-sky-50 dark:bg-sky-950/30 border border-sky-300 dark:border-sky-800 text-sky-700 dark:text-sky-300'
                        }`}
                    >
                        {message.text}
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
                        <div className="relative">
                            <Mail01Icon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-12 pr-4 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-colors"
                                placeholder="name@company.com"
                                required
                            />
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white rounded-xl py-3 font-semibold shadow-xs hover:shadow-sky-500/25 transition-all text-sm"
                    >
                        Send Reset Link
                    </motion.button>
                </form>

                <div className="mt-6 p-4 bg-slate-50 dark:bg-[#0a1122] rounded-xl border border-slate-200 dark:border-slate-800">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">What to expect:</h3>
                    <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                        <li>• Password reset link will be sent to your email</li>
                        <li>• Link expires in 1 hour for security</li>
                        <li>• Check your spam folder if you don't see it</li>
                    </ul>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgetPassword;