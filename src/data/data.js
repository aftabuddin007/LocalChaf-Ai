// src/data/data.js

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Problem", href: "#problem" },
  { name: "Solution", href: "#solution" },
  { name: "Market", href: "#market" },
  { name: "Technology", href: "#technology" },
  { name: "Demo", href: "#demo" },
  { name: "Business", href: "#business" },
  { name: "Competition", href: "#competition" },
  { name: "Roadmap", href: "#roadmap" },
  { name: "Team", href: "#team" }
];

export const heroData = {
  badge: "Introducing LocalChef AI",
  title: {
    first: "Empowering",
    highlight: "Home Chefs",
    second: "with AI",
    third: "Across Bangladesh"
  },
  subtitle: "LocalChef AI helps talented home chefs grow their businesses while enabling customers to discover trusted homemade meals through intelligent recommendations and AI-powered insights.",
  ctaPrimary: "Explore Platform",
  ctaSecondary: "Watch Demo",
  stats: [
    { value: 10, suffix: "K+", label: "Home Chefs" },
    { value: 50, suffix: "K+", label: "Happy Customers" },
    { value: 95, suffix: "%", label: "AI Match Accuracy" }
  ]
};

export const problemData = {
  title: "Challenges in Bangladesh's Homemade Food Market",
  subtitle: "While homemade meals are highly desired, the ecosystem suffers from structural inefficiencies that limit chefs and disappoint customers.",
  problems: [
    {
      id: "prob-1",
      title: "Discovery & Trust Barriers",
      description: "Customers struggle to discover and verify trusted local home chefs nearby, often relying on chaotic social media groups without standards.",
      metric: "73% of customers cite trust as their main concern."
    },
    {
      id: "prob-2",
      title: "Invisible Home Chefs",
      description: "Talented local cooks have no digital storefronts, lack marketing budgets, and cannot reach a wider customer base outside their direct networks.",
      metric: "Over 90% of home chefs have zero digital presence."
    },
    {
      id: "prob-3",
      title: "High Food Waste & Inefficiencies",
      description: "Without demand forecasting, home chefs face unpredictable order volumes, leading to high ingredient spoilage and lost revenue.",
      metric: "Average chef wastes up to 25% of prepared food."
    }
  ]
};

export const solutionData = {
  title: "The Intelligent Marketplace for Homemade Food",
  subtitle: "LocalChef AI bridges the gap using artificial intelligence, providing a seamless marketplace for customers and automated tools for chefs.",
  tabs: [
    {
      id: "ai-recommendation",
      label: "AI Food Recommendation",
      title: "Personalized culinary discovery tailored to individual tastes and nutrition.",
      description: "Our AI matching engine suggests the best matching local home-cooked dishes based on diet, flavor profile, and eating habits, while analyzing ingredients for nutrition insights.",
      features: [
        "AI Nutrition Analysis for calorie and macro tracking",
        "Personalized food recommendations based on past orders",
        "AI Smart Search recognizing natural dietary queries (e.g. 'spicy low-sodium dinner')"
      ]
    },
    {
      id: "demand-forecasting",
      label: "AI Demand Forecasting",
      title: "Predictive planning to eliminate waste and optimize chef preparation.",
      description: "Stop guessing ingredient requirements. Our predictive model forecasts order volumes based on local events, weather, holidays, and past consumer trends.",
      features: [
        "Automated inventory & preparation planning dashboard",
        "AI Sales Prediction models mapping weekly volumes",
        "AI Dynamic Pricing adjusting values based on demand spikes"
      ]
    },
    {
      id: "chef-empowerment",
      label: "AI Business Dashboard",
      title: "Everything a home chef needs to run and scale their kitchen.",
      description: "Gain access to professional tools: track financials, analyze customer review sentiments, automate marketing, and streamline order processing in one place.",
      features: [
        "Comprehensive sales & customer retention dashboards",
        "Smart suggestions on pricing and menu curation",
        "Integrated delivery tracking for partner orders"
      ]
    }
  ]
};

