export interface AffiliateProgram {
  id: string;
  rawUrl: string;
  domain: string;
  companyName: string;
  logo: string;
  tagline: string;
  description: string;
  commissionType: 'CPA' | 'RevShare' | 'Hybrid' | 'CPL' | 'Unknown';
  commissionAmount: string;
  cookieWindow: string;
  payoutMethods: string[];
  minimumPayout: string;
  approvalTime: string;
  pros: string[];
  cons: string[];
  verticals: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  createdAt: string;
  clicks: number;
  isFeatured?: boolean;
}

export interface EnrichmentResponse {
  companyName: string;
  logo: string;
  tagline: string;
  description: string;
  commissionType: 'CPA' | 'RevShare' | 'Hybrid' | 'CPL' | 'Unknown';
  commissionAmount: string;
  cookieWindow: string;
  payoutMethods: string[];
  minimumPayout: string;
  approvalTime: string;
  pros: string[];
  cons: string[];
  verticals: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  role: 'admin' | 'user';
  status: 'active' | 'suspended';
  joinedAt: string;
}