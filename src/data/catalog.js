/**
 * Kartik Pawar (github.com/Kartik13-op) - Developer Portfolio Data Catalog
 * Maps real repositories, uploaded assets, bio slides, and skill pillars.
 */

export const EASY_RAG_COVER_BG = new URL(
  '../assets/images/easy_rag_cover_1796828940505.jpg',
  import.meta.url
).href;

export const FORMA_SKY_BG = new URL(
  '../assets/images/forma_astryx_sky_1798291854972.jpg',
  import.meta.url
).href;

export const SIDE_QUEST_AIRMOUSE_IMG = new URL(
  '../assets/images/sidequest_airmouse_1798291852752.jpg',
  import.meta.url
).href;

export const SIDE_QUEST_WALLPAPER_IMG = new URL(
  '../assets/images/sidequest_live_wallpaper_1798291854420.jpg',
  import.meta.url
).href;

export const SIDE_QUEST_PYPORTUI_IMG = new URL(
  '../assets/images/sidequest_pyportui_1798291856157.jpg',
  import.meta.url
).href;

export const SIDE_QUEST_MAKE_MY_REPO_IMG = new URL(
  '../assets/images/sidequest_make_my_repo_1798291856714.jpg',
  import.meta.url
).href;

export const SIDE_QUEST_PICO_IMG = new URL(
  '../assets/images/sidequest_pico_1798291856702.jpg',
  import.meta.url
).href;

export function webPhoto(stem) {
  if (!stem) return '';
  if (
    stem.startsWith('http') ||
    stem.startsWith('/') ||
    stem.startsWith('./') ||
    stem.startsWith('blob:') ||
    stem.startsWith('data:')
  ) {
    return stem;
  }
  if (stem.includes('.')) {
    return `./assets/projects/${stem}`;
  }
  return `./assets/projects/${stem}.webp`;
}

export function hiResPhoto(stem) {
  return webPhoto(stem);
}

export const GITHUB_PROFILE_URL = 'https://github.com/Kartik13-op';
export const OFFICIAL_BRAND_STORE_URL = 'https://github.com/Kartik13-op?tab=repositories';

