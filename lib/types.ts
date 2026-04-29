export interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  companyName: string | null;
  websiteUrl: string;
  tokenBalance: number;
  isAdmin?: boolean;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface SubscriptionTier {
  id: string;
  name: string;
  displayName: string;
  description: string;
  price: string; // Decimal returned as string from backend
  freemiusPlanId?: string | null;
  freemiusPricingId?: string | null;
  videosPerMonth: number;
  textsPerMonth: number;
  tokenAllocation: number;
  hasAllTemplates: boolean;
  hasCustomPrompts: boolean;
  hasPriorityProcessing: boolean;
  isActive?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Subscription {
  id: string;
  status: 'active' | 'cancelled' | 'expired' | 'past_due';
  tier: SubscriptionTier;
  freemiusInstallId?: string | null;
  freemiusUserId?: string | null;
  freemiusLicenseId?: string | null;
  freemiusPlanId?: string | null;
  licenseKey?: string | null;
  currentPeriodStart: string;
  currentPeriodEnd: string;
}

export interface UsageStats {
  currentPeriod: {
    tokenBalance: number;
    tokenAllocation: number;
    tokensUsed: number;
    tokenPercentUsed: number;
    videosGenerated: number;
    videosLimit: number;
    videosRemaining: number;
    videosPercentUsed: number;
    textsGenerated: number;
    textsLimit: number;
    textsRemaining: number;
    textsPercentUsed: number;
    periodStart: string;
    periodEnd: string;
    daysRemaining: number;
  };
  subscription?: {
    tierName: string;
    tierDisplayName: string;
    status: string;
  };
  history: {
    totalVideosAllTime: number;
    totalTextsAllTime: number;
    totalSuccessful: number;
    totalFailed: number;
  };
}

export interface VideoGeneration {
  id: string;
  templateId?: string | null;
  template?: {
    id: string;
    name: string;
  } | null;
  productTitle: string;
  productDescription: string;
  productImageUrl: string;
  promptUsed: string;
  customPrompt: string | null;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  videoUrl: string | null;
  errorMessage: string | null;
  createdAt: string;
  processingStartedAt?: string | null;
  completedAt: string | null;
}

export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  promptText: string;
  category: string;
  tier: 'basic' | 'premium';
  thumbnailUrl: string | null;
  exampleVideoUrl: string | null;
}
