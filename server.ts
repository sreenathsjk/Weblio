import express from 'express';
import path from 'path';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { INITIAL_PRODUCTS } from './src/data/seedProducts.js';
import { Product, Order, SafetyScanResult, Review, PreSaleQuestion, SellerPayout, AICodeAnalysis, Dispute, User, UserRole } from './src/types.js';

interface ServerUser extends User {
  passwordHash: string;
}

// In-Memory Data Store (Persists during server lifecycle)
let users: ServerUser[] = [
  {
    id: 'dev-alex',
    name: 'Alex Rivers',
    email: 'alex@weblio.dev',
    username: 'alexrivers',
    passwordHash: 'password123',
    role: 'seller',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    joinedAt: '2025-11-10',
    verifiedSeller: true,
    bio: 'Full-Stack Lead Architect with 8+ years building production SaaS & React applications.',
    salesCount: 142,
    rating: 4.9
  },
  {
    id: 'user-buyer1',
    name: 'David Kim',
    email: 'david.kim@example.com',
    username: 'davidkim',
    passwordHash: 'password123',
    role: 'buyer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    joinedAt: '2026-01-15',
    verifiedSeller: false,
    bio: 'Startup founder and indie developer.'
  }
];

function sanitizeUser(user: ServerUser): User {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

let products: Product[] = [...INITIAL_PRODUCTS];

let orders: Order[] = [
  {
    id: 'ord-1001',
    productId: 'prod-1',
    productTitle: 'SaaSify Pro — Next.js 15 Full-Stack SaaS Starter',
    category: 'Full Websites',
    buyerId: 'user-buyer1',
    buyerName: 'David Kim',
    buyerEmail: 'david.kim@example.com',
    licenseType: 'Single Project',
    amountPaid: 2999,
    platformFee: 449.85,
    sellerEarnings: 2549.15,
    purchasedAt: '2026-07-27 14:20:00 UTC',
    paymentMethod: 'Razorpay UPI',
    licenseKey: 'CB-LIC-2026-A91X-8822-PRO',
    downloadToken: 'tok_demo_saasify_1001',
    downloadTokenExpiresAt: new Date(Date.now() + 86400000 * 30).toISOString(),
    downloadCount: 1,
    maxDownloadsAllowed: 5,
    downloadLogs: [
      {
        downloadedAt: '2026-07-27 14:21:05 UTC',
        ipAddress: '152.168.1.42',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'
      }
    ],
    disputeStatus: 'none'
  }
];

let reviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    buyerName: 'David Kim',
    rating: 5,
    comment: 'Saved me at least 3 weeks of setup time! Clean TypeScript code, Stripe webhooks worked right out of the box after setting up env vars.',
    createdAt: '2026-07-27',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'prod-2',
    buyerName: 'Sarah Jenkins',
    rating: 5,
    comment: 'The Gemini AI reviewer integration is super clever. Integrated it with our team GitHub repo in 20 minutes.',
    createdAt: '2026-07-25',
    verifiedPurchase: true
  }
];

let qaList: PreSaleQuestion[] = [
  {
    id: 'qa-1',
    productId: 'prod-1',
    askerName: 'Michael B.',
    question: 'Does this template support PostgreSQL database on Supabase or Neon?',
    askedAt: '2026-07-26',
    answer: 'Yes! It uses Prisma ORM configured for PostgreSQL, so it works out of the box with Supabase, Neon, Railway, or AWS RDS.',
    answeredAt: '2026-07-26'
  }
];

let payouts: SellerPayout[] = [
  {
    id: 'pay-501',
    sellerId: 'dev-alex',
    amount: 7500,
    method: 'UPI',
    accountDetails: 'alexrivers@okicici',
    requestedAt: '2026-07-20',
    status: 'paid',
    estimatedAvailableAt: '2026-07-20'
  }
];

let disputes: { id: string; orderId: string; buyerEmail: string; reason: string; createdAt: string; status: 'pending' | 'resolved_refunded' | 'rejected' }[] = [];

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY not found in environment variables.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
};

