import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LockIcon, Tick01Icon, ArrowLeft01Icon } from 'hugeicons-react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ResetPassword = () => {
    const { resetPassword, loading, message } = useAuth();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const { token } = useParams(); 
    
    const validatePassword = (password) => {
        if (password.length < 8) {
            return "Password must be at least 8 characters long";
        }
        if (!/(?=.*[a-z])/.test(password)) {
            return "Password must contain at least one lowercase letter";
        }
        if (!/(?=.*[A-Z])/.test(password)) {
            return "Password must contain at least one uppercase letter";
        }
        if (!/(?=.*\d)/.test(password)) {
            return "Password must contain at least one number";
        }
        if (!/(?=.*[@$!%*?&])/.test(password)) {
            return "Password must contain at least one special character";
        }
        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const validationError = validatePassword(password);
        if (validationError) {
            setPasswordError(validationError);
            return;
        }
        
        if (password !== confirmPassword) {
            setPasswordError("Passwords do not match");
            return;
        }
        
        setPasswordError('');
        await resetPassword(token, password, confirmPassword);
    };

    const passwordRequirements = [
        { id: 1, text: "At least 8 characters", met: password.length >= 8 },
        { id: 2, text: "One lowercase letter", met: /(?=.*[a-z])/.test(password) },
        { id: 3, text: "One uppercase letter", met: /(?=.*[A-Z])/.test(password) },
        { id: 4, text: "One number", met: /(?=.*\d)/.test(password) },
        { id: 5, text: "One special character", met: /(?=.*[@$!%*?&])/.test(password) },
    ];

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-[#F5F7FB] dark:bg-[#050C20] text-slate-900 dark:text-slate-100 transition-colors duration-300 py-20">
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
                        Reset Password
                    </h1>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        Create a new password for your account
                    </p>
                </div>

                {message && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`px-4 py-3 rounded-xl mb-6 text-sm ${
                            message.type === 'success' 
                                ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                                : 'bg-red-50 dark:bg-red-950/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300'
                        }`}
                    >
                        {message.text}
                    </motion.div>
                )}

                {passwordError && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-50 dark:bg-red-950/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl mb-6 text-sm"
                    >
                        {passwordError}
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">New Password</label>
                        <div className="relative">
                            <LockIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setPasswordError('');
                                }}
                                className="w-full bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-12 pr-4 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-colors"
                                placeholder="Enter new password"
                                required
                                autoComplete='new-password'
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Confirm Password</label>
                        <div className="relative">
                            <LockIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    setPasswordError('');
                                }}
                                className="w-full bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-12 pr-4 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-colors"
                                placeholder="Confirm new password"
                                required
                                autoComplete='new-password'
                            />
                        </div>
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-slate-50 dark:bg-[#0a1122] rounded-xl p-4 border border-slate-200 dark:border-slate-800">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                            Password Requirements:
                        </h3>
                        <ul className="space-y-2">
                            {passwordRequirements.map((req) => (
                                <li key={req.id} className="flex items-center">
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center mr-3 ${
                                        req.met 
                                            ? 'bg-emerald-500 text-white' 
                                            : 'bg-slate-200 dark:bg-slate-700 text-transparent'
                                    }`}>
                                        <Tick01Icon className="w-3 h-3" />
                                    </div>
                                    <span className={`text-xs ${req.met ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-slate-500 dark:text-slate-400'}`}>
                                        {req.text}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white rounded-xl py-3 font-semibold shadow-xs hover:shadow-sky-500/25 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <div className="flex items-center justify-center">
                                <svg className="animate-spin h-5 w-5 text-white mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Resetting Password...
                            </div>
                        ) : (
                            'Reset Password'
                        )}
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
};

export default ResetPassword;