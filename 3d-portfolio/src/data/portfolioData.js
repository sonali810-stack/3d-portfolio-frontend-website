// src/data/portfolioData.js
export const projects = [
  {
    title: "3D Portfolio Website",
    timeline: "2025 · Personal",
    category: "3d",
    tech: ["React", "Three.js", "Spline", "Framer Motion"],
    desc: "Interactive 3D portfolio with spline-driven hero and parallax particle field.",
    image: "https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/3d-portfolio",
    github: "https://github.com/yourusername/3d-portfolio",
    metrics: { performance: "60fps", visitors: "5k+", lighthouse: "98/100" },
    details: [
      "Built spline hero with layered Three.js particles for depth.",
      "Micro-interactions on CTA buttons and cards with Framer Motion.",
      "Lazy-loaded assets and tuned WebGL renderer for smooth 60fps.",
      "Achieved 98/100 Lighthouse performance score with optimized asset loading."
    ]
  },
  {
    title: "Gym Tracking Dashboard",
    timeline: "2024 · Client",
    category: "fullstack",
    tech: ["React", "Node", "MongoDB", "Recharts"],
    desc: "Dashboard to track workouts, sets, progress, and streaks.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwUlAVt8lAuLOzXd0fQPM5y-_KJaOqHu_-Gw&s",
    demo: "https://example.com/gym-dashboard",
    github: "https://github.com/yourusername/gym-dashboard",
    metrics: { users: "500+", retention: "85%", avgSession: "12min" },
    details: [
      "Custom chart components for load, reps, and PR velocity.",
      "Offline-first caching for gym sessions with IndexedDB.",
      "Role-based access for coaches vs. athletes.",
      "Increased user engagement by 85% with streak tracking and gamification."
    ]
  },
  {
    title: "Company Landing Page",
    timeline: "2024 · Agency",
    category: "ui/ux",
    tech: ["React", "Framer Motion", "GSAP"],
    desc: "Marketing site with hero motion paths and staggered scroll scenes.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRopI3KG_k8dE5xDYLC4IYS0_KGUuG9BasQIg&s",
    demo: "https://example.com/landing",
    github: "https://github.com/yourusername/company-landing",
    metrics: { conversionRate: "+45%", pageSpeed: "95/100", bounceRate: "-30%" },
    details: [
      "Cinematic hero with animated shapes and copy reveal.",
      "Section-based navigation with smooth anchor offsets.",
      "A/B test ready components for rapid copy swaps.",
      "Boosted conversion rate by 45% through optimized UX flow."
    ]
  },
  {
    title: "AI Hand-off Board",
    timeline: "2025 · Hackathon",
    category: "3d",
    tech: ["React", "Three.js", "WebSockets", "Vite"],
    desc: "Real-time collaboration board with floating 3D task chips.",
    image: "https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/ai-handoff",
    github: "https://github.com/yourusername/ai-handoff-board",
    metrics: { latency: "<50ms", concurrentUsers: "100+", uptime: "99.9%" },
    details: [
      "3D orbiting tags to visualize task ownership.",
      "Live presence cursors via WebSockets with sub-50ms latency.",
      "Export snapshots with canvas compositing.",
      "Won Best Innovation Award at TechHack 2025."
    ]
  },
  {
    title: "Data Storytelling Deck",
    timeline: "2023 · Freelance",
    category: "web",
    tech: ["React", "D3", "Spline"],
    desc: "Narrative data deck with scroll-linked stories and depth.",
    image: "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/data-deck",
    github: "https://github.com/yourusername/data-storytelling",
    metrics: { engagement: "+60%", shareRate: "35%", readTime: "8min" },
    details: [
      "Linked scenes that progress visuals as users scroll.",
      "Spline-based markers to spotlight key stats.",
      "Theme-aware components for dark and light decks.",
      "Featured in Design Weekly and achieved 35% social share rate."
    ]
  },
  {
    title: "E-commerce Platform",
    timeline: "2024 · Startup",
    category: "fullstack",
    tech: ["Next.js", "Stripe", "TailwindCSS", "PostgreSQL"],
    desc: "Full-stack e-commerce with cart, checkout, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/ecommerce",
    github: "https://github.com/yourusername/ecommerce-platform",
    metrics: { transactions: "10k+", revenue: "$250k+", cartRecovery: "28%" },
    details: [
      "Integrated Stripe for secure payment processing.",
      "Product catalog with advanced search and filtering.",
      "Admin panel with order management and analytics dashboard.",
      "Generated $250k+ in first 6 months with 28% cart recovery rate."
    ]
  },
  {
    title: "Weather App with Maps",
    timeline: "2024 · Personal",
    category: "web",
    tech: ["React", "OpenWeather API", "Mapbox", "Chart.js"],
    desc: "Real-time weather dashboard with interactive map visualization.",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/weather-app",
    github: "https://github.com/yourusername/weather-app",
    metrics: { users: "2k+", accuracy: "98%", loadTime: "1.2s" },
    details: [
      "Hourly and weekly forecast with interactive charts.",
      "Location-based weather with geolocation API.",
      "Dark mode toggle and responsive mobile design.",
      "Featured on Product Hunt with 200+ upvotes."
    ]
  },
  {
    title: "Task Management Tool",
    timeline: "2023 · Team Project",
    category: "fullstack",
    tech: ["React", "Firebase", "Redux", "Material-UI"],
    desc: "Collaborative task board with drag-and-drop functionality.",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/task-manager",
    github: "https://github.com/yourusername/task-manager",
    metrics: { teams: "50+", tasks: "5k+", productivity: "+40%" },
    details: [
      "Real-time sync across multiple users with Firebase.",
      "Drag-and-drop interface for task organization.",
      "Priority labels, due dates, and team assignments.",
      "Increased team productivity by 40% based on user surveys."
    ]
  },
  {
    title: "Portfolio CMS",
    timeline: "2023 · Freelance",
    category: "web",
    tech: ["Next.js", "Sanity.io", "TailwindCSS"],
    desc: "Content-managed portfolio site with blog and project showcase.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/portfolio-cms",
    github: "https://github.com/yourusername/portfolio-cms",
    metrics: { seoScore: "100/100", loadTime: "0.8s", posts: "50+" },
    details: [
      "Headless CMS integration with Sanity Studio.",
      "Dynamic blog with markdown support and syntax highlighting.",
      "SEO optimization and Open Graph metadata.",
      "Achieved perfect 100/100 SEO score with structured data."
    ]
  },
  {
    title: "Music Player App",
    timeline: "2024 · Personal",
    category: "ui/ux",
    tech: ["React", "Howler.js", "Spotify API", "CSS3"],
    desc: "Spotify-inspired music player with playlist management.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/music-player",
    github: "https://github.com/yourusername/music-player",
    metrics: { songs: "10k+", playlists: "500+", users: "1k+" },
    details: [
      "Audio playback with Howler.js for cross-browser support.",
      "Playlist creation and shuffle/repeat controls.",
      "Spotify API integration for track metadata and album art.",
      "Supports 10,000+ songs with instant search and filtering."
    ]
  },
  {
    title: "Recipe Finder App",
    timeline: "2024 · Hackathon",
    category: "web",
    tech: ["React", "Spoonacular API", "Redux Toolkit"],
    desc: "Recipe search engine with nutritional info and meal planning.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/recipe-finder",
    github: "https://github.com/yourusername/recipe-finder",
    metrics: { recipes: "50k+", searches: "10k+", saveRate: "45%" },
    details: [
      "Advanced search filters for dietary restrictions.",
      "Save favorite recipes with local storage.",
      "Nutritional breakdown and cooking instructions.",
      "45% of users save recipes for later, indicating high engagement."
    ]
  },
  {
    title: "Chat Application",
    timeline: "2023 · Learning Project",
    category: "fullstack",
    tech: ["React", "Socket.IO", "Node.js", "Express"],
    desc: "Real-time chat with rooms, typing indicators, and emoji support.",
    image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=1200&q=80",
    demo: "https://example.com/chat-app",
    github: "https://github.com/yourusername/chat-app",
    metrics: { messages: "100k+", rooms: "200+", activeUsers: "500+" },
    details: [
      "WebSocket connections for instant messaging.",
      "Multiple chat rooms with user presence indicators.",
      "Emoji picker and message history persistence.",
      "Handles 500+ concurrent users with minimal latency."
    ]
  }
];

