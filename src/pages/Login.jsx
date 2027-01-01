import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import MessageCard from '../components/Card/MessageCard';
import posthog from 'posthog-js';
import { ViewIcon, ViewOffIcon, GithubIcon } from 'hugeicons-react';
import { cn } from "../lib/utils";
import RajdootLogo from '../components/Common/RajdootLogo';

const Login = () => {
  const { login, googleLogin } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await login(formData.email, formData.password);
      posthog.identify();
      setMessage({
        title: 'Login Successful',
        message: 'You have successfully logged in.',
        type: 'success',
      });
    } catch (error) {
      setError(error.message || "Login failed");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
    } catch (err) {
      setError('Google login failed');
    }
  };

  return (
    <div className={cn('min-h-screen', 'flex', 'flex-col', 'items-center', 'justify-center', 'bg-[#F5F7FB]', 'dark:bg-[#050C20]', 'text-slate-900', 'dark:text-slate-100', 'py-12', 'px-4', 'sm:px-6', 'lg:px-8', 'font-sans', 'relative', 'overflow-hidden')}>
      {/* Subtle Sky Aura Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-sky-500/15 via-blue-600/10 to-sky-400/20 blur-[120px] rounded-full pointer-events-none -z-0" />

      {message && (
        <MessageCard
          title={message.title}
          message={message.message}
          type={message.type}
          onClose={() => setMessage(null)}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={cn('w-full', 'max-w-[400px]', 'space-y-8', 'relative', 'z-10')}
      >
        <div className={cn('flex', 'flex-col', 'items-center', 'text-center')}>
          {/* Logo */}
          <Link to="/" className="mb-6 outline-none">
            <RajdootLogo size="lg" />
          </Link>
          
          <h2 className={cn('text-2xl', 'font-bold', 'text-slate-900', 'dark:text-white', 'tracking-tight', 'mb-2')}>
            Log in to your account
          </h2>
          <p className={cn('text-[14px]', 'text-slate-500', 'dark:text-slate-400')}>
            Enter your email and password below to log in
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn('bg-red-50', 'dark:bg-red-900/20', 'border', 'border-red-200', 'dark:border-red-800', 'text-red-600', 'dark:text-red-400', 'px-4', 'py-3', 'rounded-xl', 'text-sm')}
          >
            {error}
          </motion.div>
        )}

        <div className="space-y-3">
          <button
            type="button"
            className={cn('w-full', 'flex', 'items-center', 'justify-center', 'gap-2', 'bg-slate-100', 'dark:bg-slate-800/80', 'hover:bg-slate-200', 'dark:hover:bg-slate-700', 'text-slate-700', 'dark:text-slate-200', 'py-2.5', 'px-4', 'rounded-xl', 'text-sm', 'font-medium', 'transition-colors', 'border', 'border-slate-200', 'dark:border-slate-700')}
          >
           <GithubIcon size={18} />
            Continue with GitHub
          </button>
          
          <button
            type="button"
            onClick={handleGoogleLogin}
            className={cn('w-full', 'flex', 'items-center', 'justify-center', 'gap-2', 'bg-white', 'dark:bg-slate-900', 'hover:bg-slate-50', 'dark:hover:bg-slate-800', 'border', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200', 'py-2.5', 'px-4', 'rounded-xl', 'text-sm', 'font-medium', 'transition-colors', 'shadow-xs')}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="16px" height="16px">
              <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
              <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
              <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
              <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
            </svg>
            Continue with Google
          </button>
        </div>

        <div className={cn('relative', 'flex', 'items-center', 'py-2')}>
          <div className={cn('flex-grow', 'border-t', 'border-slate-200', 'dark:border-slate-800')}></div>
          <span className={cn('flex-shrink-0', 'mx-4', 'text-xs', 'font-medium', 'text-slate-400', 'dark:text-slate-500', 'tracking-wider', 'uppercase')}>
            Or continue with email
          </span>
          <div className={cn('flex-grow', 'border-t', 'border-slate-200', 'dark:border-slate-800')}></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className={cn('block', 'text-[13px]', 'font-medium', 'text-slate-700', 'dark:text-slate-300')}>
              Email address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={cn('w-full', 'bg-white', 'dark:bg-[#070c18]', 'border', 'border-slate-300', 'dark:border-slate-800', 'rounded-xl', 'px-3.5', 'py-2.5', 'text-[15px]', 'text-slate-900', 'dark:text-slate-100', 'placeholder-slate-400', 'focus:outline-none', 'focus:ring-4', 'focus:ring-sky-500/20', 'focus:border-sky-500', 'transition-all')}
              placeholder="email@example.com"
              required
            />
          </div>

          <div className="space-y-1.5">
            <div className={cn('flex', 'items-center', 'justify-between')}>
              <label className={cn('block', 'text-[13px]', 'font-medium', 'text-slate-700', 'dark:text-slate-300')}>
                Password
              </label>
              <Link
                to="/forget-password"
                className={cn('text-[13px]', 'font-medium', 'text-slate-500', 'dark:text-slate-400', 'hover:text-sky-500', 'dark:hover:text-sky-400', 'transition-colors')}
              >
                Forgot password?
              </Link>
            </div>
            <div className={cn('relative', 'flex', 'items-center')}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={cn('w-full', 'bg-white', 'dark:bg-[#070c18]', 'border', 'border-slate-300', 'dark:border-slate-800', 'rounded-xl', 'pl-3.5', 'pr-10', 'py-2.5', 'text-[15px]', 'text-slate-900', 'dark:text-slate-100', 'placeholder-slate-400', 'focus:outline-none', 'focus:ring-4', 'focus:ring-sky-500/20', 'focus:border-sky-500', 'transition-all')}
                placeholder="Password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={cn('absolute', 'right-3', 'text-slate-400', 'hover:text-slate-600', 'dark:hover:text-slate-200', 'transition-colors')}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <ViewOffIcon size={18} /> : <ViewIcon size={18} />}
              </button>
            </div>
          </div>

          <div className={cn('flex', 'items-center', 'pt-1', 'pb-1')}>
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className={cn('h-4', 'w-4', 'rounded', 'border-slate-300', 'text-sky-500', 'focus:ring-sky-500', 'accent-sky-500', 'cursor-pointer')}
            />
            <label htmlFor="remember" className={cn('ml-2', 'block', 'text-sm', 'text-slate-600', 'dark:text-slate-400', 'cursor-pointer', 'select-none')}>
              Remember me
            </label>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            className={cn('w-full', 'bg-gradient-to-r', 'from-sky-500', 'via-sky-500', 'to-sky-600', 'hover:from-sky-400', 'hover:to-sky-500', 'text-white', 'rounded-xl', 'py-3', 'text-[15px]', 'font-semibold', 'transition-all', 'shadow-lg', 'shadow-sky-500/25', 'cursor-pointer')}
          >
            Log in
          </motion.button>
        </form>

        <p className={cn('text-center', 'text-[14px]', 'text-slate-500', 'dark:text-slate-400', 'pt-2')}>
          Don't have an account?{' '}
          <Link
            to="/register"
            className={cn('font-semibold', 'text-sky-600', 'dark:text-sky-400', 'hover:text-sky-500', 'transition-colors')}
          >
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;