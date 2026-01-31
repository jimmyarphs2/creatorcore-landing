import React, { useState } from 'react';
import { Button } from './components/Button';
import { EarningsCalculator } from './components/EarningsCalculator';
import { AiStrategy } from './components/AiStrategy';
import { Testimonials } from './components/Testimonials';
import { SocialProof } from './components/SocialProof';
import { FAQ } from './components/FAQ';
import { ComparisonTable } from './components/ComparisonTable';
import { OnboardingModal } from './components/OnboardingModal';
import { CheckCircle, Lock, TrendingUp, Users, Palette, Upload, Megaphone, Coins } from 'lucide-react';
import { AiAnalysisResult } from './types';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Shared state for Context Awareness
  const [niche, setNiche] = useState('');
  const [strategyResult, setStrategyResult] = useState<AiAnalysisResult | null>(null);

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = (text: string) => {
    const phone = "2348147880102";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleBuyClick = () => {
    // Replaced direct link with Modal Trigger
    setIsModalOpen(true);
  };

  const handleCheckoutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const text = `Hi, I'd like to proceed to secure checkout for CreatorCore.\n\nPlease send the invoice.\nDelivery Timeline: 48-72 hours.`;
    openWhatsApp(text);
  };

  return (
    <div className="min-h-screen bg-wealth-900 text-wealth-light overflow-x-hidden">
      
      {/* 1. Hero Section */}
      <header className="relative pt-20 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1 mb-6 rounded-full bg-wealth-800 border border-wealth-700 text-wealth-gold text-sm font-semibold tracking-wider uppercase shadow-lg">
            For Creators with 2,000+ Followers
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-8">
            Turn Your Followers Into <br />
            <span className="gradient-text">A Digital Platform You Own</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            You already have the audience. Stop renting access to them. 
            We build your fully owned platform, monetization engine, and digital product—ready to launch in 48 hours.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Button onClick={scrollToPricing} size="xl">
              Build My Platform
            </Button>
            <p className="text-sm text-gray-500 font-medium">One-time payment. Lifetime ownership.</p>
          </div>
        </div>
        
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-wealth-gold rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>
      </header>

      {/* Social Proof Section */}
      <SocialProof />

      {/* 4. Education Section */}
      <section className="py-20 px-6 bg-wealth-800 border-y border-wealth-700">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                The "Rented Land" Risk
              </h2>
              <div className="space-y-6 text-lg text-gray-300">
                <p>
                  On TikTok, Instagram, or YouTube, you are a tenant. 
                  Algorithms change, views drop, and you cannot export your customers.
                </p>
                <p>
                  <strong className="text-white">The reality?</strong> You do all the work to build the audience, but the platform owns the relationship and the revenue.
                </p>
                <p>
                  <strong className="text-wealth-gold">The solution?</strong> Move your top 1% of followers to a platform where YOU own the data, the code, and the money.
                </p>
              </div>
            </div>
            <div className="bg-wealth-900 p-8 rounded-xl border border-wealth-700 relative shadow-2xl">
               <div className="absolute -top-4 -right-4 bg-emerald-500 text-wealth-900 font-bold px-4 py-1 rounded shadow-lg transform rotate-2 text-sm uppercase tracking-wide">
                 The Asset You Own
               </div>
               <ul className="space-y-4">
                 {[
                   "Algorithm-Proof Reach",
                   "100% Revenue Retention",
                   "Direct Email & SMS Access",
                   "Recurring Subscription Income",
                   "High-Ticket Product Sales"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-3">
                     <CheckCircle className="text-emerald-500 w-6 h-6" />
                     <span className="text-lg font-medium">{item}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Platform Explanation */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Your Infrastructure, <span className="text-white">Not Just A Tool</span></h2>
            <p className="text-xl text-gray-400">A complete digital sovereignty stack for your business.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-wealth-800 p-8 rounded-2xl hover:bg-wealth-750 transition-colors border border-transparent hover:border-wealth-700">
              <Lock className="w-12 h-12 text-wealth-gold mb-6" />
              <h3 className="text-xl font-bold mb-3">Gated Content Vault</h3>
              <p className="text-gray-400">
                Stop giving your best work away for free. Create a VIP area for tutorials, behind-the-scenes, and premium value.
              </p>
            </div>
            <div className="bg-wealth-800 p-8 rounded-2xl hover:bg-wealth-750 transition-colors border border-transparent hover:border-wealth-700">
              <TrendingUp className="w-12 h-12 text-wealth-gold mb-6" />
              <h3 className="text-xl font-bold mb-3">Direct-to-Consumer Store</h3>
              <p className="text-gray-400">
                Sell eBooks, courses, or services directly. No middleman fees. Instant payouts to your bank account.
              </p>
            </div>
            <div className="bg-wealth-800 p-8 rounded-2xl hover:bg-wealth-750 transition-colors border border-transparent hover:border-wealth-700">
              <Users className="w-12 h-12 text-wealth-gold mb-6" />
              <h3 className="text-xl font-bold mb-3">Community Hub</h3>
              <p className="text-gray-400">
                A safe harbor for your superfans. Own the discussion, the data, and the direct line of communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <ComparisonTable />

      {/* 7. With Just 2,000 Followers (Calculator) */}
      <section className="py-24 px-6 bg-wealth-900 border-t border-wealth-800">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            You Don't Need Virality. <br/>You Need Ownership.
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            A small, owned audience converts 10x higher than a large, rented one.
            <br />See the math of ownership below.
          </p>
          <EarningsCalculator />
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* AI Strategy Generator */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <AiStrategy 
          niche={niche}
          setNiche={setNiche}
          result={strategyResult}
          setResult={setStrategyResult}
        />
      </section>

      {/* 8. Onboarding Walkthrough */}
      <section className="py-24 px-6 bg-wealth-light text-wealth-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-16">The Path to Ownership</h2>
          
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2"></div>
            
            {[
              { 
                icon: Palette, 
                title: "Define Your Empire", 
                desc: "You share your niche. We map out the high-converting product and platform structure your audience actually wants." 
              },
              { 
                icon: Upload, 
                title: "We Build & Deploy", 
                desc: "We write the code, set up the payment gateways, and brand the platform to you. Handed over in 48 hours." 
              },
              { 
                icon: Megaphone, 
                title: "Activate Existing Fans", 
                desc: "You use our 'First Sale' assets to move your current social media followers to your new platform. No ads needed." 
              },
              { 
                icon: Coins, 
                title: "Earn & Own Forever", 
                desc: "Revenue hits your bank instantly. You own the customer list. You own the software. You are no longer renting." 
              }
            ].map((step, idx) => (
              <div key={idx} className={`relative flex items-center justify-between mb-16 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className="w-full md:w-5/12">
                   <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 group hover:border-wealth-gold transition-colors duration-300">
                     <span className="text-5xl font-bold text-gray-100 absolute top-4 right-4">{idx + 1}</span>
                     
                     <div className="relative z-10 flex items-center gap-4 mb-4">
                       <div className="p-3 bg-slate-100 rounded-lg group-hover:bg-wealth-gold/10 transition-colors">
                         <step.icon className="w-6 h-6 text-wealth-gold" />
                       </div>
                       <h3 className="text-xl font-bold">{step.title}</h3>
                     </div>
                     
                     <p className="text-gray-600 relative z-10 leading-relaxed">{step.desc}</p>
                   </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-wealth-gold border-4 border-white shadow-md flex items-center justify-center"></div>
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 md:mt-16 animate-pulse">
            <p className="text-2xl font-serif font-bold text-wealth-900">
              "Once setup is complete, <span className="text-wealth-gold">you hold the keys.</span>"
            </p>
            <div className="mx-auto mt-6 h-12 w-0.5 bg-gradient-to-b from-wealth-gold to-transparent"></div>
          </div>

        </div>
      </section>

      {/* 9. Pricing & What You Get */}
      <section id="pricing" className="py-24 px-6 bg-wealth-900">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-wealth-800 to-wealth-900 rounded-3xl p-8 md:p-16 border border-wealth-700 shadow-2xl relative overflow-hidden text-center">
            
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-wealth-gold to-yellow-600"></div>
            
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
              Secure Your Digital Asset
            </h2>
            <p className="text-gray-300 text-lg mb-8 font-medium">
              One payment. Lifetime ownership. No monthly rent.
            </p>

            <div className="grid md:grid-cols-2 gap-8 text-left mb-12 max-w-2xl mx-auto">
               <ul className="space-y-4">
                 <li className="flex items-center text-gray-300">
                   <CheckCircle className="w-5 h-5 text-wealth-gold mr-3" />
                   Fully Deployed Web App
                 </li>
                 <li className="flex items-center text-gray-300">
                   <CheckCircle className="w-5 h-5 text-wealth-gold mr-3" />
                   Direct Stripe/PayPal Integration
                 </li>
                 <li className="flex items-center text-gray-300">
                   <CheckCircle className="w-5 h-5 text-wealth-gold mr-3" />
                   Custom Branding Included
                 </li>
               </ul>
               <ul className="space-y-4">
                 <li className="flex items-center text-gray-300">
                   <CheckCircle className="w-5 h-5 text-wealth-gold mr-3" />
                   'First Sale' Launch Scripts
                 </li>
                 <li className="flex items-center text-gray-300">
                   <CheckCircle className="w-5 h-5 text-wealth-gold mr-3" />
                   30 Days Priority Support
                 </li>
                 <li className="flex items-center text-gray-300">
                   <CheckCircle className="w-5 h-5 text-wealth-gold mr-3" />
                   Zero Monthly Platform Fees
                 </li>
               </ul>
            </div>

            <div className="mb-10">
              <span className="text-gray-400 line-through text-lg">$2,500</span>
              <div className="text-6xl font-serif font-bold text-white my-2">$497</div>
              <span className="text-emerald-400 font-medium">One-time investment. Yours forever.</span>
            </div>

            <Button 
              size="xl" 
              fullWidth 
              onClick={handleBuyClick}
            >
              BUY THIS PLATFORM
            </Button>
            
            <div className="mt-6">
              <a 
                href="#checkout" 
                onClick={handleCheckoutClick}
                className="inline-flex items-center text-sm text-wealth-gold hover:text-white transition-colors border-b border-wealth-gold hover:border-white pb-0.5 font-semibold tracking-wide"
              >
                PROCEED TO SECURE CHECKOUT
              </a>
            </div>
            
            <p className="mt-8 text-xs text-gray-500">
              Limited onboarding spots. Setup completes in <span className="text-emerald-400 font-bold animate-pulse">48-72 hours</span>.
              <br />100% Money-back guarantee if we cannot launch your platform.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-wealth-800 text-center text-gray-500 text-sm">
        <p className="mb-4">&copy; {new Date().getFullYear()} CreatorCore. All rights reserved.</p>
        <div className="flex justify-center gap-6">
          <a href="#" className="hover:text-wealth-gold">Privacy Policy</a>
          <a href="#" className="hover:text-wealth-gold">Terms of Service</a>
          <a href="#" className="hover:text-wealth-gold">Contact Support</a>
        </div>
      </footer>

      {/* Modals */}
      <OnboardingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        contextNiche={niche}
        contextStrategy={strategyResult}
      />

    </div>
  );
};

export default App;