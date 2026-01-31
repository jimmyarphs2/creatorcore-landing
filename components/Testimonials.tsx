import React from 'react';
import { Star, Twitter, Linkedin } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Yoga Instructor",
    metric: "3.5k Followers",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
    quote: "I didn't have to build anything. They handed me a finished platform in 48 hours. I sent one email to my list and made $4,200 immediately. I own it all."
  },
  {
    name: "Marcus Thorne",
    role: "Crypto Analyst",
    metric: "8.2k Followers",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
    quote: "The biggest relief is knowing no algorithm can take this away. My subscribers pay me directly. CreatorCore is just the infrastructure that makes it possible."
  },
  {
    name: "Elena Rodriguez",
    role: "Digital Artist",
    metric: "12k Followers",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
    quote: "I thought I needed a huge team to launch a shop. CreatorCore set it all up for me. Now I just focus on my art and my fans, and the revenue handles itself."
  }
];

export const Testimonials: React.FC = () => {
  const handleShare = (platform: 'twitter' | 'linkedin', text: string) => {
    const url = "https://creatorcore.com"; // Placeholder for the actual platform URL
    let shareUrl = '';

    if (platform === 'twitter') {
      shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    } else if (platform === 'linkedin') {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <section className="py-24 px-6 bg-wealth-800 border-t border-wealth-700">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white">
            Creators Who Made The Switch
          </h2>
          <p className="text-lg text-gray-400">
            Real results from creators who took ownership of their audience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-wealth-900 p-8 rounded-2xl border border-wealth-700 shadow-xl relative hover:border-wealth-gold transition-colors duration-300 flex flex-col h-full">
              <div className="flex text-wealth-gold mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-8 leading-relaxed italic flex-grow">"{t.quote}"</p>
              
              <div className="flex items-end justify-between pt-6 border-t border-wealth-800">
                <div className="flex items-center gap-4">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="w-12 h-12 rounded-full border-2 border-wealth-gold object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">{t.name}</h4>
                    <div className="text-xs text-wealth-gold">{t.role}</div>
                    <div className="text-xs text-gray-500">{t.metric}</div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleShare('twitter', `"${t.quote}" - ${t.name}`)}
                    className="p-2 rounded-full bg-wealth-800 border border-wealth-700 text-gray-400 hover:text-sky-400 hover:border-sky-400 transition-all duration-300"
                    aria-label="Share on Twitter"
                  >
                    <Twitter className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleShare('linkedin', `"${t.quote}" - ${t.name}`)}
                    className="p-2 rounded-full bg-wealth-800 border border-wealth-700 text-gray-400 hover:text-blue-600 hover:border-blue-600 transition-all duration-300"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};