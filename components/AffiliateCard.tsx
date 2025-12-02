import React from 'react';
import { AffiliateProgram } from '../types';
import { ExternalLink, Clock, Globe, Star, Share2, Twitter, Facebook, Linkedin } from 'lucide-react';

interface AffiliateCardProps {
  program: AffiliateProgram;
  onClick: (program: AffiliateProgram) => void;
  onCopyLink: (e: React.MouseEvent, program: AffiliateProgram) => void;
}

const AffiliateCard: React.FC<AffiliateCardProps> = ({ program, onClick, onCopyLink }) => {
  const shareUrl = encodeURIComponent(`https://affiliatehub.com/p/${program.id}`);
  const shareText = encodeURIComponent(`Check out the ${program.companyName} affiliate program!`);

  const handleShare = (e: React.MouseEvent, platform: 'twitter' | 'facebook' | 'linkedin') => {
    e.stopPropagation();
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
    <div 
      onClick={() => onClick(program)}
      className={`group relative bg-white rounded-xl border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full ${
        program.isFeatured 
          ? 'border-amber-400 ring-4 ring-amber-400/10' 
          : 'border-zinc-200 hover:border-emerald-300'
      }`}
    >
      {/* Featured Badge */}
      {program.isFeatured && (
        <div className="absolute top-0 right-0 z-20 bg-amber-400 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg shadow-sm flex items-center gap-1">
          <Star className="w-3 h-3 fill-current" /> FEATURED
        </div>
      )}

      {/* Header / Cover Image Area */}
      <div className="h-32 bg-zinc-100 relative overflow-hidden">
        {/* Abstract background pattern */}
        <div className={`absolute inset-0 opacity-60 ${
          program.isFeatured 
            ? 'bg-gradient-to-br from-amber-50 to-orange-100' 
            : 'bg-gradient-to-br from-emerald-50 to-teal-100'
        }`} />
        
        {/* Logo centered or top-left */}
        <div className="absolute top-4 left-4 bg-white p-2 rounded-lg shadow-sm z-10">
          <img 
            src={program.logo.startsWith('http') ? program.logo : 'https://picsum.photos/200'} 
            alt={program.companyName} 
            className="w-10 h-10 object-contain" 
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/fallback/200'; }}
          />
        </div>
        
        <div className={`absolute bottom-2 right-2 backdrop-blur px-2 py-1 rounded text-xs font-semibold shadow-sm border ${
           program.isFeatured 
             ? 'bg-amber-100/90 text-amber-800 border-amber-200' 
             : 'bg-white/90 text-zinc-700 border-white'
        }`}>
          {program.commissionType}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-zinc-900 truncate pr-2 group-hover:text-emerald-600 transition-colors">
            {program.companyName}
          </h3>
        </div>
        
        <p className="text-zinc-500 text-sm line-clamp-2 mb-4 flex-grow">
          {program.tagline || program.description}
        </p>

        {/* Mini Stats Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs text-zinc-600 mb-4 bg-zinc-50 p-2 rounded-lg border border-zinc-100">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-zinc-400" />
            <span>{program.cookieWindow} cookie</span>
          </div>
          <div className="flex items-center gap-1">
            <Globe className="w-3 h-3 text-zinc-400" />
            <span>{program.verticals[0] || 'Tech'}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-zinc-100 flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-zinc-400 font-bold tracking-wider">Commission</span>
            <span className="font-bold text-zinc-900 text-sm">{program.commissionAmount}</span>
          </div>
          
          <div className="flex items-center gap-1">
             {/* Social Share Buttons */}
             <div className="flex items-center gap-1 mr-2 border-r border-zinc-200 pr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
               <button 
                 onClick={(e) => handleShare(e, 'twitter')}
                 className="p-1.5 text-zinc-400 hover:text-sky-500 hover:bg-sky-50 rounded-full transition-colors"
                 title="Share on Twitter"
               >
                 <Twitter className="w-3.5 h-3.5" />
               </button>
               <button 
                 onClick={(e) => handleShare(e, 'facebook')}
                 className="p-1.5 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  title="Share on Facebook"
               >
                 <Facebook className="w-3.5 h-3.5" />
               </button>
               <button 
                 onClick={(e) => handleShare(e, 'linkedin')}
                 className="p-1.5 text-zinc-400 hover:text-blue-700 hover:bg-blue-50 rounded-full transition-colors"
                  title="Share on LinkedIn"
               >
                 <Linkedin className="w-3.5 h-3.5" />
               </button>
             </div>

            <button 
              onClick={(e) => onCopyLink(e, program)}
              className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-full transition-colors"
              title="Copy Affiliate Link"
            >
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliateCard;