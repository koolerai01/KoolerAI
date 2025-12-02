import React from 'react';
import { AffiliateProgram } from '../types';
import { X, Check, Copy, TrendingUp, AlertCircle, Calendar, CreditCard, DollarSign, Twitter, Facebook, Linkedin, Share2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface ProgramDetailsProps {
  program: AffiliateProgram | null;
  onClose: () => void;
}

// Mock analytics data generator
const generateMockData = () => {
  return Array.from({ length: 7 }, (_, i) => ({
    name: `Day ${i + 1}`,
    clicks: Math.floor(Math.random() * 50) + 5,
    conversions: Math.floor(Math.random() * 5),
  }));
};

const ProgramDetails: React.FC<ProgramDetailsProps> = ({ program, onClose }) => {
  if (!program) return null;

  const stats = generateMockData();
  const shareUrl = encodeURIComponent(`https://affiliatehub.com/p/${program.id}`);
  const shareText = encodeURIComponent(`Check out the ${program.companyName} affiliate program!`);

  const handleShare = (platform: 'twitter' | 'facebook' | 'linkedin') => {
    let url = '';
    if (platform === 'twitter') {
      url = `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`;
    } else if (platform === 'facebook') {
      url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
    } else if (platform === 'linkedin') {
      url = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`;
    }
    window.open(url, '_blank', 'width=600,height=400');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-100 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <img 
               src={program.logo.startsWith('http') ? program.logo : 'https://picsum.photos/200'} 
               alt={program.companyName}
               className="w-16 h-16 object-contain rounded-lg border border-zinc-100 p-1"
               onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/fallback/200'; }}
            />
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
                {program.companyName}
                {program.isFeatured && (
                  <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full border border-amber-200">
                    FEATURED
                  </span>
                )}
              </h2>
              <p className="text-zinc-500 text-sm">{program.tagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                navigator.clipboard.writeText(`https://affiliatehub.com/r/${program.id}`);
                alert('Affiliate link copied!');
              }}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <Copy className="w-4 h-4" />
              Copy Link
            </button>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-zinc-500" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-8">
          
          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Description & Details */}
            <div className="lg:col-span-2 space-y-8">
              <section>
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-zinc-900">About the Program</h3>
                    <div className="flex gap-2">
                         <button onClick={() => handleShare('twitter')} className="p-2 bg-zinc-50 hover:bg-sky-100 text-zinc-500 hover:text-sky-500 rounded-full transition-colors border border-zinc-100">
                            <Twitter className="w-4 h-4" />
                         </button>
                         <button onClick={() => handleShare('facebook')} className="p-2 bg-zinc-50 hover:bg-blue-100 text-zinc-500 hover:text-blue-600 rounded-full transition-colors border border-zinc-100">
                            <Facebook className="w-4 h-4" />
                         </button>
                         <button onClick={() => handleShare('linkedin')} className="p-2 bg-zinc-50 hover:bg-blue-100 text-zinc-500 hover:text-blue-700 rounded-full transition-colors border border-zinc-100">
                            <Linkedin className="w-4 h-4" />
                         </button>
                    </div>
                </div>
                <p className="text-zinc-600 leading-relaxed text-sm lg:text-base">
                  {program.description}
                </p>
                
                {/* Pros & Cons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                    <h4 className="font-semibold text-emerald-800 mb-2 flex items-center gap-2">
                      <Check className="w-4 h-4" /> Pros
                    </h4>
                    <ul className="space-y-1">
                      {program.pros.slice(0, 3).map((pro, idx) => (
                        <li key={idx} className="text-emerald-700 text-sm">• {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-rose-50 p-4 rounded-xl border border-rose-100">
                    <h4 className="font-semibold text-rose-800 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" /> Cons
                    </h4>
                    <ul className="space-y-1">
                      {program.cons.slice(0, 3).map((con, idx) => (
                        <li key={idx} className="text-rose-700 text-sm">• {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-zinc-900 mb-3">Performance (Last 7 Days)</h3>
                <div className="h-64 bg-zinc-50 rounded-xl border border-zinc-100 p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} tick={{fill: '#71717a'}} />
                      <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{fill: '#71717a'}} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{fill: '#f4f4f5'}}
                      />
                      <Bar dataKey="clicks" name="Clicks" fill="#10b981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="conversions" name="Conversions" fill="#0d9488" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-zinc-900 mb-3">Generated SEO Assets</h3>
                <div className="space-y-4">
                  <div className="group">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">SEO Title</label>
                    <div className="bg-zinc-50 p-3 rounded-lg text-zinc-700 text-sm font-medium mt-1 border border-zinc-100 group-hover:bg-zinc-100 transition-colors">
                      {program.seoTitle}
                    </div>
                  </div>
                  <div className="group">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Meta Description</label>
                    <div className="bg-zinc-50 p-3 rounded-lg text-zinc-700 text-sm mt-1 border border-zinc-100 group-hover:bg-zinc-100 transition-colors">
                      {program.seoDescription}
                    </div>
                  </div>
                   <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Keywords</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {program.keywords.map((k, i) => (
                        <span key={i} className="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs rounded-full font-medium border border-emerald-100">
                          #{k}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column: Key Stats Card */}
            <div className="space-y-6">
              <div className="bg-zinc-50 rounded-xl p-6 border border-zinc-100 space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Commission Structure</h4>
                  <div className="flex items-center gap-3 text-zinc-900">
                    <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                      <DollarSign className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-lg">{program.commissionAmount}</div>
                      <div className="text-xs text-zinc-500">{program.commissionType}</div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-zinc-200" />

                <div>
                   <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Terms</h4>
                   <div className="space-y-3">
                     <div className="flex items-center gap-3">
                       <Calendar className="w-4 h-4 text-zinc-400" />
                       <span className="text-sm text-zinc-600">Cookie: <span className="font-medium text-zinc-900">{program.cookieWindow}</span></span>
                     </div>
                     <div className="flex items-center gap-3">
                       <CreditCard className="w-4 h-4 text-zinc-400" />
                       <span className="text-sm text-zinc-600">Payout: <span className="font-medium text-zinc-900">{program.minimumPayout} min</span></span>
                     </div>
                     <div className="flex items-center gap-3">
                       <TrendingUp className="w-4 h-4 text-zinc-400" />
                       <span className="text-sm text-zinc-600">Approval: <span className="font-medium text-zinc-900">{program.approvalTime}</span></span>
                     </div>
                   </div>
                </div>
                
                <div className="h-px bg-zinc-200" />
                
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Payment Methods</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.payoutMethods.map((pm, i) => (
                      <span key={i} className="text-xs border border-zinc-200 px-2 py-1 rounded bg-white text-zinc-600">
                        {pm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-teal-800 rounded-xl p-6 text-white shadow-lg shadow-teal-900/20">
                <h4 className="font-bold mb-2">Ready to Promote?</h4>
                <p className="text-teal-100 text-sm mb-4">Get your unique link and start earning commissions today.</p>
                <div className="bg-white/10 p-3 rounded-lg flex items-center justify-between text-sm mb-2 font-mono border border-white/10">
                  <span className="truncate opacity-80">affiliatehub.com/r/{program.id}</span>
                </div>
                <button 
                    onClick={() => {
                        navigator.clipboard.writeText(`https://affiliatehub.com/r/${program.id}`);
                        alert('Link copied to clipboard');
                    }}
                    className="w-full py-2 bg-white text-teal-800 font-bold rounded-lg hover:bg-teal-50 transition-colors"
                >
                  Copy Link
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetails;