// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "Short blog posts about my publications.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Publications I authored or co-authored.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "My professional and personal projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-service",
          title: "Service",
          description: "Teaching, seminar slides, peer review, research funding, conferences, and workshops.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "post-validity-preserving-hierarchical-rl-for-joint-routing-and-switch-placement-in-eda",
        
          title: "Validity-Preserving Hierarchical RL for Joint Routing and Switch Placement in EDA",
        
        description: "Accepted at ICLR 2027.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/VALIDITY_PRESERVING_ROUTING/";
          
        },
      },{id: "post-fahnes-feature-aware-hyper-graph-generation-via-next-scale-prediction",
        
          title: "FAHNES: Feature-aware (Hyper)graph Generation via Next-Scale Prediction",
        
        description: "Accepted at ICML 2026.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/FAHNES/";
          
        },
      },{id: "post-hygene-a-diffusion-based-hypergraph-generation-method",
        
          title: "HYGENE: A Diffusion-based Hypergraph Generation Method",
        
        description: "Accepted at AAAI 2025.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/HYGENE/";
          
        },
      },{id: "news-i-started-a-phd-at-télécom-paris-advised-by-jhony-giraldo-enzo-tartaglione-and-lirida-naviner-the-phd-focuses-on-generative-models-and-graph-theory-and-aims-at-developing-deep-learning-methods-able-to-automate-parts-of-the-design-of-electronic-systems",
          title: 'I started a PhD at Télécom Paris. Advised by Jhony Giraldo, Enzo Tartaglione...',
          description: "",
          section: "News",},{id: "news-our-paper-hygene-a-diffusion-based-hypergraph-generation-method-has-been-accepted-at-aaai-2025",
          title: 'Our paper “HYGENE: A Diffusion-based Hypergraph Generation Method” has been accepted at AAAI...',
          description: "",
          section: "News",},{id: "news-our-paper-feature-aware-hyper-graph-generation-via-next-scale-prediction-has-been-accepted-at-icml-2026",
          title: 'Our paper “Feature-aware (Hyper)graph Generation via Next-Scale Prediction” has been accepted at ICML...',
          description: "",
          section: "News",},{id: "news-we-received-a-7-500-hi-paris-grant-for-a-research-visit-to-epfl",
          title: 'We received a €7,500 Hi! PARIS grant for a research visit to EPFL....',
          description: "",
          section: "News",},{id: "news-our-paper-validity-preserving-hierarchical-rl-for-joint-routing-and-switch-placement-in-eda-has-been-accepted-at-iclr-2027",
          title: 'Our paper “Validity-Preserving Hierarchical RL for Joint Routing and Switch Placement in EDA”...',
          description: "",
          section: "News",},{id: "projects-the-flame-remembers",
          title: 'The Flame Remembers',
          description: "A short game entirely vibe-coded with Codex over a few days.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/flame-remembers/";
            },},{id: "projects-phd",
          title: 'PhD',
          description: "PhD I am currently enrolled in.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/phd/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
