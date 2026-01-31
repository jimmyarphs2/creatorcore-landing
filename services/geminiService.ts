import { GoogleGenAI, Type } from "@google/genai";
import { AiAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMonetizationStrategy = async (
  niche: string,
  followerCount: string
): Promise<AiAnalysisResult> => {
  try {
    const prompt = `
      You are an elite monetization intelligence engine designed for CreatorCore.
      Your role is to think like a revenue strategist, a digital product architect, and a growth operator.
      Your objective is to generate clear, executable, high-leverage monetization strategies that creators, founders, influencers, and community owners can implement immediately.

      🎯 CORE OBJECTIVE
      Power the Free Monetization Strategy Audit experience:
      “See exactly what you could sell on your CreatorCore platform — and how to implement it step by step.”
      This is not an idea generator. This is an execution-first monetization engine.

      📥 INPUT
      Niche: "${niche}"
      Audience Size: ${followerCount}

      📤 OUTPUT REQUIREMENTS (STRICT)
      1. Monetization Options: Always generate 3 monetization options.
      2. Expandable Breakdown (MANDATORY): Detailed execution breakdown for each option.
      3. Promotion Ideas (MANDATORY): For EACH option, generate exactly 5 smart, niche-aware promotion ideas (Ways to Promote This Now) with format, hook, description, and outcome.
      4. General Content Ideas: Generate 5 general social media content ideas for the overall brand.
      5. Intelligence Rules: Think like a founder shipping fast. Optimize for speed to cash.

      Return the response as a JSON object matching the schema provided.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strategyTitle: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  oneLineValue: { type: Type.STRING },
                  priceRange: { type: Type.STRING },
                  expandableDetails: {
                    type: Type.OBJECT,
                    properties: {
                      whatItIs: { type: Type.STRING },
                      whoItIsFor: { type: Type.STRING },
                      problemSolved: { type: Type.STRING },
                      coreOfferStructure: { type: Type.ARRAY, items: { type: Type.STRING } },
                      setupSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                      techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
                      trafficStrategy: { type: Type.ARRAY, items: { type: Type.STRING } },
                      conversionFlow: { type: Type.ARRAY, items: { type: Type.STRING } },
                      timeToFirstResults: { type: Type.STRING },
                      scalingPath: { type: Type.STRING },
                      executionCTA: { type: Type.STRING },
                    },
                    required: ["whatItIs", "whoItIsFor", "problemSolved", "coreOfferStructure", "setupSteps", "techStack", "trafficStrategy", "conversionFlow", "timeToFirstResults", "scalingPath", "executionCTA"]
                  },
                  promotionIdeas: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        format: { type: Type.STRING, description: "e.g. Reel, TikTok, Story, Thread" },
                        hook: { type: Type.STRING, description: "Strong opening hook" },
                        description: { type: Type.STRING, description: "Simple execution description" },
                        outcome: { type: Type.STRING, description: "Direct outcome e.g. Lead, Sale" }
                      },
                      required: ["format", "hook", "description", "outcome"]
                    }
                  }
                },
                required: ["id", "title", "oneLineValue", "priceRange", "expandableDetails", "promotionIdeas"],
              },
            },
            contentIdeas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  format: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  hook: { type: Type.STRING }
                },
                required: ["id", "format", "topic", "hook"]
              }
            }
          },
          required: ["strategyTitle", "options", "contentIdeas"],
        },
      },
    });

    if (response.text) {
      const parsed = JSON.parse(response.text);
      // Defensive checks to ensure arrays exist
      if (parsed.options) {
        parsed.options = parsed.options.map((opt: any) => ({
          ...opt,
          expandableDetails: {
            ...opt.expandableDetails,
            coreOfferStructure: opt.expandableDetails?.coreOfferStructure || [],
            setupSteps: opt.expandableDetails?.setupSteps || [],
            techStack: opt.expandableDetails?.techStack || [],
            trafficStrategy: opt.expandableDetails?.trafficStrategy || [],
            conversionFlow: opt.expandableDetails?.conversionFlow || [],
          },
          promotionIdeas: Array.isArray(opt.promotionIdeas) ? opt.promotionIdeas : []
        }));
      }
      // Ensure contentIdeas exists
      if (!parsed.contentIdeas || !Array.isArray(parsed.contentIdeas)) {
        parsed.contentIdeas = [];
      }
      return parsed as AiAnalysisResult;
    }
    throw new Error("No response text");
  } catch (error) {
    console.error("Error generating strategy:", error);
    // Fallback data structure
    return {
      strategyTitle: "Strategy Audit (Fallback Mode)",
      options: [
        {
          id: "opt_fallback_1",
          title: "Private Membership Community",
          oneLineValue: "Recurring revenue from your top 100 fans",
          priceRange: "$19 - $49 / month",
          expandableDetails: {
            whatItIs: "A paid circle for superfans.",
            whoItIsFor: "Creators with high engagement but low ad revenue.",
            problemSolved: "Unpredictable income algorithms.",
            coreOfferStructure: ["Weekly Q&A", "Exclusive Content", "Member Chat"],
            setupSteps: ["Create Landing Page", "Set Pricing", "Invite 10 Beta Users"],
            techStack: ["CreatorCore"],
            trafficStrategy: ["Instagram Stories", "Email Blast"],
            conversionFlow: ["Social -> Landing Page -> Checkout"],
            timeToFirstResults: "7 Days",
            scalingPath: "Add tiered pricing",
            executionCTA: "Launch Beta Group"
          },
          promotionIdeas: [
             { format: "Instagram Reel", hook: "Stop doing this...", description: "Video explaining common mistake", outcome: "Leads" },
             { format: "Story", hook: "Ask me anything", description: "Q&A Sticker", outcome: "Engagement" },
             { format: "Twitter Thread", hook: "My journey...", description: "Personal story", outcome: "Trust" },
             { format: "Email", hook: "Open up...", description: "Announcement", outcome: "Sales" },
             { format: "Live", hook: "Join me now", description: "Live session", outcome: "Signups" }
          ]
        }
      ],
      contentIdeas: [
        {
          id: "idea_1",
          format: "Instagram Reel",
          topic: "Problem Awareness",
          hook: "Stop doing this if you want to grow..."
        }
      ]
    };
  }
};

export const generatePromotionalVideo = async (promptText: string): Promise<string> => {
  // Check/Prompt for API Key if using Veo (as per instructions)
  if ((window as any).aistudio && !(await (window as any).aistudio.hasSelectedApiKey())) {
     await (window as any).aistudio.openSelectKey();
  }
  
  // Re-initialize with latest key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Propagate errors (like 429 Quota) to the caller
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: `Cinematic promotional video for a social media ad. ${promptText}. High quality, professional lighting, engaging.`,
    config: {
      numberOfVideos: 1,
      resolution: '1080p',
      aspectRatio: '9:16' // Vertical for social
    }
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000));
    operation = await ai.operations.getVideosOperation({operation: operation});
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!videoUri) {
     throw new Error("Video generation completed but no URI was returned.");
  }
  
  return videoUri;
}