export const PRODUCTS = [
  {
    id: '01',
    category: 'AI / WORLD MODEL',
    title: 'AI World Model',
    repoName: 'world-model',
    sectionId: 'piece-sweatshirt',
    priceCents: 1,
    priceFormatted: 'PYTHON · PYTORCH',
    sizes: ['OPTICAL FLOW', 'AUTOENCODER', 'U-NET'],
    defaultSize: 'U-NET',
    spec: 'PyTorch neural world simulator trained on raw video: estimates camera ego-motion via dense optical flow, compresses frames with a spatial autoencoder, predicts future dynamics through a latent transition U-Net, and decodes interactive rollouts in real time.',
    outboundUrl: 'https://github.com/Kartik13-op/world-model',
    cardPrimaryShot: 'world_model_frame.webp',
    cardHoverShot: 'world_model_visual.webp',
  },
  {
    id: '06',
    category: 'WIRELESS / INPUT',
    title: 'TouchKeys',
    repoName: 'mobile-gamepad',
    sectionId: 'section-touchkeys',
    priceCents: 1,
    priceFormatted: 'HTML · WEBSOCKETS',
    sizes: ['XBOX PAD', 'KBM MODE', 'QR CONNECT'],
    defaultSize: 'XBOX PAD',
    spec: 'Turn any smartphone into a low-latency wireless keyboard, mouse, or Xbox 360 controller over local Wi-Fi via instant QR pairing and WebSockets.',
    outboundUrl: 'https://touchkeys.hikartik.workers.dev/',
    cardPrimaryShot: 'touchkeys.webp',
    cardHoverShot: 'touchkeys_visual.webp',
  },
  {
    id: '09',
    category: 'GRAPHICS / GPU',
    title: 'PixBoost',
    repoName: 'PixBoost',
    sectionId: 'section-pixboost',
    priceCents: 1,
    priceFormatted: 'PYTHON · OPTICAL FLOW',
    sizes: ['OPTICAL FLOW', 'GPU RENDER', '2X FRAMES'],
    defaultSize: 'OPTICAL FLOW',
    spec: 'Real-time frame interpolation engine for Windows using dense optical flow estimation and GPU-accelerated rendering to synthesize smoother intermediate frames.',
    outboundUrl: 'https://github.com/Kartik13-op/PixBoost',
    cardPrimaryShot: 'pixboost.webp',
    cardHoverShot: 'pixboost_visual.webp',
  },
  {
    id: '10',
    category: 'OS / INPUT',
    title: 'SOCD Cleaner',
    repoName: 'SOCD_Cleaner',
    sectionId: 'section-socd-cleaner',
    priceCents: 1,
    priceFormatted: 'PYTHON · RAW INPUT',
    sizes: ['LAST-INPUT', 'WASD HOOK', 'ZERO LAG'],
    defaultSize: 'LAST-INPUT',
    spec: 'Software implementation of Simultaneous Opposing Cardinal Directions (SOCD) resolution. Intercepts raw keyboard input at the OS level and enforces last-input-wins logic.',
    outboundUrl: 'https://github.com/Kartik13-op/SOCD_Cleaner',
    cardPrimaryShot: 'socd-cleaner.webp',
    cardHoverShot: 'socd_cleaner_visual.webp',
  },
  {
    id: '11',
    category: 'SYSTEM / WINDOWS',
    title: 'Windows Optimizer',
    repoName: 'windows-system-optimizer',
    sectionId: 'section-windows-optimizer',
    priceCents: 1,
    priceFormatted: 'PYTHON · WIN32',
    sizes: ['BOOSTER', 'CLEANER', 'SCANNER'],
    defaultSize: 'BOOSTER',
    spec: 'Open-source Performance Booster, Disc Cleaner, and Security Scanner utility built to trim background overhead and keep Windows machines fast and clean.',
    outboundUrl: 'https://github.com/Kartik13-op/windows-system-optimizer',
    cardPrimaryShot: 'windows_optimizer_visual.webp',
    cardHoverShot: 'socd-cleaner.webp',
  },
  {
    id: '04',
    category: 'RL / EXPERIMENT',
    title: 'ai-cupcake-snake',
    repoName: 'ai-cupcake-snake',
    sectionId: 'piece-black-tee',
    priceCents: 1,
    priceFormatted: 'PYTHON · DQN RL',
    sizes: ['RAYCAST', 'Q-NETWORK', 'MIT'],
    defaultSize: 'RAYCAST',
    spec: 'A Deep Q-Learning snake agent that learns to hunt cupcakes and avoid collisions using 16-ray perception, epsilon decay, and experience replay.',
    outboundUrl: 'https://github.com/Kartik13-op/ai-cupcake-snake',
    cardPrimaryShot: 'cupcake_snake.webp',
    cardHoverShot: 'ai_cupcake_snake_visual.webp',
  },
  {
    id: '12',
    category: 'RL / SIMULATION',
    title: 'ai-driven-car',
    repoName: 'ai-driven-car',
    sectionId: 'piece-black-tee',
    priceCents: 1,
    priceFormatted: 'PYTHON · DQN RL',
    sizes: ['TOP-DOWN 2D', 'LIDAR RAYS', 'DQN'],
    defaultSize: 'DQN',
    spec: 'A 2D top-down driving simulator where an autonomous AI agent steers through an infinite obstacle field with multi-ray distance sensors.',
    outboundUrl: 'https://github.com/Kartik13-op/ai-driven-car',
    cardPrimaryShot: 'ai-driving.webp',
    cardHoverShot: 'ai_driven_car_visual.webp',
  },
  {
    id: '13',
    category: 'AI / LOCAL RAG',
    title: 'easy-rag',
    repoName: 'easy-rag',
    sectionId: 'piece-black-tee',
    priceCents: 1,
    priceFormatted: 'PYTHON · OLLAMA',
    sizes: ['MARKITDOWN', 'CHROMADB', 'LOCAL LLM'],
    defaultSize: 'LOCAL LLM',
    spec: 'Offline RAG assistant: converts PDF/Word/PPTX via MarkItDown, indexes chunks in ChromaDB with Gemma:300M, and reasons locally via DeepSeek-R1:1.5B.',
    outboundUrl: 'https://github.com/Kartik13-op/easy-rag',
    cardPrimaryShot: EASY_RAG_COVER_BG,
    cardHoverShot: 'offline-rag.webp',
  },
];

export const PRODUCTS_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

// Clean 8 featured repos + complete 24-repo archive from github.com/Kartik13-op
export const CATALOG_DISPLAY_ORDER = ['01', '06', '09', '10', '11', '04', '12', '13'];

