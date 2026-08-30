// ============================================================
// PORTFOLIO DATA - Centralized configuration file for Rishi Gupta
// ============================================================

export const personalInfo = {
  name: "Rishi Gupta",
  title: "AI Image & Video Generation Specialist",
  subtitle: "Computer Science Engineering Student (SRIST Jabalpur) focused on AI image & video generation, prompt engineering, generative visual workflows, and cinematic storytelling.",
  email: "rishiguptaff0076@gmail.com",
  phone: "+91 9343595630",
  location: "Jabalpur, India",
  linkedin: "https://linkedin.com/in/rishi-gupta-56a73b30a",
  github: "https://github.com/rishi-777-rg",
  portfolioSocial: "https://github.com/rishi-777-rg",
  resumeUrl: "/assets/Rishi_Gupta_Resume.pdf",
  availability: "Open to AI Creative Internships",
  education: {
    degree: "B.Tech in Computer Science Engineering (Expected 2027)",
    college: "Shri Ram Institute of Science and Technology, Jabalpur",
    cgpa: "7.33",
  },
};

export const aboutData = {
  intro: "I'm a Computer Science Engineering student at Shri Ram Institute of Science and Technology, Jabalpur, with a passionate focus on Generative AI, AI visual creation, and technical automation.",
  paragraphs: [
    "I specialize in converting creative concepts into high-impact visuals using state-of-the-art AI image and video models like FLUX, Stable Diffusion, Midjourney, Kling AI, and Runway Gen-3.",
    "Combining my CS background (Python, React, REST APIs, AI/ML basics) with creative direction, I build structured prompt engineering pipelines, camera motion controls, and post-production workflows.",
    "Whether it's transforming a static image into a 3D camera-tracked motion sequence or crafting photorealistic product advertisements, my goal is to deliver commercial-grade AI visual content.",
  ],
  highlights: [
    { label: "Generative AI", icon: "Sparkles" },
    { label: "Prompt Engineering", icon: "Code2" },
    { label: "AI Image Generation", icon: "Image" },
    { label: "AI Video Generation", icon: "Film" },
    { label: "Camera Motion Control", icon: "Film" },
    { label: "Visual Storytelling", icon: "Eye" },
  ],
};

export const skillCategories = [
  {
    id: "image",
    title: "AI Image Generation",
    icon: "Image",
    color: "purple",
    skills: [
      "FLUX", "Stable Diffusion", "Midjourney", "DALL·E",
      "Adobe Firefly", "Prompt Engineering", "Image-to-Image",
      "Inpainting / Outpainting", "Character Consistency",
    ],
  },
  {
    id: "video",
    title: "AI Video Generation",
    icon: "Film",
    color: "cyan",
    skills: [
      "Runway Gen-3", "Kling AI", "Pika", "Luma Dream Machine",
      "Hailuo AI", "Text-to-Video", "Image-to-Video",
      "Camera Push-in / Orbit", "Motion Control",
    ],
  },
  {
    id: "technical",
    title: "Technical & CS Foundation",
    icon: "Cpu",
    color: "pink",
    skills: [
      "Python", "JavaScript", "React", "Node.js (Basics)",
      "Firebase", "REST APIs", "Git & GitHub", "TensorFlow Lite",
      "Cisco Cybersecurity Certified",
    ],
  },
  {
    id: "postprod",
    title: "Post-Production & Workflows",
    icon: "Layers",
    color: "amber",
    skills: [
      "ComfyUI", "ControlNet", "LoRA Tuning",
      "Photoshop", "Premiere Pro", "CapCut", "Color Grading",
    ],
  },
];

