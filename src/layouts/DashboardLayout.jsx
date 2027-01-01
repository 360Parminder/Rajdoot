import { Outlet } from "react-router-dom";


const DashboardLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-sky-100/60 via-blue-50/40 to-sky-50/60 dark:from-[#061126] dark:via-[#050d1e] dark:to-[#07142b] text-slate-900 dark:text-slate-100 transition-colors">
      <main className="flex-1">
        <Outlet /> {/* Renders dashboard pages like API Keys, Profile, etc. */}
      </main>
    </div>

  );
};

export default DashboardLayout;