export const ALL_GITHUB_REPOS = [
  {
    id: 'forma',
    title: 'forma',
    language: 'Web · Astryx UI',
    tag: 'BYOK · HTML CHATBOT',
    description: 'Interactive AI interface rendering sandboxed HTML, SVG, 3D scenes, websites, decks, docs, and sheets. Design by Astryx.',
    url: 'https://forma.hikartik.workers.dev/',
    image: FORMA_SKY_BG,
    sectionId: 'section-forma',
  },
  {
    id: 'world-model',
    title: 'world-model',
    language: 'Python',
    tag: 'PYTORCH · WORLD SIM',
    description: 'Learns to simulate interactive video from raw footage using optical flow, an autoencoder, and a latent transition U-Net.',
    url: 'https://github.com/Kartik13-op/world-model',
    image: 'world_model_frame.webp',
    sectionId: 'piece-sweatshirt',
  },
  {
    id: 'mobile-gamepad',
    title: 'mobile-gamepad',
    language: 'HTML · Python',
    tag: 'TOUCHKEYS WIRELESS',
    description: 'Turn any phone into a low-latency wireless Xbox 360 gamepad, keyboard, or mouse over Wi-Fi with QR pairing.',
    url: 'https://touchkeys.hikartik.workers.dev/',
    image: 'touchkeys.webp',
    sectionId: 'section-touchkeys',
  },
  {
    id: 'PixBoost',
    title: 'PixBoost',
    language: 'Python',
    tag: '2X FRAME GEN',
    description: 'Real-time Windows frame interpolation using dense optical flow estimation and GPU-accelerated rendering.',
    url: 'https://github.com/Kartik13-op/PixBoost',
    image: 'pixboost.webp',
    sectionId: 'section-pixboost',
  },
  {
    id: 'SOCD_Cleaner',
    title: 'SOCD_Cleaner',
    language: 'Python',
    tag: 'OS INPUT HOOK',
    description: 'Software Simultaneous Opposing Cardinal Directions resolver enforcing deterministic last-input-wins switching.',
    url: 'https://github.com/Kartik13-op/SOCD_Cleaner',
    image: 'socd-cleaner.webp',
    sectionId: 'section-socd-cleaner',
  },
  {
    id: 'windows-system-optimizer',
    title: 'windows-system-optimizer',
    language: 'Python',
    tag: 'WIN32 UTILITY',
    description: 'Open-source Performance Booster, deep Disk Cleaner, and Security Scanner for Windows.',
    url: 'https://github.com/Kartik13-op/windows-system-optimizer',
    image: 'windows_optimizer_visual.webp',
    sectionId: 'section-windows-optimizer',
  },
  {
    id: 'ai-cupcake-snake',
    title: 'ai-cupcake-snake',
    language: 'Python',
    tag: 'DQN · 16-RAY RL',
    description: 'Deep Q-Learning snake agent that learns to hunt cupcakes and avoid walls using raycast perception.',
    url: 'https://github.com/Kartik13-op/ai-cupcake-snake',
    image: 'cupcake_snake.webp',
    sectionId: 'piece-black-tee',
  },
  {
    id: 'ai-driven-car',
    title: 'ai-driven-car',
    language: 'Python',
    tag: '2D DQN SIMULATION',
    description: 'Top-down 2D driving simulation where an autonomous AI steers through obstacles via DQN reinforcement learning.',
    url: 'https://github.com/Kartik13-op/ai-driven-car',
    image: 'ai-driving.webp',
    sectionId: 'piece-black-tee',
  },
  {
    id: 'easy-rag',
    title: 'easy-rag',
    language: 'Python',
    tag: 'OLLAMA · CHROMADB',
    description: 'Modular offline RAG tool ingesting PDFs/docs via MarkItDown and answering with local Ollama LLMs.',
    url: 'https://github.com/Kartik13-op/easy-rag',
    image: EASY_RAG_COVER_BG,
    sectionId: 'piece-black-tee',
  },
  {
    id: 'wifi-radar',
    title: 'wifi-radar',
    language: 'Python',
    tag: 'SIGNAL SENSING',
    description: 'Environmental sensing utility monitoring Wi-Fi signal strength, latency, and anomalies to detect path movement.',
    url: 'https://github.com/Kartik13-op/wifi-radar',
    image: 'wifi_radar_visual.webp',
  },
  {
    id: 'VoxelVibranceShader',
    title: 'VoxelVibranceShader',
    language: 'GLSL',
    tag: 'OPENGL · OPTIFINE',
    description: 'Minecraft OptiFine GLSL shader featuring noise-based PBR generation and pixelated vanilla-matched shadows.',
    url: 'https://github.com/Kartik13-op/VoxelVibranceShader',
    image: 'voxel_vibrance_visual.webp',
  },
  {
    id: 'PixelBridge',
    title: 'PixelBridge',
    language: 'Python',
    tag: 'SCREEN UPSCALER',
    description: 'Captures a Windows screen region, scales frames in real time, and composites a borderless fullscreen overlay.',
    url: 'https://github.com/Kartik13-op/PixelBridge',
    image: 'pixelbridge_visual.webp',
  },
  {
    id: 'pocketpc',
    title: 'pocketpc',
    language: 'Python',
    tag: 'REMOTE DESKTOP',
    description: 'Remote desktop bridge streaming live PC display to mobile screens with full remote input control.',
    url: 'https://github.com/Kartik13-op/pocketpc',
    image: 'pocketpc_visual.webp',
  },
  {
    id: 'pyportui',
    title: 'pyportui',
    language: 'Python · HTML/CSS',
    tag: 'LOCAL DESKTOP GUI',
    description: 'Personal Python GUI library for local computer tasks—pairing HTML & CSS design freedom with Python backend pipelines.',
    url: 'https://github.com/Kartik13-op/pyportui',
    image: SIDE_QUEST_PYPORTUI_IMG,
    sectionId: 'section-side-quests',
  },
  {
    id: 'bgkit',
    title: 'bgkit',
    language: 'HTML · CSS',
    tag: 'WEB BACKGROUNDS',
    description: 'Lightweight copy-paste animated backgrounds ready to drop cleanly into any webpage.',
    url: 'https://github.com/Kartik13-op/bgkit',
    image: 'bgkit_visual.webp',
  },
  {
    id: 'CarScape',
    title: 'CarScape',
    language: 'Python · Ursina',
    tag: '3D SURVIVAL GAME',
    description: 'Script-based 3D survival driving game built directly in the Python Ursina engine.',
    url: 'https://github.com/Kartik13-op/CarScape',
    image: 'ai_driven_car_visual.webp',
  },
  {
    id: 'make-my-repo',
    title: 'make-my-repo',
    language: 'Python · Web',
    tag: 'AI AGENT SKILL',
    description: 'A skill for AI agents that prepares, structures, and polishes any project to make it GitHub-ready.',
    url: 'https://kartik13-op.github.io/make-my-repo/',
    image: SIDE_QUEST_MAKE_MY_REPO_IMG,
    sectionId: 'section-side-quests',
  },
  {
    id: 'ai-calculator',
    title: 'ai-calculator',
    language: 'Python · PyTorch',
    tag: 'NEURAL ARITHMETIC',
    description: 'Beginner-friendly PyTorch neural network experiment learning arithmetic operations from examples.',
    url: 'https://github.com/Kartik13-op/ai-calculator',
    image: null,
  },
  {
    id: 'Render-Blender-On-Cloud',
    title: 'Render-Blender-On-Cloud',
    language: 'Python · Colab',
    tag: 'FREE CLOUD GPU',
    description: 'Pipeline to render heavy Blender 3D animations and scenes on free Google Colab cloud GPUs.',
    url: 'https://github.com/Kartik13-op/Render-Blender-On-Cloud',
    image: null,
  },
  {
    id: 'premium-scrollytelling-boilerplate',
    title: 'premium-scrollytelling-boilerplate',
    language: 'HTML · Canvas',
    tag: 'WEBP SEQUENCES',
    description: 'Cinematic video scroll sequences in vanilla HTML5 Canvas with automated Python video-to-WebP extraction.',
    url: 'https://github.com/Kartik13-op/premium-scrollytelling-boilerplate',
    image: null,
  },
  {
    id: 'live-wallpaper',
    title: 'live-wallpaper',
    language: 'Python',
    tag: 'SAFE · NO BLOAT',
    description: 'Lightweight, low-overhead Windows live wallpaper utility built cleanly with zero bloatware and safe local playback.',
    url: 'https://github.com/Kartik13-op/live-wallpaper',
    image: SIDE_QUEST_WALLPAPER_IMG,
    sectionId: 'section-side-quests',
  },
  {
    id: 'ShAir',
    title: 'ShAir',
    language: 'HTML · Local Net',
    tag: 'WIRELESS DROP',
    description: 'Frictionless local wireless sharing tool in the browser for fast cross-device transfers.',
    url: 'https://github.com/Kartik13-op/ShAir',
    image: null,
  },
  {
    id: 'airmouse',
    title: 'airmouse',
    language: 'Python · Vision',
    tag: 'GESTURE CONTROL',
    description: 'An app that lets you control your cursor and perform actions directly using your hand gestures.',
    url: 'https://github.com/Kartik13-op/airmouse',
    image: SIDE_QUEST_AIRMOUSE_IMG,
    sectionId: 'section-side-quests',
  },
  {
    id: 'pico',
    title: 'pico',
    language: 'HTML · Multiplayer',
    tag: 'SPLITSCREEN + ONLINE',
    description: 'Browser party game for friends and family supporting shared splitscreen and online multiplayer sessions.',
    url: 'https://pico.hikartik.workers.dev/',
    image: SIDE_QUEST_PICO_IMG,
    sectionId: 'section-side-quests',
  },
];