export const experience = [
  {
    role: "Frontend Developer Intern",
    company: "Trinix",
    period: "Jun 2024 - Sep 2024",
    points: [
      "Built responsive company pages in React with atomic components.",
      "Integrated REST APIs, caching layers, and error boundaries.",
      "Partnered with design to ship motion specs without regressions."
    ]
  },
  {
    role: "Freelance Web Developer",
    company: "Self Employed",
    period: "2023 - Present",
    points: [
      "Delivered small business websites with React and Tailwind.",
      "Implemented analytics, heatmaps, and SEO best practices.",
      "Collaborated with designers to ship UI from Figma to production."
    ]
  },
  {
    role: "Open Source Contributor",
    company: "Community",
    period: "2022 - Present",
    points: [
      "Created documentation PRs and fixed accessibility issues.",
      "Reviewed community PRs with focus on DX and performance.",
      "Maintained component examples for Three.js learners."
    ]
  }
];

export const skills = {
  frontend: [
    "React",
    "JavaScript (ES6+)",
    "HTML5/CSS3",
    "TailwindCSS",
    "Framer Motion"
  ],
  backend: ["Node.js", "Express.js", "REST APIs", "Socket.IO"],
  tools: ["Git & GitHub", "VS Code", "Postman", "Figma", "Spline 3D"],
  "3d & motion": ["Three.js", "GSAP", "Spline"]
};

export const education = [
  {
    degree: "B.Tech in Computer Science",
    institute: "ABC Institute of Technology",
    period: "2021 - 2025"
  },
  {
    degree: "Full‑Stack Web Development",
    institute: "Online Courses & Bootcamps",
    period: "2022 - Present"
  },
  {
    degree: "Three.js & WebGL Specialization",
    institute: "Online",
    period: "2024"
  }
];

export const contactInfo = {
  email: "youremail@example.com",
  location: "City, Country",
  github: "github.com/yourusername",
  linkedin: "linkedin.com/in/yourusername"
};
