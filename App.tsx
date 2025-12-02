import React, { useState } from 'react';
import { enrichProgram } from './services/geminiService';
import AffiliateCard from './components/AffiliateCard';
import ProgramDetails from './components/ProgramDetails';
import UserProfileModal from './components/UserProfileModal';
import AdminPanel from './components/AdminPanel';
import { AffiliateProgram, UserProfile } from './types';
import { 
  Search, 
  LayoutGrid, 
  Zap, 
  Loader2, 
  Filter, 
  User,
  Star,
  Settings,
  LogOut,
  ArrowRight
} from 'lucide-react';

// Sample initial data so the app isn't empty
const INITIAL_PROGRAMS: AffiliateProgram[] = [
  {
    id: '1',
    rawUrl: 'https://bolt.new',
    domain: 'bolt.new',
    companyName: 'Bolt',
    logo: 'https://bolt.new/favicon.ico', 
    tagline: 'The AI-powered development sandbox.',
    description: 'Bolt.new is a browser-based AI development environment that allows you to prompt, run, and deploy full-stack web applications instantly. Perfect for developers and creators.',
    commissionType: 'Hybrid',
    commissionAmount: '$50 CPA + 10% RevShare',
    cookieWindow: '60 days',
    payoutMethods: ['PayPal', 'Stripe'],
    minimumPayout: '$100',
    approvalTime: '24 hours',
    pros: ['High conversion rate', 'Instant payouts', 'Great dev community'],
    cons: ['Strict traffic sources'],
    verticals: ['SaaS', 'DevTools', 'AI'],
    seoTitle: 'Bolt Affiliate Program - Earn recurring revenue',
    seoDescription: 'Join the Bolt.new affiliate program. Promote the leading AI web development sandbox.',
    keywords: ['bolt', 'ai coding', 'web dev'],
    clicks: 1240,
    createdAt: new Date().toISOString(),
    isFeatured: true
  },
  {
    id: '2',
    rawUrl: 'https://partner.surfshark.com',
    domain: 'surfshark.com',
    companyName: 'Surfshark',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Surfshark_Logo_2024.svg',
    tagline: 'Secure your digital life.',
    description: 'Surfshark VPN offers high-speed, secure, and private internet access. Their affiliate program is one of the most competitive in the cybersecurity space.',
    commissionType: 'RevShare',
    commissionAmount: '40% RevShare',
    cookieWindow: '30 days',
    payoutMethods: ['Wire', 'PayPal'],
    minimumPayout: '$50',
    approvalTime: 'Instant',
    pros: ['Global brand', 'High payouts'],
    cons: ['Competitive market'],
    verticals: ['VPN', 'Security'],
    seoTitle: 'Surfshark VPN Affiliate Program Review',
    seoDescription: 'Earn 40% revenue share with the Surfshark partner program.',
    keywords: ['vpn', 'security', 'privacy'],
    clicks: 856,
    createdAt: new Date().toISOString(),
    isFeatured: false
  }
];