// 1. Hero WebGL2 Sky + Frosted Glassy Disc (portrait photo removed)
export const ACT1_HERO_BG = './assets/aistudio/home-build-to-spec__bgimage_a727a1d4.webp';

export const SOLVING_PROBLEMS_BG = new URL(
  '../assets/images/pastel_sky_solving_problems_1796825308793.jpg',
  import.meta.url
).href;

export const CONNECT_WATERCOLOR_BG = new URL(
  '../assets/images/connect_pastel_sky_1796829921472.jpg',
  import.meta.url
).href;

export const ACT1_HERO_FRAMES = [];

// 1B. Straight unboxed editorial prose revealed on the left & right of the persistent frosted disc
export const HERO_SIDE_INFO = {
  leftLead: 'I build practical software to solve core real-world problems in the most efficient way possible,',
  leftRest:
    'shipping raw OS input hooks, local Wi-Fi controller bridges, GPU frame interpolation engines, and offline RAG workflows without heavy wrappers or unnecessary bloat.',
  rightLead: 'On the side, I explore curious AI experiments from neural world models trained on raw video to reinforcement learning agents,',
  rightRest:
    'combining Python, Ursina game development, foundational PyTorch, clean HTML & CSS, and disciplined AI automations to build real systems at scale.',
};

// 2. AI World Model Showcase (01): Open Single-Chunk Breakdown + Sticky Video
export const SWEATSHIRT_SHOWCASE = {
  productId: '01',
  anchorStem: 'world_model_frame.webp',
  videoSrc: './assets/projects/world_model.mp4',
  infoSlides: [
    {
      index: '01 / 03',
      tag: 'OVERVIEW',
      title: 'Neural World Simulator',
      body: 'Learns to simulate interactive video directly from raw footage in PyTorch—generating coherent next frames without a traditional game engine.',
      specs: [
        { k: 'FRAMEWORK', v: 'PyTorch' },
        { k: 'INPUT', v: 'Raw Video Footage' },
        { k: 'REPOSITORY', v: 'Kartik13-op/world-model' },
      ],
    },
    {
      index: '02 / 03',
      tag: 'ARCHITECTURE',
      title: 'Optical Flow + Transition U-Net',
      body: 'Estimates camera ego-motion via dense optical flow, compresses frames with an autoencoder, and rolls forward dynamics through a latent-space transition U-Net.',
      specs: [
        { k: 'MOTION', v: 'Optical Flow Estimation' },
        { k: 'COMPRESSION', v: 'Spatial Autoencoder' },
        { k: 'TRANSITION', v: 'Latent-Space U-Net' },
      ],
    },
    {
      index: '03 / 03',
      tag: 'INTERACTION',
      title: 'Real-Time Latent Exploration',
      body: 'Steer camera motion interactively in real time inside the learned latent manifold, predicting spatial perspective and lighting frame by frame.',
      specs: [
        { k: 'RUNTIME', v: 'Real-Time Rollout' },
        { k: 'CONTROL', v: 'Action-Conditioned Step' },
        { k: 'STATUS', v: 'Open Source' },
      ],
    },
  ],
};