export const marketData = {
  title: "Capturing the Massive Bangladesh FoodTech Growth",
  subtitle: "Positioned at the intersection of home micro-entrepreneurship, rising digital adoption, and a massive population transitioning to digital marketplaces.",
  stats: [
    {
      label: "Total Addressable Market (TAM)",
      value: "4.5",
      prefix: "$",
      suffix: "B",
      desc: "Total market valuation of Bangladesh's food service and home dining sector by 2028."
    },
    {
      label: "Serviceable Addressable Market (SAM)",
      value: "1.2",
      prefix: "$",
      suffix: "B",
      desc: "The expanding digital FoodTech sector and premium home-cooked delivery market."
    },
    {
      label: "Serviceable Obtainable Market (SOM)",
      value: "150",
      prefix: "$",
      suffix: "M",
      desc: "Our target slice of active home-based kitchen sales and premium catering orders."
    }
  ],
  growthRate: "18.2% CAGR"
};

export const technologyData = {
  title: "Powering Real-time Matching & Predictive Orders",
  subtitle: "Built on a modern stack with intelligent neural models to deliver lightning-fast search and robust predictions.",
  techItems: [
    {
      title: "Next.js, React & TailwindCSS",
      description: "Lightning-fast page loads and highly interactive animations with Framer Motion, optimized for mobile data networks."
    },
    {
      title: "Node.js, Express & MongoDB",
      description: "Scalable backend APIs and flexible document-based schemas for storing menus, user preferences, and real-time orders."
    },
    {
      title: "AI Recommendation & ML Engine",
      description: "Machine learning models that perform predictive analytics, user preference vector searches, and demand forecasts at the edge."
    },
    {
      title: "Cloud Deployment & Edge CDN",
      description: "Highly resilient architecture ensuring 99.9% uptime, localized content serving, and secure transaction gateways."
    }
  ]
};

export const demoTabs = [
  { id: "customer", label: "Customer Homepage" },
  { id: "recommendation", label: "AI Food Recommendation" },
  { id: "dashboard", label: "Chef Dashboard" }
];

export const businessData = {
  title: "Sustainable Growth for Local Kitchens",
  subtitle: "Flexible plans designed to support micro-entrepreneurs at every stage of their business journey.",
  plans: [
    {
      name: "Starter",
      description: "For new home chefs starting their commercial journey. No monthly fees.",
      price: { monthly: 0, yearly: 0 },
      features: [
        "10% flat commission per order",
        "Basic storefront listings",
        "Access to automated delivery partners",
        "Basic AI customer insights",
        "Standard customer support"
      ],
      cta: "List Kitchen Free",
      isPopular: false
    },
    {
      name: "Professional",
      description: "For growing home kitchens looking to scale and run promotional listings.",
      price: { monthly: 29, yearly: 19 },
      features: [
        "Reduced 5% commission per order",
        "Featured listings & badge placement",
        "AI Demand Forecasting & Prep plans",
        "Automated inventory & grocery alerts",
        "Priority kitchen marketing support"
      ],
      cta: "Start Subscription",
      isPopular: true
    },
    {
      name: "Enterprise",
      description: "For cloud kitchens, large home caterers, and food service groups.",
      price: { monthly: "Custom", yearly: "Custom" },
      features: [
        "Custom commission structures",
        "White-labeled custom domains",
        "Advanced Predictive AI analytics & dashboards",
        "SSO & multi-account dashboard support",
        "API integration for logistics partners",
        "Dedicated kitchen manager"
      ],
      cta: "Contact Enterprise Sales",
      isPopular: false
    }
  ]
};