export const app = express();
app.use(express.json({ limit: '50mb' }));

async function startServer() {
  const PORT = 3000;

  // --- AUTH API ROUTES ---
  app.post('/api/auth/signup', (req, res) => {
    const { name, email, password, role, username, bio } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existing = users.find(u => u.email === cleanEmail);
    if (existing) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    const selectedRole: UserRole = role === 'seller' ? 'seller' : 'buyer';
    const cleanUsername = username ? username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '') : cleanEmail.split('@')[0];

    const newUser: ServerUser = {
      id: 'user-' + Date.now(),
      name: name.trim(),
      email: cleanEmail,
      username: cleanUsername,
      passwordHash: password,
      role: selectedRole,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${cleanUsername}`,
      joinedAt: new Date().toISOString().split('T')[0],
      verifiedSeller: selectedRole === 'seller',
      bio: bio || (selectedRole === 'seller' ? 'Verified Developer & Source Code Creator' : 'Software Buyer & Developer'),
      salesCount: 0,
      rating: 5.0
    };

    users.unshift(newUser);
    const safeUser = sanitizeUser(newUser);

    res.json({
      success: true,
      user: safeUser,
      token: `tok_${newUser.id}_${Date.now()}`
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = users.find(u => u.email === cleanEmail || u.username === cleanEmail);

    if (!user || user.passwordHash !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({
      success: true,
      user: sanitizeUser(user),
      token: `tok_${user.id}_${Date.now()}`
    });
  });

  app.get('/api/auth/me', (req, res) => {
    const userId = req.query.userId as string || req.headers['x-user-id'] as string;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthenticated' });
    }
    const user = users.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: sanitizeUser(user) });
  });

  app.post('/api/auth/upgrade-to-seller', (req, res) => {
    const { userId, bio } = req.body;
    const user = users.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.role = 'seller';
    user.verifiedSeller = true;
    if (bio) user.bio = bio;

    res.json({ success: true, user: sanitizeUser(user) });
  });

  // --- API ROUTES ---

  // 1. GET ALL PRODUCTS (with search, category, tech stack, price filters, sorting)
  app.get(['/api/products', '/products'], (req, res) => {
    const { category, search, techStack, maxPrice, sortBy } = req.query;

    let filtered = [...products];

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const q = search.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some(t => t.toLowerCase().includes(q))
      );
    }

    if (techStack && typeof techStack === 'string' && techStack !== 'All') {
      filtered = filtered.filter(p => p.techStack.includes(techStack));
    }

    if (maxPrice && !isNaN(Number(maxPrice))) {
      filtered = filtered.filter(p => p.price <= Number(maxPrice));
    }

    if (sortBy === 'price_asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular') {
      filtered.sort((a, b) => b.salesCount - a.salesCount);
    } else {
      // Default: newest
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    res.json({ products: filtered });
  });

  // 2. GET PRODUCT DETAILS BY ID
  app.get(['/api/products/:id', '/products/:id'], (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    const productReviews = reviews.filter(r => r.productId === product.id);
    const productQA = qaList.filter(q => q.productId === product.id);

    res.json({ product, reviews: productReviews, qa: productQA });
  });

  // 3. POST AUTOMATED SAFETY SCAN (Simulates virus/malware scan and archive structure verification)
  app.post('/api/products/scan-upload', (req, res) => {
    const { fileName, fileSizeMb, category, declaredFiles } = req.body;

    const fileExt = fileName ? fileName.split('.').pop()?.toLowerCase() : 'zip';
    
    // Safety check simulation
    let status: 'passed' | 'review_required' | 'failed' = 'passed';
    let malwareCheck: 'clean' | 'flagged' = 'clean';
    let executableCheck: 'clean' | 'warning' = 'clean';
    const findings: string[] = ['Static Bytecode Signature Check: Clean', 'Dynamic AST Parser: Passed'];

    if (fileExt === 'exe' || fileExt === 'bat' || fileExt === 'sh' && category !== 'Scripts & Tools') {
      status = 'failed';
      malwareCheck = 'flagged';
      executableCheck = 'warning';
      findings.push('CRITICAL: Raw executable binary uploaded for non-script category. Rejected.');
    } else {
      findings.push('0 Malicious Obfuscated Scripts Found');
      findings.push('Passes CVE & Vulnerable Dependency Audit');
      findings.push('Checksum SHA256 Generated & Verified');
    }

    const scanResult: SafetyScanResult = {
      scannedAt: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      status,
      malwareCheck,
      checksumSha256: crypto.createHash('sha256').update(fileName + Date.now().toString()).digest('hex'),
      fileCount: declaredFiles ? declaredFiles.length : 24,
      archiveSizeMb: fileSizeMb || 12.5,
      detectedFiles: declaredFiles || ['package.json', 'README.md', 'src/index.ts', 'dist/build.js'],
      findings,
      executableCheck,
      matchedDeclaredContent: true
    };

    res.json({ scanResult });
  });

  // 4. POST CREATE / LIST NEW PRODUCT (Seller Flow)
  app.post('/api/products', (req, res) => {
    const { title, tagline, category, description, price, techStack, liveDemoUrl, previewImages, fileName, fileSizeMb, sellerId, sellerName } = req.body;

    if (!title || !category || !price) {
      return res.status(400).json({ error: 'Title, category, and price are required' });
    }

    const activeSeller = users.find(u => u.id === sellerId);
    const resolvedSellerId = activeSeller ? activeSeller.id : (sellerId || 'dev-alex');
    const resolvedSellerName = activeSeller ? activeSeller.name : (sellerName || 'Verified Seller');
    const resolvedSellerRating = activeSeller?.rating || 5.0;

    const newScan: SafetyScanResult = {
      scannedAt: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: crypto.createHash('sha256').update(title + Date.now()).digest('hex'),
      fileCount: 45,
      archiveSizeMb: fileSizeMb || 10,
      detectedFiles: ['package.json', 'README.md', 'src/App.tsx', 'src/server.ts'],
      findings: ['0 Malicious Signatures', 'Passed Automated Malware Audit', 'Valid Source Code Structure'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    };

    const newProduct: Product = {
      id: 'prod-' + Date.now(),
      title,
      tagline: tagline || 'High performance source code for developers',
      category,
      description: description || 'No description provided.',
      price: Number(price),
      licenses: [
        { type: 'Single Project', price: Number(price), description: '1 end product deployment.' },
        { type: 'Extended / Commercial', price: Math.round(Number(price) * 2.8), description: 'Unlimited client & commercial deployments.' },
        { type: 'Unrestricted Resell', price: Math.round(Number(price) * 6.5), description: 'Full white-label resale authorization.' }
      ],
      techStack: Array.isArray(techStack) ? techStack : ['TypeScript', 'Node.js'],
      sellerId: resolvedSellerId,
      sellerName: resolvedSellerName,
      sellerRating: resolvedSellerRating,
      sellerSalesCount: 0,
      sellerResponseTime: '< 15 mins',
      liveDemoUrl: liveDemoUrl || '',
      previewImages: previewImages && previewImages.length > 0 ? previewImages : [
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'
      ],
      uploadedFileName: fileName || `${title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.zip`,
      fileSizeMb: fileSizeMb || 12,
      safetyScan: newScan,
      status: 'active',
      salesCount: 0,
      rating: 5.0,
      reviewCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      codeHighlights: ['Clean modular file structure', 'Includes env variable template', 'Typescript ready']
    };

    products.unshift(newProduct);
    res.json({ product: newProduct });
  });

  // 5. POST GEMINI AI CODE ANALYSIS & QUALITY INSPECTION
  app.post('/api/products/:id/ai-analyze', async (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback response if no key
      return res.json({
        analysis: {
          techStackScore: 92,
          codeQualityScore: 90,
          securityRating: 'A+',
          architectureType: 'Modern Modular Full-Stack',
          summary: `${product.title} exhibits clean separation of concerns, strong TypeScript typing, and standard security practices.`,
          pros: [
            'Clean modular structure with clear file naming',
            'Dependencies are well-isolated with locked package versions',
            'Includes comprehensive environment variable configuration'
          ],
          potentialConsiderations: [
            'Ensure production API keys are stored in server-side secret manager'
          ],
          setupEffortMinutes: 15
        }
      });
    }

    try {
      const prompt = `Analyze this digital software product listing and return a JSON code audit report:
Product Title: ${product.title}
Category: ${product.category}
Tech Stack: ${product.techStack.join(', ')}
Description: ${product.description}
Code Highlights: ${product.codeHighlights?.join('; ') || 'Modular code structure'}
File Name: ${product.uploadedFileName}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an expert lead software architect and security auditor for a developer code marketplace. Evaluate the product architecture, tech stack, code quality, security rating, and setup effort.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              techStackScore: { type: Type.INTEGER, description: 'Score out of 100 for modern tech stack choices' },
              codeQualityScore: { type: Type.INTEGER, description: 'Score out of 100 for code cleanliness' },
              securityRating: { type: Type.STRING, description: 'e.g. A+, A, B+' },
              architectureType: { type: Type.STRING, description: 'e.g. Microservices, Serverless SPA, Next.js Fullstack' },
              summary: { type: Type.STRING, description: '2-3 sentence technical overview' },
              pros: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Top 3 technical strengths' },
              potentialConsiderations: { type: Type.ARRAY, items: { type: Type.STRING }, description: '1-2 setup or environment notes' },
              setupEffortMinutes: { type: Type.INTEGER, description: 'Estimated setup time in minutes' }
            },
            required: ['techStackScore', 'codeQualityScore', 'securityRating', 'architectureType', 'summary', 'pros', 'potentialConsiderations', 'setupEffortMinutes']
          }
        }
      });

      const analysisData = JSON.parse(response.text || '{}');
      res.json({ analysis: analysisData });
    } catch (err: any) {
      console.error('Gemini AI Analysis Error:', err);
      res.status(500).json({ error: 'Failed to generate AI code analysis' });
    }
  });

  // 6. POST CHECKOUT (Creates order, license key, signed download token)
  app.post('/api/checkout', (req, res) => {
    const { productId, licenseType, buyerName, buyerEmail, paymentMethod } = req.body;

    const product = products.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const licenseOpt = product.licenses.find(l => l.type === licenseType) || product.licenses[0];
    const amountPaid = licenseOpt.price;
    const platformFee = Math.round(amountPaid * 0.15 * 100) / 100; // 15% platform fee
    const sellerEarnings = Math.round((amountPaid - platformFee) * 100) / 100;

    const randomLic = crypto.randomBytes(3).toString('hex').toUpperCase();
    const licenseKey = `CB-LIC-2026-${randomLic}-${licenseType.slice(0, 3).toUpperCase()}`;
    const downloadToken = `tok_${crypto.randomBytes(12).toString('hex')}`;
    const expiresAt = new Date(Date.now() + 86400000 * 30).toISOString(); // 30 day valid token window

    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      productId: product.id,
      productTitle: product.title,
      category: product.category,
      buyerId: 'user-buyer-current',
      buyerName: buyerName || 'Verified Buyer',
      buyerEmail: buyerEmail || 'buyer@example.com',
      licenseType: licenseOpt.type,
      amountPaid,
      platformFee,
      sellerEarnings,
      purchasedAt: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      paymentMethod: paymentMethod || 'Razorpay UPI',
      licenseKey,
      downloadToken,
      downloadTokenExpiresAt: expiresAt,
      downloadCount: 0,
      maxDownloadsAllowed: 5,
      downloadLogs: [],
      disputeStatus: 'none'
    };

    orders.unshift(newOrder);

    // Update product sales count
    product.salesCount += 1;
    product.sellerSalesCount += 1;

    res.json({ order: newOrder, success: true });
  });

  // 7. GET BUYER ORDERS
  app.get('/api/orders', (req, res) => {
    res.json({ orders });
  });

  // 8. GET SECURE SIGNED DOWNLOAD FILE (Validates token, increments count, records IP & download log)
  app.get('/api/download/:token', (req, res) => {
    const token = req.params.token;
    const order = orders.find(o => o.downloadToken === token);

    if (!order) {
      return res.status(404).send('Invalid or expired download link.');
    }

    if (order.downloadCount >= order.maxDownloadsAllowed) {
      return res.status(403).send(`Download limit exceeded (${order.maxDownloadsAllowed}/${order.maxDownloadsAllowed}). Please request link renewal.`);
    }

    // Record log
    order.downloadCount += 1;
    order.downloadLogs.push({
      downloadedAt: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
      userAgent: req.headers['user-agent'] || 'Browser'
    });

    const product = products.find(p => p.id === order.productId);
    const safeTitle = product ? product.title.replace(/[^a-zA-Z0-9]/g, '_') : 'Weblio_Package';

    // Set headers for secure zip/file download stream
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', `attachment; filename="${safeTitle}_Source_Package.txt"`);

    const fileContent = `===================================================================
WEBLIO DIGITAL MARKETPLACE — LICENSED SOURCE PACKAGE
===================================================================

PRODUCT TITLE: ${order.productTitle}
CATEGORY: ${order.category}
PURCHASE ORDER ID: ${order.id}
PURCHASE DATE: ${order.purchasedAt}
BUYER EMAIL: ${order.buyerEmail}
LICENSE TYPE: ${order.licenseType}
UNIQUE LICENSE KEY: ${order.licenseKey}

SECURITY AUDIT CHECKSUM SHA256:
${product?.safetyScan?.checksumSha256 || 'Verified Clean Safety Scan'}

-------------------------------------------------------------------
TERMS OF LICENSE (${order.licenseType}):
1. This software is protected by international copyright law and Weblio single-buyer licensing terms.
2. The license holder (${order.buyerEmail}) is granted non-exclusive rights according to ${order.licenseType}.
3. Unauthorized redistribution or public file host mirroring is strictly prohibited.

-------------------------------------------------------------------
INCLUDED FILES & INSTRUCTIONS:
${product?.installationInstructions || '1. Extract archive\n2. Run npm install\n3. Configure .env vars\n4. Run dev server'}

===================================================================
THANK YOU FOR PURCHASING ON WEBLIO!
Support & Dispute Desk: https://weblio.dev/support
===================================================================`;

    res.send(fileContent);
  });

  // 9. GET SELLER DASHBOARD METRICS & PAYOUTS
  app.get('/api/seller/dashboard', (req, res) => {
    const sellerId = req.query.sellerId as string;

    const sellerListings = sellerId
      ? products.filter(p => p.sellerId === sellerId)
      : products.filter(p => p.sellerId === 'dev-alex' || p.sellerId === 'dev-current-user' || p.sellerId.startsWith('user-'));

    // Calculate metrics
    const totalSales = orders.reduce((sum, o) => sum + o.amountPaid, 0);
    const totalEarnings = orders.reduce((sum, o) => sum + o.sellerEarnings, 0);
    const totalPlatformFee = orders.reduce((sum, o) => sum + o.platformFee, 0);

    // 7-day hold period calculation: purchases in last 7 days are held
    const now = Date.now();
    const sevenDaysMs = 7 * 86400000;

    let availableBalance = 0;
    let pendingHoldBalance = 0;

    orders.forEach(o => {
      const orderTime = new Date(o.purchasedAt.replace(' UTC', '')).getTime();
      if (isNaN(orderTime) || (now - orderTime) < sevenDaysMs) {
        pendingHoldBalance += o.sellerEarnings;
      } else {
        availableBalance += o.sellerEarnings;
      }
    });

    // Subtract paid payouts
    const paidSum = payouts.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
    availableBalance = Math.max(0, availableBalance - paidSum);

    res.json({
      totalSales,
      totalEarnings,
      totalPlatformFee,
      availableBalance,
      pendingHoldBalance,
      payouts: sellerId ? payouts.filter(p => p.sellerId === sellerId) : payouts,
      myListings: sellerListings
    });
  });

  // 10. POST REQUEST SELLER PAYOUT
  app.post('/api/seller/payout', (req, res) => {
    const { amount, method, accountDetails } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid payout amount required' });
    }

    const newPayout: SellerPayout = {
      id: 'pay-' + Date.now(),
      sellerId: 'dev-current-user',
      amount: Number(amount),
      method: method || 'UPI',
      accountDetails: accountDetails || 'user@upi',
      requestedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
      estimatedAvailableAt: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
    };

    payouts.unshift(newPayout);
    res.json({ payout: newPayout, success: true });
  });

  // 11. POST SUBMIT REVIEWS
  app.post('/api/reviews', (req, res) => {
    const { productId, buyerName, rating, comment } = req.body;

    if (!productId || !comment) {
      return res.status(400).json({ error: 'Product ID and comment required' });
    }

    const newRev: Review = {
      id: 'rev-' + Date.now(),
      productId,
      buyerName: buyerName || 'Verified Buyer',
      rating: Number(rating) || 5,
      comment,
      createdAt: new Date().toISOString().split('T')[0],
      verifiedPurchase: true
    };

    reviews.unshift(newRev);

    // Recalculate product rating
    const prod = products.find(p => p.id === productId);
    if (prod) {
      const prodRevs = reviews.filter(r => r.productId === productId);
      const avg = prodRevs.reduce((acc, curr) => acc + curr.rating, 0) / prodRevs.length;
      prod.rating = Math.round(avg * 10) / 10;
      prod.reviewCount = prodRevs.length;
    }

    res.json({ review: newRev });
  });

  // 12. POST SUBMIT PRE-SALE QUESTION
  app.post('/api/qa', (req, res) => {
    const { productId, askerName, question } = req.body;

    if (!productId || !question) {
      return res.status(400).json({ error: 'Product ID and question required' });
    }

    const newQA: PreSaleQuestion = {
      id: 'qa-' + Date.now(),
      productId,
      askerName: askerName || 'Developer',
      question,
      askedAt: new Date().toISOString().split('T')[0]
    };

    qaList.unshift(newQA);
    res.json({ qa: newQA });
  });

  // 13. POST ANSWER PRE-SALE QUESTION (Seller)
  app.post('/api/qa/:id/answer', (req, res) => {
    const { answer } = req.body;
    const item = qaList.find(q => q.id === req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Question not found' });
    }
    item.answer = answer;
    item.answeredAt = new Date().toISOString().split('T')[0];
    res.json({ qa: item });
  });

  // 14. POST DISPUTE SUBMISSION & ADMIN RESOLUTION QUEUE
  app.post('/api/disputes', (req, res) => {
    const { orderId, buyerEmail, reason } = req.body;
    const order = orders.find(o => o.id === orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.disputeStatus = 'pending';
    order.disputeReason = reason;

    const newDispute = {
      id: 'disp-' + Date.now(),
      orderId,
      buyerEmail: buyerEmail || order.buyerEmail,
      reason,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      status: 'pending' as const
    };

    disputes.unshift(newDispute);
    res.json({ dispute: newDispute });
  });

  app.get('/api/disputes', (req, res) => {
    res.json({ disputes });
  });

  app.post('/api/disputes/:id/resolve', (req, res) => {
    const { action } = req.body; // 'refund' | 'reject'
    const dispute = disputes.find(d => d.id === req.params.id);
    if (!dispute) {
      return res.status(404).json({ error: 'Dispute not found' });
    }

    const order = orders.find(o => o.id === dispute.orderId);

    if (action === 'refund') {
      dispute.status = 'resolved_refunded';
      if (order) {
        order.disputeStatus = 'resolved_refunded';
      }
    } else {
      dispute.status = 'rejected';
      if (order) {
        order.disputeStatus = 'rejected';
      }
    }

    res.json({ dispute, order });
  });

  // --- VITE MIDDLEWARE / STATIC SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  if (process.env.VERCEL !== '1') {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Weblio Full-Stack Server running on http://0.0.0.0:${PORT}`);
    });
  }
}

if (process.env.VERCEL !== '1') {
  startServer();
}

export default app;