export const portfolioProjects = [
  {
    id: 1,
    title: "Camera Push-In Portrait",
    category: "AI Videos",
    filterCategories: ["All", "AI Videos", "AI Images"],
    description: "Cinematic camera push-in sequence on an AI-generated photorealistic character portrait.",
    longDescription: "Starting with a photorealistic 2K close-up portrait, this project demonstrates controlled AI video generation. Using Kling AI and image-to-video techniques, a slow cinematic push-in shot was generated, maintaining facial consistency and skin texture while adding natural lighting changes.",
    image: "/assets/images/close-up-portrait.jpeg",
    videoSrc: "/assets/videos/portrait-push-in.mp4",
    tools: ["Kling AI", "Prompt Engineering", "Image-to-Video"],
    status: "Personal AI Experiment",
    workflow: "Midjourney/FLUX Portrait → Prompted Camera Motion (Push-in) → Kling AI Motion Pass → Color Grading",
    isVideo: true,
  },
  {
    id: 2,
    title: "Product Orbit Advert",
    category: "Product Ads",
    filterCategories: ["All", "Product Ads", "AI Videos"],
    description: "360-degree camera orbit video sequence around a luxury product on a marble podium.",
    longDescription: "A conceptual product commercial exploring AI-driven 3D product visualization. Combining high-detail studio render prompting with camera orbit motion control to create a seamless luxury product advertisement.",
    image: "/assets/images/perfume-podium.jpeg",
    videoSrc: "/assets/videos/product-orbit.mp4",
    tools: ["Generative AI", "Runway Gen-3", "Photoshop"],
    status: "Personal AI Experiment",
    workflow: "Product Render Prompt → Lighting Control → Video Motion Synthesis → Post-Production Polish",
    isVideo: true,
  },
  {
    id: 3,
    title: "Foggy Forest Cinematic Motion",
    category: "Cinematic",
    filterCategories: ["All", "Cinematic", "AI Videos"],
    description: "Atmospheric tracking shot through a dense foggy forest with volumetric lighting.",
    longDescription: "An environmental visual experiment exploring depth, fog density, and camera motion in AI video generation. The camera seamlessly tracks forward through a misty landscape with realistic light scattering.",
    image: "/assets/images/human-silhouette.jpeg",
    videoSrc: "/assets/videos/foggy-forest.mp4",
    tools: ["AI Video Generation", "Runway", "Prompt Engineering"],
    status: "Personal AI Experiment",
    workflow: "Environment Prompting → Volumetric Light Specs → Motion Synthesis → Frame Interpolation",
    isVideo: true,
  },
  {
    id: 4,
    title: "Geometric Particles Transformation",
    category: "Experiments",
    filterCategories: ["All", "Experiments", "AI Videos"],
    description: "Surreal particle transformation and liquid metal morphing sequence.",
    longDescription: "An abstract motion experiment testing AI video model capabilities with fluid dynamics and particle physics. Features geometric shape formation transitioning into liquid metal morphing.",
    image: "/assets/images/liquid-metal-face.jpeg",
    videoSrc: "/assets/videos/geometric-particles.mp4",
    tools: ["ComfyUI", "Kling AI", "LoRA"],
    status: "Personal AI Experiment",
    workflow: "Abstract Concept → Particle Field Prompting → Dynamic Video Generation → High FPS Export",
    isVideo: true,
  },
  {
    id: 5,
    title: "Commercial Sneaker Splash",
    category: "Product Ads",
    filterCategories: ["All", "Product Ads", "AI Images"],
    description: "High-speed commercial advertising visual of a floating sneaker with powder splash.",
    longDescription: "Exploration of freeze-frame dynamic action in commercial advertising. Focuses on particle splash physics, vibrant contrast, and high-end footwear product placement.",
    image: "/assets/images/sneaker-splash.jpeg",
    tools: ["FLUX", "Prompt Engineering", "Photoshop"],
    status: "Personal AI Experiment",
    workflow: "Product Placement Prompt → Powder Particle Spec → High-Resolution Upscale → Color Grade",
  },
  {
    id: 6,
    title: "Couture City Fashion Campaign",
    category: "AI Images",
    filterCategories: ["All", "AI Images"],
    description: "Editorial fashion campaign showcasing futuristic couture apparel in an urban night environment.",
    longDescription: "A conceptual fashion campaign exploring character styling, fabric texture rendering, and neon-lit street ambiance with cinematic shallow depth of field.",
    image: "/assets/images/couture-model.jpeg",
    tools: ["Midjourney", "Generative AI", "Photoshop"],
    status: "Personal AI Experiment",
    workflow: "Style Brief → Editorial Lighting Prompt → Character Consistency Pass → Final Polish",
  },
];

export const filterCategories = ["All", "AI Videos", "AI Images", "Product Ads", "Cinematic", "Experiments"];

export const workflowSteps = [
  {
    number: "01",
    title: "Concept",
    description: "Define the visual idea, mood, subject and camera direction. Translate key objectives into visual parameters.",
    icon: "Lightbulb",
  },
  {
    number: "02",
    title: "Prompt",
    description: "Develop structured, technical prompts covering subject, environment, lighting, lens specs (85mm, 35mm), camera motion and style.",
    icon: "Code2",
  },
  {
    number: "03",
    title: "Generate",
    description: "Produce multiple image/video variations using FLUX, Midjourney, Kling AI, or Runway Gen-3, evaluating composition and physics.",
    icon: "Sparkles",
  },
  {
    number: "04",
    title: "Refine",
    description: "Apply upscaling, consistency techniques, motion interpolation, and post-production color grading.",
    icon: "SlidersHorizontal",
  },
  {
    number: "05",
    title: "Deliver",
    description: "Export high-resolution production-ready visual assets for social media, brand advertising, or cinematic reels.",
    icon: "CheckCircle",
  },
];

export const promptShowcase = {
  prompt: "cinematic camera push-in, photorealistic 2K portrait of a man, dramatic studio rim lighting, volumetric dust particles, shallow depth of field, 85mm lens, f/1.8, cinematic color grading, hyper detailed skin texture",
  explanation: "Good AI video and image results come from controlling camera language (push-in, pan, tilt), lens parameters (85mm f/1.8), lighting direction, and material physics — giving the generative model precise direction.",
  breakdown: [
    { label: "Camera Motion", value: "cinematic camera push-in, 85mm lens, f/1.8" },
    { label: "Subject", value: "photorealistic 2K portrait, hyper detailed skin texture" },
    { label: "Lighting", value: "dramatic studio rim lighting, volumetric dust" },
    { label: "Post/Style", value: "cinematic color grading, shallow depth of field" },
    { label: "Model Control", value: "controlled motion & skin texture preservation" },
  ],
};

export const videoShowcase = {
  title: "AI Video Reel Showcase",
  description: "A showcase of AI video generation experiments by Rishi Gupta — featuring camera push-in portraits, 360° product orbits, and atmospheric tracking shots generated with Kling AI and Runway Gen-3.",
  videoSrc: "/assets/videos/portrait-push-in.mp4",
  posterSrc: "/assets/images/close-up-portrait.jpeg",
  tools: ["Kling AI", "Runway Gen-3", "FLUX", "DaVinci Resolve"],
};
