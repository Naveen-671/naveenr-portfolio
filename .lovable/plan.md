

# Award-Winning Portfolio Overhaul

## Research Findings

### GitHub Repos (actual repos from Naveen-671):
- **vibe** (TypeScript, 1 star) — collaborative platform
- **Chat-With-Web** (TypeScript) — chat with web content
- **Zentry** (JavaScript) — award-winning game-style website clone
- **figma** (TypeScript) — "1st part of the web designing platform"
- **Financial-Insight-AI** (JavaScript) — financial analysis
- **agentic-rag** (TypeScript) — agentic RAG system
- **aisdk_rag_agent** (TypeScript) — AI SDK RAG agent
- **langchain_python_agent** (HTML/Python) — LangChain agent
- **tanstack-agent** (TypeScript) — TanStack-based agent
- **form_field_detection** / **form_field_detection_mlModels** (Python) — ML form detection
- **documenso_ctl** (TypeScript) — document signing fork
- **Quillzz** (TypeScript), **Tesserat** (TypeScript), **Notes** (Kotlin)
- **aura-social-media-platform** (TypeScript) — Instagram-like social media
- **ecommerce-store** (TypeScript)
- **n8n-workflows** — automation workflows
- **web-code-dreamer** (TypeScript)
- **MentoraeX** / **Mentorae** (Python) — mentoring platform
- **Track-X** — tracking app
- 133 contributions in the last year, GitHub Developer Program Member, Pull Shark x2 achievement

### Certifications (researched):
- **Google Data Analytics Professional Certificate** — 180+ hours, 8 courses covering data collection, SQL, R, Tableau, data visualization, and storytelling. Offered on Coursera by Google.
- **IBM AI Fundamentals** — 10+ hours via IBM SkillsBuild covering NLP, computer vision, ML, deep learning, chatbots, neural networks, and AI ethics.
- **HuggingFace AI Agents** — Free course with 72,000+ enrollments covering agentic AI, tool-calling, multi-agent systems, and RAG agents. Dual certification (Fundamentals + Completion).

### Additional profiles found:
- LeetCode: leetcode.com/u/TPzIqmrcK5/
- GeeksforGeeks: geeksforgeeks.org/user/naveenr09bgm/
- Location from GitHub: Arsikere (hometown), Bangalore (work)

---

## Plan: Transform from Template to Award-Winning

### 1. Hero Section — 3D Interactive Neural Network (React Three Fiber)

Replace the flat 2D canvas particle network with a **3D rotating neural network brain/mesh** using `@react-three/fiber@^8.18` + `@react-three/drei@^9.122.0` + `three@^0.166`.

- Render a 3D **icosahedron wireframe** (represents AI/neural network) that slowly rotates and reacts to mouse movement (parallax tilt)
- Floating 3D particles orbiting the mesh with connection lines
- Glowing edges with bloom-like emissive materials
- On mouse hover over the 3D object, nodes pulse and glow brighter
- The whole scene sits behind the hero text with depth-of-field feel
- Graceful degradation: if WebGL not available, fall back to current canvas

### 2. Updated GitHub Section with Real Repos

Replace hardcoded repos with the actual pinned/popular repos from GitHub:
- **vibe** — Collaborative platform (TypeScript, 1 star)
- **Chat-With-Web** — Chat with web content using AI (TypeScript)
- **agentic-rag** — Agentic RAG system (TypeScript)
- **Financial-Insight-AI** — AI financial analysis (JavaScript)
- **figma** — Collaborative web design platform (TypeScript)
- **form_field_detection** — ML-based form field detection (Python)

### 3. Updated Projects Section with More Detail + GitHub Links

Add actual GitHub URLs to each project card and update with richer data:
1. **Chat With PDF** → link to Chat-With-Web repo (closest match)
2. **Collaborative Web Designing Platform** → link to figma + vibe repos
3. **WhatsApp AI Outreach** → link to n8n-workflows
4. **AI Financial Document Analysis** → link to Financial-Insight-AI

### 4. Enriched Certifications Section

