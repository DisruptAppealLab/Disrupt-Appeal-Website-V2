import React, { useEffect, useState } from 'react';
import { ArrowRight, Github, Twitter, Linkedin, Mail, Menu, X, Youtube } from 'lucide-react';
import { SectionHeader } from './components/SectionHeader';
import { StickyCard } from './components/StickyCard';
import { VideoGallery } from './components/VideoGallery';
import { MediaPage } from './pages/MediaPage';
import { DesignPage } from './pages/DesignPage';
import { ContactPage } from './pages/ContactPage';
import { MediaBuyingPage } from './pages/MediaBuyingPage';

export type ViewState = 'home' | 'media' | 'design' | 'contact' | 'media-buying';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (view: ViewState) => {
    setCurrentView(view);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const Navigation = () => (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4 md:px-12 md:py-8 ${scrolled || currentView !== 'home' ? 'bg-black/90 backdrop-blur-xl border-b border-white/10' : ''}`}>
      <div className="max-w-[1600px] mx-auto flex justify-between items-center">
        <button onClick={() => navigateTo('home')} className="flex items-center gap-4 group">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center transition-transform group-hover:rotate-45">
            <div className="w-4 h-4 bg-black rounded-sm transform rotate-45" />
          </div>
          <span className="text-lg font-black tracking-tighter uppercase text-white">Disrupt Appeal</span>
        </button>
        
        <div className="hidden md:flex items-center gap-10">
          <a href="#work" onClick={(e) => { if(currentView !== 'home') { e.preventDefault(); navigateTo('home'); setTimeout(() => document.getElementById('work')?.scrollIntoView(), 100); } }} className="text-xs uppercase font-black tracking-widest text-zinc-400 hover:text-white transition-colors">Work</a>
          <button onClick={() => navigateTo('media')} className={`text-xs uppercase font-black tracking-widest transition-colors ${currentView === 'media' ? 'text-red-500' : 'text-zinc-400 hover:text-white'}`}>Media</button>
          <button onClick={() => navigateTo('design')} className={`text-xs uppercase font-black tracking-widest transition-colors ${currentView === 'design' ? 'text-[#FFF300]' : 'text-zinc-400 hover:text-white'}`}>Design</button>
          <a href="#systems" onClick={(e) => { if(currentView !== 'home') { e.preventDefault(); navigateTo('home'); setTimeout(() => document.getElementById('systems')?.scrollIntoView(), 100); } }} className="text-xs uppercase font-black tracking-widest text-zinc-400 hover:text-white transition-colors">Systems</a>
          
          <button 
            onClick={() => navigateTo(currentView === 'contact' ? 'home' : 'contact')} 
            className="px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] bg-white text-black border-2 border-white hover:bg-red-600 hover:border-red-600 hover:text-white transition-all shadow-xl flex items-center gap-2"
          >
            {currentView === 'contact' ? 'BACK TO HOME' : "LET'S TALK"}
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );

  if (currentView === 'media') return <><Navigation /><MediaPage onBack={() => navigateTo('home')} /></>;
  if (currentView === 'design') return <><Navigation /><DesignPage onBack={() => navigateTo('home')} /></>;
  if (currentView === 'contact') return <><Navigation /><ContactPage onBack={() => navigateTo('home')} /></>;
  if (currentView === 'media-buying') return <><Navigation /><MediaBuyingPage onBack={() => navigateTo('home')} /></>;

  return (
    <div className="min-h-screen bg-black">
      <Navigation />

      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center gap-8 p-6 text-center animate-in fade-in duration-300">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-white"><X size={32}/></button>
          <a href="#work" onClick={() => setIsMenuOpen(false)} className="text-4xl font-black uppercase text-white">Work</a>
          <button onClick={() => navigateTo('media')} className="text-4xl font-black uppercase text-red-600">Media</button>
          <button onClick={() => navigateTo('design')} className="text-4xl font-black uppercase text-[#FFF300]">Design</button>
          <a href="#systems" onClick={() => setIsMenuOpen(false)} className="text-4xl font-black uppercase text-white">Systems</a>
          <button onClick={() => navigateTo('contact')} className="text-4xl font-black uppercase text-white hover:text-red-500 transition-colors">Contact</button>
        </div>
      )}

      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 bg-black pt-20">
        <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 bg-red-600 text-[10px] font-black uppercase tracking-widest mb-6 rounded text-white">Attention Engineers</div>
            <h1 className="text-6xl md:text-[140px] font-black leading-[0.85] tracking-tighter uppercase mb-8 text-white">
              We Don't <br /><span className="text-red-600">Run Ads.</span><br />We Engineer<br />Attention.
            </h1>
            <p className="text-xl md:text-3xl font-medium text-zinc-400 max-w-xl leading-tight mb-10">Disrupt Appeal plans, launches, and optimizes paid media across platforms with one goal: outcomes.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#work" className="group flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full text-lg font-black uppercase tracking-tighter transition-all hover:bg-red-600 hover:text-white">
                View Work <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </a>
              <button onClick={() => navigateTo('design')} className="flex items-center gap-4 border border-white/20 px-8 py-4 rounded-full text-lg font-black uppercase tracking-tighter text-white hover:bg-[#FFF300] hover:text-black transition-all">
                The Portfolio <div className="w-6 h-6 bg-white rounded-sm rotate-45 group-hover:bg-black transition-colors" />
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative h-[700px]">
            <div className="absolute top-0 right-0 w-full h-full bg-[#FF0000] rounded-[40px] transform rotate-3 z-0 flex flex-col justify-end p-12 overflow-hidden group hover:rotate-0 transition-transform duration-700 shadow-2xl">
               <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black via-transparent to-transparent"></div>
               </div>
               <h2 className="text-[120px] font-black leading-none uppercase tracking-tighter text-black/90 select-none">DISRUPT<br/>APPEAL</h2>
               <div className="mt-8 flex items-center justify-between text-black font-black uppercase tracking-widest text-xs">
                 <span>EST. 2024</span>
                 <div className="w-20 h-[1px] bg-black/50" />
                 <span>STRATEGY & DESIGN</span>
               </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-12 left-12 flex flex-col items-center gap-4 opacity-30">
          <span className="text-[10px] uppercase font-black tracking-[0.3em] [writing-mode:vertical-lr] text-white">Scroll</span>
          <div className="w-[1px] h-12 bg-white" />
        </div>
      </section>

      <section id="work" className="bg-black py-24 md:py-40 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <SectionHeader label="The Work" title="Winning the Scroll." subtitle="A preview of the systems we build to turn attention into leverage." />
            <div className="flex gap-4">
              <button onClick={() => navigateTo('media')} className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-white hover:text-red-500 transition-colors pb-12 group">
                Media Archive <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all"><Youtube size={16} /></div>
              </button>
              <button onClick={() => navigateTo('design')} className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-white hover:text-[#FFF300] transition-colors pb-12 group">
                Design Folio <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#FFF300] group-hover:text-black transition-all"><ArrowRight size={16} /></div>
              </button>
            </div>
          </div>
          <VideoGallery limit={3} />
        </div>
      </section>

      <section id="media" className="min-h-screen bg-[#FF0000] text-black py-24 md:py-40 px-6 md:px-12 flex items-center">
        <div className="max-w-[1600px] mx-auto w-full">
          <SectionHeader label="Paid Media" title="Machines for growth." subtitle="Ads are machines designed to scale what works and kill what doesn't. We engineer the engine." dark={true} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
            <StickyCard onClick={() => navigateTo('media-buying')} title="Paid Social & Search Strategy" items={["Meta & Google Ads", "TikTok Growth", "LinkedIn B2B", "Vertical Video Strategy"]} colorClass="bg-black" textColorClass="text-white" />
            <StickyCard onClick={() => navigateTo('media-buying')} title="Campaign Architecture" items={["Offer Engineering", "Sales Funnels", "Behavioral Retargeting", "Conversion Design"]} colorClass="bg-white" textColorClass="text-black" />
            <StickyCard onClick={() => navigateTo('media-buying')} title="Budget & Scaling" items={["Performance Tracking", "Creative Testing", "Rapid Iteration", "Budget Optimization"]} colorClass="bg-zinc-900" textColorClass="text-white" />
          </div>
        </div>
      </section>

      <section id="design" className="min-h-screen bg-black py-24 md:py-40 px-6 md:px-12 flex items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FFF300] opacity-10 blur-[100px] pointer-events-none" />
        <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-5 gap-20">
          <div className="lg:col-span-3">
            <SectionHeader label="Creative Systems" title="Building Worlds." subtitle="Multimedia systems that blend design, film, and 3D into a single narrative language." />
            <div className="space-y-12 mt-16">
              <div className="group cursor-pointer" onClick={() => navigateTo('design')}>
                <div className="flex justify-between items-end border-b border-white/20 pb-8 group-hover:border-[#FFF300] transition-colors">
                  <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">Film & Video</h3>
                  <span className="text-sm font-black text-[#FFF300] hidden md:block">01</span>
                </div>
                <p className="mt-4 text-zinc-500 font-medium group-hover:text-white transition-colors">Short-form social to high-production long-form storytelling.</p>
              </div>
              <div className="group cursor-pointer" onClick={() => navigateTo('design')}>
                <div className="flex justify-between items-end border-b border-white/20 pb-8 group-hover:border-[#FFF300] transition-colors">
                  <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">Motion & 3D</h3>
                  <span className="text-sm font-black text-[#FFF300] hidden md:block">02</span>
                </div>
                <p className="mt-4 text-zinc-500 font-medium group-hover:text-white transition-colors">Immersive visuals designed to hold attention across any surface.</p>
              </div>
              <div className="group cursor-pointer" onClick={() => navigateTo('design')}>
                <div className="flex justify-between items-end border-b border-white/20 pb-8 group-hover:border-[#FFF300] transition-colors">
                  <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">Brand Systems</h3>
                  <span className="text-sm font-black text-[#FFF300] hidden md:block">03</span>
                </div>
                <p className="mt-4 text-zinc-500 font-medium group-hover:text-white transition-colors">Complete visual identities that drive desire and recognition.</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div onClick={() => navigateTo('design')} className="aspect-[3/4] cursor-pointer bg-[#FFF300] rounded-[40px] p-12 flex flex-col justify-between group overflow-hidden relative shadow-2xl transition-transform hover:scale-[1.02]">
               <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
               <h4 className="text-5xl font-black text-black leading-none tracking-tighter">DESIGN<br/>IS THE<br/>INTERFACE</h4>
               <div className="flex items-center gap-4 text-black">
                  <div className="w-16 h-16 rounded-full border-2 border-black flex items-center justify-center group-hover:bg-black group-hover:text-[#FFF300] transition-all">
                    <ArrowRight className="w-8 h-8 transform -rotate-45" />
                  </div>
                  <span className="font-black uppercase tracking-widest text-xs">View Portfolio</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section id="systems" className="min-h-screen bg-[#15803d] text-white py-24 md:py-40 px-6 md:px-12 flex items-center">
        <div className="max-w-[1600px] mx-auto w-full">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
              <div><SectionHeader label="Infrastructure" title="Software as Leverage." subtitle="From creative tools to revenue engines, we turn ideas into living software." /></div>
              <div className="flex flex-wrap gap-4 lg:justify-end mb-12">
                 {['React', 'TypeScript', 'Rust', 'Python', 'OpenAI'].map(tech => <span key={tech} className="px-6 py-2 border border-white/30 rounded-full font-black text-sm uppercase tracking-widest bg-white/10 backdrop-blur">{tech}</span>)}
              </div>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              <div className="p-10 bg-black rounded-[40px] border border-white/10 hover:border-white/30 transition-all flex flex-col gap-6 shadow-2xl">
                <h4 className="text-3xl font-black uppercase tracking-tighter text-white">AI Workflows</h4>
                <p className="text-zinc-400 font-medium text-lg leading-tight">Internal tools that automate, analyze, and evolve your creative output.</p>
              </div>
              <div className="p-10 bg-black rounded-[40px] border border-white/10 hover:border-white/30 transition-all flex flex-col gap-6 shadow-2xl">
                <h4 className="text-3xl font-black uppercase tracking-tighter text-white">Performance Backends</h4>
                <p className="text-zinc-400 font-medium text-lg leading-tight">Rust and Python systems built for mission-critical reliability and scale.</p>
              </div>
              <div className="p-10 bg-black rounded-[40px] border border-white/10 hover:border-white/30 transition-all flex flex-col gap-6 shadow-2xl">
                <h4 className="text-3xl font-black uppercase tracking-tighter text-white">Revenue Engines</h4>
                <p className="text-zinc-400 font-medium text-lg leading-tight">Code is the leverage. We build custom apps that drive real business growth.</p>
              </div>
           </div>
        </div>
      </section>

      <footer id="contact" className="bg-black text-white pt-40 pb-20 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-40 group cursor-pointer" onClick={() => navigateTo('contact')}>
            <h2 className="text-6xl md:text-[160px] font-black leading-[0.8] uppercase tracking-tighter transition-all group-hover:text-red-600">
              Thanks for<br />your attention.<br />Lets Talk
            </h2>
            <div className="mt-20 flex justify-center">
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                <ArrowRight className="w-16 h-16 md:w-24 md:h-24 transform -rotate-45" />
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/10 gap-8">
            <div className="flex items-center gap-4"><div className="w-6 h-6 bg-white rounded-full" /><span className="text-sm font-black uppercase tracking-widest">Disrupt Appeal &copy; 2024</span></div>
            <div className="flex gap-8">
              <a href="https://twitter.com/DisruptAppeal" target="_blank" className="opacity-60 hover:opacity-100 transition-all hover:text-white"><Twitter className="w-6 h-6" /></a>
              <a href="https://linkedin.com/company/disruptappeal" target="_blank" className="opacity-60 hover:opacity-100 transition-all hover:text-white"><Linkedin className="w-6 h-6" /></a>
              <a href="https://github.com/disruptappeal" target="_blank" className="opacity-60 hover:opacity-100 transition-all hover:text-white"><Github className="w-6 h-6" /></a>
              <a href="https://www.youtube.com/@DisruptAppeal" target="_blank" className="opacity-60 hover:opacity-100 transition-all hover:text-red-600"><Youtube className="w-6 h-6" /></a>
              <button onClick={() => navigateTo('contact')} className="opacity-60 hover:opacity-100 transition-all hover:text-white"><Mail className="w-6 h-6" /></button>
            </div>
            <div className="text-xs font-black uppercase tracking-widest opacity-40">Built with Intent</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;