export const competitionData = {
  title: "Why LocalChef AI Beats Legacy Platforms",
  subtitle: "Traditional delivery platforms treat home chefs like large restaurants. We empower them with intelligence.",
  competitors: [
    { name: "LocalChef AI", isUs: true },
    { name: "Foodpanda", isUs: false },
    { name: "Pathao Food", isUs: false },
    { name: "Hungrynaki", isUs: false }
  ],
  features: [
    { name: "Personalized AI Food Recommendations", values: [true, false, false, false] },
    { name: "Chef Business Intelligence & Dashboards", values: [true, false, false, false] },
    { name: "AI Demand & Waste Forecasting", values: [true, false, false, false] },
    { name: "Dynamic Pricing Adjustments", values: [true, false, false, false] },
    { name: "Support for Home-based Micro-Chefs", values: [true, false, false, false] },
    { name: "Direct Delivery Partner Integrations", values: [true, true, true, false] }
  ]
};

export const roadmapData = {
  title: "Our Path to Empowering 100K Chefs",
  subtitle: "Follow our timeline as we roll out intelligent tools and expand our platform across Bangladesh.",
  milestones: [
    {
      quarter: "Q1 2026",
      title: "MVP Launch",
      description: "Introduced core customer order interfaces, kitchen store layouts, and integrated rider tracking in Dhaka.",
      status: "completed"
    },
    {
      quarter: "Q2 2026",
      title: "AI Recommendation Release",
      description: "Rolled out food recommender and user preference algorithms to personalize home food feeds based on user diets.",
      status: "completed"
    },
    {
      quarter: "Q3 2026",
      title: "Bangladesh Expansion",
      description: "Expanding operations to Chittagong and Sylhet, onboarding 5,000+ local home-based women entrepreneurs.",
      status: "current"
    },
    {
      quarter: "Q4 2026",
      title: "Mobile App Launch",
      description: "Releasing native iOS and Android apps with built-in push marketing alerts for daily kitchen menus.",
      status: "upcoming"
    },
    {
      quarter: "Q1 2027",
      title: "AI Voice Ordering & National Scale",
      description: "Integrating multilingual voice-assistant commands (Bangla & English) to make ordering accessible to all customer groups.",
      status: "upcoming"
    }
  ]
};

export const teamData = {
  title: "Meet the LocalChef AI Leadership",
  subtitle: "A group of developers, data scientists, and operations leads building the future of local FoodTech.",
  members: [
    {
      name: "Team Leader",
      role: "Co-Founder & CEO",
      bio: "Experienced startup product designer leading strategic vision and operations.",
      avatar: "TL"
    },
    {
      name: "Frontend Developer",
      role: "Lead Frontend Engineer",
      bio: "Next.js and Tailwind specialist ensuring premium animations and pixel-perfect responsiveness.",
      avatar: "FD"
    },
    {
      name: "Backend Developer",
      role: "Lead Systems Architect",
      bio: "Expert in Node.js, databases, and microservices managing high-volume transaction architectures.",
      avatar: "BD"
    },
    {
      name: "AI Engineer",
      role: "ML & Prediction Lead",
      bio: "Data scientist specializing in consumer recommendation systems and demand forecasting models.",
      avatar: "AE"
    }
  ]
};

export const footerData = {
  brand: "LocalChef AI",
  description: "AI-powered marketplace connecting home chefs and food lovers across Bangladesh.",
  links: [
    {
      title: "Product",
      items: [
        { name: "Features", href: "#solution" },
        { name: "Technology", href: "#technology" },
        { name: "Roadmap", href: "#roadmap" },
        { name: "Pricing", href: "#business" }
      ]
    },
    {
      title: "Company",
      items: [
        { name: "About Us", href: "#team" },
        { name: "Careers", href: "#" },
        { name: "Blog", href: "#" },
        { name: "Press Kit", href: "#" }
      ]
    },
    {
      title: "Resources",
      items: [
        { name: "Documentation", href: "#" },
        { name: "Help Center", href: "#" },
        { name: "Security", href: "#" },
        { name: "Privacy Policy", href: "#" }
      ]
    }
  ]
};