Expand each certification with details:
- **Google Data Analytics** — "8-course program by Google on Coursera. 180+ hours covering SQL, R, Tableau, data visualization, and data-driven decision making."
- **IBM AI Fundamentals** — "IBM SkillsBuild credential covering NLP, computer vision, ML, deep learning, neural networks, and AI ethics."
- **HuggingFace AI Agents** — "Free course with 72K+ enrollments covering agentic AI, tool-calling, multi-agent orchestration, and RAG agents."

### 5. Award-Winning Animations & Interactions

**New CSS animations and keyframes:**
- `shimmer` — gradient sweep across text/borders
- `morph` — blob-like shape morphing on background elements
- `gradient-shift` — slowly rotating gradient backgrounds
- `parallax-float` — depth-based floating with different speeds per layer
- `reveal-line` — horizontal line draw animation for dividers
- `counter-up` — animated number counting for metrics

**Per-section upgrades:**

**Metrics Strip:**
- Add animated counters (e.g., "4+ Projects", "133+ Contributions", "6+ Repos", "2 Internships")
- Each metric has a counting-up animation on scroll reveal
- Pulsing glow rings behind icons

**Projects Section:**
- Full-width stacked cards (one per row on desktop) like Linear's changelog
- Each card has a large gradient-lit header area with floating tech icons
- Mouse-tracking spotlight effect (radial gradient follows cursor)
- Animated code snippet preview on hover

**Skills Section:**
- Orbital/circular arrangement option with categories as rings
- Skills animate in with a "typing" stagger effect
- Each skill badge has a subtle floating animation at different delays
- Category headers have line-draw animation

**Experience Section:**
- Animated vertical timeline line that draws itself on scroll
- Each card slides in from alternating sides (left/right)
- Glowing dot on timeline that pulses

**Contact Section:**
- Input fields with animated gradient underline on focus
- Send button with particle burst animation on click
- Floating geometric shapes in background

**Footer:**
- Animated gradient border on top
- Social icons with ripple hover effect

### 6. Navbar Enhancement
- Active section highlighting using IntersectionObserver
- Logo has a subtle gradient animation
- Add LeetCode and GeeksforGeeks profile links

### 7. New Component: MouseSpotlight
A global component that adds a radial gradient spotlight that follows the cursor across the entire page — creates depth and interactivity everywhere.

### 8. New Component: AnimatedCounter
Reusable component that counts from 0 to target number when visible.

### 9. Additional Profile Links
Add LeetCode and GeeksforGeeks to the contact/footer sections.

---

## Technical Implementation

### Dependencies to add:
- `@react-three/fiber@^8.18` — React Three.js renderer
- `@react-three/drei@^9.122.0` — R3F helpers (OrbitControls, Float, etc.)
- `three@^0.166` — Three.js core

### Files to create:
- `src/components/NeuralNetwork3D.tsx` — 3D hero scene
- `src/components/MouseSpotlight.tsx` — cursor-following spotlight
- `src/components/AnimatedCounter.tsx` — count-up animation

### Files to heavily modify:
- `src/components/HeroSection.tsx` — replace ParticleNetwork with 3D scene
- `src/components/ProjectsSection.tsx` — full-width cards with spotlight effect + real GitHub links
- `src/components/SkillsSection.tsx` — staggered floating badges
- `src/components/ExperienceSection.tsx` — animated timeline
- `src/components/EducationSection.tsx` — enriched certification details
- `src/components/GitHubSection.tsx` — real repos from profile
- `src/components/MetricsStrip.tsx` — animated counters with real stats
- `src/components/ContactSection.tsx` — animated inputs, extra profile links
- `src/components/Footer.tsx` — gradient border, more links
- `src/components/Navbar.tsx` — active section tracking
- `src/components/FloatingElements.tsx` — more layers, morphing blobs
- `src/components/GlowingDivider.tsx` — animated line-draw effect
- `src/index.css` — new keyframes and utility classes
- `tailwind.config.ts` — new animation definitions
- `src/pages/Index.tsx` — add MouseSpotlight