const INITIAL_USERS: UserProfile[] = [
  {
    id: 'u1',
    name: 'Demo Admin',
    email: 'admin@affiliatehub.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    bio: 'Platform Administrator',
    role: 'admin',
    status: 'active',
    joinedAt: new Date(Date.now() - 10000000).toISOString()
  },
  {
    id: 'u2',
    name: 'Sarah Connor',
    email: 'sarah@skynet.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Looking for high ticket programs.',
    role: 'user',
    status: 'active',
    joinedAt: new Date(Date.now() - 5000000).toISOString()
  },
  {
    id: 'u3',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    bio: 'Newbie here.',
    role: 'user',
    status: 'suspended',
    joinedAt: new Date(Date.now() - 200000).toISOString()
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'admin'>('home');
  const [urlInput, setUrlInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Data State
  const [programs, setPrograms] = useState<AffiliateProgram[]>(INITIAL_PROGRAMS);
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  
  // UI State
  const [selectedProgram, setSelectedProgram] = useState<AffiliateProgram | null>(null);
  const [filterVertical, setFilterVertical] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Current logged in user (simulated)
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USERS[0]);

  // Derived state for filtering
  const filteredPrograms = programs.filter(p => {
    const matchesSearch = p.companyName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVertical = filterVertical === 'All' || p.verticals.some(v => v.includes(filterVertical));
    return matchesSearch && matchesVertical;
  });

  const featuredPrograms = filteredPrograms.filter(p => p.isFeatured);
  const regularPrograms = filteredPrograms.filter(p => !p.isFeatured);
  const allVerticals = ['All', ...Array.from(new Set(programs.flatMap(p => p.verticals)))];

  const handleEnrich = async () => {
    if (!urlInput.trim()) return;

    setIsProcessing(true);
    try {
      const enrichedData = await enrichProgram(urlInput);

      const newProgram: AffiliateProgram = {
        id: Math.random().toString(36).substr(2, 9),
        rawUrl: urlInput,
        domain: new URL(urlInput.startsWith('http') ? urlInput : `https://${urlInput}`).hostname,
        ...enrichedData,
        clicks: 0,
        createdAt: new Date().toISOString(),
        isFeatured: false 
      };

      setPrograms(prev => [newProgram, ...prev]);
      setUrlInput('');
    } catch (error) {
      console.error(error);
      alert('Failed to enrich data. Ensure your API KEY is set in the code.');
    } finally {
      setIsProcessing(false);
    }
  };

  const copyAffiliateLink = (e: React.MouseEvent, program: AffiliateProgram) => {
    e.stopPropagation();
    const link = `https://affiliatehub.com/r/${program.id}`;
    navigator.clipboard.writeText(link);
    alert(`Redirect link copied: ${link}`);
  };

  // --- Admin Handlers ---

  const handleDeleteProgram = (id: string) => {
    if (window.confirm('Are you sure you want to delete this program?')) {
      setPrograms(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleToggleFeatured = (id: string) => {
    setPrograms(prev => prev.map(p => 
      p.id === id ? { ...p, isFeatured: !p.isFeatured } : p
    ));
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    // If we updated the currently logged in user, update that state too
    if (updatedUser.id === currentUser.id) {
      setCurrentUser(updatedUser);
    }
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(prev => prev.filter(u => u.id !== userId));
      if (userId === currentUser.id) {
        alert("You have deleted your own account. Resetting demo...");
        window.location.reload();
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 font-sans text-zinc-900">
      
      {/* Global Navigation */}
      <nav className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setCurrentView('home')}
          >
            <div className="w-8 h-8 bg-gradient-to-tr from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md shadow-emerald-200/50">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900">AffiliateHub</span>
          </div>

          <div className="flex items-center gap-4">
             {/* Only show Admin Panel button if user is admin */}
             {currentUser.role === 'admin' && currentView === 'home' && (
               <button 
                 onClick={() => setCurrentView('admin')}
                 className="hidden md:flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-emerald-600 transition-colors"
               >
                 <Settings className="w-4 h-4" />
                 Admin Panel
               </button>
             )}
             {currentView === 'admin' && (
               <button 
                 onClick={() => setCurrentView('home')}
                 className="hidden md:flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-emerald-600 transition-colors"
               >
                 <LogOut className="w-4 h-4" />
                 Exit Admin
               </button>
             )}
             
             <div className="h-6 w-px bg-zinc-200 mx-1"></div>

             <button 
                onClick={() => setIsProfileOpen(true)}
                className="flex items-center gap-2 pl-2 hover:bg-zinc-50 rounded-full py-1 pr-3 transition-colors group"
             >
               <div className="w-8 h-8 rounded-full bg-zinc-200 flex items-center justify-center overflow-hidden border border-zinc-300 group-hover:ring-2 group-hover:ring-emerald-500/50 transition-all">
                 {currentUser.avatar ? (
                   <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                 ) : (
                   <User className="w-5 h-5 text-zinc-500" />
                 )}
               </div>
               <span className="text-sm font-medium text-zinc-700 group-hover:text-zinc-900 hidden sm:block">
                 {currentUser.name}
               </span>
             </button>
          </div>
        </div>
      </nav>

      {/* ADMIN VIEW */}
      {currentView === 'admin' ? (
        <AdminPanel 
          programs={programs}
          users={users} 
          onDeleteProgram={handleDeleteProgram}
          onToggleFeatured={handleToggleFeatured}
          onUpdateUser={handleUpdateUser}
          onDeleteUser={handleDeleteUser}
        />
      ) : (
        /* HOME VIEW */
        <>
          {/* New Hero Section */}
          <div className="relative bg-zinc-950 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
               <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-600/20 rounded-full blur-[120px]" />
               <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-teal-600/10 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32 lg:pb-32 text-center">
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 text-emerald-300 text-sm font-semibold mb-6 border border-emerald-500/20 backdrop-blur-sm">
                AI-Powered Affiliate Enrichment
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                Supercharge Your <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                  Affiliate Revenue
                </span>
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                Transform any generic URL into a high-converting affiliate asset. 
                We generate the copy, the stats, and the links instantly.
              </p>

              {/* Floating Input Card */}
              <div className="relative max-w-2xl mx-auto">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl blur opacity-30 animate-pulse"></div>
                <div className="relative flex items-center bg-white rounded-xl shadow-2xl p-2">
                  <div className="pl-4 pr-2 text-zinc-400">
                    <LayoutGrid className="w-6 h-6" />
                  </div>
                  <input 
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleEnrich()}
                    placeholder="Paste URL (e.g. bolt.new/partners)..."
                    className="flex-1 p-4 outline-none text-lg text-zinc-700 placeholder:text-zinc-400 bg-transparent"
                  />
                  <button 
                    onClick={handleEnrich}
                    disabled={isProcessing || !urlInput}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing
                      </>
                    ) : (
                      <>
                        Submit <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
            
            {/* Wave Divider */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
              <svg className="relative block w-[calc(100%+1.3px)] h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                  <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-zinc-50"></path>
              </svg>
            </div>
          </div>

          {/* Main Content */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-10 relative z-20">
            
            {/* Filter Bar */}
            <div className="bg-white p-2 rounded-2xl shadow-lg border border-zinc-100 flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto px-2 pb-2 md:pb-0 scrollbar-hide">
                 <Filter className="w-4 h-4 text-zinc-400 mr-2 flex-shrink-0" />
                 {allVerticals.slice(0, 6).map(vertical => (
                   <button
                     key={vertical}
                     onClick={() => setFilterVertical(vertical)}
                     className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                       filterVertical === vertical 
                       ? 'bg-zinc-900 text-white shadow-md' 
                       : 'bg-transparent text-zinc-600 hover:bg-zinc-100'
                     }`}
                   >
                     {vertical}
                   </button>
                 ))}
              </div>

              <div className="relative w-full md:w-64 px-2">
                 <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                 <input 
                   type="text"
                   placeholder="Search programs..."
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all"
                 />
              </div>
            </div>

            {/* Featured Programs Section */}
            {featuredPrograms.length > 0 && (
              <div className="mb-16">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-amber-100 text-amber-600 rounded-lg">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <h2 className="text-2xl font-bold text-zinc-900">Featured Opportunities</h2>
                  </div>
                  <span className="text-sm font-medium text-zinc-500">Hand-picked for highest ROI</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {featuredPrograms.map(program => (
                    <AffiliateCard 
                      key={program.id} 
                      program={program} 
                      onClick={setSelectedProgram}
                      onCopyLink={copyAffiliateLink}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* All Programs Grid */}
            <div>
               {featuredPrograms.length > 0 && (
                 <div className="flex items-center gap-3 mb-6 border-b border-zinc-200 pb-4">
                    <h3 className="text-xl font-bold text-zinc-900">Latest Additions</h3>
                    <span className="px-2 py-0.5 bg-zinc-100 text-zinc-600 text-xs font-bold rounded-full">{regularPrograms.length}</span>
                 </div>
               )}
               
               {regularPrograms.length === 0 && featuredPrograms.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-32 text-center opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mb-6">
                      <Search className="w-8 h-8 text-zinc-400" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900 mb-2">No programs found</h3>
                    <p className="text-zinc-500 max-w-sm">
                      We couldn't find any affiliate programs matching your criteria. Try enriching a new URL above!
                    </p>
                  </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {regularPrograms.map(program => (
                      <AffiliateCard 
                        key={program.id} 
                        program={program} 
                        onClick={setSelectedProgram}
                        onCopyLink={copyAffiliateLink}
                      />
                    ))}
                 </div>
               )}
            </div>
          </main>
        </>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
              <Zap className="w-5 h-5 text-emerald-600" />
              <span className="font-bold tracking-tight text-zinc-900">AffiliateHub</span>
           </div>
           <p className="text-zinc-400 text-sm">
             © 2024 AffiliateHub AI. Built for marketers, by AI.
           </p>
        </div>
      </footer>

      {/* Modals */}
      <ProgramDetails 
        program={selectedProgram} 
        onClose={() => setSelectedProgram(null)} 
      />

      <UserProfileModal 
        user={currentUser}
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onSave={(updatedUser) => {
          handleUpdateUser(updatedUser);
          setIsProfileOpen(false);
        }}
      />
    </div>
  );
}