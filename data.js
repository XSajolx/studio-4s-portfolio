// Studio 4S portfolio data.
// `owner` only picks an accent colour per project.
// Pictures come from shots.js: real screenshots where we have them, shown with
// sample data, and the illustrated mock-up otherwise.
window.TEAM = {
  "name": "Studio 4S",
  "members": [
    {
      "id": "a",
      "color": "#5B52F0"
    },
    {
      "id": "b",
      "color": "#0D9488"
    },
    {
      "id": "c",
      "color": "#D97706"
    }
  ]
};
window.CATS = {
  "quality": "Quality & Audit",
  "analytics": "Analytics",
  "ai": "AI & Knowledge",
  "ops": "Ops & Workforce",
  "people": "Hiring & Training",
  "integr": "Integrations",
  "apps": "Mobile & Smart Home"
};
window.PROJECTS = [
  {
    "id": "p13",
    "name": "Halo",
    "owner": "b",
    "cat": "ai",
    "viz": "chat",
    "flag": true,
    "tagline": "An AI support agent that plugs into any platform.",
    "claims": [
      [
        "95%+",
        "answer accuracy"
      ],
      [
        "Any platform",
        "web, app, help desk, chat"
      ],
      [
        "Full product",
        "knowledge built in"
      ]
    ],
    "feat": [
      "Connects to a website, mobile app, help desk or chat channel",
      "Knows the whole product, because it answers from one shared knowledge base",
      "Answers with over 95% accuracy",
      "Hands the chat to a human agent with the full conversation attached"
    ],
    "line": "AI customer support chatbot. A chatbot that answers customers on a website, app or help desk using the company’s own product knowledge, and hands over to a person when it should.",
    "stack": [
      "Web Components",
      "RAG",
      "LLM",
      "Webhooks"
    ]
  },
  {
    "id": "p24",
    "name": "Inkwell",
    "owner": "c",
    "cat": "ai",
    "viz": "chat",
    "flag": true,
    "tagline": "The agent's AI copilot, right inside the help desk.",
    "claims": [
      [
        "1 click",
        "polished, on-brand replies"
      ],
      [
        "Same brain",
        "full product knowledge"
      ],
      [
        "In-desk",
        "no tab switching"
      ]
    ],
    "feat": [
      "Drafts an answer from the knowledge base in one click",
      "Fixes tone and grammar to match the brand voice",
      "Shares the same product knowledge as the customer chatbot",
      "Works inside the help desk agents already use, so there is no tab switching"
    ],
    "line": "AI reply assistant for support agents. Sits inside the help desk and drafts a polished, on-brand reply in one click, using the same product knowledge as the chatbot.",
    "stack": [
      "Help desk app",
      "LLM",
      "RAG"
    ]
  },
  {
    "id": "p25",
    "name": "Easy Remote",
    "owner": "a",
    "cat": "apps",
    "viz": "grid",
    "feat": [
      "PC touchpad with tap, right click and two-finger scroll",
      "Keyboard, media keys, volume and one-tap shortcuts such as Netflix and YouTube",
      "Lock, sleep or shut down the PC from the sofa",
      "TV remote by infrared, with codes for 100 TV brands",
      "Air conditioners over Wi-Fi: Gree, LG, Midea, Daikin, AUX and SmartThings",
      "Air conditioners by infrared for units with no Wi-Fi",
      "Voice commands in English, Bangla and Hindi, plus phrases you teach it",
      "Phones pair with a one-time code shown on the PC"
    ],
    "line": "Phone remote for PC, TV and air conditioner. One Android app that turns a phone into the remote for the whole room: a touchpad and keyboard for the PC, a TV remote, and air conditioner control over Wi-Fi or infrared.",
    "stack": [
      "Android",
      "Node.js",
      "WebSocket",
      "Infrared"
    ]
  },
  {
    "id": "p01",
    "name": "Audit Studio",
    "owner": "a",
    "cat": "quality",
    "viz": "table",
    "feat": [
      "Scorecards per channel, with errors by severity, penalty points and pass marks",
      "Auditors score a conversation beside its transcript, and the score updates as they go",
      "Dashboard of pass rate against target, channel health and agents below target",
      "Weekly audit reports per agent, with acknowledgement tracking",
      "Dispute and reversal queue, audit assignment, and AI-assisted bulk audits"
    ],
    "line": "Quality audit and scorecard system. Scorecards, audits, appeals and calibration for every support channel in one workflow.",
    "stack": [
      "TypeScript",
      "Postgres",
      "Serverless"
    ]
  },
  {
    "id": "p02",
    "name": "Signal",
    "owner": "a",
    "cat": "analytics",
    "viz": "line",
    "feat": [
      "One agreed definition for every metric",
      "Conversation topics: AI sorts chats into issues and questions, with drill-in to the transcripts",
      "Customer satisfaction split into support-caused and product-caused",
      "Response time, handle time and SLA for live chat, email and the AI agent, against the previous period",
      "Filters by date, region, country, product and sentiment",
      "Also covers reviews, sentiment, ticket analytics, capacity and a daily report"
    ],
    "line": "Support metrics dashboard. The single source of truth for a support team: response times, handle time, satisfaction and topics, refreshed every night.",
    "stack": [
      "React",
      "Postgres",
      "Scheduled jobs"
    ]
  },
  {
    "id": "p03",
    "name": "Lens",
    "owner": "a",
    "cat": "analytics",
    "viz": "bars",
    "feat": [
      "Views by role: an admin sees everyone, a lead sees their team, an agent sees themselves",
      "Scorecards for speed, quality and complexity against targets",
      "Each figure drills down to agents, then to the records behind it",
      "Performance grades with a bell curve and ranking",
      "Supervisor evaluation form and adjustable weighting for each measure"
    ],
    "line": "Team performance dashboard. Quality, SLA, adherence and growth goals for team leads and agents in one view.",
    "stack": [
      "JavaScript",
      "SQL",
      "Edge functions"
    ]
  },
  {
    "id": "p04",
    "name": "Signal Mirror",
    "owner": "a",
    "cat": "analytics",
    "viz": "donut",
    "feat": [
      "The same dashboards for a second brand, in its own workspace",
      "Filters by date range, entity and team, for live chat and email",
      "Every headline figure opens the records behind it",
      "Settings for targets, roster, access and scheduled data sync"
    ],
    "line": "Analytics workspace for a second brand. A separate workspace on the same engine as the support metrics dashboard, for a sister brand.",
    "stack": [
      "TypeScript",
      "Postgres",
      "SSO"
    ]
  },
  {
    "id": "p05",
    "name": "Pulse",
    "owner": "a",
    "cat": "ops",
    "viz": "pulse",
    "feat": [
      "Live snapshot of chat, email and ticket queues, refreshed every five minutes",
      "Each figure shows the change from five minutes ago and the usual level",
      "Filters by inbox, region and country",
      "History with comparison to the previous period",
      "Heatmaps of backlog, wait and capacity by weekday and hour"
    ],
    "line": "Live queue monitor. Queue backlog and customer wait times, refreshed every few minutes.",
    "stack": [
      "Node",
      "Postgres",
      "Polling"
    ]
  },
  {
    "id": "p06",
    "name": "Ledger Engine",
    "owner": "a",
    "cat": "analytics",
    "viz": "bars",
    "feat": [
      "Replays full conversation history",
      "Handle-time and SLA records",
      "Safe to re-run for any date range"
    ],
    "line": "Handle-time and SLA data engine. A batch engine that turns raw conversation history into clean handle-time and SLA records.",
    "stack": [
      "Node",
      "Batch jobs",
      "Postgres"
    ]
  },
  {
    "id": "p07",
    "name": "Unified Timeline",
    "owner": "a",
    "cat": "analytics",
    "viz": "timeline",
    "feat": [
      "One merged timeline of replies per agent across email and ticket queues",
      "Handle time measured reply by reply",
      "Per-agent table with a drill-down to each reply",
      "Runs daily or for any date range, with a history of runs"
    ],
    "line": "Agent work timeline across email and tickets. True handling time across email and ticket queues, merged onto one timeline per agent.",
    "stack": [
      "Node",
      "Cron",
      "Postgres"
    ]
  },
  {
    "id": "p08",
    "name": "Escalation Relay",
    "owner": "a",
    "cat": "integr",
    "viz": "chat",
    "feat": [
      "One thread per escalation",
      "Notes, replies and closes posted as they happen",
      "Routes each team to its channel"
    ],
    "line": "Escalation alert bot for team chat. Opens a chat thread for each escalation and streams every update into it.",
    "stack": [
      "Node",
      "Webhooks",
      "Chat API"
    ]
  },
  {
    "id": "p09",
    "name": "QC Hub",
    "owner": "a",
    "cat": "quality",
    "viz": "table",
    "feat": [
      "Quality team performance: audits done, average score, reversals and reply time",
      "Per-auditor table with workload against capacity",
      "Audits of the auditors: weekly roster, calibration sessions, scores and disputes",
      "Built-in project tracker with board, timeline, calendar and time tracking"
    ],
    "line": "Quality control hub. Brings audit analytics, assessments and project tracking together.",
    "stack": [
      "JavaScript",
      "Postgres",
      "Serverless"
    ]
  },
  {
    "id": "p10",
    "name": "Clockwork",
    "owner": "a",
    "cat": "ops",
    "viz": "timeline",
    "feat": [
      "Timer with active, break and away states",
      "Timesheets by day, week, fortnight or month, with billable and non-billable time",
      "Projects with budgets and hourly rates, and tasks with due dates",
      "Activity tracking for remote work: periodic screenshots, activity level and idle detection",
      "Attendance, leave, invoices and payroll pages"
    ],
    "line": "Time tracker with a desktop app and web dashboard. A desktop app tracks time and activity, and a web dashboard shows timesheets, projects and attendance.",
    "stack": [
      "Swift",
      "macOS",
      "Postgres"
    ]
  },
  {
    "id": "p11",
    "name": "Request Router",
    "owner": "a",
    "cat": "integr",
    "viz": "kanban",
    "feat": [
      "Forms inside chat",
      "Automatic assignment to owners",
      "Live tracking board"
    ],
    "line": "Request forms inside team chat. Forms filled in from chat that route work to its owner and keep a live tracking board.",
    "stack": [
      "Chat forms",
      "Node",
      "Postgres"
    ]
  },
  {
    "id": "p12",
    "name": "Knowledge Core",
    "owner": "b",
    "cat": "ai",
    "viz": "nodes",
    "feat": [
      "Vector search over help content",
      "Shared by every AI tool we build",
      "Content sync on a schedule"
    ],
    "line": "AI knowledge base search. Search over help content that understands meaning, not just keywords. It is the shared brain behind every AI answer in our tools.",
    "stack": [
      "Express",
      "pgvector",
      "LLM"
    ]
  },
  {
    "id": "p14",
    "name": "Deal Assist",
    "owner": "b",
    "cat": "ai",
    "viz": "chat",
    "feat": [
      "Suggests the next line to send in a live sales chat, with the reasoning",
      "Separate approaches for a first sale and an upsell",
      "Loads the conversation from the help desk and refreshes after each reply",
      "The agent can set a plan, such as a discount to offer, that shapes the next line",
      "Shows the stage of the conversation and the product facts it used"
    ],
    "line": "AI sales coach for live chat. Coaches a sales agent through a live chat one line at a time: what to say next, and why.",
    "stack": [
      "Help desk app",
      "LLM",
      "Postgres"
    ]
  },
  {
    "id": "p15",
    "name": "Async Planner",
    "owner": "b",
    "cat": "ops",
    "viz": "kanban",
    "feat": [
      "Turns ticket volume into the shifts, staff and new hires needed",
      "Planning assumptions such as handle time, shift length and breaks can be edited",
      "Heatmaps of when tickets arrive and when they are resolved",
      "Drill down from any number to the tickets behind it",
      "Time tracker for work outside the queues, with approvals and export"
    ],
    "line": "Workforce planner for async teams. A workforce dashboard with an SLA planning engine and time tracking.",
    "stack": [
      "Web Worker",
      "Cron",
      "Webhooks"
    ]
  },
  {
    "id": "p16",
    "name": "Workbench",
    "owner": "b",
    "cat": "analytics",
    "viz": "line",
    "feat": [
      "Capacity planning",
      "AI usage tracking",
      "Live data pulls with cached results"
    ],
    "line": "Capacity planning and AI usage tracker. Shows how much work is coming, how many people it needs, and how much AI is being used.",
    "stack": [
      "Node",
      "Postgres",
      "LLM"
    ]
  },
  {
    "id": "p17",
    "name": "Transcript Search",
    "owner": "b",
    "cat": "ai",
    "viz": "nodes",
    "feat": [
      "Ask questions in plain language, with an optional date range",
      "Answers come back as analysis: themes, severity, customer quotes and suggested actions",
      "Every claim links to the conversations behind it",
      "Open any conversation to read the full transcript"
    ],
    "line": "Ask-a-question search over chat transcripts. Ask a question in plain language and get an answer backed by past support conversations.",
    "stack": [
      "pgvector",
      "Embeddings",
      "LLM"
    ]
  },
  {
    "id": "p18",
    "name": "Review Radar",
    "owner": "b",
    "cat": "analytics",
    "viz": "donut",
    "feat": [
      "Syncs a company’s public reviews every day",
      "Score, volume, five-star share and reply rate for any date range",
      "AI tags each review by theme: top complaints and what customers love",
      "Tracks reviews that were later removed by the review site",
      "Side-by-side comparison with competitors"
    ],
    "line": "Customer review analysis with AI. Tracks public reviews and uses AI to explain what customers are saying and why.",
    "stack": [
      "Express",
      "Postgres",
      "LLM"
    ]
  },
  {
    "id": "p19",
    "name": "Leadership Board",
    "owner": "b",
    "cat": "analytics",
    "viz": "bars",
    "feat": [
      "Fully loaded cost per employee, total monthly cost, headcount and cost per contact",
      "Cost split into people, operations, tooling and facilities",
      "Group view in one currency, or each entity in its own",
      "Drill down from entity to team to employee",
      "Scorecard of quality, satisfaction and response times against targets"
    ],
    "line": "Executive cost and ROI dashboard. Shows leaders what support costs per employee and per contact, and what it returns, against targets.",
    "stack": [
      "React",
      "Postgres"
    ]
  },
  {
    "id": "p20",
    "name": "Shiftboard",
    "owner": "b",
    "cat": "ops",
    "viz": "grid",
    "feat": [
      "Weekly roster per team with shifts, off days and work-from-home days",
      "Daily coverage: available against required agents per team, with shortages flagged",
      "Annual leave requests, approvals and balances",
      "Overtime submission, history and review",
      "Temporary team moves, weekend swaps and a night-shift allowance report"
    ],
    "line": "Shift roster and leave scheduler. Rosters, leave, remote days, overtime and live coverage in one scheduling hub.",
    "stack": [
      "JavaScript",
      "Postgres"
    ]
  },
  {
    "id": "p21",
    "name": "Skill Check",
    "owner": "b",
    "cat": "people",
    "viz": "chat",
    "feat": [
      "An agent handles several simulated customer chats at once, under a timer",
      "An AI plays each customer from a written scenario",
      "The agent must also raise the right ticket during the chat",
      "Chats are graded automatically against criteria for each scenario",
      "Admins manage exams and scenarios, publish results and can adjust a grade"
    ],
    "line": "AI role-play training for agents. An AI plays the customer, the agent replies, and the conversation is graded automatically.",
    "stack": [
      "LLM",
      "Auth",
      "Serverless"
    ]
  },
  {
    "id": "p22",
    "name": "Hire Bench",
    "owner": "b",
    "cat": "people",
    "viz": "table",
    "feat": [
      "Realistic chat tasks",
      "AI scoring",
      "Overview of the hiring pipeline"
    ],
    "line": "AI-graded hiring test. A live chat assessment for candidates, graded by AI for faster hiring decisions.",
    "stack": [
      "Node",
      "Postgres",
      "LLM"
    ]
  },
  {
    "id": "p23",
    "name": "Platform Case",
    "owner": "b",
    "cat": "analytics",
    "viz": "grid",
    "feat": [
      "One page per week, with a drawer to move between weeks",
      "Headline figures that open the list of vendors behind them",
      "Vendor funnel from first contact to shortlist",
      "A page explaining how the chosen platform would fit together"
    ],
    "line": "Vendor evaluation progress site. A weekly-update site that tracks the choice of a customer platform: vendors contacted, trials run and decisions made.",
    "stack": [
      "HTML",
      "JavaScript"
    ]
  }
];
