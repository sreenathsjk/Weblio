export type Category = 
  | 'Full Websites'
  | 'Web Apps'
  | 'Mobile Apps'
  | 'Templates & UI Kits'
  | 'Scripts & Tools'
  | 'Source Code';

export type LicenseType = 'Single Project' | 'Extended / Commercial' | 'Unrestricted Resell';

export type UserRole = 'seller' | 'buyer';

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  role: UserRole;
  avatar: string;
  joinedAt: string;
  verifiedSeller?: boolean;
  bio?: string;
  salesCount?: number;
  rating?: number;
}

export interface LicenseOption {
  type: LicenseType;
  price: number;
  description: string;
}

export interface SafetyScanResult {
  scannedAt: string;
  status: 'passed' | 'review_required' | 'failed';
  malwareCheck: 'clean' | 'flagged';
  checksumSha256: string;
  fileCount: number;
  archiveSizeMb: number;
  detectedFiles: string[];
  findings: string[];
  executableCheck: 'clean' | 'warning';
  matchedDeclaredContent: boolean;
}

export interface Review {
  id: string;
  productId: string;
  buyerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  verifiedPurchase: boolean;
}

export interface PreSaleQuestion {
  id: string;
  productId: string;
  askerName: string;
  question: string;
  askedAt: string;
  answer?: string;
  answeredAt?: string;
}

export interface Product {
  id: string;
  title: string;
  tagline: string;
  category: Category;
  description: string;
  price: number; // Base single project price
  licenses: LicenseOption[];
  techStack: string[];
  sellerId: string;
  sellerName: string;
  sellerRating: number;
  sellerSalesCount: number;
  sellerResponseTime: string;
  liveDemoUrl?: string;
  previewImages: string[];
  uploadedFileName: string;
  fileSizeMb: number;
  safetyScan: SafetyScanResult;
  status: 'active' | 'under_review' | 'rejected';
  salesCount: number;
  rating: number;
  reviewCount: number;
  createdAt: string;
  featured?: boolean;
  codeHighlights?: string[];
  installationInstructions?: string;
}

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  category: Category;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  licenseType: LicenseType;
  amountPaid: number;
  platformFee: number;
  sellerEarnings: number;
  purchasedAt: string;
  paymentMethod: 'Razorpay UPI' | 'Credit Card' | 'NetBanking';
  licenseKey: string;
  downloadToken: string;
  downloadTokenExpiresAt: string;
  downloadCount: number;
  maxDownloadsAllowed: number;
  downloadLogs: {
    downloadedAt: string;
    ipAddress: string;
    userAgent: string;
  }[];
  disputeStatus?: 'none' | 'pending' | 'resolved_refunded' | 'rejected';
  disputeReason?: string;
}

export interface SellerPayout {
  id: string;
  sellerId: string;
  amount: number;
  method: 'UPI' | 'Bank Transfer';
  accountDetails: string;
  requestedAt: string;
  status: 'pending' | 'hold_period' | 'paid' | 'rejected';
  estimatedAvailableAt: string;
}

export interface Dispute {
  id: string;
  orderId: string;
  buyerEmail: string;
  reason: string;
  createdAt: string;
  status: 'pending' | 'resolved_refunded' | 'rejected';
}

export interface AICodeAnalysis {
  techStackScore: number;
  codeQualityScore: number;
  securityRating: string;
  architectureType: string;
  summary: string;
  pros: string[];
  potentialConsiderations: string[];
  setupEffortMinutes: number;
}
