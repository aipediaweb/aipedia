// ============================================
// AI TOOLBOX - COMPLETE TOOLS DATABASE
// All 60+ AI Tools with Full Details
// ============================================

const tools = [
    // ════════════════════════════════════════════
    // CODING AI TOOLS (14 tools)
    // ════════════════════════════════════════════

    //{} TIER 1
    {
        id: "NotebookLM",
        category: "coding",
        icon: "📓",
        name: "NotebookLM",
        type: "AI-powered research partner",
        rating: 9.6,
        tier: 1,
        description: "AI-powered learning companion Understands your notes, connects ideas naturally, and turns complex information into simple conversations.Perfect for studying, research, brainstorming, and organizing knowledge in a more human way",
        tags: ["Smart note understanding", "AI summaries", "Mind Maps", "Flashcards & Quizzes", "Audio Overview","Source-based answers","PDF & link suppor","Research assistant"],
        bestFor: "Students, researchers, content creators, business professionals, and anyone who works with large amounts of information.",
        free: true,
        paid: "$20/mo",
        link: "https://notebooklm.google.com/",
        fullDescription: "NotebookLM feels less like an AI tool and more like a study or work partner. Instead of simply storing notes, PDFs, or links, it actually understands the information and helps connect ideas together in a meaningful way. That’s what makes it stand out from many other AI tools.        What I personally like about NotebookLM is that the responses feel natural and conversational rather than robotic. Whether you are studying for exams, doing research, preparing reports, or organizing business ideas, it makes the process much easier and less stressful.Its features like mind maps, flashcards, quizzes, audio overviews, and report generation save a lot of time and make learning more interactive. For students, it can feel like a personal tutor, while for professionals it works more like an intelligent assistant.Overall, NotebookLM is not just another AI application — it’s a tool designed around how people actually learn, think, and work. That human-centered experience is what makes it one of the most impressive AI tools today.",
        features: [
            "Reads and understands PDFs, notes, links, and documents",
            "Gives conversational, human-like responses based on your sources",
            "Creates summaries, reports, FAQs, and study materials instantly",
            " Generates mind maps, flashcards, quizzes, and audio overviews",
            "Helps connect ideas across multiple documents naturally",
            "Useful for studying, brainstorming, research, meetings, and content planning",
            " Google-powered interface with clean organization tools",
        ],
        disadvantages: [
            "Requires internet connection for full functionality",
            "Can occasionally miss context in highly technical topics",
           "Limited customization compared to advanced professional research tools",
           "Some advanced AI features may depend on Google ecosystem access",
        ],
        pricing: [
            { plan: "General", price: "Free", details: "Basic features available for general use" },
            { plan: "Expanded", price: "premium", details: "May expand with Google AI subscription plans in future"},
            
        ]
        },    
        {
        id: "cursor",
        category: "coding",
        icon: "⚡",
        name: "Cursor",
        type: "AI-Native IDE (VS Code fork)",
        rating: 9.6,
        tier: 1,
        description: "The #1 most hyped AI coding tool of 2025–2026. Rebuilt VS Code from scratch with AI deeply baked in.",
        tags: ["Multi-file", "Composer Mode", "Claude", "GPT-5", "Auto Mode"],
        bestFor: "Senior developers, large codebases",
        free: true,
        paid: "$20/mo",
        link: "https://cursor.com",
        fullDescription: "The #1 most hyped AI coding tool of 2025–2026. Rebuilt VS Code from scratch with AI deeply baked in — not just a plugin.",
        features: [
            "Multi-file codebase understanding (AI reads your entire project)",
            "Composer Mode — autonomous background task execution",
            "Supports Claude Opus, GPT-5, Gemini, DeepSeek — you pick the model",
            "Auto Mode (unlimited on paid plans)",
            "MCP server integration",
            "Supermaven ultra-fast tab autocomplete"
        ],
        disadvantages: [
            "Free tier only gives ~50 premium requests (runs out in days)",
            "You have to switch from your current editor",
            "Agent can delete or change code unexpectedly",
            "Heavy usage burns credits fast"
        ],
        pricing: [
            { plan: "Hobby", price: "Free", details: "50 premium requests" },
            { plan: "Pro", price: "$20/mo", details: "Credit pool + unlimited Auto mode" },
            { plan: "Pro+", price: "$60/mo", details: "Heavy agentic use" },
            { plan: "Ultra", price: "$200/mo", details: "20x model usage" }
        ]
    },
    {
        id: "github-copilot",
        category: "coding",
        icon: "🤖",
        name: "GitHub Copilot",
        type: "IDE Plugin",
        rating: 9.4,
        tier: 1,
        description: "The industry standard. Works inside your existing editor — no switching needed. Powered by both GPT and Claude models.",
        tags: ["VS Code", "JetBrains", "Multi-model", "Code Agent", "50+ languages"],
        bestFor: "Developers already in VS Code/GitHub who don't want to switch editors",
        free: true,
        paid: "$10/mo",
        link: "https://github.com/features/copilot",
        fullDescription: "The industry standard AI coding assistant. Works inside your existing editor — no switching needed. Powered by both GPT and Claude models.",
        features: [
            "Works in VS Code, JetBrains, Neovim, Visual Studio",
            "Multi-model access: GPT-5, Claude Opus 4.6",
            "Coding agent for multi-file tasks",
            "Automated PR code review",
            "Next Edit Predictions — suggests ripple-effect edits across files",
            "50+ programming languages"
        ],
        disadvantages: [
            "Free tier only 2,000 completions/month (runs out for daily professional use)",
            "Deeply tied to GitHub/Microsoft ecosystem",
            "No local/offline model support",
            "Weaker agentic features than Cursor at same price"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "2,000 completions + 50 chats/month" },
            { plan: "Pro", price: "$10/mo", details: "300 premium requests, code agent, multi-model" },
            { plan: "Pro+", price: "$39/mo", details: "1,500 requests + frontier models" },
            { plan: "Business", price: "$19/user/mo", details: "Team admin controls" },
            { plan: "Enterprise", price: "$39/user/mo", details: "Full governance + GitHub Enterprise" }
        ]
    },
    {
        id: "claude-code",
        category: "coding",
        icon: "🧠",
        name: "Claude Code",
        type: "Terminal Agent",
        rating: 9.5,
        tier: 1,
        description: "Anthropic's agentic coding tool. Became the #1 most-used tool among professional engineers in 2026. Scored 80.8% on SWE-bench.",
        tags: ["80.8% SWE-bench", "Terminal", "Full repo access", "Auto-test", "Best quality"],
        bestFor: "Senior engineers and teams who care about code quality above everything else",
        free: false,
        paid: "$20/mo",
        link: "https://docs.anthropic.com/claude-code",
        fullDescription: "Anthropic's agentic coding tool. Became the #1 most-used tool among professional engineers in 2026. Scored 80.8% on SWE-bench — the highest in the industry.",
        features: [
            "80.8% SWE-bench score (best in industry)",
            "Reads, edits, tests, and commits across your entire repo",
            "Runs tests and deploys autonomously",
            "MCP server support",
            "Superior output quality vs all competitors"
        ],
        disadvantages: [
            "Terminal only — no GUI",
            "No free tier; API costs can spike ($15+ per complex session)",
            "Requires comfort with command line",
            "Must set spending limits or bills get unpredictable"
        ],
        pricing: [
            { plan: "API (pay-per-use)", price: "Bring your own key" },
            { plan: "Pro", price: "$20/mo" },
            { plan: "Max 5x", price: "$100/mo" },
            { plan: "Max 20x", price: "$200/mo" }
        ]
    },

    // TIER 2
    {
        id: "windsurf",
        category: "coding",
        icon: "🌊",
        name: "Windsurf",
        type: "AI-Native IDE",
        rating: 8.5,
        tier: 2,
        description: "Rebranded from Codeium in late 2024. Features Cascade — an AI agent that knows your codebase deeply and anticipates your moves.",
        tags: ["Cascade agent", "Unlimited autocomplete", "70+ languages", "Memory-based"],
        bestFor: "Developers wanting free unlimited autocomplete or a $15/mo flat-rate predictable plan",
        free: true,
        paid: "$15/mo",
        link: "https://windsurf.com",
        fullDescription: "Rebranded from Codeium in late 2024. Same team, same tech. Features Cascade — an AI agent that knows your codebase deeply and anticipates your next moves.",
        features: [
            "Cascade agent for multi-step autonomous tasks",
            "Unlimited basic autocomplete on free plan",
            "70+ languages",
            "Integrates with Figma, Slack, Stripe, GitHub",
            "Memory-based context retention",
            "40+ IDE extensions"
        ],
        disadvantages: [
            "Controversial pricing change in March 2026 (switched to daily/weekly quotas)",
            "Heavy users hit daily limits even on Pro",
            "Occasional Cascade instability",
            "Sits awkwardly between Copilot ($10) and Cursor ($20) at $15/mo"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Unlimited basic autocomplete" },
            { plan: "Pro", price: "$15/mo", details: "Higher quotas, Cascade agent" },
            { plan: "Max", price: "$200/mo", details: "No daily throttling" }
        ]
    },
    {
        id: "amazon-q",
        category: "coding",
        icon: "☁️",
        name: "Amazon Q Developer",
        type: "IDE Plugin",
        rating: 8.2,
        tier: 2,
        description: "Amazon's AI coding tool (formerly CodeWhisperer). Most generous free tier on the market. Deep AWS knowledge makes it essential for cloud developers.",
        tags: ["Unlimited completions", "AWS intelligence", "Security scanning", "VS Code"],
        bestFor: "AWS developers. Most generous free tier of any tool",
        free: true,
        paid: "$19/user/mo",
        link: "https://aws.amazon.com/q/developer",
        fullDescription: "Amazon's AI coding tool (formerly CodeWhisperer). Most generous free tier on the market. Deep AWS knowledge makes it essential for cloud developers.",
        features: [
            "Unlimited code completions — free forever",
            "Deep AWS service intelligence",
            "Security vulnerability scanning",
            "License tracking (IP compliance)",
            "Works in VS Code, JetBrains",
            "50 agentic tasks/month free"
        ],
        disadvantages: [
            "Only shines if you use AWS — weak outside that ecosystem",
            "Less polished UI compared to Cursor",
            "Deepens AWS vendor lock-in",
            "Agentic features less advanced than competitors"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Unlimited completions + 50 agentic/mo" },
            { plan: "Pro", price: "$19/user/mo", details: "Unlimited agentic + admin controls" }
        ]
    },
    {
        id: "replit",
        category: "coding",
        icon: "🔁",
        name: "Replit + Ghostwriter",
        type: "Browser-based Cloud IDE",
        rating: 8.6,
        tier: 2,
        description: "40M+ user cloud IDE with Agent 4 — build, test, debug, deploy full apps from a natural language prompt. Zero setup, runs in your browser.",
        tags: ["Browser-based", "Agent 4", "Real-time multiplayer", "50+ languages"],
        bestFor: "Beginners, educators, rapid prototypers, non-technical builders",
        free: true,
        paid: "$17/mo",
        link: "https://replit.com",
        fullDescription: "40M+ user cloud IDE with Agent 4 — build, test, debug, deploy full apps from a natural language prompt. Zero setup, runs in your browser.",
        features: [
            "Zero install — runs entirely in browser",
            "Agent 4: builds entire apps autonomously",
            "Real-time multiplayer like Google Docs",
            "Built-in hosting, database, authentication",
            "Supports 50+ languages",
            "Great for non-technical builders"
        ],
        disadvantages: [
            "Agent burns credits fast during iteration/debugging loops",
            "Gets weaker as app complexity grows past ~15–20 components",
            "Hosting tied to Replit (lock-in)",
            "Not ideal for offline or complex backend work"
        ],
        pricing: [
            { plan: "Starter", price: "Free", details: "Daily agent credits" },
            { plan: "Core", price: "$17/mo" }
        ]
    },
    {
        id: "gemini-code-assist",
        category: "coding",
        icon: "🔵",
        name: "Gemini Code Assist",
        type: "IDE Plugin",
        rating: 8.0,
        tier: 2,
        description: "Google's AI coding assistant powered by Gemini models. One of the most generous free tiers available — 180,000 completions/month for individuals.",
        tags: ["180K free", "VS Code", "1M token context", "Debugging", "Google Cloud"],
        bestFor: "Google Cloud developers. Best free tier for raw completion volume",
        free: true,
        paid: "$19.99/mo",
        link: "https://cloud.google.com/gemini/code-assist",
        fullDescription: "Google's AI coding assistant powered by Gemini models. One of the most generous free tiers available — 180,000 completions/month for individuals.",
        features: [
            "180,000 code completions/month FREE",
            "Works in VS Code and JetBrains",
            "1 million token context window (entire codebases)",
            "Real-time debugging and code chat",
            "Deep Google Cloud/Vertex AI integration",
            "Gemini CLI for terminal use (1,000 requests/day free)"
        ],
        disadvantages: [
            "Weaker than Claude Code for complex logic",
            "May switch to a lighter model when you hit limits",
            "Best value only inside Google ecosystem",
            "Less mature agentic features than Cursor"
        ],
        pricing: [
            { plan: "Individual", price: "Free", details: "180,000 completions/month" },
            { plan: "Paid", price: "$19.99/mo", details: "Higher limits, advanced models" }
        ]
    },

    // TIER 3
    {
        id: "tabnine",
        category: "coding",
        icon: "🔒",
        name: "Tabnine",
        type: "Privacy-first IDE Plugin",
        rating: 7.8,
        tier: 3,
        description: "The only major AI coding tool with true offline/air-gapped deployment. Used by banks, hospitals, and defense contractors.",
        tags: ["On-premise", "Air-gapped", "SOC 2", "GDPR", "HIPAA"],
        bestFor: "Regulated industries — healthcare, banking, defense, legal",
        free: true,
        paid: "$59/user/mo",
        link: "https://tabnine.com",
        fullDescription: "The only major AI coding tool with true offline/air-gapped deployment. Used by banks, hospitals, and defense contractors where code cannot leave the building.",
        features: [
            "True on-premise, air-gapped deployment",
            "SOC 2, GDPR, HIPAA certified",
            "Runs entirely inside your own infrastructure",
            "Team-trainable on your own codebase",
            "Works in IntelliJ, Eclipse, VS Code, Vim",
            "Zero data leakage guarantee"
        ],
        disadvantages: [
            "Most expensive individual plan ($59/user/mo enterprise only)",
            "No true consumer/individual plan",
            "Weaker AI quality vs Cursor/Claude Code",
            "No free individual tier with meaningful features"
        ],
        pricing: [
            { plan: "Starter", price: "Free", details: "Basic completions" },
            { plan: "Enterprise", price: "$59/user/mo", details: "On-premise, air-gapped" }
        ]
    },
    {
        id: "lovable",
        category: "coding",
        icon: "💗",
        name: "Lovable",
        type: "No-code AI App Builder",
        rating: 7.9,
        tier: 3,
        description: "Build full-stack web apps by describing them in plain English. Syncs to GitHub, uses Supabase backend. Designed for non-coders.",
        tags: ["No-code", "GitHub sync", "Supabase", "Stripe integration"],
        bestFor: "Non-developers, agencies, startup founders validating ideas fast",
        free: true,
        paid: "$25/mo",
        link: "https://lovable.dev",
        fullDescription: "Build full-stack web apps by describing them in plain English. Syncs to GitHub, uses Supabase backend. Designed for non-coders.",
        features: [
            "Natural language → full-stack app",
            "Two-way GitHub sync (you own the code)",
            "Supabase, Stripe, Firebase integrations",
            "Visual editor",
            "Share Pro plan with unlimited teammates ($25 flat)",
            "Best for agencies building client demos fast"
        ],
        disadvantages: [
            "5 credits/day free (very limited)",
            "Lovable watermark on free plan",
            "Struggles with complex or custom backends",
            "No dedicated offline/desktop IDE"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "5 credits/day + watermark" },
            { plan: "Pro", price: "$25/mo", details: "100 credits, no watermark, unlimited team" }
        ]
    },
    {
        id: "bolt-new",
        category: "coding",
        icon: "⚡",
        name: "Bolt.new",
        type: "Browser-based App Builder",
        rating: 7.7,
        tier: 3,
        description: "StackBlitz's browser-based AI builder. No install, runs via WebContainers. Prompt → deployed app in minutes.",
        tags: ["Browser-based", "WebContainers", "1M tokens/month", "React", "Node"],
        bestFor: "Solo developers or designers who want to prototype quickly with zero setup",
        free: true,
        paid: "~$20/mo",
        link: "https://bolt.new",
        fullDescription: "StackBlitz's browser-based AI builder. No install, runs via WebContainers. Prompt → deployed app in minutes.",
        features: [
            "Runs entirely in the browser (WebContainers)",
            "1 million tokens/month free",
            "No installation required, works on any device",
            "Supports React, Node, PostgreSQL",
            "Netlify deployment integration"
        ],
        disadvantages: [
            "Hard to migrate code away from platform",
            "Limited complex backend support",
            "Individual focus only — no real team features",
            "Context retention degrades on large projects"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "1M tokens/month" },
            { plan: "Paid", price: "~$20/mo", details: "More tokens" }
        ]
    },
    {
        id: "v0-vercel",
        category: "coding",
        icon: "🎨",
        name: "v0 by Vercel",
        type: "UI/Frontend Generator",
        rating: 8.0,
        tier: 3,
        description: "Describe a UI in plain English → get production-ready React/Next.js code instantly. Best AI tool specifically for frontend components.",
        tags: ["React", "shadcn", "Tailwind", "Vercel deployment", "Components"],
        bestFor: "Frontend developers and designers who want to generate polished UI components instantly",
        free: true,
        paid: "$20/mo",
        link: "https://v0.dev",
        fullDescription: "Describe a UI in plain English → get production-ready React/Next.js code instantly. Best AI tool specifically for frontend components.",
        features: [
            "Text → React/shadcn/Tailwind components",
            "One-click Vercel deployment",
            "Exports clean, standard React code (least lock-in)",
            "Great for rapid UI prototyping"
        ],
        disadvantages: [
            "Backend/logic very limited",
            "Credits run out fast on free tier",
            "Primarily Next.js/Vercel ecosystem",
            "Not a full IDE — just UI generation"
        ],
        pricing: [
            { plan: "Free", price: "Limited generations" },
            { plan: "Premium", price: "$20/mo" }
        ]
    },

    // TIER 4 (FREE/OPEN SOURCE)
    {
        id: "aider",
        category: "coding",
        icon: "⚪",
        name: "Aider",
        type: "Open-source Terminal Agent",
        rating: 8.1,
        tier: 4,
        description: "Git-integrated terminal coding agent. Type a command, it edits files across your entire repo and auto-commits with messages.",
        tags: ["Open-source", "Git integration", "Terminal", "Multi-file", "Free"],
        bestFor: "Developers who want git-integrated autonomous coding",
        free: true,
        paid: "Free",
        link: "https://aider.chat",
        fullDescription: "Git-integrated terminal coding agent. Type a command, it edits files across your entire repo and auto-commits with messages. Bring your own API key.",
        features: [
            "Auto git commits",
            "Multi-file edits",
            "Handles dependencies",
            "Bring your own LLM API key"
        ],
        disadvantages: [
            "CLI only",
            "Requires your own LLM API key (costs money per use)",
            "No GUI"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Full features" }
        ]
    },
    {
        id: "continue-dev",
        category: "coding",
        icon: "⚪",
        name: "Continue.dev",
        type: "Open-source IDE Extension",
        rating: 8.0,
        tier: 4,
        description: "VS Code/JetBrains extension that connects to any AI model — cloud APIs, local Ollama models, or custom endpoints. True model freedom.",
        tags: ["Open-source", "Any model", "Local models", "Ollama", "Zero lock-in"],
        bestFor: "Developers who want full flexibility and zero vendor lock-in",
        free: true,
        paid: "Free",
        link: "https://continue.dev",
        fullDescription: "VS Code/JetBrains extension that connects to any AI model — cloud APIs, local Ollama models, or custom endpoints. True model freedom.",
        features: [
            "Full flexibility",
            "Local model support",
            "Zero vendor lock-in",
            "Connect to any AI model"
        ],
        disadvantages: [
            "Requires setup",
            "Model costs come from your API keys"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Full features" }
        ]
    },
    {
        id: "opencode",
        category: "coding",
        icon: "⚪",
        name: "OpenCode",
        type: "Open-source Terminal Agent",
        rating: 7.9,
        tier: 4,
        description: "140,000+ GitHub stars. Written in Go for <200ms startup. 6 million active developers. The open-source phenomenon of 2026.",
        tags: ["Open-source", "140K stars", "Go-based", "Fast", "Terminal"],
        bestFor: "Power users who want blazing-fast terminal-based AI coding",
        free: true,
        paid: "Free",
        link: "https://github.com/opencode-ai/opencode",
        fullDescription: "140,000+ GitHub stars. Written in Go for <200ms startup. 6 million active developers. The open-source phenomenon of 2026.",
        features: [
            "Blazing fast",
            "Polished TUI",
            "Bring any API key",
            "120K+ community"
        ],
        disadvantages: [
            "Terminal only",
            "Not beginner-friendly"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Full features" }
        ]
    },
    {
        id: "gemini-cli",
        category: "coding",
        icon: "🟢",
        name: "Gemini CLI",
        type: "Terminal Agent",
        rating: 7.8,
        tier: 4,
        description: "Google's open-source terminal agent. 1 million token context window. Apache 2.0 license. Free for personal Google accounts.",
        tags: ["Open-source", "1M context", "Terminal", "Google", "1K requests/day"],
        bestFor: "Developers who want free terminal-based AI coding with huge context",
        free: true,
        paid: "Free",
        link: "https://github.com/google-gemini/gemini-cli",
        fullDescription: "Google's open-source terminal agent. 1 million token context window. Apache 2.0 license. Free for personal Google accounts.",
        features: [
            "1,000 free requests/day",
            "1M context window",
            "Fully open source"
        ],
        disadvantages: [
            "Weaker than Claude Code on complex tasks",
            "May throttle to lighter model"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Full features" }
        ]
    },

    // ════════════════════════════════════════════
    // TEXT AI TOOLS (5 tools)
    // ════════════════════════════════════════════

    {
        id: "claude",
        category: "text",
        icon: "🧠",
        name: "Claude",
        type: "Text Generation / Conversational AI",
        rating: 9.7,
        tier: 1,
        description: "Anthropic's AI assistant. Considered the best for long-form writing, nuanced reasoning, and following complex instructions.",
        tags: ["200K context", "Long-form writing", "Artifacts", "Web search", "Memory"],
        bestFor: "Writers, researchers, professionals, developers who want the highest quality text output",
        free: true,
        paid: "$20/mo",
        link: "https://claude.ai",
        fullDescription: "Anthropic's AI assistant. Considered the best for long-form writing, nuanced reasoning, and following complex instructions.",
        features: [
            "Best-in-class long-form writing quality",
            "200,000 token context window (very long documents)",
            "Handles essays, stories, reports, code, analysis",
            "Artifacts — creates documents, webpages, code in real time",
            "Memory system (remembers past chats if enabled)",
            "Web search + deep research mode",
            "File uploads — reads PDFs, Word docs, CSVs",
            "Available on web, iOS, Android, API"
        ],
        disadvantages: [
            "Free tier has message limits",
            "No image generation built-in",
            "Memory disabled by default",
            "Pro features locked behind paywall"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited messages/day" },
            { plan: "Pro", price: "$20/mo", details: "5x more usage, priority access" },
            { plan: "Team", price: "$25/user/mo", details: "Collaboration features" },
            { plan: "Enterprise", price: "Custom", details: "Custom limits, SSO, admin" }
        ]
    },
    {
        id: "chatgpt",
        category: "text",
        icon: "💬",
        name: "ChatGPT",
        type: "Conversational AI / Text Generation",
        rating: 9.3,
        tier: 1,
        description: "The tool that started the AI revolution. Most recognized name worldwide. GPT-4o and GPT-5 models. Huge plugin and tool ecosystem.",
        tags: ["GPT-5", "DALL·E", "Voice mode", "Custom GPTs", "Web browsing"],
        bestFor: "General-purpose AI tasks, creative writing, brainstorming",
        free: true,
        paid: "$20/mo",
        link: "https://chat.openai.com",
        fullDescription: "The tool that started the AI revolution. Most recognized name worldwide. GPT-4o and GPT-5 models. Huge plugin and tool ecosystem.",
        features: [
            "GPT-4o (free), GPT-5 (paid)",
            "Image generation via DALL·E built-in",
            "Voice mode — talk to it like a phone call",
            "Custom GPTs — build your own AI persona",
            "Web browsing, code interpreter, file analysis",
            "Memory — remembers you across chats",
            "Available on web, iOS, Android, API",
            "Huge third-party plugin ecosystem"
        ],
        disadvantages: [
            "Quality varies — sometimes over-confident with wrong answers",
            "GPT-5 locked behind Plus subscription",
            "Can be verbose and sycophantic",
            "Privacy concerns with default data training",
            "Rate limits on free tier"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "GPT-4o (limited), basic tools" },
            { plan: "Plus", price: "$20/mo", details: "GPT-5, unlimited tools, DALL·E" }
        ]
    },
    {
        id: "gemini",
        category: "text",
        icon: "🔷",
        name: "Google Gemini",
        type: "Conversational AI",
        rating: 8.8,
        tier: 1,
        description: "Google's most capable AI. Multimodal, fast, and deeply integrated with Google services.",
        tags: ["Multimodal", "Fast", "Google integration", "Image understanding", "Web search"],
        bestFor: "Google ecosystem users who want fast, capable AI",
        free: true,
        paid: "$20/mo",
        link: "https://gemini.google.com",
        fullDescription: "Google's most capable AI. Multimodal, fast, and deeply integrated with Google services.",
        features: [
            "Multimodal capabilities (text, images, video)",
            "Fast response times",
            "Deep integration with Google services",
            "Advanced image understanding",
            "Real-time web search",
            "Available on web and mobile"
        ],
        disadvantages: [
            "Less specialized than Claude for writing",
            "Privacy concerns with Google data collection",
            "Ecosystem lock-in with Google services"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Basic access" },
            { plan: "Gemini Advanced", price: "$20/mo", details: "Advanced features, higher limits" }
        ]
    },
    {
        id: "perplexity",
        category: "text",
        icon: "🔍",
        name: "Perplexity AI",
        type: "Research & Reasoning AI",
        rating: 8.5,
        tier: 2,
        description: "AI research engine with real-time web search and citations.",
        tags: ["Web search", "Citations", "Research", "Real-time", "Academic"],
        bestFor: "Researchers and students who need cited sources",
        free: true,
        paid: "$20/mo",
        link: "https://perplexity.ai",
        fullDescription: "AI research engine with real-time web search and citations.",
        features: [
            "Real-time web search",
            "Automatic citations and sources",
            "Research-focused interface",
            "Academic paper analysis",
            "Multiple AI models available"
        ],
        disadvantages: [
            "Less creative than ChatGPT",
            "Focused primarily on research",
            "Limited customization"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited searches" },
            { plan: "Pro", price: "$20/mo", details: "Unlimited searches, advanced features" }
        ]
    },
    {
        id: "copilot",
        category: "text",
        icon: "🤖",
        name: "Microsoft Copilot",
        type: "Conversational AI",
        rating: 8.2,
        tier: 2,
        description: "Microsoft's AI assistant integrated with Office and Windows.",
        tags: ["Office integration", "Windows integration", "Web search", "Image gen"],
        bestFor: "Microsoft ecosystem users",
        free: true,
        paid: "$20/mo",
        link: "https://copilot.microsoft.com",
        fullDescription: "Microsoft's AI assistant integrated with Office and Windows.",
        features: [
            "Deep Office integration (Word, Excel, PowerPoint)",
            "Windows integration",
            "Web search capabilities",
            "Image generation",
            "Available on web and mobile"
        ],
        disadvantages: [
            "Less capable than Claude or ChatGPT",
            "Microsoft ecosystem dependency",
            "Limited customization"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Basic access" },
            { plan: "Pro", price: "$20/mo", details: "Advanced features" }
        ]
    },

    // ════════════════════════════════════════════
    // AUDIO AI TOOLS (6 tools)
    // ════════════════════════════════════════════

    {
        id: "eleven-labs",
        category: "audio",
        icon: "🎤",
        name: "ElevenLabs",
        type: "Text-to-Speech / Voice AI",
        rating: 9.4,
        tier: 1,
        description: "Most natural-sounding AI voices. Used by major studios and creators.",
        tags: ["Natural voices", "29 languages", "Real-time", "Voice cloning", "Studio quality"],
        bestFor: "Content creators, podcasters, audiobook producers",
        free: true,
        paid: "$11/mo",
        link: "https://elevenlabs.io",
        fullDescription: "Most natural-sounding AI voices. Used by major studios and creators.",
        features: [
            "29+ languages supported",
            "Real-time voice generation",
            "Voice cloning capabilities",
            "Studio-quality audio",
            "API available",
            "Multiple voice options"
        ],
        disadvantages: [
            "Can be expensive for high volume",
            "Voice cloning requires training data",
            "Limited free tier"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited characters/month" },
            { plan: "Starter", price: "$11/mo", details: "10,000 characters/month" },
            { plan: "Creator", price: "$99/mo", details: "1,000,000 characters/month" }
        ]
    },
    {
        id: "google-tts",
        category: "audio",
        icon: "🔊",
        name: "Google Text-to-Speech",
        type: "Text-to-Speech",
        rating: 8.6,
        tier: 1,
        description: "Google's TTS engine. High quality, 220+ voices, 100+ languages.",
        tags: ["220+ voices", "100+ languages", "Natural", "Free tier", "API available"],
        bestFor: "Developers and creators wanting reliable TTS",
        free: true,
        paid: "Pay-per-use",
        link: "https://cloud.google.com/text-to-speech",
        fullDescription: "Google's TTS engine. High quality, 220+ voices, 100+ languages.",
        features: [
            "220+ voices available",
            "100+ languages",
            "Natural-sounding output",
            "API for developers",
            "Free tier available",
            "SSML support"
        ],
        disadvantages: [
            "Pay-per-use pricing",
            "Requires Google Cloud account",
            "Less personality than ElevenLabs"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "1 million characters/month" },
            { plan: "Pay-as-you-go", price: "$16/million chars", details: "After free tier" }
        ]
    },
    {
        id: "murf-ai",
        category: "audio",
        icon: "🎙️",
        name: "Murf AI",
        type: "AI Voice Generator",
        rating: 9.0,
        tier: 1,
        description: "Professional AI voice generator for videos, podcasts, and presentations.",
        tags: ["AI voices", "Video sync", "Realistic", "120+ voices", "Studio quality"],
        bestFor: "Video creators and presenters",
        free: true,
        paid: "$10/mo",
        link: "https://murf.ai",
        fullDescription: "Professional AI voice generator for videos, podcasts, and presentations.",
        features: [
            "120+ AI voices",
            "Video synchronization",
            "Realistic speech patterns",
            "Multiple languages",
            "Studio-quality output",
            "Real-time preview"
        ],
        disadvantages: [
            "Limited free tier",
            "Can sound robotic at times",
            "Requires account creation"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited features" },
            { plan: "Creator", price: "$10/mo", details: "Full features" }
        ]
    },
    {
        id: "descript",
        category: "audio",
        icon: "📝",
        name: "Descript",
        type: "Audio/Video Editing with AI",
        rating: 8.8,
        tier: 2,
        description: "Edit audio and video by editing text. Transcribe, edit, publish.",
        tags: ["Text editing", "Transcription", "Video editing", "Overdub", "Podcast"],
        bestFor: "Podcasters and video creators",
        free: true,
        paid: "$24/mo",
        link: "https://descript.com",
        fullDescription: "Edit audio and video by editing text. Transcribe, edit, publish.",
        features: [
            "Edit audio by editing text",
            "Automatic transcription",
            "Video editing capabilities",
            "Overdub feature",
            "Podcast publishing",
            "Collaboration tools"
        ],
        disadvantages: [
            "Subscription required for full features",
            "Learning curve for new users",
            "Can be expensive"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited features" },
            { plan: "Creator", price: "$24/mo", details: "Full features" }
        ]
    },
    {
        id: "adobe-podcast",
        category: "audio",
        icon: "🎧",
        name: "Adobe Podcast",
        type: "AI Audio Enhancement",
        rating: 8.4,
        tier: 2,
        description: "Remove background noise and enhance audio quality with AI.",
        tags: ["Noise removal", "Audio enhancement", "Real-time", "Free", "Web-based"],
        bestFor: "Podcasters and content creators",
        free: true,
        paid: "Free",
        link: "https://podcast.adobe.com",
        fullDescription: "Remove background noise and enhance audio quality with AI.",
        features: [
            "Background noise removal",
            "Audio enhancement",
            "Real-time processing",
            "Web-based (no installation)",
            "Free to use"
        ],
        disadvantages: [
            "Limited to noise removal",
            "Requires upload",
            "Processing time varies"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Full features" }
        ]
    },
    {
        id: "play-ht",
        category: "audio",
        icon: "🎵",
        name: "PlayHT",
        type: "AI Voice Generator",
        rating: 8.3,
        tier: 2,
        description: "Realistic AI voices for videos, apps, and IVR systems.",
        tags: ["Realistic voices", "100+ voices", "Real-time", "API", "Affordable"],
        bestFor: "Businesses and creators needing affordable TTS",
        free: true,
        paid: "$14.99/mo",
        link: "https://playht.com",
        fullDescription: "Realistic AI voices for videos, apps, and IVR systems.",
        features: [
            "100+ realistic voices",
            "Real-time generation",
            "API available",
            "Multiple languages",
            "Affordable pricing"
        ],
        disadvantages: [
            "Less natural than ElevenLabs",
            "Limited customization"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited characters" },
            { plan: "Starter", price: "$14.99/mo", details: "50,000 characters/month" }
        ]
    },

    // ════════════════════════════════════════════
    // VIDEO AI TOOLS (6 tools)
    // ════════════════════════════════════════════

    {
        id: "runway",
        category: "video",
        icon: "🎬",
        name: "Runway",
        type: "AI Video Generation & Editing",
        rating: 9.2,
        tier: 1,
        description: "Generate, edit, and enhance videos with AI. Professional-grade tools.",
        tags: ["Video gen", "Text-to-video", "Editing", "Effects", "Professional"],
        bestFor: "Video creators and filmmakers",
        free: true,
        paid: "$12/mo",
        link: "https://runwayml.com",
        fullDescription: "Generate, edit, and enhance videos with AI. Professional-grade tools.",
        features: [
            "AI video generation",
            "Text-to-video capabilities",
            "Advanced editing tools",
            "Visual effects",
            "Professional-grade output",
            "Collaboration features"
        ],
        disadvantages: [
            "Expensive for heavy users",
            "Learning curve",
            "Processing time can be long"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited features" },
            { plan: "Standard", price: "$12/mo", details: "Full features" }
        ]
    },
    {
        id: "synthesia",
        category: "video",
        icon: "🎥",
        name: "Synthesia",
        type: "AI Video Generator",
        rating: 9.0,
        tier: 1,
        description: "Create professional videos with AI avatars and voices.",
        tags: ["AI avatars", "Text-to-video", "Multiple languages", "Professional", "Corporate"],
        bestFor: "Corporate training and marketing",
        free: true,
        paid: "$30/mo",
        link: "https://synthesia.io",
        fullDescription: "Create professional videos with AI avatars and voices.",
        features: [
            "AI avatars",
            "Text-to-video",
            "Multiple languages",
            "Professional templates",
            "Corporate features"
        ],
        disadvantages: [
            "Expensive",
            "Limited avatar customization",
            "Corporate focus"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited features" },
            { plan: "Starter", price: "$30/mo", details: "Full features" }
        ]
    },
    {
        id: "opus-clip",
        category: "video",
        icon: "📹",
        name: "Opus Clip",
        type: "AI Video Repurposing",
        rating: 8.6,
        tier: 2,
        description: "Turn long-form videos into viral short clips automatically.",
        tags: ["Auto-clipping", "Social media", "Captions", "Trending", "Easy"],
        bestFor: "Content creators repurposing long-form content",
        free: true,
        paid: "$10/mo",
        link: "https://opusclip.com",
        fullDescription: "Turn long-form videos into viral short clips automatically.",
        features: [
            "Automatic clip generation",
            "Social media optimization",
            "Auto-captions",
            "Trending detection",
            "Easy to use"
        ],
        disadvantages: [
            "Limited customization",
            "Requires long-form content"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited clips" },
            { plan: "Pro", price: "$10/mo", details: "Unlimited clips" }
        ]
    },
    {
        id: "fliki",
        category: "video",
        icon: "🎞️",
        name: "Fliki",
        type: "AI Video Generator",
        rating: 8.4,
        tier: 2,
        description: "Create videos from text or blog posts with AI voices and visuals.",
        tags: ["Text-to-video", "AI voices", "Stock footage", "Affordable", "Easy"],
        bestFor: "Bloggers and marketers",
        free: true,
        paid: "$9.99/mo",
        link: "https://fliki.ai",
        fullDescription: "Create videos from text or blog posts with AI voices and visuals.",
        features: [
            "Text-to-video",
            "AI voice generation",
            "Stock footage integration",
            "Affordable",
            "Easy interface"
        ],
        disadvantages: [
            "Limited customization",
            "Quality varies"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited videos" },
            { plan: "Starter", price: "$9.99/mo", details: "More videos" }
        ]
    },
    {
        id: "pictory",
        category: "video",
        icon: "🎨",
        name: "Pictory",
        type: "AI Video Creator",
        rating: 8.3,
        tier: 2,
        description: "Create videos from scripts or articles automatically.",
        tags: ["Script-to-video", "Auto-captions", "Stock footage", "Easy", "Affordable"],
        bestFor: "Marketers and content creators",
        free: true,
        paid: "$19/mo",
        link: "https://pictory.ai",
        fullDescription: "Create videos from scripts or articles automatically.",
        features: [
            "Script-to-video",
            "Auto-captions",
            "Stock footage",
            "Easy interface",
            "Affordable"
        ],
        disadvantages: [
            "Limited customization",
            "Quality varies"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited videos" },
            { plan: "Starter", price: "$19/mo", details: "More videos" }
        ]
    },
    {
        id: "capcut",
        category: "video",
        icon: "✨",
        name: "CapCut",
        type: "Video Editing with AI",
        rating: 8.1,
        tier: 3,
        description: "Free video editor with AI features like auto-captions and effects.",
        tags: ["Free", "Auto-captions", "Effects", "Mobile", "Easy"],
        bestFor: "Social media creators",
        free: true,
        paid: "Free",
        link: "https://www.capcut.com",
        fullDescription: "Free video editor with AI features like auto-captions and effects.",
        features: [
            "Free to use",
            "Auto-captions",
            "AI effects",
            "Mobile and web",
            "Easy interface"
        ],
        disadvantages: [
            "Watermark on free version",
            "Limited advanced features"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Full features with watermark" }
        ]
    },

    // ════════════════════════════════════════════
    // IMAGE AI TOOLS (9 tools)
    // ════════════════════════════════════════════

    {
        id: "midjourney",
        category: "image",
        icon: "🎨",
        name: "Midjourney",
        type: "AI Image Generator",
        rating: 9.3,
        tier: 1,
        description: "Generate stunning, artistic images from text descriptions.",
        tags: ["Artistic", "High quality", "Discord", "Community", "Professional"],
        bestFor: "Artists and designers",
        free: false,
        paid: "$10/mo",
        link: "https://midjourney.com",
        fullDescription: "Generate stunning, artistic images from text descriptions.",
        features: [
            "Artistic image generation",
            "High-quality output",
            "Discord integration",
            "Active community",
            "Professional results"
        ],
        disadvantages: [
            "Paid only",
            "Discord-based interface",
            "Learning curve"
        ],
        pricing: [
            { plan: "Basic", price: "$10/mo", details: "3.3 hours/month" },
            { plan: "Standard", price: "$30/mo", details: "15 hours/month" }
        ]
    },
    {
        id: "dall-e",
        category: "image",
        icon: "🖼️",
        name: "DALL·E 3",
        type: "AI Image Generator",
        rating: 9.1,
        tier: 1,
        description: "OpenAI's image generator. Built into ChatGPT. Highly detailed.",
        tags: ["Detailed", "ChatGPT integrated", "Realistic", "Versatile", "Professional"],
        bestFor: "ChatGPT users and general image generation",
        free: true,
        paid: "$20/mo",
        link: "https://openai.com/dall-e-3",
        fullDescription: "OpenAI's image generator. Built into ChatGPT. Highly detailed.",
        features: [
            "Highly detailed images",
            "ChatGPT integration",
            "Realistic output",
            "Versatile styles",
            "Professional quality"
        ],
        disadvantages: [
            "Limited free tier",
            "Requires ChatGPT Plus for full access"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited generations" },
            { plan: "ChatGPT Plus", price: "$20/mo", details: "Unlimited generations" }
        ]
    },
    {
        id: "stable-diffusion",
        category: "image",
        icon: "🌊",
        name: "Stable Diffusion",
        type: "AI Image Generator",
        rating: 8.9,
        tier: 1,
        description: "Open-source image generator. Fast, flexible, and customizable.",
        tags: ["Open-source", "Fast", "Customizable", "Free", "Local"],
        bestFor: "Developers and power users",
        free: true,
        paid: "Free",
        link: "https://stablediffusionweb.com",
        fullDescription: "Open-source image generator. Fast, flexible, and customizable.",
        features: [
            "Open-source",
            "Fast generation",
            "Highly customizable",
            "Free to use",
            "Can run locally"
        ],
        disadvantages: [
            "Requires technical knowledge",
            "Quality varies",
            "Learning curve"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Full features" }
        ]
    },
    {
        id: "adobe-firefly",
        category: "image",
        icon: "🔥",
        name: "Adobe Firefly",
        type: "AI Image Generator",
        rating: 8.7,
        tier: 2,
        description: "Adobe's generative AI. Integrated with Creative Cloud.",
        tags: ["Adobe integrated", "Generative fill", "Professional", "Reliable", "Commercial"],
        bestFor: "Adobe Creative Cloud users",
        free: true,
        paid: "$4.99/mo",
        link: "https://www.adobe.com/products/firefly.html",
        fullDescription: "Adobe's generative AI. Integrated with Creative Cloud.",
        features: [
            "Adobe Creative Cloud integration",
            "Generative fill",
            "Professional quality",
            "Reliable output",
            "Commercial use allowed"
        ],
        disadvantages: [
            "Requires Adobe account",
            "Subscription model"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited generations" },
            { plan: "Paid", price: "$4.99/mo", details: "Unlimited generations" }
        ]
    },
    {
        id: "leonardo-ai",
        category: "image",
        icon: "🦁",
        name: "Leonardo.AI",
        type: "AI Image Generator",
        rating: 8.6,
        tier: 2,
        description: "Fast image generation with custom models and training.",
        tags: ["Fast", "Custom models", "Training", "Affordable", "Community"],
        bestFor: "Creators wanting custom AI models",
        free: true,
        paid: "$10/mo",
        link: "https://leonardo.ai",
        fullDescription: "Fast image generation with custom models and training.",
        features: [
            "Fast generation",
            "Custom model training",
            "Affordable",
            "Community features",
            "Multiple styles"
        ],
        disadvantages: [
            "Learning curve",
            "Quality varies"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited generations" },
            { plan: "Starter", price: "$10/mo", details: "More generations" }
        ]
    },
    {
        id: "ideogram",
        category: "image",
        icon: "💡",
        name: "Ideogram",
        type: "AI Image Generator",
        rating: 8.5,
        tier: 2,
        description: "Specializes in text rendering and typography in images.",
        tags: ["Text rendering", "Typography", "Logos", "Posters", "Creative"],
        bestFor: "Designers needing text in images",
        free: true,
        paid: "$8/mo",
        link: "https://ideogram.ai",
        fullDescription: "Specializes in text rendering and typography in images.",
        features: [
            "Text rendering",
            "Typography",
            "Logo generation",
            "Poster creation",
            "Creative control"
        ],
        disadvantages: [
            "Limited to text-heavy images",
            "Quality varies"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited generations" },
            { plan: "Starter", price: "$8/mo", details: "More generations" }
        ]
    },
    {
        id: "playground-ai",
        category: "image",
        icon: "🧪",
        name: "Playground AI",
        type: "Canvas-based Image Editor",
        rating: 8.3,
        tier: 3,
        description: "Editable canvas-based generation with flexible controls.",
        tags: ["Canvas-based", "Flexible", "Edit + generate", "Mixed workflow"],
        bestFor: "Editing + generation workflows",
        free: true,
        paid: "$15/mo",
        link: "https://playground.com",
        fullDescription: "Editable canvas-based generation with flexible controls.",
        features: [
            "Canvas-based editing",
            "Flexible controls",
            "Generation and editing combined",
            "Mixed workflow support"
        ],
        disadvantages: [
            "Limited free tier",
            "Learning curve"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited generations" },
            { plan: "Paid", price: "$15/mo", details: "Unlimited generations" }
        ]
    },
    {
        id: "nightcafe",
        category: "image",
        icon: "🌃",
        name: "NightCafe",
        type: "Community Image Platform",
        rating: 7.8,
        tier: 3,
        description: "Beginner-friendly with guided creation and style presets.",
        tags: ["Beginner-friendly", "Community", "Style presets", "Credits"],
        bestFor: "Hobby artists & beginners",
        free: true,
        paid: "$5.99/mo",
        link: "https://nightcafe.studio",
        fullDescription: "Beginner-friendly with guided creation and style presets.",
        features: [
            "Beginner-friendly interface",
            "Community features",
            "Style presets",
            "Credit-based system"
        ],
        disadvantages: [
            "Limited free tier",
            "Quality varies"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Limited credits" },
            { plan: "Starter", price: "$5.99/mo", details: "More credits" }
        ]
    },
    {
        id: "craiyon",
        category: "image",
        icon: "🎯",
        name: "Craiyon",
        type: "Free Image Generator",
        rating: 6.8,
        tier: 4,
        description: "Extremely simple, completely free. Minimal UI.",
        tags: ["100% free", "Minimal UI", "Quick experiments", "No signup"],
        bestFor: "Quick free experiments",
        free: true,
        paid: "Free",
        link: "https://craiyon.com",
        fullDescription: "Extremely simple, completely free. Minimal UI.",
        features: [
            "100% free",
            "Minimal interface",
            "Quick experiments",
            "No signup required"
        ],
        disadvantages: [
            "Low quality output",
            "Limited customization"
        ],
        pricing: [
            { plan: "Free", price: "$0", details: "Full features" }
        ]
    }
];
