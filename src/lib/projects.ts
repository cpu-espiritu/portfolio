export type CaseStudy = {
  /* Narrative sections — render in this order, each only if present */
  context?: string; // Context & Problem
  solution?: string; // Solution
  architecture?: string; // Architecture & System Design
  contribution?: string[]; // My Role (bullet list)
  impact?: string; // Impact & Business Value
  learnings?: string; // Learnings & Improvements
  /* Optional "by the numbers" strip (shown above the narrative) */
  metrics?: { value: string; label: string }[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  stack: string[];
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
  role: string;
  /* Key achievements shown on the case-study page */
  highlights: string[];
  /* Optional long-form narrative */
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "campus-accessibility-map",
    title: "Campus Accessibility Map",
    summary:
      "A real-time campus accessibility mapping platform built with a 6-person agile team, React, Supabase, and Leaflet, providing live lift, ramp, accessibility feature status alerts to the students who need them.",
    year: "2026",
    stack: ["React", "Supabase", "Leaflet.js", "Vite", "Vitest", "Playwright"],
    tags: ["Full-stack", "Realtime", "Accessibility"],
    role: "Team of 6 · Agile",
    highlights: [
      "Built a full-stack campus accessibility mapping app with React, Supabase (PostgreSQL + Auth + Realtime) and Leaflet.js, as part of a 6-person agile team, taking ownership of the notification system and moderation platform.",
      "Designed a real-time notification system on Supabase PostgreSQL replication, delivering instant in-app alerts based on personalised accessibility preferences with no page refresh.",
      "Engineered a two-path notification architecture, reporter-specific alerts vs preference-matched broadcasts, with bulk-insert optimisation to avoid duplicate messages.",
      "Implemented row-level security policies enforcing role-based access across three user tiers (user, moderator, admin) with granular INSERT/SELECT/UPDATE/DELETE control.",
      "Built a community moderation platform for accessibility officers to verify, reject and resolve reports, cascading status changes to map markers in real time.",
      "Applied ARIA attributes and semantic HTML to meet WCAG 2.1 AA, tested with VoiceOver, keyboard-only, and axe-core across a 67-test Vitest + Playwright suite.",
    ],
    caseStudy: {
      metrics: [
        { value: "67", label: "automated Vitest tests" },
        { value: "3", label: "RLS user roles" },
        { value: "2", label: "real-time subscriptions" },
        { value: "6", label: "PostgreSQL tables" },
        { value: "5", label: "WCAG 2.1 AA pages" },
      ],
      context:
        "University campuses have no centralised, real-time source of accessibility information. Students and staff with mobility, sensory or cognitive impairments must navigate without knowing whether a lift is out of service, a ramp is under repair, or a route is temporarily blocked. This disproportionately affects wheelchair users, visually impaired students, and neurodivergent individuals who rely on predictable, consistent routes — and accessibility officers have no efficient way to receive, verify and communicate infrastructure issues at scale. The project was developed for a second-year Software Engineering module at the University of Birmingham, addressing UN Sustainable Development Goal 11.7: universal access to safe, inclusive and accessible public spaces.",
      solution:
        "An interactive Leaflet.js map displays campus buildings as colour-coded markers — green for fully operational, amber for features under repair, red for inaccessible — derived from the worst-case status of each building's individual accessibility features. Users with saved preferences (lift access, ramp access, tactile paving, wide paths) get the map automatically filtered to relevant buildings on load. Any authenticated user can file a report against a specific feature — a particular lift, ramp, or set of automatic doors — which enters a pending queue and moves through a full lifecycle: pending, verified, under repair, resolved or rejected. Accessibility officers work from a real-time moderation dashboard where new reports appear instantly via Supabase Realtime change subscriptions; actioning a report atomically updates the report status, the feature status (which immediately recolours the map marker), and notifications for affected users. A key design decision was modelling accessibility features at the individual-feature level rather than per building, so a status change to one lift never affects the building's ramp and notifications can target users who care about that specific feature type. Supabase was chosen over the originally planned Django backend for its integrated auth, real-time subscriptions and row-level security, and Leaflet over the Google Maps API since routing wasn't needed and its custom-marker API gave full control over status colour-coding with no API-key overhead.",
      contribution: [
        "The complete notification system — database schema, RLS policies, the two-path notification architecture, and the real-time subscription on the notifications page.",
        "The moderation platform — report queue, approve/reject/resolve workflow, and the real-time report feed.",
        "AuthContext design — session management, profile and role fetching, and the updateProfile function.",
        "Database schema and RLS policy structure.",
        "Test plan development and automated testing setup (Vitest + Playwright).",
        "Accessibility implementation — ARIA attributes, keyboard navigation, and screen-reader compatibility.",
        "Debugging and resolving merge conflicts across shared files after branch integration.",
      ],
      architecture:
        "The preference-based broadcast could match hundreds of users, so instead of looping I used Supabase's bulk insert — passing an array to .insert() — collapsing it to a single database round trip regardless of match count. Row-level security initially blocked moderators from inserting notifications for other users, since the standard auth.uid() = user_id policy fails when the IDs differ; the fix was a separate INSERT policy using auth.uid() is not null, while the existing SELECT policy still ensures users only read their own. Real-time postgres_changes payloads only carry the raw changed row with no joins, so new reports arrived without location or feature type — resolved with a follow-up fetchSingleReport call keyed on the payload ID before prepending to state. Finally, Supabase Realtime WebSocket connections drop when a Mac sleeps, so notifications sent during sleep never appeared; a visibilitychange listener re-runs fetchNotifications() when the tab reactivates, catching missed messages on wake without duplicating subscriptions.",
    },
  },
  {
    slug: "sp500-ml-predictor",
    title: "S&P 500 ML Predictor",
    summary:
      "A full-stack web app predicting S&P 500 directional movements with ensemble models, honest walk-forward backtesting, and an interactive dashboard.",
    year: "2025",
    stack: ["Python", "Flask", "Scikit-learn", "Plotly"],
    tags: ["Machine Learning", "Full-stack", "Time-series"],
    role: "Solo project",
    highlights: [
      "Built a full-stack app using Random Forest and Gradient Boosting to predict S&P 500 directional movements from historical OHLCV data.",
      "Engineered a pipeline transforming raw OHLCV data into 25+ technical indicators (RSI, MACD, Bollinger Bands, lag features), then tested feature subsets to isolate the most predictive signals.",
      "Implemented walk-forward validation to prevent temporal data leakage, reaching 57.3% directional accuracy — 7.3% above a random baseline.",
      "Built interactive Plotly dashboards and modular experimentation workflows for comparing model performance and interpreting results.",
    ],
    caseStudy: {
      context:
        "I built this project to apply what I had learned in my first-year AI module to a real problem. We had covered core machine learning models such as linear models and random forests, and I wanted practical experience using them beyond classwork. I chose financial time-series data specifically because it is more challenging than a standard static dataset: patterns shift over time, noise is high, and evaluation has to be handled carefully to avoid misleading results. That made it a strong test of whether I could apply machine learning properly in a realistic setting, while also pushing me to explore methods like gradient boosting beyond the module.",
      solution:
        "I developed a full-stack web application using Python, Flask, Scikit-learn, and Plotly to predict S&P 500 directional movements from historical market data. I built a pipeline that transformed raw OHLCV data into 25+ technical indicators, including RSI, MACD, Bollinger Bands, and lag-based features, then used these to train and compare models such as Random Forest and Gradient Boosting. A key part of the project was not just generating features, but testing which combinations were actually useful. Rather than assuming that more features would lead to better performance, I experimented with different feature subsets and compared their results systematically — testing groups of indicators, observing how they changed model behaviour, and using repeated evaluation to identify which sets were most predictive and which added noise. To keep this realistic, I implemented walk-forward validation, ensuring the models were always tested on future data. I also built interactive dashboards to visualise results, compare models, and make the experimentation process easier to interpret and extend.",
      architecture:
        "The main challenge was that financial forecasting is inherently noisy, so building a model was much easier than building one that performed reliably. One of the hardest parts was deciding how to test features properly, because a feature that looked helpful in one setup could easily prove unstable over time. That meant thinking carefully about methodology as well as modelling: how to compare feature sets fairly, avoid data leakage, and judge whether apparent improvements were meaningful or just random variation. Another challenge was moving from a machine learning model on its own to a complete application, which meant building a more robust data pipeline, handling real market data cleanly, and presenting results usefully rather than just technically correctly.",
      learnings:
        "The project taught me that applied machine learning is not just about training a model and reporting accuracy. Using walk-forward validation, the system achieved around 57% directional accuracy, which outperformed a random baseline but was still lower than I had initially hoped. That was an important outcome in itself, because it taught me to evaluate technical work honestly: a sound pipeline and a promising idea do not automatically mean a strong real-world solution. Just as importantly, experimenting with feature subsets showed me that model performance depends as much on the quality and relevance of inputs as on the model itself. If I developed the project further, I would focus on improving robustness rather than chasing a higher accuracy figure — testing richer feature sets, comparing additional models, and exploring whether external signals such as financial news or text data could add useful context, while making the experimentation workflow more modular and strengthening monitoring so model behaviour could be tracked over time.",
    },
  },
  {
    slug: "pymastery",
    title: "PyMastery",
    summary:
      "A desktop flashcard platform built around a custom SM-2 spaced-repetition algorithm that schedules revision from real performance data.",
    year: "2023",
    stack: ["Python", "SQLite", "Tkinter", "Matplotlib"],
    tags: ["Learning Science", "Desktop app", "Data viz"],
    role: "Solo project",
    highlights: [
      "Built a desktop learning platform around a custom SM-2 spaced-repetition algorithm that automates revision scheduling from user performance.",
      "Designed a normalized SQLite schema to manage card metadata, user progress, and performance history.",
      "Created interactive Matplotlib visualisations for topic trends and card-level performance analysis over time.",
      "Iterated using student interviews, usage feedback, and performance data — improving flashcard recall accuracy from 62% to 84% after two weeks.",
    ],
    caseStudy: {
      context:
        "PyMastery came from a simple problem: students often revise consistently, but not always effectively. Flashcards were common, but usually reviewed in a fixed way rather than based on what a learner was actually close to forgetting. I wanted to build something that used learning science to make revision more targeted and useful.",
      solution:
        "I built PyMastery, a desktop flashcard platform using Python, SQLite, Tkinter, and Matplotlib. Before building it, I looked into spaced repetition and the idea that revision is most effective when timed around likely forgetting, not repeated uniformly. That led me to design the system around a custom SM-2 based algorithm. After each review, the user's performance updated the next review date: cards recalled well were spaced further apart, while weaker cards returned sooner. I supported this with a SQLite database to track card metadata, progress, and review history, and added visualisations so users could see topic trends and card-level performance over time.",
      architecture:
        "The hardest part was making the platform genuinely adaptive rather than just functional. The algorithm needed to reflect real learning behaviour, and the data had to be structured reliably enough to support accurate scheduling over time. I also had to balance technical accuracy with usability so the system felt practical for repeated study, not just correct in theory.",
      learnings:
        "The project taught me that useful software starts with understanding the real problem, then iterating based on evidence. By testing the system with students and refining it using feedback and performance data, I improved flashcard recall accuracy from 62% to 84% after two weeks. More broadly, it showed me how algorithm design, user research, and product thinking work best when combined. If I developed PyMastery further, I would focus on deeper personalisation, stronger learning analytics, and a web-based version supporting cross-device use, and explore more advanced recommendation logic based on broader study patterns rather than individual card history.",
    },
  },
  {
    slug: "zork-adventure-engine",
    title: "Zork Adventure Engine",
    summary:
      "A text-based adventure game engine in Java, inspired by the Zork series and built on classic object-oriented design patterns.",
    year: "2024",
    stack: ["Java"],
    tags: ["OOP", "Design Patterns", "Game engine"],
    role: "Solo project",
    highlights: [
      "Developed a text-adventure game engine inspired by the Zork series, applying object-oriented principles throughout.",
      "Architected the engine with Command, State, and Observer patterns and modular room/object/player management systems.",
      "Built a graph-based world-navigation system with custom data structures for room connections and object relationships.",
      "Implemented a command parser with fuzzy string matching and contextual help, plus save/load serialization with robust error handling.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
