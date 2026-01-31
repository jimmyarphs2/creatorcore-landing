export interface ExpandableDetails {
  whatItIs: string;
  whoItIsFor: string;
  problemSolved: string;
  coreOfferStructure: string[];
  setupSteps: string[];
  techStack: string[];
  trafficStrategy: string[];
  conversionFlow: string[];
  timeToFirstResults: string;
  scalingPath: string;
  executionCTA: string;
}

export interface PromotionIdea {
  format: string;
  hook: string;
  description: string;
  outcome: string;
}

export interface StrategyOption {
  id: string;
  title: string;
  oneLineValue: string;
  priceRange: string;
  expandableDetails: ExpandableDetails;
  promotionIdeas: PromotionIdea[];
}

export interface ContentIdea {
  id: string;
  format: string;
  topic: string;
  hook: string;
}

export interface AiAnalysisResult {
  strategyTitle: string;
  options: StrategyOption[];
  contentIdeas: ContentIdea[];
}

export interface CalculatorState {
  followers: number;
  conversionRate: number;
  price: number;
}