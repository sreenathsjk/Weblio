import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'SaaSify Pro — Next.js 15 Full-Stack SaaS Starter',
    tagline: 'Complete production-ready SaaS template with Auth, Stripe, Dashboard, & Team Workspaces',
    category: 'Full Websites',
    description: 'SaaSify Pro is an enterprise-grade Next.js 15 & React 19 boilerplate built for speed and scaling. Includes server action APIs, Tailwind v4 styling, multi-tenant team management, dark mode, Stripe recurring billing with webhook handling, and PostgreSQL with Prisma ORM.',
    price: 2999,
    licenses: [
      { type: 'Single Project', price: 2999, description: 'Use for 1 end product or client website.' },
      { type: 'Extended / Commercial', price: 7999, description: 'Use in unlimited commercial SaaS projects or client builds.' },
      { type: 'Unrestricted Resell', price: 19999, description: 'Sell as your own white-label template or bundle.' }
    ],
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Stripe', 'PostgreSQL', 'Prisma'],
    sellerId: 'dev-alex',
    sellerName: 'Alex Rivers (Senior Stack Lead)',
    sellerRating: 4.9,
    sellerSalesCount: 142,
    sellerResponseTime: '< 1 hour',
    liveDemoUrl: 'https://demo.vercel.store',
    previewImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80'
    ],
    uploadedFileName: 'saasify-pro-v2.4.zip',
    fileSizeMb: 14.8,
    safetyScan: {
      scannedAt: '2026-07-28 18:30:00 UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      fileCount: 184,
      archiveSizeMb: 14.8,
      detectedFiles: ['package.json', 'next.config.mjs', 'src/app/page.tsx', 'src/lib/stripe.ts', 'prisma/schema.prisma'],
      findings: ['0 Malicious Signatures', '0 Obfuscated Scripts', 'Valid ESM exports', 'Passes Dependency Audit'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    },
    status: 'active',
    salesCount: 88,
    rating: 4.9,
    reviewCount: 34,
    createdAt: '2026-07-15',
    featured: true,
    codeHighlights: [
      'Server Actions with Zod Validation',
      'Stripe Webhooks with Idempotency Key',
      'PostgreSQL schema with Cascade deletes & index optimization',
      'Responsive Tailwind CSS v4 components'
    ],
    installationInstructions: '1. Unzip folder\n2. npm install\n3. Copy .env.example to .env.local and add DB credentials\n4. npx prisma db push\n5. npm run dev'
  },
  {
    id: 'prod-2',
    title: 'DevFlow — AI Code Review & Automated GitHub Bot',
    tagline: 'Python FastAPI server that performs deep security & lint audits on pull requests via Gemini AI',
    category: 'Scripts & Tools',
    description: 'DevFlow monitors incoming GitHub Pull Requests and triggers AI-powered code review comments. It identifies security vulnerabilities, missing error handling, performance bottlenecks, and style violations with precision. Integrates seamlessly into GitHub Actions or standalone Docker.',
    price: 1499,
    licenses: [
      { type: 'Single Project', price: 1499, description: 'Deploy for 1 GitHub Organization/Repository.' },
      { type: 'Extended / Commercial', price: 3999, description: 'Deploy across unlimited internal repositories & client servers.' },
      { type: 'Unrestricted Resell', price: 9999, description: 'Distribute as a managed code audit SaaS.' }
    ],
    techStack: ['Python', 'FastAPI', 'Gemini API', 'Docker', 'GitHub REST API', 'Redis'],
    sellerId: 'dev-priya',
    sellerName: 'Priya Sharma (DevOps Engineer)',
    sellerRating: 5.0,
    sellerSalesCount: 89,
    sellerResponseTime: '< 30 mins',
    liveDemoUrl: 'https://github.com/google-gemini/generative-ai-js',
    previewImages: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80'
    ],
    uploadedFileName: 'devflow-bot-v1.8.zip',
    fileSizeMb: 6.2,
    safetyScan: {
      scannedAt: '2026-07-27 12:15:00 UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: 'a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0',
      fileCount: 42,
      archiveSizeMb: 6.2,
      detectedFiles: ['main.py', 'app/services/gemini_reviewer.py', 'Dockerfile', 'docker-compose.yml', 'requirements.txt'],
      findings: ['0 Malicious Signatures', 'Clean Python AST Parsing', 'No Hardcoded Secrets Detected'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    },
    status: 'active',
    salesCount: 65,
    rating: 5.0,
    reviewCount: 22,
    createdAt: '2026-07-10',
    featured: true,
    codeHighlights: [
      'FastAPI async webhook endpoint with HMAC signature verification',
      'Gemini structured JSON code feedback parser',
      'Redis queue worker for rate-limit protection',
      'Includes ready-to-use Docker compose file'
    ],
    installationInstructions: '1. pip install -r requirements.txt\n2. Set GEMINI_API_KEY and GITHUB_TOKEN in .env\n3. uvicorn main:app --reload'
  },
  {
    id: 'prod-3',
    title: 'PulseChat AI — Realtime Multi-Room Workspace & AI Assistant',
    tagline: 'Modern React 19 & Express web app with WebSockets, Markdown rendering, and Gemini AI integration',
    category: 'Web Apps',
    description: 'PulseChat AI is a full-featured collaboration web app featuring real-time group chat rooms, thread support, file sharing, and built-in Gemini AI code assistant bots. Perfect for tech teams, remote startups, or customer support platforms.',
    price: 2499,
    licenses: [
      { type: 'Single Project', price: 2499, description: 'Use for 1 production web app deployment.' },
      { type: 'Extended / Commercial', price: 5999, description: 'Deploy for unlimited organizations or client projects.' },
      { type: 'Unrestricted Resell', price: 14999, description: 'Re-brand and sell as a whitelabel SaaS.' }
    ],
    techStack: ['React 19', 'Express', 'Gemini API', 'Tailwind CSS v4', 'Socket.io', 'TypeScript'],
    sellerId: 'dev-alex',
    sellerName: 'Alex Rivers (Senior Stack Lead)',
    sellerRating: 4.9,
    sellerSalesCount: 142,
    sellerResponseTime: '< 1 hour',
    liveDemoUrl: 'https://demo.vercel.store',
    previewImages: [
      'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
    ],
    uploadedFileName: 'pulsechat-ai-v1.2.zip',
    fileSizeMb: 11.2,
    safetyScan: {
      scannedAt: '2026-07-29 08:20:00 UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: '99887766554433221100aabbccddeeff99887766554433221100aabbccddeeff',
      fileCount: 92,
      archiveSizeMb: 11.2,
      detectedFiles: ['package.json', 'server.ts', 'src/App.tsx', 'src/components/ChatRoom.tsx'],
      findings: ['0 Malicious Signatures', 'Clean Socket.io implementation', 'Strict TypeScript compliance'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    },
    status: 'active',
    salesCount: 52,
    rating: 4.9,
    reviewCount: 18,
    createdAt: '2026-07-20',
    featured: true,
    codeHighlights: [
      'WebSocket bi-directional messaging engine',
      'Gemini AI streaming response parser',
      'Tailwind CSS v4 dark/light adaptive layout',
      'JWT Authentication & Room Permissions'
    ],
    installationInstructions: '1. npm install\n2. Set GEMINI_API_KEY in .env\n3. npm run dev'
  },
  {
    id: 'prod-4',
    title: 'NovaUI — Premium Tailwind v4 & React Component Library',
    tagline: '120+ accessible, animated UI components, data grids, modals, & dashboard blocks',
    category: 'Templates & UI Kits',
    description: 'NovaUI provides clean, accessible, dark/light ready components built specifically with React 19, Tailwind v4, Framer Motion, and Radix UI primitives. Includes full Copy-Paste code blocks for dashboards, pricing tables, data tables, file uploaders, and command palettes.',
    price: 1199,
    licenses: [
      { type: 'Single Project', price: 1199, description: 'Use in 1 personal or commercial website.' },
      { type: 'Extended / Commercial', price: 3499, description: 'Unlimited commercial websites or agency work.' },
      { type: 'Unrestricted Resell', price: 8999, description: 'Bundle inside your own web app generator or theme.' }
    ],
    techStack: ['Tailwind CSS v4', 'React 19', 'TypeScript', 'Motion', 'Radix UI'],
    sellerId: 'dev-elena',
    sellerName: 'Elena Rostova (UI/UX Architect)',
    sellerRating: 4.9,
    sellerSalesCount: 340,
    sellerResponseTime: '< 1 hour',
    liveDemoUrl: 'https://ui.shadcn.com',
    previewImages: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80'
    ],
    uploadedFileName: 'novaui-kit-v2.1.zip',
    fileSizeMb: 8.4,
    safetyScan: {
      scannedAt: '2026-07-25 14:10:00 UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: '77889900aabbccddeeff00112233445566778899aabbccddeeff001122334455',
      fileCount: 140,
      archiveSizeMb: 8.4,
      detectedFiles: ['package.json', 'src/components/DataTable.tsx', 'src/components/CommandPalette.tsx'],
      findings: ['0 Malicious Scripts', 'Strict TypeScript compliance', 'Accessible ARIA tags verified'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    },
    status: 'active',
    salesCount: 198,
    rating: 4.9,
    reviewCount: 52,
    createdAt: '2026-06-15',
    featured: false,
    codeHighlights: [
      'Zero-runtime overhead Tailwind v4 utilities',
      '100% Keyboard accessible modals & drop-downs',
      'Smooth layout morphing transitions with Motion',
      'Figma design tokens included'
    ],
    installationInstructions: '1. Copy src/components into your project\n2. Ensure tailwind v4 is configured\n3. Import components directly!'
  },
  {
    id: 'prod-5',
    title: 'FastScraper Enterprise — Python Async Web Scraper Suite',
    tagline: 'High-throughput Playwright & BeautifulSoup scraper with proxy rotation & anti-bot evasion',
    category: 'Scripts & Tools',
    description: 'FastScraper Enterprise extracts dynamic JS rendered data at scale. Features automatic proxy pool rotation, Cloudflare cookie bypassing, CAPTCHA solver hook, structured JSON/CSV exporter, and automated PostgreSQL storage driver.',
    price: 899,
    licenses: [
      { type: 'Single Project', price: 899, description: '1 deployment or data extraction script.' },
      { type: 'Extended / Commercial', price: 2499, description: 'Deploy across client servers and automated pipelines.' },
      { type: 'Unrestricted Resell', price: 6999, description: 'Resell source code or package into a commercial bot.' }
    ],
    techStack: ['Python', 'Playwright', 'BeautifulSoup', 'PostgreSQL', 'Docker', 'Redis'],
    sellerId: 'dev-alex',
    sellerName: 'Alex Rivers (Senior Stack Lead)',
    sellerRating: 4.9,
    sellerSalesCount: 142,
    sellerResponseTime: '< 1 hour',
    liveDemoUrl: 'https://playwright.dev',
    previewImages: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
    ],
    uploadedFileName: 'fastscraper-v1.4.zip',
    fileSizeMb: 4.1,
    safetyScan: {
      scannedAt: '2026-07-28 10:00:00 UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: '11223344556677889900aabbccddeeff11223344556677889900aabbccddeeff',
      fileCount: 28,
      archiveSizeMb: 4.1,
      detectedFiles: ['scraper.py', 'proxy_manager.py', 'requirements.txt', 'config.json'],
      findings: ['0 Malware Signatures', 'Clean AST Inspection', 'No Unauthorized Access Hooks'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    },
    status: 'active',
    salesCount: 74,
    rating: 4.8,
    reviewCount: 19,
    createdAt: '2026-07-01',
    featured: false,
    codeHighlights: [
      'AsyncIO concurrency pool processing up to 500 pages/min',
      'Automatic Proxy Health Checking & Failover',
      'Playwright stealth mode integration',
      'PostgreSQL batch insert pipeline'
    ],
    installationInstructions: '1. pip install -r requirements.txt\n2. playwright install chromium\n3. python scraper.py --urls=list.txt'
  },
  {
    id: 'prod-6',
    title: 'CloudKube — Go Microservices & Terraform K8s Infrastructure',
    tagline: 'Production Kubernetes cluster setup with Helm, Prometheus, Jaeger, & Go gRPC microservices',
    category: 'Source Code',
    description: 'CloudKube provides a complete reference architecture for cloud-native microservices. Includes 3 Go microservices communicating over gRPC, NGINX ingress controller, Automated SSL via Cert-Manager, Prometheus & Grafana dashboards, and Terraform scripts for AWS EKS or GCP GKE.',
    price: 4999,
    licenses: [
      { type: 'Single Project', price: 4999, description: 'Deploy for 1 organization infrastructure.' },
      { type: 'Extended / Commercial', price: 11999, description: 'Deploy across multiple client cloud accounts.' },
      { type: 'Unrestricted Resell', price: 29999, description: 'White-label DevOps delivery bundle.' }
    ],
    techStack: ['Go', 'Kubernetes', 'Helm', 'Terraform', 'gRPC', 'Docker', 'Prometheus'],
    sellerId: 'dev-priya',
    sellerName: 'Priya Sharma (DevOps Engineer)',
    sellerRating: 5.0,
    sellerSalesCount: 89,
    sellerResponseTime: '< 30 mins',
    liveDemoUrl: 'https://play.grafana.org',
    previewImages: [
      'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80'
    ],
    uploadedFileName: 'cloudkube-v2.0.zip',
    fileSizeMb: 12.3,
    safetyScan: {
      scannedAt: '2026-07-24 16:45:00 UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: '44556677889900aabbccddeeff0011223344556677889900aabbccddeeff0011',
      fileCount: 95,
      archiveSizeMb: 12.3,
      detectedFiles: ['main.go', 'proto/service.proto', 'terraform/main.tf', 'helm/values.yaml'],
      findings: ['0 Malicious Binaries', 'Valid Terraform syntax', 'No hardcoded cloud keys'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    },
    status: 'active',
    salesCount: 41,
    rating: 5.0,
    reviewCount: 14,
    createdAt: '2026-06-28',
    featured: true,
    codeHighlights: [
      'Terraform 1.8 AWS EKS cluster module with VPC peering',
      'Go gRPC services with Protobuf codegen scripts',
      'Grafana alert templates for high CPU and error rate spikes',
      'Helm chart values for staging and production'
    ],
    installationInstructions: '1. cd terraform && terraform init && terraform apply\n2. kubectl apply -f helm/'
  },
  {
    id: 'prod-7',
    title: 'FitPulse — Cross-Platform Flutter Fitness & Workout App',
    tagline: 'Complete iOS & Android fitness app with offline caching, workout timer, and Firebase Auth',
    category: 'Mobile Apps',
    description: 'FitPulse is a beautifully styled Flutter mobile application featuring exercise video guides, custom workout plan builder, health metric graphs, and background timer notifications. Built with clean BLoC architecture for iOS and Android.',
    price: 3499,
    licenses: [
      { type: 'Single Project', price: 3499, description: 'Publish 1 iOS or Android app to App Store / Play Store.' },
      { type: 'Extended / Commercial', price: 7999, description: 'Publish unlimited app store listings or client apps.' },
      { type: 'Unrestricted Resell', price: 18999, description: 'Sell raw Flutter source or template package.' }
    ],
    techStack: ['Flutter', 'Dart', 'Firebase', 'GraphQL'],
    sellerId: 'dev-elena',
    sellerName: 'Elena Rostova (UI/UX Architect)',
    sellerRating: 4.9,
    sellerSalesCount: 340,
    sellerResponseTime: '< 1 hour',
    liveDemoUrl: 'https://demo.vercel.store',
    previewImages: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80'
    ],
    uploadedFileName: 'fitpulse-flutter-v1.5.zip',
    fileSizeMb: 18.5,
    safetyScan: {
      scannedAt: '2026-07-26 11:00:00 UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: '556677889900aabbccddeeff0011223344556677889900aabbccddeeff001122',
      fileCount: 110,
      archiveSizeMb: 18.5,
      detectedFiles: ['pubspec.yaml', 'lib/main.dart', 'lib/bloc/workout_bloc.dart', 'android/app/build.gradle'],
      findings: ['0 Malicious Executables', 'Clean Dart AST', 'No unverified native plugins'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    },
    status: 'active',
    salesCount: 61,
    rating: 4.9,
    reviewCount: 20,
    createdAt: '2026-07-12',
    featured: false,
    codeHighlights: [
      'Flutter BLoC pattern state management',
      'Hive local database for instant offline caching',
      'Smooth 60fps custom painter workout progress rings',
      'Ready for App Store & Google Play submission'
    ],
    installationInstructions: '1. flutter pub get\n2. Add google-services.json / GoogleService-Info.plist\n3. flutter run'
  },
  {
    id: 'prod-8',
    title: 'FlowBoard — Kanban & Workspace Management Web App',
    tagline: 'Modern drag-and-drop project management tool built with Next.js 15, React 19, and Tailwind v4',
    category: 'Web Apps',
    description: 'FlowBoard is an intuitive project management web app featuring customizable Kanban columns, task assignment, deadline tracking, labels, sub-tasks, and real-time activity audit logs.',
    price: 1899,
    licenses: [
      { type: 'Single Project', price: 1899, description: '1 team or client web app installation.' },
      { type: 'Extended / Commercial', price: 4499, description: 'Unlimited internal or client team deployments.' },
      { type: 'Unrestricted Resell', price: 11999, description: 'Whitelabel & resell source code.' }
    ],
    techStack: ['Next.js 15', 'React 19', 'Tailwind CSS v4', 'PostgreSQL', 'TypeScript'],
    sellerId: 'dev-alex',
    sellerName: 'Alex Rivers (Senior Stack Lead)',
    sellerRating: 4.9,
    sellerSalesCount: 142,
    sellerResponseTime: '< 1 hour',
    liveDemoUrl: 'https://demo.vercel.store',
    previewImages: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
    ],
    uploadedFileName: 'flowboard-v2.0.zip',
    fileSizeMb: 9.8,
    safetyScan: {
      scannedAt: '2026-07-28 15:00:00 UTC',
      status: 'passed',
      malwareCheck: 'clean',
      checksumSha256: '3344556677889900aabbccddeeff0011223344556677889900aabbccddeeff00',
      fileCount: 78,
      archiveSizeMb: 9.8,
      detectedFiles: ['package.json', 'src/app/board/page.tsx', 'src/components/KanbanColumn.tsx'],
      findings: ['0 Malicious Signatures', 'Clean Drag-and-Drop Hooks', 'Strict TypeScript compliance'],
      executableCheck: 'clean',
      matchedDeclaredContent: true
    },
    status: 'active',
    salesCount: 47,
    rating: 4.8,
    reviewCount: 16,
    createdAt: '2026-07-18',
    featured: false,
    codeHighlights: [
      'Optimistic UI state updates for instant card drag & drop',
      'PostgreSQL schema with workspace multi-tenancy',
      'Tailwind v4 responsive board column auto-scroll'
    ],
    installationInstructions: '1. npm install\n2. npx prisma db push\n3. npm run dev'
  }
];
