import { Service, PortfolioItem, Testimonial, PricingPlan, FaqItem, BlogPost } from '../types';

export const CLIENT_LOGOS = [
  { name: 'TechScale Inc.', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=160&q=80' },
  { name: 'Aura Fitness', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=160&q=80' },
  { name: 'Nexus Logistics', logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=160&q=80' },
  { name: 'Vortex Apparel', logo: 'https://images.unsplash.com/photo-1542744094-3a3172720189?auto=format&fit=crop&w=160&q=80' },
  { name: 'Solaria Solar', logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=160&q=80' },
  { name: 'Quantum SaaS', logo: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=160&q=80' },
];

export const AGENCY_STATS = [
  { value: 500, suffix: '+', label: 'Businesses Scaled', icon: 'Users' },
  { value: 98, suffix: '%', label: 'Client Retention Rate', icon: 'Award' },
  { value: 45, prefix: '$', suffix: 'M+', label: 'Client Revenue Generated', icon: 'TrendingUp' },
  { value: 12, suffix: '+', label: 'Industry Awards', icon: 'Trophy' },
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'seo',
    icon: 'Search',
    title: "SEO Services in Rawalpindi",
    shortDesc: "Dominate Google rankings in Rawalpindi with data-backed technical SEO, structural planning, and content strategies.",
    fullDesc: 'Our technical SEO specialists optimize your website structure, page speed, metadata, and topical authority to outrank competitors and capture high-intent organic traffic that converts into paying customers.',
    benefits: ['Increase organic traffic by up to 300%', 'Target high-intent buyer keywords', 'Long-term sustainable organic growth'],
    deliverables: ['Full Technical Audit & Remediation', 'Keyword Mapping & Content Silos', 'High-Authority Backlink Acquisition', 'Monthly Ranking & Traffic Reports'],
    avgRoi: '380% Avg ROI',
    category: 'Search & Organic'
  },
  {
    id: 'google-ads',
    icon: 'Target',
    title: 'Google Ads & PPC Management',
    shortDesc: 'Drive instant qualified leads and sales with laser-targeted Search, Shopping, Performance Max, and Display campaigns.',
    fullDesc: 'We build high-converting PPC campaigns with rigorous negative keyword lists, smart bidding algorithms, continuous A/B ad copy testing, and dedicated landing page optimization to maximize your return on ad spend.',
    benefits: ['Immediate lead generation', 'Precision demographic & keyword targeting', 'Transparent ROAS tracking'],
    deliverables: ['Custom PPC Strategy & Campaign Build', 'Ad Copywriting & Asset Creation', 'Landing Page Conversion Rate Optimization', 'Real-time Analytics Dashboard'],
    avgRoi: '420% Avg ROAS',
    category: 'Paid Advertising'
  },
  {
    id: 'social-media',
    icon: 'Share2',
    title: 'Social Media Marketing',
    shortDesc: 'Build an engaged brand community and drive viral awareness across Instagram, LinkedIn, TikTok, and YouTube.',
    fullDesc: 'Transform followers into loyal advocates. We produce thumb-stopping visual content, manage daily community engagement, collaborate with niche influencers, and execute organic growth strategies.',
    benefits: ['Boost brand authority & credibility', 'Direct customer engagement', 'Multi-channel social reach'],
    deliverables: ['Social Content Calendar & Video Reels', 'Community Management & DM Outreach', 'Influencer Partnership Outreach', 'Monthly Growth & Engagement Audit'],
    avgRoi: '250% Growth Rate',
    category: 'Brand & Content'
  },
  {
    id: 'facebook-ads',
    icon: 'Megaphone',
    title: 'Facebook & Instagram Ads',
    shortDesc: 'Scale revenue rapidly with scroll-stopping video ads, dynamic retargeting, and lookalike audience scaling.',
    fullDesc: 'We leverage Meta AI algorithms, custom creative variations, and deep funnel retargeting tactics to convert passive social scrollers into high-LTV customers for e-commerce and lead-gen brands.',
    benefits: ['High volume customer acquisition', 'Retarget abandoners with precision', 'Scalable creative frameworks'],
    deliverables: ['UGC & Motion Graphic Ad Creatives', 'Pixel & CAPI Server Tracking Setup', 'Audience Segmentation & Funnel Setup', 'Weekly ROAS & CAC Optimization'],
    avgRoi: '360% Avg ROAS',
    category: 'Paid Advertising'
  },
  {
    id: 'web-development',
    icon: 'Code',
    title: 'Website Development & Design',
    shortDesc: 'Lightning-fast, mobile-responsive websites engineered for maximum conversions, SEO, and flawless UX.',
    fullDesc: 'We build bespoke digital experiences using modern frameworks like React and Next.js, tailored WordPress solutions, and Shopify storefronts designed to load under 1 second and turn traffic into revenue.',
    benefits: ['Sub-second page load times', 'Mobile-first fluid responsive UI', 'Seamless CRM & payment integrations'],
    deliverables: ['UI/UX Figma Wireframes & Prototypes', 'Full Front-end & Back-end Development', 'SEO On-Page Optimization', 'Security, Hosting & SSL Setup'],
    avgRoi: '2.8x Conversion Rate',
    category: 'Development & Tech'
  },
  {
    id: 'content-marketing',
    icon: 'FileText',
    title: 'Content Marketing Strategy',
    shortDesc: 'Publish authoritative articles, whitepapers, and guides that capture market demand and establish industry thought leadership.',
    fullDesc: 'Content is your digital sales force. Our veteran copywriters create buyer-journey aligned blog posts, case studies, lead magnets, and infographics that position your brand as the undisputed market authority.',
    benefits: ['Establish brand authority', 'Support SEO keyword rankings', 'Nurture cold prospects down the funnel'],
    deliverables: ['Topical Authority Strategy Blueprint', 'High-Converting Copywriting & E-books', 'Graphic Design & Infographics', 'Content Distribution & Syndication'],
    avgRoi: '310% Lead Gain',
    category: 'Brand & Content'
  },
  {
    id: 'email-marketing',
    icon: 'Mail',
    title: 'Email & SMS Marketing Automation',
    shortDesc: 'Maximize customer Lifetime Value (LTV) with automated flows, VIP rewards, and hyper-segmented newsletter campaigns.',
    fullDesc: 'Unlock your most profitable channel. We design automated welcome series, abandoned cart recovery flows, win-back sequences, and weekly broadcast campaigns using Klaviyo and Mailchimp.',
    benefits: ['Generate 30%+ of revenue from email', 'Automated hands-free sales sequences', 'Higher customer repeat purchase rate'],
    deliverables: ['Email Flow Strategy & Wireframes', 'Custom HTML Email Templates', 'Audience Segmentation & Hygiene', 'Deliverability & Domain Warmup'],
    avgRoi: '35% Total Revenue',
    category: 'Retention & Direct'
  },
  {
    id: 'branding',
    icon: 'Compass',
    title: 'Brand Strategy & Identity',
    shortDesc: 'Craft an unforgettable brand identity, logo, typography, and visual guidelines that stand out in crowded markets.',
    fullDesc: 'Stand out from competitors with a cohesive identity. We refine your brand story, positioning, color palette, logo design, tone of voice, and brand book so every touchpoint exudes premium quality.',
    benefits: ['Command premium pricing', 'Instant recognition and trust', 'Cohesive visual identity across channels'],
    deliverables: ['Brand Discovery & Market Positioning', 'Logo Vector Suite & Brand Guidelines', 'Typography & Palette System', 'Collateral & Social Templates'],
    avgRoi: '2x Customer Lifetime Value',
    category: 'Brand & Content'
  },
  {
    id: 'video-marketing',
    icon: 'Video',
    title: 'Video Marketing & Animation',
    shortDesc: 'Engage audiences with high-production promotional videos, product demos, YouTube shorts, and animated explainer videos.',
    fullDesc: 'Video captures 80% of online traffic. Our creative team handles scriptwriting, video editing, motion graphics, and platform formatting to produce videos that command attention and drive conversions.',
    benefits: ['Boost landing page conversions', 'Higher social algorithm reach', 'Compelling product demonstrations'],
    deliverables: ['Creative Concept & Scriptwriting', 'Professional Editing & Motion Graphics', 'Multi-platform Video Export Formats', 'Video SEO & YouTube Channel Setup'],
    avgRoi: '3.4x Engagement',
    category: 'Brand & Content'
  }
];

export const WHY_CHOOSE_US: { icon: string; title: string; desc: string; detail: string }[] = [
  {
    icon: 'Award',
    title: 'Certified Marketing Experts',
    desc: 'Our team holds official Google Premier Partner, Meta Certified Company, and HubSpot Elite certifications.',
    detail: 'We undergo continuous training and manage $10M+ in annual ad spend with proven strategies.'
  },
  {
    icon: 'DollarSign',
    title: 'Affordable & Flexible Pricing',
    desc: 'Transparent pricing packages designed to match startup budgets up to enterprise requirements without hidden fees.',
    detail: 'No long-term lock-in contracts. We earn your business month after month with measurable performance.'
  },
  {
    icon: 'Clock',
    title: '24/7 Dedicated Support',
    desc: 'Get direct access to your dedicated account manager and real-time Slack/email updates whenever you need.',
    detail: 'We treat your business like our own with rapid response times under 2 hours.'
  },
  {
    icon: 'TrendingUp',
    title: 'Proven Track Record',
    desc: 'Over 500 successful campaigns delivered with an average 3.2x ROI across diverse verticals.',
    detail: 'Our data science models ensure every dollar spent is optimized for maximum revenue return.'
  },
  {
    icon: 'BarChart2',
    title: 'Transparent Live Reporting',
    desc: 'Custom 24/7 Looker Studio dashboards providing full visibility into ad spend, leads, CAC, and ROAS.',
    detail: 'No smoke and mirrors. You see exact metrics, conversion paths, and revenue attribution in real time.'
  },
  {
    icon: 'Target',
    title: 'ROI-Focused Execution',
    desc: 'We do not care about vanity metrics like likes or impressions—we focus strictly on qualified leads and revenue.',
    detail: 'Every campaign metric is connected directly to your bottom-line profitability goals.'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Research & Audit',
    desc: 'We perform a deep dive into your market, analyze competitors, uncover growth gaps, and conduct a thorough technical audit of your existing channels.',
    deliverable: 'Comprehensive 30-Page Market Audit & Keyword Opportunity Index'
  },
  {
    step: '02',
    title: 'Strategy & Blueprint',
    desc: 'We engineer a customized multi-channel growth roadmap specifying campaign architecture, buyer personas, target KPIs, and resource allocation.',
    deliverable: '90-Day Growth Blueprint & Budget Allocation Matrix'
  },
  {
    step: '03',
    title: 'Implementation',
    desc: 'Our specialists launch high-converting ad campaigns, publish optimized content, refine website UX, and configure tracking pixels & CAPI integrations.',
    deliverable: 'Live Campaign Build, Pixel Verification & Tracking Infrastructure'
  },
  {
    step: '04',
    title: 'Optimization & Testing',
    desc: 'We execute daily A/B testing of ad creatives, headlines, landing pages, and audience segments to continuously lower customer acquisition cost (CAC).',
    deliverable: 'Weekly A/B Experiment Logs & Creative Performance Iterations'
  },
  {
    step: '05',
    title: 'Reporting & Scaling',
    desc: 'We provide clear performance reviews, evaluate high-performing channels, and scale winning campaigns while maintaining strict target ROAS metrics.',
    deliverable: 'Monthly Revenue Attribution Report & Scaling Plan'
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'luxe-apparel',
    title: 'Scale E-Commerce Revenue to $3.4M in 12 Months',
    client: 'Luxe Apparel Co.',
    industry: 'E-commerce',
    services: ['Facebook Ads', 'Google Ads', 'Email Marketing'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    results: [
      { metric: '+340%', label: 'Revenue Growth' },
      { metric: '4.2x', label: 'Average ROAS' },
      { metric: '-28%', label: 'Customer Acquisition Cost' }
    ],
    challenge: 'Struggling with high Meta ad costs and fragmented email flows post iOS-14 update.',
    solution: 'Built first-party email flows on Klaviyo, launched TikTok & Meta UGC ad funnels, and implemented server-side CAPI tracking.',
    testimonial: {
      quote: 'Digital Growth Agency transformed our online sales engine. We scaled past $3M without sacrificing profit margins.',
      author: 'Elena Rostova',
      role: 'CMO, Luxe Apparel'
    }
  },
  {
    id: 'cloudtech-saas',
    title: 'B2B SaaS Lead Generation Campaign',
    client: 'CloudTech Systems',
    industry: 'SaaS',
    services: ['SEO', 'Google Ads', 'Content Marketing'],
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    results: [
      { metric: '520+', label: 'Monthly Enterprise Demos' },
      { metric: '+215%', label: 'Organic Search Traffic' },
      { metric: '$45', label: 'Cost Per Qualified Demo' }
    ],
    challenge: 'High cost-per-lead on LinkedIn Ads and low organic rank for high-intent SaaS buyer terms.',
    solution: 'Designed intent-driven Google Search campaigns combined with topical content clusters and interactive SaaS ROI calculator lead magnets.',
    testimonial: {
      quote: 'Their SEO and PPC alignment doubled our sales pipeline within 90 days. Incredible execution.',
      author: 'Marcus Vance',
      role: 'Head of Growth, CloudTech'
    }
  },
  {
    id: 'metro-dental',
    title: 'Multi-Location Local SEO & Google Ads',
    client: 'Metro Dental Clinics',
    industry: 'Local Business',
    services: ['SEO', 'Google Ads', 'Website Development'],
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    results: [
      { metric: '3.8x', label: 'Patient Appointment Booking' },
      { metric: '#1 Rank', label: 'Local Map Pack position' },
      { metric: '+180%', label: 'Inbound Phone Calls' }
    ],
    challenge: 'Low visibility in local map pack search results across 4 suburban clinic locations.',
    solution: 'Rebuilt local landing pages, claimed and optimized Google Business Profiles, and launched localized Google Call-Only Ads.',
    testimonial: {
      quote: 'We now have a waiting list of new patients across all 4 locations. Best marketing partner we have ever hired.',
      author: 'Dr. Sarah Jenkins',
      role: 'Founder, Metro Dental'
    }
  },
  {
    id: 'fintech-app',
    title: 'User Acquisition & Mobile App Installs',
    client: 'FinFlow Capital',
    industry: 'Startup',
    services: ['Facebook Ads', 'Video Marketing', 'Branding'],
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    results: [
      { metric: '100K+', label: 'App Downloads' },
      { metric: '$1.40', label: 'Cost Per Active Install' },
      { metric: '65%', label: '30-Day User Retention' }
    ],
    challenge: 'High cost per install and low conversion from download to active bank account link.',
    solution: 'Produced high-converting motion graphic video ads demonstrating product features and optimized Apple Search Ads & TikTok App Campaigns.',
    testimonial: {
      quote: 'Digital Growth Agency helped us achieve top 10 status in the App Store finance category in under 4 months.',
      author: 'Julian Thorne',
      role: 'Co-Founder, FinFlow'
    }
  },
  {
    id: 'b2b-logistics',
    title: 'B2B Enterprise Pipeline Growth',
    client: 'Apex Global Logistics',
    industry: 'B2B',
    services: ['Google Ads', 'Email Marketing', 'Content Marketing'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    results: [
      { metric: '$12.5M', label: 'Closed Deal Value' },
      { metric: '14.8x', label: 'Marketing ROI' },
      { metric: '42%', label: 'MQL to SQL Conversion' }
    ],
    challenge: 'Long sales cycle and difficulty reaching Fortune 1000 supply chain executives.',
    solution: 'Executed hyper-targeted Account-Based Marketing (ABM) campaigns combining direct email, personalized whitepapers, and retargeting ads.',
    testimonial: {
      quote: 'The ROI on our enterprise contract deal size exceeded every expectation.',
      author: 'Robert Sterling',
      role: 'VP Sales, Apex Logistics'
    }
  },
  {
    id: 'eco-home',
    title: 'Sustainable E-Commerce Growth Strategy',
    client: 'Verde Living',
    industry: 'E-commerce',
    services: ['Social Media', 'Content Marketing', 'SEO'],
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    results: [
      { metric: '+280%', label: 'Organic Revenue' },
      { metric: '45K+', label: 'New Social Followers' },
      { metric: '3.6%', label: 'Website Conversion Rate' }
    ],
    challenge: 'Low organic brand awareness in eco-friendly home goods market.',
    solution: 'Designed viral Instagram reel campaign, published sustainable living content guides, and executed influencer gifting programs.',
    testimonial: {
      quote: 'They built an authentic community around our brand that drives organic sales every single day.',
      author: 'Maya Lin',
      role: 'Founder, Verde Living'
    }
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Montgomery',
    role: 'Chief Marketing Officer',
    company: 'NovaTech Solutions',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    review: 'Working with Digital Growth Agency has been a complete game changer for us. Their Google Ads and SEO strategy increased our monthly qualified inbound leads by 310% in under 5 months. Their transparent weekly reporting gives us total peace of mind.',
    rating: 5,
    resultsAchieved: '+310% Qualified Inbound Leads'
  },
  {
    id: '2',
    name: 'David K. Chen',
    role: 'Founder & CEO',
    company: 'UrbanKnit E-Commerce',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80',
    review: 'Before hiring Digital Growth Agency, our Meta ad campaigns were losing money. They completely revamped our video creatives, installed server-side CAPI tracking, and built high-converting email flows. Our ROAS went from 1.4x to 4.5x!',
    rating: 5,
    resultsAchieved: '4.5x Return On Ad Spend'
  },
  {
    id: '3',
    name: 'Amanda Rivera',
    role: 'Director of Growth',
    company: 'SaaSify Platforms',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80',
    review: 'The technical depth of their SEO audit and web development team is unmatched. Our website page speed dropped under 800ms, and we captured top #3 rankings for our most lucrative keywords.',
    rating: 5,
    resultsAchieved: '#1 Keyword Rank & 800ms Speed'
  },
  {
    id: '4',
    name: 'Michael Harrison',
    role: 'Managing Director',
    company: 'Apex Real Estate Group',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=250&q=80',
    review: 'If you want measurable ROI and zero fluff, hire Digital Growth Agency. They generated over 450 high-ticket property buyer leads for our firm in Q1 alone.',
    rating: 5,
    resultsAchieved: '450+ High-Ticket Buyers Acquired'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Growth',
    monthlyPrice: 1499,
    annualPrice: 1199,
    description: 'Perfect for small businesses & local brands seeking steady lead flow & search visibility.',
    bestFor: 'Local businesses & early startups',
    ctaText: 'Start 14-Day Free Audit',
    features: [
      { text: 'Core SEO Strategy & On-Page Optimization', included: true },
      { text: 'Google Ads or Facebook Ads Management ($5k spend)', included: true },
      { text: 'Monthly Performance Analytics Dashboard', included: true },
      { text: 'Dedicated Marketing Specialist', included: true },
      { text: 'Email & Chat Support (24h response)', included: true },
      { text: 'Content Marketing (2 Articles/mo)', included: true },
      { text: 'Custom Landing Page Optimization', included: false },
      { text: 'Advanced Email Automation Flows', included: false },
      { text: 'Omnichannel ABM Retargeting', included: false }
    ]
  },
  {
    id: 'professional',
    name: 'Professional Scale',
    monthlyPrice: 2999,
    annualPrice: 2399,
    popular: true,
    description: 'Designed for fast-scaling startups & e-commerce brands looking to dominate their market.',
    bestFor: 'Growing E-commerce & Scaling SaaS',
    ctaText: 'Claim Growth Strategy Call',
    features: [
      { text: 'Full-Funnel SEO & High Authority Link Building', included: true },
      { text: 'Multi-Channel Ads Management ($25k spend)', included: true },
      { text: 'Custom High-Converting Landing Page Build', included: true },
      { text: 'Klaviyo / Email & SMS Automation Flows', included: true },
      { text: 'Content Marketing (6 Articles + Infographics/mo)', included: true },
      { text: 'Weekly A/B Creative & Copy Testing', included: true },
      { text: 'Dedicated Senior Growth Director', included: true },
      { text: '24/7 Slack Channel & Real-Time Looker Dashboard', included: true },
      { text: 'Dedicated Video Motion Graphic Creatives', included: true }
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise Dominance',
    monthlyPrice: 5999,
    annualPrice: 4799,
    description: 'Comprehensive omnichannel marketing engine for enterprise brands demanding maximum market share.',
    bestFor: 'Enterprise B2B & High-Volume Brands',
    ctaText: 'Speak to Enterprise Director',
    features: [
      { text: 'Unlimited Omnichannel Campaign Management', included: true },
      { text: 'Custom React Web Development & Conversion Optimization', included: true },
      { text: 'Dedicated Creative Studio (Video, Reels & Motion)', included: true },
      { text: 'Complete Brand Identity & PR Distribution', included: true },
      { text: 'Account-Based Marketing (ABM) Engine', included: true },
      { text: 'Advanced Server-Side CAPI Analytics & Attribution', included: true },
      { text: 'Dedicated 4-Person Growth Team', included: true },
      { text: '1-on-1 Weekly Strategy & Executive Reviews', included: true },
      { text: 'Guaranteed KPI SLA Benchmarks', included: true }
    ]
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'How quickly can I expect to see results from digital marketing campaigns?',
    answer: 'Timeline varies by channel. Paid Ads (Google & Facebook) deliver immediate qualified traffic within 24–48 hours of campaign launch. SEO and content marketing typically show initial momentum in 60-90 days and peak compounding ROI around months 4 to 6.'
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'Do you require long-term contracts?',
    answer: 'No! We believe in earning your business through performance. Our standard agreements are month-to-month with a simple 30-day notice. We focus on delivering undeniable ROI so you stay because of results, not legal lock-ins.'
  },
  {
    id: 'faq-3',
    category: 'PPC',
    question: 'How do you ensure our ad spend budget is not wasted?',
    answer: 'We implement strict negative keyword filters, precise geo-fencing, placement exclusions, and server-side tracking (Meta CAPI & Google Conversion API). Every ad dollar is tracked directly to lead submissions and revenue.'
  },
  {
    id: 'faq-4',
    category: 'SEO',
    question: 'What makes your SEO strategy different from traditional agencies?',
    answer: 'We do not rely on outdated spam tactics. We focus on topical authority, technical site architecture, site speed optimization under 1 second, and securing real editorial press features that build permanent rank stability.'
  },
  {
    id: 'faq-5',
    category: 'Pricing',
    question: 'Are ad spend budgets included in your agency monthly fees?',
    answer: 'Our agency management fee covers our strategy, creative design, copywriting, campaign build, technical setup, and daily management. Ad spend goes directly from your business to platforms like Google or Meta so you maintain 100% account ownership.'
  },
  {
    id: 'faq-6',
    category: 'Strategy',
    question: 'How often will we receive performance reports and updates?',
    answer: 'You get 24/7 access to a custom real-time Looker Studio dashboard. In addition, your dedicated account director conducts bi-weekly strategy calls and sends comprehensive monthly ROI analysis reports.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: "The Ultimate Guide to SEO for Businesses in Rawalpindi",
   slug: "seo-strategy-rawalpindi",
    excerpt: "Discover how top companies leverage local optimization, schema markup, and regional keywords to dominate search results in Rawalpindi.",
    content: `
      "<h2>Why Local Search Matters for Rawalpindi Businesses</h2>"
      <p>Search engines are evolving rapidly with AI-driven search overviews and entity-based ranking systems. Winning in 2026 requires moving beyond basic keyword stuffing into holistic topical authority.</p>
      
     "<h3>1. Dominating Regional Map Packs</h3>"
      <p>Organize your site around pillar pages linked with comprehensive sub-topic guides. This demonstrates deep expertise to search crawlers.</p>
      
      <h3>2. Technical Performance & Core Web Vitals</h3>
      <p>Google rewards sites that render under 1 second. Ensure your site uses modern image compression (WebP/AVIF), clean code, and zero Cumulative Layout Shift (CLS).</p>
      
      <h3>3. High-Intent Conversational Keywords</h3>
      <p>Optimize for long-tail query phrases that match exact customer buying intent rather than broad low-converting search terms.</p>
    `,
    category: 'SEO',
    author: {
      name: 'Alexander Ross',
      role: 'Head of Technical SEO',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    date: 'Aug 01, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80',
    tags: ['SEO', 'Google Ranking', 'Digital Marketing']
  },
  {
    id: 'post-2',
   title: "How to Generate High-Quality Leads with PPC Ads in Rawalpindi",
    slug: "ppc-lead-generation-rawalpindi",
    excerpt: "Stop wasting money on broad ad campaigns. Learn the exact frameworks, hooks, and targeting strategies driving local leads for Rawalpindi businesses.",
    content: `
      "<h2>Why Local Ad Targeting is Your Best Competitive Advantage</h2>"
      <p>With algorithm automation, ad creative does 80% of the heavy lifting. Here are 7 battle-tested creative formats working right now.</p>
      
     "<h3>1. Capturing High-Intent Local Searches</h3>"
      <p>Start your video ad with a shocking relatable problem within the first 3 seconds before introducing your product as the solution.</p>
      
      <h3>2. UGC Us vs Them Comparison</h3>
      <p>Side-by-side visual comparisons immediately highlight why your product outperforms generic alternatives.</p>
      
      <h3>3. Press Feature Badge Stills</h3>
      <p>Static images featuring recognized media logos build instant credibility and trust with cold audiences.</p>
    `,
    category: 'Paid Social',
    author: {
      name: 'Sophia Williams',
      role: 'Creative Ad Director',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80'
    },
    date: 'Jul 28, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    tags: ['Facebook Ads', 'Meta', 'PPC', 'CRO']
  },
  {
    id: 'post-3',
    title: 'How to Build an E-Commerce Email Flow Strategy Generating 35% of Total Revenue',
    slug: 'ecommerce-email-flow-strategy',
    excerpt: 'Step-by-step blueprint for configuring welcome series, abandoned cart recovery, post-purchase upsells, and win-back flows.',
    content: `
      <h2>The Secret to High Customer Lifetime Value</h2>
      <p>Email marketing remains the highest ROI channel in digital marketing, yielding $36 for every $1 spent when automated correctly.</p>
      
      <h3>1. The 4-Part Welcome Series</h3>
      <p>Deliver your discount offer in email #1, share your brand origin story in #2, display customer social proof in #3, and offer a soft time urgency in #4.</p>
      
      <h3>2. Dynamic Abandoned Cart Automation</h3>
      <p>Send your first reminder within 1 hour with exact item pictures, followed by an incentive offer at 24 hours.</p>
    `,
    category: 'Email Marketing',
    author: {
      name: 'James Harrison',
      role: 'Retention Marketing Lead',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    date: 'Jul 20, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    tags: ['Email Marketing', 'Klaviyo', 'E-commerce']
  }
];
