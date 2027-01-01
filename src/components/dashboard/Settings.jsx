import React, { useState } from 'react';
import { Shield01Icon, Notification01Icon, Mail01Icon, SmartPhone01Icon, FloppyDiskIcon, SlidersHorizontalIcon, Sun01Icon } from 'hugeicons-react';
import { AnimatePresence, motion } from 'framer-motion';
import useMessageCard from '../../hooks/useMessageCard';
import MessageCard from '../Card/MessageCard';
import ThemeToggle from '../Common/ThemeToggle';

const Settings = () => {
  const { message: messageCard, showMessage, setMessage: setMessageState } = useMessageCard();
  const [settings, setSettings] = useState({
    api: {
      rateLimiting: true,
      errorLogging: true,
      requestValidation: false,
      ipFiltering: false
    },
    notifications: {
      email: true,
      sms: false,
      slack: false,
      criticalAlerts: true
    }
  });

  const handleSettingChange = (category, setting) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: !prev[category][setting]
      }
    }));
  };

  const saveSettings = () => {
    showMessage("Success", "Settings saved successfully", "success");
    // Add your save logic here
    console.log('Settings saved:', settings);
  };

  return (
    <div className="p-6 bg-slate-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 min-h-screen rounded-2xl">
      <AnimatePresence>
        {messageCard && (
          <MessageCard
            title={messageCard.title}
            message={messageCard.message}
            type={messageCard.type}
            onClose={() => setMessageState(null)}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          Settings
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl">
          Configure your API preferences, notification settings, and security options.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance Settings */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-slate-50/70 dark:bg-[#0a1122] backdrop-blur-sm border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sun01Icon className="w-6 h-6 text-sky-500 dark:text-sky-400" />
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Appearance</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Switch between light and dark theme modes</p>
              </div>
            </div>
            <ThemeToggle showLabel={true} className="px-4 py-2" />
          </div>
        </motion.div>

        {/* API Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-50/70 dark:bg-[#0a1122] backdrop-blur-sm border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield01Icon className="w-6 h-6 text-sky-500 dark:text-sky-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">API Configuration</h2>
          </div>

          <div className="space-y-3.5">
            <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-[#070c18] rounded-xl border border-slate-200 dark:border-slate-800/80">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Rate Limiting</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Prevent API abuse by limiting requests</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.api.rateLimiting}
                  onChange={() => handleSettingChange('api', 'rateLimiting')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-[#070c18] rounded-xl border border-slate-200 dark:border-slate-800/80">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Error Logging</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Log API errors for debugging</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.api.errorLogging}
                  onChange={() => handleSettingChange('api', 'errorLogging')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-[#070c18] rounded-xl border border-slate-200 dark:border-slate-800/80">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Request Validation</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Validate all incoming API requests</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.api.requestValidation}
                  onChange={() => handleSettingChange('api', 'requestValidation')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-[#070c18] rounded-xl border border-slate-200 dark:border-slate-800/80">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">IP Filtering</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Restrict API access to specific IPs</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.api.ipFiltering}
                  onChange={() => handleSettingChange('api', 'ipFiltering')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
              </label>
            </div>
          </div>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-50/70 dark:bg-[#0a1122] backdrop-blur-sm border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-6">
            <Notification01Icon className="w-6 h-6 text-sky-500 dark:text-sky-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Notification Preferences</h2>
          </div>

          <div className="space-y-3.5">
            <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-[#070c18] rounded-xl border border-slate-200 dark:border-slate-800/80">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                  <SlidersHorizontalIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  Email Notifications
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 ml-6">Receive important updates via email</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications.email}
                  onChange={() => handleSettingChange('notifications', 'email')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-[#070c18] rounded-xl border border-slate-200 dark:border-slate-800/80">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                  <SmartPhone01Icon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  SMS Notifications
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 ml-6">Get alerts via text message</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications.sms}
                  onChange={() => handleSettingChange('notifications', 'sms')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-[#070c18] rounded-xl border border-slate-200 dark:border-slate-800/80">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Slack Notifications</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Send alerts to your Slack workspace</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications.slack}
                  onChange={() => handleSettingChange('notifications', 'slack')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-[#070c18] rounded-xl border border-slate-200 dark:border-slate-800/80">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Critical Alerts</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Notify me about urgent issues</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications.criticalAlerts}
                  onChange={() => handleSettingChange('notifications', 'criticalAlerts')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
              </label>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8 flex justify-end"
      >
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={saveSettings}
          className="flex items-center gap-2 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white px-6 py-2.5 rounded-xl shadow-xs hover:shadow-sky-500/20 transition-all font-semibold text-sm"
        >
          <FloppyDiskIcon className="w-4 h-4" />
          <span>Save Settings</span>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Settings;