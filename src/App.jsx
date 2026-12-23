import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import SocialMedia from "./components/SocialMedia";
import Techs from "./components/Techs";

export default function App() {
  return (
    <main className='w-full max-w-110 bg-white rounded-4xl border border-slate-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.06)] overflow-hidden'>
      <Hero />
      <div className='px-6 pb-8'>
        <Header />
        <div className='h-px bg-slate-100 mb-6'></div>
        <Techs />
        <SocialMedia />
        <Portfolio />
        <Footer />
      </div>
    </main>
  );
}