// 3. 4-Blade Kinetic Carousel: TouchKeys, PixBoost, SOCD Cleaner, Windows Optimizer
// Clicking any blade scrolls smoothly straight to its dedicated section below!
export const BLACK_TEE_FRAMES = [
  {
    productId: '06',
    title: 'TouchKeys',
    tag: 'WIRELESS GAMEPAD & KBM',
    targetSection: '#section-touchkeys',
    stem: 'touchkeys.webp',
    objectPosition: '50% 50%',
    lightBackdrop: true,
  },
  {
    productId: '09',
    title: 'PixBoost',
    tag: '2X FRAME INTERPOLATION',
    targetSection: '#section-pixboost',
    stem: 'pixboost.webp',
    objectPosition: '50% 50%',
    lightBackdrop: true,
  },
  {
    productId: '10',
    title: 'SOCD Cleaner',
    tag: 'RAW OS INPUT HOOK',
    targetSection: '#section-socd-cleaner',
    stem: 'socd-cleaner.webp',
    objectPosition: '50% 50%',
    lightBackdrop: true,
  },
  {
    productId: '11',
    title: 'Windows Optimizer',
    tag: 'BOOST · CLEAN · SCAN',
    targetSection: '#section-windows-optimizer',
    stem: 'windows_optimizer_visual.webp',
    objectPosition: '50% 50%',
    lightBackdrop: false,
  },
];

