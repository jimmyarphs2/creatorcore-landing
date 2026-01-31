import React, { useState } from 'react';
import { generateMonetizationStrategy, generatePromotionalVideo } from '../services/geminiService';
import { AiAnalysisResult, StrategyOption, ContentIdea, PromotionIdea } from '../types';
import { Button } from './Button';
import { ChevronDown, ChevronUp, CheckCircle, ArrowRight, Play, Clock, Target, Layers, Video, MessageCircle, Sparkles, Zap, Loader2, X, Share2 } from 'lucide-react';

interface AiStrategyProps {
  niche: string;
  setNiche: (n: string) => void;
  result: AiAnalysisResult | null;
  setResult: (r: AiAnalysisResult | null) => void;
}

// Video Preview Modal Component
const VideoModal = ({ 
  isOpen, 
  onClose, 
  videoUrl, 
  promptDetails,
  videoUri
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  videoUrl: string | null;
  promptDetails: string;
  videoUri: string | null;
}) => {
  if (!isOpen) return null;

  const handleSendToWhatsApp = () => {
    const phoneNumber = "2348147880102";
    // Construct the message with the video link
    const text = `Hi, I just generated a promotional video concept using CreatorCore AI.

Concept: ${promptDetails}

Video Link: ${videoUri || 'Link unavailable'}

I'm ready to proceed with building my platform to launch this offer.`;
    
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
      <div className="bg-wealth-900 border border-wealth-gold rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden flex flex-col">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-wealth-gold to-yellow-600"></div>
        
        <div className="p-4 flex justify-between items-center border-b border-wealth-800">
          <h3 className="text-white font-bold flex items-center gap-2">
            <Video className="w-5 h-5 text-wealth-gold" />
            Your AI Video Asset
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 flex flex-col items-center">
          {videoUrl ? (
            <div className="w-full aspect-[9/16] bg-black rounded-lg overflow-hidden border border-wealth-800 shadow-lg mb-6 relative group">
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
             <div className="w-full aspect-[9/16] bg-wealth-800 rounded-lg flex items-center justify-center mb-6">
               <div className="text-center p-4">
                 <Loader2 className="w-8 h-8 text-wealth-gold animate-spin mx-auto mb-2" />
                 <p className="text-gray-500 text-sm">Loading video preview...</p>
               </div>
             </div>
          )}

          <div className="w-full text-center">
            <p className="text-sm text-gray-300 mb-6">
              This is a preview of the high-converting asset we can build into your platform launch.
            </p>
            <Button onClick={handleSendToWhatsApp} fullWidth variant="primary">
              <span className="flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" /> Send to Team via WhatsApp
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AiStrategy: React.FC<AiStrategyProps> = ({ niche, setNiche, result, setResult }) => {
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  // Video Generation State
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [generatingVideoId, setGeneratingVideoId] = useState<string | null>(null); // To track which button is loading
  const [videoBlobUrl, setVideoBlobUrl] = useState<string | null>(null);
  const [currentVideoUri, setCurrentVideoUri] = useState<string | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentPromptDetails, setCurrentPromptDetails] = useState("");

  const handleGenerate = async () => {
    if (!niche) return;
    setLoading(true);
    setExpandedId(null);
    const data = await generateMonetizationStrategy(niche, "2,000+");
    setResult(data);
    setLoading(false);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleExecute = (option: StrategyOption) => {
    const phoneNumber = "2348147880102";
    const text = `Hi, I want to execute the "${option.title}" strategy for my ${niche} niche.\n\nType: ${option.oneLineValue}\nAction: ${option.expandableDetails.executionCTA}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleVideoGeneration = async (prompt: string, details: string, elementId: string) => {
    try {
      setIsGeneratingVideo(true);
      setGeneratingVideoId(elementId);
      
      const uri = await generatePromotionalVideo(prompt);
      
      if (uri) {
        setCurrentVideoUri(uri);
        setCurrentPromptDetails(details);
        // Open modal immediately to show loading state if needed, though we wait for fetch below
        setIsVideoModalOpen(true);

        // Fetch the video content to display in browser
        const response = await fetch(`${uri}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        
        setVideoBlobUrl(url);
      }
    } catch (error: any) {
      console.error("Failed to generate video", error);
      
      // Handle Quota Error (429) specifically
      let errorMessage = "Video generation failed. Please try again.";
      const errorString = error?.message || String(error);

      if (errorString.includes("429") || errorString.includes("quota") || errorString.includes("RESOURCE_EXHAUSTED")) {
        errorMessage = "Video generation limit reached (Quota Exceeded). Please check your AI Studio billing details or try again later.";
      }

      alert(errorMessage);
      setIsVideoModalOpen(false);
    } finally {
      setIsGeneratingVideo(false);
      setGeneratingVideoId(null);
    }
  };

  return (
    <div className="my-12 p-1 bg-gradient-to-r from-wealth-gold to-yellow-600 rounded-3xl shadow-2xl relative">
      <div className="bg-wealth-900 rounded-[22px] p-6 md:p-12">
        <div className="text-center mb-10">
          <h3 className="text-3xl font-serif text-white mb-4">Preview Your Platform Strategy</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Before you commit, let our system map out exactly what digital product you should sell—and how to sell it using your existing audience.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
          <input
            type="text"
            placeholder="Enter your niche (e.g., Fitness, Crypto, Gardening)"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="w-full md:w-96 px-6 py-4 rounded-xl bg-wealth-800 border border-wealth-700 text-white text-lg placeholder-gray-500 focus:outline-none focus:border-wealth-gold focus:ring-1 focus:ring-wealth-gold transition-all"
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <Button onClick={handleGenerate} variant="primary" size="lg">
            {loading ? 'Analyzing...' : 'Generate Strategy'}
          </Button>
        </div>

        {result && (
          <div className="animate-fade-in-up space-y-12">
            
            {/* Strategy Options Section */}
            <div>
              <h4 className="text-xl font-bold text-wealth-gold uppercase tracking-widest text-center mb-8 border-b border-wealth-800 pb-4">
                {result.strategyTitle}
              </h4>

              <div className="grid gap-6">
                {result.options.map((option) => {
                  const isExpanded = expandedId === option.id;
                  
                  return (
                    <div 
                      key={option.id} 
                      className={`bg-wealth-800 rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isExpanded ? 'border-wealth-gold shadow-wealth-gold/10 shadow-lg' : 'border-wealth-700 hover:border-wealth-600'
                      }`}
                    >
                      {/* Card Header (Always Visible) */}
                      <button 
                        onClick={() => toggleExpand(option.id)}
                        className="w-full text-left p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                             <span className="bg-wealth-900 text-wealth-gold text-xs font-bold px-3 py-1 rounded-full border border-wealth-700 uppercase tracking-wider">
                               Potential Revenue: {option.priceRange}
                             </span>
                          </div>
                          <h3 className="text-2xl font-bold text-white mb-2">{option.title}</h3>
                          <p className="text-gray-400 text-lg">{option.oneLineValue}</p>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm font-bold text-wealth-gold md:border-l md:border-wealth-700 md:pl-8">
                          {isExpanded ? 'Hide Details' : 'View Breakdown'}
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </button>

                      {/* Expandable Details */}
                      <div 
                        className={`transition-all duration-500 ease-in-out ${
                          isExpanded ? 'max-h-[3000px] opacity-100 border-t border-wealth-700' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="p-6 md:p-8 bg-wealth-800/50">
                          
                          {/* Top Summary Grid */}
                          <div className="grid md:grid-cols-3 gap-8 mb-10">
                            <div>
                              <div className="flex items-center gap-2 text-white font-bold mb-2">
                                <Target className="w-4 h-4 text-emerald-400" /> What It Is
                              </div>
                              <p className="text-gray-400 text-sm leading-relaxed">{option.expandableDetails.whatItIs}</p>
                            </div>
                            <div>
                              <div className="flex items-center gap-2 text-white font-bold mb-2">
                                <Layers className="w-4 h-4 text-blue-400" /> Who It's For
                              </div>
                              <p className="text-gray-400 text-sm leading-relaxed">{option.expandableDetails.whoItIsFor}</p>
                            </div>
                            <div>
                              <div className="flex items-center gap-2 text-white font-bold mb-2">
                                <CheckCircle className="w-4 h-4 text-purple-400" /> Problem Solved
                              </div>
                              <p className="text-gray-400 text-sm leading-relaxed">{option.expandableDetails.problemSolved}</p>
                            </div>
                          </div>

                          {/* Detailed Steps Grid */}
                          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-10">
                             {/* Left Column */}
                             <div className="space-y-8">
                                <div>
                                  <h5 className="font-serif font-bold text-white text-lg mb-4 pb-2 border-b border-wealth-700">Core Offer Structure</h5>
                                  <ul className="space-y-2">
                                    {option.expandableDetails.coreOfferStructure.map((item, i) => (
                                      <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-wealth-gold flex-shrink-0"></span>
                                        {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div>
                                  <h5 className="font-serif font-bold text-white text-lg mb-4 pb-2 border-b border-wealth-700">Implementation Steps</h5>
                                  <ul className="space-y-3">
                                    {option.expandableDetails.setupSteps.map((item, i) => (
                                      <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                                        <span className="flex items-center justify-center w-5 h-5 rounded bg-wealth-900 text-gray-500 text-xs font-bold flex-shrink-0 border border-wealth-700">{i + 1}</span>
                                        {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                             </div>

                             {/* Right Column */}
                             <div className="space-y-8">
                                <div>
                                  <h5 className="font-serif font-bold text-white text-lg mb-4 pb-2 border-b border-wealth-700">Traffic & Promotion</h5>
                                  <ul className="space-y-2">
                                    {option.expandableDetails.trafficStrategy.map((item, i) => (
                                      <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                                        <ArrowRight className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                        {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                
                                <div className="bg-wealth-900 rounded-xl p-5 border border-wealth-700">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-400 text-xs uppercase tracking-wider font-bold">Time To First Result</span>
                                    <span className="text-white font-bold flex items-center gap-1">
                                      <Clock className="w-4 h-4 text-wealth-gold" />
                                      {option.expandableDetails.timeToFirstResults}
                                    </span>
                                  </div>
                                  <div className="text-xs text-gray-500 mt-2 pt-2 border-t border-wealth-800">
                                    Scaling Path: <span className="text-gray-300">{option.expandableDetails.scalingPath}</span>
                                  </div>
                                </div>
                             </div>
                          </div>

                          {/* 5 Ways to Promote This Now (NEW EXTENSION) */}
                          {option.promotionIdeas && option.promotionIdeas.length > 0 && (
                            <div className="mb-10 bg-gradient-to-br from-wealth-900 to-wealth-800 rounded-xl p-6 md:p-8 border border-wealth-700/50 relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-900/10 rounded-full blur-3xl pointer-events-none"></div>
                              
                              <div className="relative z-10 mb-6">
                                <h5 className="text-xl font-serif font-bold text-white flex items-center gap-2 mb-2">
                                  <Zap className="w-5 h-5 text-yellow-400 fill-current" />
                                  5 Ways to Promote This Now
                                </h5>
                                <p className="text-sm text-gray-400">
                                  Select an option below to generate a <span className="text-white font-bold">free AI promotional video</span> for your launch.
                                </p>
                              </div>

                              <div className="space-y-3">
                                {option.promotionIdeas.map((idea, idx) => {
                                  const uniqueId = `promo-${option.id}-${idx}`;
                                  const isLoading = isGeneratingVideo && generatingVideoId === uniqueId;
                                  
                                  return (
                                    <button
                                      key={idx}
                                      onClick={() => handleVideoGeneration(
                                        `Promotional video for ${option.title} in ${niche} niche. Hook: ${idea.hook}. Format: ${idea.format}. Outcome: ${idea.outcome}.`,
                                        `Promotion for ${option.title}: ${idea.hook}`,
                                        uniqueId
                                      )}
                                      disabled={isGeneratingVideo}
                                      className="w-full text-left group bg-wealth-950/50 hover:bg-wealth-800 border border-wealth-700 hover:border-wealth-gold/50 rounded-lg p-4 flex flex-col md:flex-row md:items-center gap-4 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                      <div className="flex-shrink-0">
                                        <span className="inline-block px-3 py-1 rounded bg-wealth-900 text-wealth-gold text-xs font-bold border border-wealth-800">
                                          Option {idx + 1}
                                        </span>
                                      </div>
                                      <div className="flex-grow">
                                        <div className="flex items-center gap-2 mb-1">
                                          <span className="text-sm font-bold text-white">{idea.format}</span>
                                          <span className="text-gray-600 text-xs">•</span>
                                          <span className="text-xs text-emerald-400 font-medium">{idea.outcome}</span>
                                        </div>
                                        <p className="text-sm text-gray-400 italic group-hover:text-gray-300 transition-colors">"{idea.hook}"</p>
                                      </div>
                                      <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-xs font-bold text-wealth-gold">
                                        {isLoading ? (
                                          <span className="flex items-center gap-2 animate-pulse">
                                            Generating <Loader2 className="w-4 h-4 animate-spin" />
                                          </span>
                                        ) : (
                                          <span className="flex items-center gap-2">
                                            Generate Video <Video className="w-4 h-4" />
                                          </span>
                                        )}
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* CTA Area */}
                          <div className="bg-wealth-900 rounded-xl p-6 border border-wealth-700 flex flex-col md:flex-row items-center justify-between gap-6">
                             <div className="text-center md:text-left">
                               <h5 className="font-bold text-white text-lg mb-1">Ready to build this?</h5>
                               <p className="text-gray-400 text-sm">We can help you set up the tech and launch this offer.</p>
                             </div>
                             <button 
                               onClick={() => handleExecute(option)}
                               className="flex items-center gap-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-emerald-900/50"
                             >
                               <Play className="w-5 h-5 fill-current" />
                               {option.expandableDetails.executionCTA}
                             </button>
                          </div>

                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Post-Strategy Content Execution Section */}
            {result.contentIdeas && result.contentIdeas.length > 0 && (
              <div className="bg-wealth-800 border border-wealth-700 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-white mb-2 flex items-center gap-2">
                      <Sparkles className="w-6 h-6 text-purple-400" />
                      Accelerate Your First Sale
                    </h3>
                    <p className="text-gray-300 max-w-xl">
                      Don't just plan—execute. Select a content angle below to <span className="text-white font-bold">generate a viral video asset</span> instantly.
                    </p>
                  </div>
                  <div className="text-right hidden md:block">
                     <div className="inline-block bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 text-sm font-semibold">
                        AI Video Generator Active
                     </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  {result.contentIdeas.map((idea, index) => {
                    const uniqueId = `content-${idea.id}`;
                    const isLoading = isGeneratingVideo && generatingVideoId === uniqueId;

                    return (
                      <button
                        key={idea.id}
                        onClick={() => handleVideoGeneration(
                          `Social media content about ${idea.topic} for ${niche} niche. Hook: ${idea.hook}. Format: ${idea.format}.`,
                          `Content Idea: ${idea.topic} - ${idea.hook}`,
                          uniqueId
                        )}
                        disabled={isGeneratingVideo}
                        className="group flex flex-col md:flex-row md:items-center gap-4 bg-wealth-900 hover:bg-wealth-750 p-5 rounded-xl border border-wealth-700 hover:border-purple-500/50 transition-all duration-300 text-left disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <div className="flex-shrink-0 flex items-center gap-3 md:w-48">
                          <div className="w-8 h-8 rounded-full bg-wealth-800 border border-wealth-700 flex items-center justify-center text-sm font-bold text-gray-500 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                            {index + 1}
                          </div>
                          <span className="font-bold text-gray-400 group-hover:text-white transition-colors">{idea.format}</span>
                        </div>
                        
                        <div className="flex-grow">
                          <div className="text-sm text-purple-400 font-semibold mb-1 uppercase tracking-wider">{idea.topic}</div>
                          <div className="text-white italic">"{idea.hook}"</div>
                        </div>
                        
                        <div className="flex-shrink-0 mt-4 md:mt-0 flex items-center gap-2 text-gray-500 group-hover:text-green-400 transition-colors font-medium text-sm">
                           {isLoading ? (
                             <span className="flex items-center gap-2 animate-pulse text-purple-400">
                               Creating... <Loader2 className="w-5 h-5 animate-spin" />
                             </span>
                           ) : (
                             <span className="flex items-center gap-2">
                               Generate Video <Video className="w-5 h-5" />
                             </span>
                           )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
      
      {/* Video Modal */}
      <VideoModal 
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        videoUrl={videoBlobUrl}
        promptDetails={currentPromptDetails}
        videoUri={currentVideoUri}
      />
    </div>
  );
};