import { CheckmarkCircle02Icon } from 'hugeicons-react';

const About = () => {
  const values = [
    {
      title: 'Simple REST APIs',
      description: 'Clean endpoints and SDKs with minimal setup.',
    },
    {
      title: 'Transparent Pricing',
      description: 'Clear usage limits and real-time delivery receipts.',
    },
    {
      title: 'Reliable Routing',
      description: 'Automatic carrier failover for OTPs and alerts.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB] dark:bg-[#050C20] text-slate-900 dark:text-slate-100 pt-28 pb-20 px-4 sm:px-6 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight mb-3">
            About <span className="text-[#0E38AC] dark:text-sky-400">Rajdoot</span>
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Built by Webmint, Rajdoot is a developer-first messaging and OTP API designed for fast integration and reliable delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {values.map((value, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg border transition-colors ${
                index === 1
                  ? 'bg-[#0E38AC] text-white border-blue-700'
                  : 'bg-[#E6E9F0] dark:bg-[#0B1736] border-slate-200 dark:border-blue-900/50'
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${
                index === 1 ? 'bg-white/15 text-white' : 'bg-[#0E38AC] text-white'
              }`}>
                <CheckmarkCircle02Icon className="w-5 h-5" />
              </div>
              <h2 className={`text-sm font-semibold mb-1 ${index === 1 ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                {value.title}
              </h2>
              <p className={`text-sm leading-relaxed ${index === 1 ? 'text-sky-100/90' : 'text-slate-600 dark:text-slate-300'}`}>
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
