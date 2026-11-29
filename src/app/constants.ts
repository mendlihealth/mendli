export const CONTACT_EMAIL = "jenna@mendlihealth.com";
export const MAILTO =
  `mailto:${CONTACT_EMAIL}?subject=New%20Appointment&body=Hi%20Jenna%2C%0A%0AI%E2%80%99d%20love%20to%20book%20an%20appointment%20with%20you.%20Looking%20forward%20to%20getting%20started%20on%20my%20health%20journey.%0A%0AThank%20you!`;

export const SITE_URL = "https://mendlihealth.com";
export const PROVIDER_PORTRAIT = "/jenna-toupin-portrait-white.jpg";
export const SERVICE_AREA = "Indiana";
export const VIRTUAL_CARE_DESCRIPTION = `Virtual functional medicine in ${SERVICE_AREA}`;

export const FAQS = [
  {
    q: "Do you take insurance?",
    a:
      "Mendli is currently out of network with all insurance plans. This model allows Jenna to spend 60 to 90 minutes with you instead of 12, without the limits that insurance-based practices face. You receive a superbill after each visit that you can submit to your insurer for possible reimbursement, and HSA and FSA cards are accepted.",
  },
  {
    q: "Do you have a physical location?",
    a:
      `All Mendli visits take place over secure video. You’ll need to be physically in ${SERVICE_AREA} at the time of your appointment. Lab orders are sent to your nearest lab draw center, and Jenna reviews the results with you in detail at your follow-up visit.`,
  },
  {
    q: "Do you offer primary care?",
    a:
      "Yes. Jenna is a Board-Certified Family Nurse Practitioner and primary care is what she trained in. She plans to offer a dedicated primary care package alongside functional health services in the future.",
  },
  {
    q: "What is included with the concierge membership?",
    a:
      "The membership costs $50 per month and includes secure messaging between visits, priority scheduling and direct access to Jenna. It is required because continuity is how functional health works, and your care does not stop between appointments.",
  },
  {
    q: "What is functional medicine?",
    a:
      "Functional medicine is a patient-centered approach that identifies and addresses the root causes of disease instead of treating symptoms in isolation. At Mendli this means 60 to 90 minute consultations, advanced diagnostic labs and a care plan built around your biology, lifestyle and health history. Conventional visits typically last 12 to 15 minutes and treat symptoms with medication.",
  },
  {
    q: "Which lab tests might be ordered?",
    a:
      "Depending on your symptoms, Jenna may order comprehensive thyroid panels, advanced hormone testing, organic acids tests, gut microbiome analysis, food sensitivity panels, adrenal stress profiles, nutrient deficiency panels, inflammatory markers like hs-CRP and metabolic assessments that include insulin resistance markers. Every panel is chosen for your symptoms and history.",
  },
  {
    q: "How long does it take to see results?",
    a:
      "Most patients begin noticing meaningful shifts within 4 to 8 weeks of starting their protocol. Deeper issues like hormonal rebalancing, gut healing or autoimmune management typically show significant progress within 3 to 6 months. Progress is tracked with follow-up labs and regular check-ins.",
  },
  {
    q: "Is functional medicine evidence-based?",
    a:
      "Yes. The labs Jenna orders, the supplements she recommends and the protocols she builds are grounded in published research. Functional medicine reads the same labs against optimal ranges, where conventional care compares them only with population averages.",
  },
];