// 4. Scroll-Driven RL Sims & RAG Showcase (Left Headings + Middle Info + Right Preview)
export const SOCKS_TRIPTYCH = [
  {
    productId: '04',
    title: 'ai-cupcake-snake',
    headline: '16-Ray Deep Q-Learning Agent',
    summary:
      'A Deep Q-Network snake agent trained strictly through 16-directional raycast perception, epsilon decay, and experience replay—learning spatial navigation and cupcake hunting directly from live trial and error.',
    outcomes: [
      { value: '16-Ray', label: 'Spatial Perception' },
      { value: 'DQN', label: 'Experience Replay' },
    ],
    stem: 'cupcake_snake.webp',
    videoSrc: './assets/projects/cupcake_snake.mp4',
    outboundUrl: 'https://github.com/Kartik13-op/ai-cupcake-snake',
    alt: 'ai-cupcake-snake — Deep Q-Learning raycast snake gameplay',
  },
  {
    productId: '12',
    title: 'ai-driven-car',
    headline: 'Autonomous 2D Navigation Loop',
    summary:
      'Top-down autonomous driving simulator where a neural policy steers and throttles around an endless stream of obstacles using real-time multi-ray distance sensors.',
    outcomes: [
      { value: 'LiDAR', label: 'Multi-Ray Sensing' },
      { value: 'Real-Time', label: 'Autonomous Steering' },
    ],
    stem: 'ai-driving.webp',
    outboundUrl: 'https://github.com/Kartik13-op/ai-driven-car',
    alt: 'ai-driven-car — 2D top-down DQN autonomous driving simulation',
  },
  {
    productId: '13',
    title: 'easy-rag',
    headline: 'Zero-Cloud Local RAG Pipeline',
    summary:
      'Converts PDFs, presentations, and Word files via MarkItDown, indexes vector chunks locally with Gemma:300M inside ChromaDB, and answers privately using DeepSeek-R1:1.5B—completely offline.',
    outcomes: [
      { value: '100%', label: 'Offline Execution' },
      { value: 'Local LLM', label: 'Gemma + DeepSeek' },
    ],
    stem: EASY_RAG_COVER_BG,
    outboundUrl: 'https://github.com/Kartik13-op/easy-rag',
    alt: 'easy-rag — Modular offline retrieval architectural glass prism cover',
  },
];

