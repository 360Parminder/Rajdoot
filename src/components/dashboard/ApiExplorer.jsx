import React from 'react';

const ApiExplorer = () => {
  return (
    <div className="p-6 bg-white dark:bg-[#070c18] text-slate-900 dark:text-slate-100 min-h-screen rounded-2xl">
      <h1 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">API Explorer</h1>
      <p className="mb-6 text-slate-500 dark:text-slate-400">Try out API endpoints and inspect responses in real-time.</p>
      <div className="bg-slate-50/70 dark:bg-[#0a1122] p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 mb-6 shadow-xs">
        <h2 className="text-lg font-semibold mb-3 text-slate-900 dark:text-white">Endpoint Selection</h2>
        <select className="w-full py-2.5 px-4 rounded-xl text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/50">
          <option>POST https://api.rajdoot.com/v1/messages/send-otp</option>
          <option>POST https://api.rajdoot.com/v1/messages/verify-otp</option>
          <option>POST https://api.rajdoot.com/v1/messages/send-message</option>
          <option>GET https://api.rajdoot.com/v1/balance</option>
        </select>
      </div>
      <button className="bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white px-6 py-3 rounded-xl font-medium shadow-md shadow-sky-500/20 transition-all cursor-pointer">
        Send Request
      </button>
    </div>
  );
};

export default ApiExplorer; 