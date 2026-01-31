import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';

const platforms = [
  {
    name: "Instagram Top Creator",
    icon: <Instagram className="w-5 h-5 md:w-6 md:h-6" />,
    className: "hover:text-pink-500"
  },
  {
    name: "Featured on TikTok",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 1 0 7.75 6.82V9.08a9.93 9.93 0 0 0 6.2 2V7.9a6.23 6.23 0 0 1-4.72-1.21z" />
      </svg>
    ),
    className: "hover:text-cyan-400"
  },
  {
    name: "YouTube Partner",
    icon: <Youtube className="w-5 h-5 md:w-6 md:h-6" />,
    className: "hover:text-red-500"
  },
  {
    name: "Telegram",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
    className: "hover:text-blue-400"
  },
  {
    name: "Facebook",
    icon: <Facebook className="w-5 h-5 md:w-6 md:h-6" />,
    className: "hover:text-blue-600"
  },
   {
    name: "WhatsApp",
    icon: (
       <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
       </svg>
    ),
    className: "hover:text-green-500"
  }
];

export const SocialProof: React.FC = () => {
  return (
    <section className="py-10 border-b border-wealth-800 bg-wealth-900 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-xs md:text-sm font-bold tracking-widest text-gray-500 uppercase mb-8">
          Trusted by Top Creators & Community Owners From
        </p>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        <div className="absolute top-0 bottom-0 left-0 w-8 md:w-32 z-10 bg-gradient-to-r from-wealth-900 to-transparent pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-8 md:w-32 z-10 bg-gradient-to-l from-wealth-900 to-transparent pointer-events-none"></div>

        <div className="flex animate-marquee hover:pause">
          {[...Array(4)].map((_, groupIndex) => (
            <div key={groupIndex} className="flex shrink-0 items-center gap-x-12 px-6">
              {platforms.map((platform, idx) => (
                <div 
                  key={`${groupIndex}-${idx}`} 
                  className={`flex items-center gap-2 group/item transition-all duration-300 opacity-60 hover:opacity-100 hover:scale-105 cursor-default ${platform.className}`}
                >
                  {platform.icon}
                  <span className="text-sm md:text-base font-bold font-sans">{platform.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};