// 5. Dedicated "Solving Real World Problems" Sections
// Clean outcome highlights (strong numbers & results), subtle glass surface, zero nested text boxes
export const SOLVING_PROBLEMS_SECTIONS = [
  {
    id: 'section-touchkeys',
    productId: '06',
    title: 'TouchKeys',
    repo: 'Kartik13-op/mobile-gamepad',
    outboundUrl: 'https://touchkeys.hikartik.workers.dev/',
    ctaLabel: 'Live Site',
    mediaSide: 'left',
    image: './assets/projects/touchkeys.webp',
    imageAlt: 'TouchKeys smartphone virtual Xbox 360 gamepad and tester output',
    lightFrame: true,
    description:
      'Turns any smartphone browser into a responsive Wi-Fi Xbox 360 gamepad, wireless keyboard, or trackpad in seconds—pairing with a single QR scan over local WebSockets.',
    metrics: [
      { value: '< 2 ms', label: 'Wi-Fi Latency' },
      { value: '3 Modes', label: 'Gamepad · Key · Mouse' },
      { value: '1-Scan', label: 'Instant QR Pair' },
    ],
  },
  {
    id: 'section-pixboost',
    productId: '09',
    title: 'PixBoost',
    repo: 'Kartik13-op/PixBoost',
    outboundUrl: 'https://github.com/Kartik13-op/PixBoost',
    mediaSide: 'right',
    image: './assets/projects/pixboost.webp',
    imageAlt: 'PixBoost LSFG 2x optical flow frame interpolation diagram',
    lightFrame: true,
    description:
      'Synthesizes smooth intermediate frames between native GPU renders using dense optical flow estimation and lightweight GPU composition—unlocking high-refresh fluidity on everyday hardware.',
    metrics: [
      { value: '2–3×', label: 'Framegen Boost' },
      { value: '120 Hz+', label: 'Smooth Fluidity' },
      { value: 'GPU Flow', label: 'Optical Synthesis' },
    ],
  },
  {
    id: 'section-socd-cleaner',
    productId: '10',
    title: 'SOCD Cleaner',
    repo: 'Kartik13-op/SOCD_Cleaner',
    outboundUrl: 'https://github.com/Kartik13-op/SOCD_Cleaner',
    mediaSide: 'left',
    image: './assets/projects/socd-cleaner.webp',
    imageAlt: 'SOCD Cleaner last-input-wins timeline diagram for A and D keys',
    lightFrame: true,
    description:
      'Intercepts opposing directional keys (A + D) at the Windows OS input layer and enforces instant Last-Input-Wins switching—bringing pro-grade Snap Tap responsiveness to any standard keyboard.',
    metrics: [
      { value: '0 ms', label: 'Input Penalty' },
      { value: 'Last-Input', label: 'Instant Direction Switch' },
      { value: '$0 Cost', label: 'Any Mechanical Keyboard' },
    ],
  },
  {
    id: 'section-windows-optimizer',
    productId: '11',
    title: 'Windows Optimizer',
    repo: 'Kartik13-op/windows-system-optimizer',
    outboundUrl: 'https://github.com/Kartik13-op/windows-system-optimizer',
    mediaSide: 'right',
    image: './assets/projects/windows_optimizer_visual.webp',
    imageAlt: 'Windows Optimizer performance boost and security utility render',
    lightFrame: false,
    description:
      'Strips Windows startup clutter, clears bloated temporary caches, and scans active processes in one transparent open-source utility with zero telemetry or adware.',
    metrics: [
      { value: 'Faster Boot', label: 'Startup & Resume Time' },
      { value: 'Deep Clean', label: 'Multi-GB Cache Freed' },
      { value: 'Zero Bloat', label: '100% Open Source' },
    ],
  },
];

// 6. Core Stack (#act-4): Floating Architectural SVG Symbols
export const CORE_STACK_SKILLS = [
  {
    marker: '(a)',
    id: 'skill-python-ursina',
    iconId: 'python-ursina',
    shortName: 'Python & Ursina Gamedev',
    tag: 'PYTHON · URSINA',
    summary: 'Systems scripting, Windows OS utilities, and real-time 3D/2D physics loops in Ursina.',
    targetSection: '#piece-black-tee',
    parallaxY: -22,
  },
  {
    marker: '(b)',
    id: 'skill-pytorch',
    iconId: 'pytorch',
    shortName: 'Basic PyTorch',
    tag: 'PYTORCH · RL & WORLD MODELS',
    summary: 'Training Deep Q-Learning policies, transition U-Nets, and neural video simulators.',
    targetSection: '#piece-sweatshirt',
    parallaxY: 20,
  },
  {
    marker: '(c)',
    id: 'skill-html-css',
    iconId: 'html-css',
    shortName: 'HTML + CSS Basics',
    tag: 'HTML · CSS · INTERFACES',
    summary: 'Clean browser control surfaces for wireless WebSocket gamepads and local RAG apps.',
    targetSection: '#section-touchkeys',
    parallaxY: -16,
  },
  {
    marker: '(d)',
    id: 'skill-ai-automations',
    iconId: 'ai-automations',
    shortName: 'AI Automations at Scale',
    tag: 'AI WORKFLOWS · SCALE',
    summary: 'Orchestrating automated pipelines to design, iterate, and ship large-scale software fast.',
    targetSection: '#section-pixboost',
    parallaxY: 18,
  },
];

// Keep compatibility export names for store.js / drawer
export const ACT4_SPREAD_ITEMS = [
  { productId: '06' },
  { productId: '09' },
  { productId: '10' },
  { productId: '11' },
];
export const ACT4_SET_RAW_TOTAL_CENTS = ACT4_SPREAD_ITEMS.length;
export const ACT4_SET_TOTAL_CENTS = ACT4_SPREAD_ITEMS.length;
export const ACT4_SET_TOTAL_FORMATTED = '04 SKILLS';

