import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="bg-gradient-to-b from-sky-100/70 via-blue-50/40 to-sky-100/50 dark:from-[#061126] dark:via-[#050d1e] dark:to-[#07142b] dark:text-slate-100 flex flex-col min-h-screen text-slate-900 items-center w-full selection:bg-sky-500 selection:text-white transition-colors duration-300">
      <Header />
      <main className="w-full flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