export const CONDITIONS = [
  {
    label: "Thyroid",
    name: "Thyroid and Hashimoto's",
    description:
      "Thyroid problems are often missed by standard panels. Jenna orders comprehensive thyroid panels that include antibodies and reverse T3.",
    signs: [
      "Persistent fatigue despite sleeping enough",
      "Unexplained weight gain or difficulty losing weight",
      "Hair thinning, dry skin or brittle nails",
      "Feeling cold when others are comfortable",
      "Brain fog and poor concentration",
    ],
  },
  {
    label: "Gut health",
    name: "Gut health and digestion",
    description:
      "Your gut is connected to immunity, mood, hormones and energy. Testing shows what is really going on there.",
    signs: [
      "Bloating, gas or abdominal discomfort after meals",
      "Irregular bowel movements with IBS-like symptoms",
      "Food sensitivities that seem to multiply",
      "Skin issues like acne, eczema or rosacea",
      "Frequent infections or weakened immunity",
    ],
  },
  {
    label: "Hormones",
    name: "Hormonal imbalance",
    description:
      "Hormones affect every system in the body. This covers PCOS, perimenopause and estrogen dominance, with testing that other practices skip.",
    signs: [
      "Irregular or painful menstrual cycles",
      "Mood swings, anxiety or depression",
      "Low libido or sexual dysfunction",
      "Perimenopause or early menopause symptoms",
      "Acne, facial hair or PCOS-related symptoms",
    ],
  },
  {
    label: "Fatigue",
    name: "Chronic fatigue and low energy",
    description:
      "If you have been told that your labs are normal and you are still exhausted, there is a reason, and it can be found.",
    signs: [
      "Exhaustion that does not improve with rest",
      "Needing caffeine to function through the day",
      "Crashing in the afternoon despite eating well",
      "Feeling wired but tired at night",
      "Post-exertional malaise or exercise intolerance",
    ],
  },
  {
    label: "Brain fog",
    name: "Brain fog and cognitive issues",
    description:
      "Poor focus, memory lapses and mental sluggishness are symptoms with identifiable causes. They are more than stress.",
    signs: [
      "Difficulty concentrating or completing tasks",
      "Forgetting words mid-sentence",
      "Feeling mentally cloudy or slow",
      "Poor short-term memory",
      "Difficulty making decisions",
    ],
  },
  {
    label: "Autoimmune",
    name: "Autoimmune conditions",
    description:
      "When your immune system attacks your own tissue, Jenna looks for the environmental and biological triggers that are driving it.",
    signs: [
      "Joint pain, swelling or stiffness",
      "Skin rashes or unexplained inflammation",
      "Multiple food or chemical sensitivities",
      "Fatigue alongside elevated inflammatory markers",
      "Family history of autoimmune disease",
    ],
  },
];

export const REVIEWS = [
  {
    quote:
      "For three years, every doctor told me my labs were fine. Jenna asked questions no one had ever thought to ask. Three months later, real answers, and my energy back.",
    name: "Sarah M.",
    topic: "Chronic fatigue",
    since: "Patient since 2023",
  },
  {
    quote:
      "I'd given up on finding someone who'd actually listen. Jenna spent 90 minutes with me on the first call. Nobody does that.",
    name: "Rachel T.",
    topic: "Hormonal imbalance",
    since: "Patient since 2024",
  },
  {
    quote:
      "The level of detail in the lab work alone was worth it. She found things three other doctors missed.",
    name: "Mark D.",
    topic: "Gut health",
    since: "Patient since 2023",
  },
];

export const VISIT_STEPS = [
  {
    title: "You book your visit",
    description:
      "You schedule your 90-minute initial assessment. Before you meet, you receive intake forms and a detailed health timeline questionnaire.",
  },
  {
    title: "Jenna assesses the whole picture",
    description:
      "You meet by secure video to review your history, symptoms and goals. Jenna then orders the functional labs that matter for your case, sent to the lab draw center nearest you.",
  },
  {
    title: "You get your roadmap",
    description:
      "Your lab results become a personalized protocol that covers nutrition, supplements and lifestyle changes, with regular follow-ups to track real progress.",
  },
];

export const SERVICES = [
  {
    title: "Advanced lab orders",
    description:
      "Functional panels for thyroid, hormones, gut markers, metabolic health and inflammatory markers.",
  },
  {
    title: "Supplement protocols",
    description:
      "Evidence-based recommendations matched to your labs and symptoms, limited to what your body needs.",
  },
  {
    title: "Personalized care plans",
    description:
      "Nutrition, lifestyle, supplements and follow-up in one roadmap built around your data and your life.",
  },
  {
    title: "Concierge access",
    description:
      "Secure messaging between visits for questions about supplements, labs or how you are feeling.",
  },
  {
    title: "Root-cause investigation",
    description:
      "Gut health, hormones, thyroid, adrenals, autoimmunity and chronic fatigue, traced back to where they start.",
  },
  {
    title: "Collaborative care",
    description:
      "Jenna coordinates with your existing providers when it is needed, so your health team works as a team.",
  },
];