// 7. Forma Flagship Highlight (Top of Highlights, directly above AI World Model)
export const FORMA_SHOWCASE = {
  id: 'forma',
  liveUrl: 'https://forma.hikartik.workers.dev/',
  credit: 'Design language by Astryx',
  promptText: 'Explain Photosynthesis',
  steps: [
    {
      title: 'Interactive UI, built live',
      body: 'A generative chatbot built around a living interface instead of walls of plain text. The model outputs structured HTML with interactive SVGs, panels, buttons, and 3D scenes—styled through sandboxed CSS stylesheets provided by Forma.',
      noteLabel: 'Also supports',
      noteText:
        'Static HTML website design, presentations (PPT), long-form documents, and structured spreadsheets inside the same workspace.',
    },
    {
      title: 'Ask in plain language',
      body: 'Click the composer and type what you want to understand, compare, or build. Forma automatically selects the right visual layout, equations, and interactive controls from a single prompt.',
      noteLabel: 'Tip · Settings',
      noteText:
        'Add custom introductions in Settings to tell Forma your background, preferred depth, and how you want explanations structured across every chat.',
    },
    {
      title: 'Diagrams drawn straight into chat',
      body: 'Rather than returning static paragraphs alone, the model renders an interactive chloroplast diagram with balanced chemistry, stage toggles, and clear visual flow—all styled inside Forma’s isolated CSS layer.',
      noteLabel: 'Zero switching',
      noteText:
        'Every element stays live right inside the conversation canvas with clean hierarchy and responsive scaling.',
    },
    {
      title: 'Slide parameters in real time',
      body: 'Drag the sunlight slider or click Full Overview, Light Reactions, and Calvin Cycle to inspect how light energy drives ATP & NADPH charging, oxygen release, and glucose output live.',
      noteLabel: 'Current stage',
      noteText:
        'Currently BYOK (bring your own key). Database storage and user authentication are not yet production-ready.',
    },
  ],
};

// 8. Side Quests Section: 5 Independent Builds
export const SIDE_QUESTS_LIST = [
  {
    index: '01',
    id: 'airmouse',
    title: 'airmouse',
    discipline: 'App · Hand Gesture Control',
    image: SIDE_QUEST_AIRMOUSE_IMG,
    imageAlt: 'Hand gesture cursor control illustration',
    description:
      'An app that lets you control your cursor and perform actions directly using your hand gestures—click, navigate, and interact naturally without touching a mouse.',
    repoUrl: 'https://github.com/Kartik13-op/airmouse',
    liveUrl: null,
  },
  {
    index: '02',
    id: 'live-wallpaper',
    title: 'live-wallpaper',
    discipline: 'Windows · Low Overhead · Safe',
    image: SIDE_QUEST_WALLPAPER_IMG,
    imageAlt: 'Frameless translucent display showing a calm pink-blue horizon sky',
    description:
      'A lightweight open-source live wallpaper engine built for minimal CPU and memory overhead. Runs cleanly with zero bloatware, no telemetry, and full transparency so your desktop stays fast and safe.',
    repoUrl: 'https://github.com/Kartik13-op/live-wallpaper',
    liveUrl: null,
  },
  {
    index: '03',
    id: 'pyportui',
    title: 'pyportui',
    discipline: 'Python · HTML + CSS Desktop GUI',
    image: SIDE_QUEST_PYPORTUI_IMG,
    imageAlt: 'Translucent interface sheets floating over brushed silver Python pipeline rails',
    description:
      'My own attempt at building a GUI library specifically for local Python desktop apps—designed for workflows that run directly on your computer rather than in a browser. Pairs the design flexibility of HTML and CSS with native Python backend logic and pipelines.',
    repoUrl: 'https://github.com/Kartik13-op/pyportui',
    liveUrl: null,
  },
  {
    index: '04',
    id: 'make-my-repo',
    title: 'make-my-repo',
    discipline: 'AI Agent Skill · GitHub Ready',
    image: SIDE_QUEST_MAKE_MY_REPO_IMG,
    imageAlt: 'AI agent skill preparing repository documentation sheets',
    description:
      'A skill for AI agents that prepares your project and makes it GitHub-ready—handling repository structure, documentation clarity, and release polish automatically.',
    repoUrl: 'https://github.com/Kartik13-op/make-my-repo',
    liveUrl: 'https://kartik13-op.github.io/make-my-repo/',
  },
  {
    index: '05',
    id: 'pico',
    title: 'pico',
    discipline: 'Browser Game · Splitscreen + Online',
    image: SIDE_QUEST_PICO_IMG,
    imageAlt: 'Minimal matte ceramic game tokens arranged on a clean splitscreen grid',
    description:
      'A new browser party game built for friends and family—supporting both shared splitscreen play and online multiplayer straight from a link with no installs required.',
    repoUrl: 'https://github.com/Kartik13-op/pico',
    liveUrl: 'https://pico.hikartik.workers.dev/',
  },
];

