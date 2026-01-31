import React, { useState } from 'react';
import { X, Sparkles, AlertCircle, Wand2, Check, Info } from 'lucide-react';
import { Button } from './Button';
import { AiAnalysisResult } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  contextNiche: string;
  contextStrategy: AiAnalysisResult | null;
}

const FieldTooltip = ({ content }: { content: string }) => (
  <div className="group relative inline-flex items-center ml-1.5 align-middle">
    <Info className="w-3.5 h-3.5 text-gray-500 hover:text-wealth-gold cursor-help transition-colors" />
    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-56 border border-wealth-700 z-50 leading-relaxed text-center">
      {content}
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
    </div>
  </div>
);

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ 
  isOpen, 
  onClose,
  contextNiche,
  contextStrategy 
}) => {
  const [formData, setFormData] = useState({
    domain: '',
    niche: '',
    primaryColor: '',
    secondaryColor: '',
    purpose: '',
    notes: ''
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: false }));
    }
  };

  const handleSmartGenerate = (field: string) => {
    let suggestion = '';
    const cleanNiche = (contextNiche || '').replace(/[^a-zA-Z0-9]/g, '');
    const hasNiche = cleanNiche.length > 0;

    switch (field) {
      case 'domain':
        if (hasNiche) {
          const domains = [`${cleanNiche}Hub.com`, `The${cleanNiche}Vault.com`, `BuildWith${cleanNiche.substring(0, 5)}.co`];
          suggestion = domains[Math.floor(Math.random() * domains.length)];
        } else {
          suggestion = 'MyCreatorPlatform.com';
        }
        break;
      case 'niche':
        suggestion = contextNiche || 'Content Creators & Educators';
        break;
      case 'primaryColor':
        const lowerNiche = (contextNiche || '').toLowerCase();
        if (lowerNiche.includes('money') || lowerNiche.includes('wealth') || lowerNiche.includes('crypto')) suggestion = '#FBBF24'; // Gold
        else if (lowerNiche.includes('fitness') || lowerNiche.includes('health') || lowerNiche.includes('garden')) suggestion = '#10B981'; // Emerald
        else if (lowerNiche.includes('tech') || lowerNiche.includes('code')) suggestion = '#3B82F6'; // Blue
        else if (lowerNiche.includes('art') || lowerNiche.includes('design')) suggestion = '#EC4899'; // Pink
        else suggestion = '#0A2540'; // Deep Navy
        break;
      case 'secondaryColor':
         suggestion = '#FACC15'; // Warm Gold
        break;
      case 'purpose':
        if (contextStrategy?.options?.[0]) {
          const option = contextStrategy.options[0];
          const formats = [
            `Building a platform to sell "${option.title}" to my audience.`,
            `Launch a ${option.title} platform focusing on ${option.expandableDetails.problemSolved}.`,
            `Create a central hub for ${option.expandableDetails.whoItIsFor} to access ${option.title}.`
          ];
          suggestion = formats[Math.floor(Math.random() * formats.length)];
        } else if (hasNiche) {
          const formats = [
            `Sell premium tutorials and private resources for ${contextNiche}.`,
            `Host a paid community for ${contextNiche} experts.`,
            `Monetize my ${contextNiche} audience with digital products.`
          ];
          suggestion = formats[Math.floor(Math.random() * formats.length)];
        } else {
          suggestion = "Sell courses, gated content, and host a private community.";
        }
        break;
      case 'notes':
        if (contextStrategy?.options?.[0]) {
          const option = contextStrategy.options[0];
          const formats = [
             `I want to execute the "${option.title}" strategy. Optimize for mobile users.`,
             `Focus on "${option.oneLineValue}". Ensure payment gateways are ready.`,
             `My priority is the "${contextStrategy.strategyTitle}" plan. Please configure for speed.`
          ];
          suggestion = formats[Math.floor(Math.random() * formats.length)];
        } else {
          suggestion = "I want this optimized for mobile users and recurring subscriptions.";
        }
        break;
    }

    if (suggestion) {
      handleChange(field, suggestion);
    }
  };

  const handleSubmit = () => {
    // Validation
    const newErrors: Record<string, boolean> = {};
    if (!formData.domain.trim()) newErrors.domain = true;
    if (!formData.niche.trim()) newErrors.niche = true;
    if (!formData.purpose.trim()) newErrors.purpose = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Construct WhatsApp Message (Best-Case Format)
    const message = `Hello, I'm ready to proceed with the CreatorCore platform purchase ($497).

Setup Details:
• Domain: ${formData.domain}
• Niche: ${formData.niche}
• Primary Color: ${formData.primaryColor || 'Not specified'}
• Secondary Color: ${formData.secondaryColor || 'Not specified'}
• Platform Purpose: ${formData.purpose}
• Notes: ${formData.notes || 'None'}

Kindly let me know the next steps to begin setup and branding. Thank you.`;

    const phone = "2348147880102";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-wealth-900 border border-wealth-gold/30 rounded-2xl w-full max-w-lg shadow-[0_0_40px_rgba(251,191,36,0.15)] relative overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow Effects */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-wealth-gold to-yellow-600"></div>
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-wealth-gold/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="p-6 md:p-8 pb-4 flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-wealth-gold" />
              Complete Your Platform Setup Details
            </h3>
            <p className="text-gray-400 text-sm">
              These details help us configure and brand your platform correctly before launch.
            </p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form Body (Scrollable) */}
        <div className="p-6 md:p-8 pt-0 overflow-y-auto custom-scrollbar space-y-6">
          
          {/* Smart Suggestion Tip */}
          {(contextNiche || contextStrategy) && (
            <div className="flex items-center gap-2 bg-blue-900/20 border border-blue-500/30 p-3 rounded-lg animate-fade-in-up">
              <Wand2 className="w-4 h-4 text-blue-400" />
              <p className="text-xs text-blue-200">
                <span className="font-bold">Context Detected:</span> Click the <Wand2 className="w-3 h-3 text-wealth-gold inline mx-1" /> icon to auto-fill fields based on your strategy results.
              </p>
            </div>
          )}

          {/* Domain & Niche */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <label className="block text-xs font-bold text-wealth-gold uppercase">Preferred Domain Name *</label>
                  <FieldTooltip content="This is the web address where your platform will live. If you don't have one yet, we can suggest a clean, available option." />
                </div>
                <button 
                  onClick={() => handleSmartGenerate('domain')}
                  className="text-wealth-gold hover:text-white transition-colors group"
                  title="Auto-generate suggestion"
                >
                  <Wand2 className="w-3 h-3 group-hover:animate-pulse" />
                </button>
              </div>
              <input 
                type="text" 
                placeholder="e.g. yourbrand.com"
                value={formData.domain}
                onChange={(e) => handleChange('domain', e.target.value)}
                className={`w-full bg-wealth-800 border ${errors.domain ? 'border-red-500' : 'border-wealth-700'} rounded-lg px-4 py-3 text-white focus:outline-none focus:border-wealth-gold transition-colors text-sm placeholder-gray-600`}
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                 <div className="flex items-center">
                  <label className="block text-xs font-bold text-wealth-gold uppercase">Niche / Audience Focus *</label>
                  <FieldTooltip content="Who is this platform for? A clear niche helps us structure the product and monetization correctly." />
                </div>
                 <button 
                  onClick={() => handleSmartGenerate('niche')}
                  className="text-wealth-gold hover:text-white transition-colors group"
                  title="Auto-fill from context"
                >
                  <Wand2 className="w-3 h-3 group-hover:animate-pulse" />
                </button>
              </div>
              <input 
                type="text" 
                placeholder="e.g. Fitness coaches, Crypto beginners"
                value={formData.niche}
                onChange={(e) => handleChange('niche', e.target.value)}
                className={`w-full bg-wealth-800 border ${errors.niche ? 'border-red-500' : 'border-wealth-700'} rounded-lg px-4 py-3 text-white focus:outline-none focus:border-wealth-gold transition-colors text-sm placeholder-gray-600`}
              />
            </div>
          </div>

          {/* Platform Purpose */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center">
                <label className="block text-xs font-bold text-wealth-gold uppercase">Platform Purpose *</label>
                <FieldTooltip content="What will people come here to buy or access? Keep it short and clear." />
              </div>
              <button 
                  onClick={() => handleSmartGenerate('purpose')}
                  className="text-wealth-gold hover:text-white transition-colors group"
                  title="Generate from strategy"
                >
                  <Wand2 className="w-3 h-3 group-hover:animate-pulse" />
                </button>
            </div>
            <textarea 
              rows={2}
              placeholder="e.g. Sell courses, gated content, private community"
              value={formData.purpose}
              onChange={(e) => handleChange('purpose', e.target.value)}
              className={`w-full bg-wealth-800 border ${errors.purpose ? 'border-red-500' : 'border-wealth-700'} rounded-lg px-4 py-3 text-white focus:outline-none focus:border-wealth-gold transition-colors text-sm resize-none placeholder-gray-600`}
            />
          </div>

          {/* Branding Colors */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <label className="block text-xs font-bold text-gray-500 uppercase">Primary Brand Color</label>
                  <FieldTooltip content="This is the main color used across your platform (buttons, highlights, accents)." />
                </div>
                <button 
                  onClick={() => handleSmartGenerate('primaryColor')}
                  className="text-wealth-gold hover:text-white transition-colors group"
                  title="Suggest color based on niche"
                >
                  <Wand2 className="w-3 h-3 group-hover:animate-pulse" />
                </button>
              </div>
              <div className="flex items-center gap-2 bg-wealth-800 border border-wealth-700 rounded-lg p-2">
                <input 
                  type="color" 
                  value={formData.primaryColor || '#fbbf24'}
                  onChange={(e) => handleChange('primaryColor', e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
                />
                <input 
                  type="text" 
                  placeholder="e.g. #0A2540"
                  value={formData.primaryColor}
                  onChange={(e) => handleChange('primaryColor', e.target.value)}
                  className="bg-transparent text-white text-sm focus:outline-none w-full uppercase placeholder-gray-600"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <label className="block text-xs font-bold text-gray-500 uppercase">Secondary Brand Color</label>
                  <FieldTooltip content="This color supports your primary color and improves contrast and readability." />
                </div>
                 <button 
                  onClick={() => handleSmartGenerate('secondaryColor')}
                  className="text-wealth-gold hover:text-white transition-colors group"
                  title="Reset to default"
                >
                  <Wand2 className="w-3 h-3 group-hover:animate-pulse" />
                </button>
              </div>
              <div className="flex items-center gap-2 bg-wealth-800 border border-wealth-700 rounded-lg p-2">
                <input 
                  type="color" 
                  value={formData.secondaryColor || '#0f172a'}
                  onChange={(e) => handleChange('secondaryColor', e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
                />
                <input 
                  type="text" 
                  placeholder="e.g. Gold"
                  value={formData.secondaryColor}
                  onChange={(e) => handleChange('secondaryColor', e.target.value)}
                  className="bg-transparent text-white text-sm focus:outline-none w-full uppercase placeholder-gray-600"
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
             <div className="flex items-center justify-between mb-1">
               <div className="flex items-center">
                 <label className="block text-xs font-bold text-gray-500 uppercase">Additional Notes (Optional)</label>
                 <FieldTooltip content="Share any preferences, ideas, or special requests. This helps us tailor the setup to you." />
               </div>
               <button 
                  onClick={() => handleSmartGenerate('notes')}
                  className="text-wealth-gold hover:text-white transition-colors group"
                  title="Generate note"
                >
                  <Wand2 className="w-3 h-3 group-hover:animate-pulse" />
                </button>
             </div>
             <textarea 
              rows={2}
              placeholder="Anything else we should know?"
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="w-full bg-wealth-800 border border-wealth-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-wealth-gold transition-colors text-sm resize-none placeholder-gray-600"
            />
          </div>

          {/* Why This Matters Summary */}
          <div className="bg-wealth-950/50 rounded-xl p-5 border border-wealth-700/50">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500" />
              What You Gain by Owning Your Platform
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-xs text-gray-400">
                <span className="w-1 h-1 bg-wealth-gold rounded-full mt-1.5 flex-shrink-0"></span>
                Full control over your audience and revenue
              </li>
              <li className="flex items-start gap-2 text-xs text-gray-400">
                <span className="w-1 h-1 bg-wealth-gold rounded-full mt-1.5 flex-shrink-0"></span>
                A complete digital product built around your niche
              </li>
              <li className="flex items-start gap-2 text-xs text-gray-400">
                <span className="w-1 h-1 bg-wealth-gold rounded-full mt-1.5 flex-shrink-0"></span>
                Direct payments with no monthly platform fees
              </li>
              <li className="flex items-start gap-2 text-xs text-gray-400">
                <span className="w-1 h-1 bg-wealth-gold rounded-full mt-1.5 flex-shrink-0"></span>
                A system designed to help you make your first sales
              </li>
              <li className="flex items-start gap-2 text-xs text-gray-400">
                <span className="w-1 h-1 bg-wealth-gold rounded-full mt-1.5 flex-shrink-0"></span>
                A long-term digital asset you fully own
              </li>
            </ul>
          </div>

          {/* Micro Reminder */}
          <div className="flex items-start gap-2 text-xs text-gray-500 bg-wealth-800/50 p-3 rounded-lg border border-wealth-700/50">
            <AlertCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
            <p>Tip: You can preview your personalized platform strategy below before committing.</p>
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 md:p-8 pt-4 bg-wealth-900 border-t border-wealth-800">
          <Button onClick={handleSubmit} fullWidth size="lg">
            Send Details & Continue
          </Button>
          <p className="text-center text-xs text-gray-500 mt-3">
            Opens WhatsApp to finalize your order.
          </p>
        </div>

      </div>
    </div>
  );
};