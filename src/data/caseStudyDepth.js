export const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "product", label: "Product design" },
  { id: "client", label: "Client work" },
  { id: "passion", label: "Passion projects" },
];

export const CASE_STUDY_DEPTH = {
  studycoach: {
    category: "product",
    type: "Concept product · Solo",
    tools: ["Figma", "FigJam"],
    goals: [
      "Get a student to a usable roadmap in minutes, not hours.",
      "Make the plan adapt when a student falls behind instead of guilt-tripping them.",
    ],
    insights: [
      "Students juggle coursework, exams, and career prep at once, so one fixed timetable fails within days.",
      "Planning tools assume unlimited time and motivation; energy varies day to day.",
    ],
    flow: ["Goal setup", "Skill-gap check", "Roadmap", "Daily planner", "Energy check-in", "Re-balance"],
    decisions: [
      {
        title: "Energy check-in drives the plan",
        why: "A self-reported energy level is a lighter ask than detailed logging and lets the planner reduce load on rough days.",
        tradeoff: "Self-reported data is subjective, so the planner suggests lighter work instead of locking tasks.",
      },
      {
        title: "Onboarding capped at a few steps",
        why: "Long setup is where planning apps lose students, so value (the roadmap) comes before configuration.",
        tradeoff: "Less upfront data means the first roadmap is refined over time.",
      },
    ],
    outcome: "A 12-screen prototype where a student reaches a personalised roadmap in about 3 minutes, tested informally with 6 students.",
    learnings: [
      "Check-in friction mattered more than planner visuals; shortening it became the main usability fix.",
      "Next: test with a larger group across more than one college type before building further.",
    ],
    screens: [],
  },

  buildquick: {
    category: "product",
    type: "Mobile app · B2B",
    tools: ["Figma"],
    goals: [
      "Replace phone and WhatsApp ordering with one traceable flow.",
      "Make sure only authorised managers can approve large orders.",
    ],
    insights: [
      "Site managers order from job sites, often one-handed and in bright sunlight.",
      "Delivery status was the most-asked question, so tracking had to be readable at a glance.",
    ],
    flow: ["Browse materials", "Bulk order", "OTP approval", "Order confirmed", "Live tracking"],
    decisions: [
      {
        title: "OTP approval for large orders",
        why: "It verifies the approver without adding a full login step on site.",
        tradeoff: "One extra step per large order, accepted because it prevents unauthorised purchases.",
      },
      {
        title: "Categories mirror how managers already think",
        why: "Cement, steel, bricks, and sand are the mental model on site, so the home screen uses them directly.",
        tradeoff: "Long-tail materials sit one level deeper.",
      },
      {
        title: "Status-first tracking screen",
        why: "Large status states and high contrast keep it usable outdoors.",
        tradeoff: "Less room for secondary order detail on the same screen.",
      },
    ],
    outcome: "A 13-screen flow covering browse, bulk order, OTP approval, and live tracking, designed for one-handed use.",
    learnings: [
      "Designing for context (sunlight, gloves, one hand) changed type size and tap-target decisions more than any visual preference.",
    ],
    screens: [],
  },

  thespot: {
    category: "client",
    type: "Client work · Freelance",
    tools: ["Figma"],
    goals: [
      "Surface bestsellers instead of burying them.",
      "Ship one design system that works on kiosk screens and in print.",
    ],
    insights: [
      "The printed board had dozens of categories with no hierarchy.",
      "Only some categories drove most orders, so the layout should favour those.",
    ],
    flow: ["Audit printed menu", "Regroup categories", "Set hierarchy rules", "Kiosk layout", "Print layout"],
    decisions: [
      {
        title: "Fewer, clearer categories",
        why: "Regrouping every item cut the scanning time a customer needs at the counter.",
        tradeoff: "Some items moved away from where regulars expected them.",
      },
      {
        title: "One layout, two outputs",
        why: "Shared rules for pricing, imagery, and spacing keep screen and print consistent and cheaper to maintain.",
        tradeoff: "Print had to respect the screen's grid, limiting some print-only flourishes.",
      },
    ],
    outcome: "A reusable menu system covering 100% of items, delivered for both screen and print.",
    learnings: ["Content audit before visuals: the hierarchy problem was in the data, not the styling."],
    screens: [],
  },

  "marketing-boutique": {
    category: "client",
    type: "Client work · Website",
    tools: ["Framer"],
    goals: [
      "Position a technical GTM offer clearly to technical founders.",
      "Drive visitors to one action: Get Your Growth Audit.",
    ],
    insights: [
      "The audience is technical, so claims need proof (results and case studies) near the top.",
      "A single repeated call to action beats a menu of options.",
    ],
    flow: ["Home", "Results", "About", "Pricing & packages", "FAQ", "Book growth audit"],
    decisions: [
      {
        title: "Results page as proof",
        why: "Founders evaluate agencies on outcomes, so case studies get their own page and are linked from Home.",
        tradeoff: "More content to maintain as new clients come in.",
      },
      {
        title: "One primary call to action",
        why: "Every section ends on the same audit CTA to keep the path to a booked call short.",
        tradeoff: "Secondary actions are intentionally quiet.",
      },
    ],
    outcome: "A live, responsive Framer site designed and built end to end with a lead-capture flow.",
    learnings: ["Designing and building in Framer shortened the design-to-live loop and removed handoff gaps."],
    screens: [],
  },

  deenconnect: {
    category: "passion",
    type: "Passion project · Solo",
    tools: ["Figma"],
    goals: [
      "Bring four daily habits into one calm home screen.",
      "Carry a warm, mosque-inspired visual identity through every screen.",
    ],
    insights: [
      "Prayer times, Quran tracking, mosque finding, and events usually live in separate apps.",
      "A daily-routine app should feel calm, not gamified.",
    ],
    flow: ["Onboarding", "Home", "Prayer times", "Quran tracker", "Mosque locator", "Community events"],
    decisions: [
      {
        title: "Wireframe before visual style",
        why: "A low-fidelity onboarding locked the structure first so style choices did not hide structural problems.",
        tradeoff: "Slower start, fewer rework cycles later.",
      },
      {
        title: "Four features as one-tap entry points",
        why: "Putting all four on onboarding shows the whole product value immediately.",
        tradeoff: "Less space for onboarding copy.",
      },
      {
        title: "Green and gold palette with illustration",
        why: "It keeps the tone warm and respectful and gives the app a recognisable identity.",
        tradeoff: "A restrained palette limits status colours, so state relies on icon and label too.",
      },
    ],
    outcome: "Six fully designed screens sharing one visual system, published in Figma.",
    learnings: ["Next: usability-test the home screen with daily-prayer app users and iterate on information density."],
    screens: [],
  },
};
