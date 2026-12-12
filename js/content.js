/* =====================================================================
   ✏️  EDIT THIS FILE — it holds ALL the text on the website.
   ---------------------------------------------------------------------
   • Keep the quotes "..." and commas , exactly as they are.
   • To remove a link, set it to ""  (it will disappear automatically).
   • To add an item to a list, copy one { ... }, block and edit it.
   • A list left empty  [ ]  hides that whole section from the website.
   • Text in "about" and "news" can contain simple HTML like <strong>, but use bold rarely.
   • Writing style: plain facts, sentence case, British spelling, no hype words
     (see research/avoid-ai-look-guide.md, section 5.8).
   ===================================================================== */

const SITE = {
  /* ---------- 1. PROFILE (top of the page) ---------- */
  profile: {
    name: "Laiba Yaqoob",
    shortName: "L. Yaqoob",               // how her name appears in author lists (gets bolded)
    title: "PhD Student · Transportation Systems",
    affiliation: "Instituto Superior Técnico, University of Lisbon",
    lab: "",                               // e.g. "CERIS" or the research group name
    advisor: "",                           // e.g. "Prof. Name Surname"
    location: "Lisbon, Portugal",
    tagline: "I work on road safety and traffic engineering, and on using data to plan safer roads.",
    photo: "",                             // "" shows a placeholder circle. Her photo: "assets/photo-round.jpg"
    cv: "assets/cv.pdf",                   // put her CV in /assets with this name
    email: "laibayaqoob@tecnico.ulisboa.pt",
    openTo: "",                            // e.g. "Open to research collaborations"

    /* Optional: a line of degrees under her name. Left empty to keep the top of the page clean
       (the same information is in "Education" further down). To use it, fill it like this:
       route: [ { degree: "BS Civil Engineering", where: "COMSATS", year: "2019 – 2023" }, ... ] */
    route: [],
    links: {
      scholar: "",
      orcid: "",
      researchgate: "",
      linkedin: "https://www.linkedin.com/in/laiba-yaqoob-48440828b/",
      github: "",
      x: ""
    }
  },

  /* ---------- 2. ABOUT ---------- */
  about: [
    "I am a PhD student in the Transportation Systems doctoral programme at Instituto Superior Técnico, the engineering school of the University of Lisbon. My interests are road safety, traffic systems and sustainable infrastructure, and how machine learning can help plan transport networks that are safer and work better.",
    "I did my MS in Civil Engineering (Transportation) at the National University of Sciences and Technology (NUST) in Pakistan, where I was also a research assistant. Before that I studied civil engineering at COMSATS University, Abbottabad. Outside university I have worked as a design engineer at CIK Telecom Inc. and interned with Pakistan's National Highway Authority (NHA)."
  ],
  interests: [
    "Traffic engineering and road safety",
    "Transportation engineering and planning",
    "Machine learning for transportation",
    "Sustainable mobility",
    "Infrastructure development",
    "Highway design"
  ],

  /* ---------- 3. NEWS (newest first) ---------- */
  /* Empty = section hidden. Use it for real news only, e.g. a paper accepted, a talk, an award:
     { date: "2027-03", text: "Paper <strong>accepted</strong> at the TRB Annual Meeting." }
     (Her degrees and jobs are already shown under Education and experience.) */
  news: [
  ],

  /* ---------- 4. RESEARCH AREAS (3–4 work best) ---------- */
  /* Empty = section hidden. The "Research interests" list in About already covers her topics.
     Fill this in once she has specific projects to describe (her PhD topic, her thesis), like:
     { title: "Project or topic", text: "Two plain sentences in her own words: the question, the method, the data.", tags: ["Tag"] }
     The first one is shown larger, so put her main PhD project first. */
  research: [
  ],

  /* ---------- 5. PUBLICATIONS ----------
     Empty for now, so the section is hidden. To add a paper, copy this example
     between the [ ] brackets below and remove the // at the start of each line:

     // {
     //   type: "journal",          // "journal" | "conference" | "thesis" | "preprint"
     //   featured: true,           // true = shown as a highlighted card
     //   status: "",               // "" (published) | "Under review" | "Accepted"
     //   year: 2026,
     //   title: "Paper title",
     //   authors: "L. Yaqoob, A. Coauthor",
     //   venue: "Journal or conference name",
     //   summary: "One-sentence summary (optional).",
     //   links: { doi: "", pdf: "", code: "" }
     // },
  */
  publications: [
  ],

  /* ---------- 6. EDUCATION (newest first) ---------- */
  education: [
    {
      degree: "PhD, Transportation Systems",
      focus: "",
      school: "Instituto Superior Técnico (IST), University of Lisbon, Portugal",
      years: "2026 – present",
      note: "First year: Advanced Studies Diploma in Transportation Systems (2026/2027)."
    },
    {
      degree: "MS, Civil Engineering",
      focus: "Transportation Engineering",
      school: "National University of Sciences and Technology (NUST), Pakistan",
      years: "2023 – 2025",
      note: ""                              // e.g. "Thesis: ..."
    },
    {
      degree: "BS, Civil Engineering",
      focus: "",
      school: "COMSATS University Islamabad, Abbottabad Campus",
      years: "2019 – 2023",
      note: "Projects: highway design with horizontal and vertical curves; construction planning of a G+2 building in MS Project."
    }
  ],

  /* ---------- 7. EXPERIENCE (newest first) ---------- */
  experience: [
    {
      role: "Design Engineer",
      org: "CIK Telecom Inc.",
      years: "Apr 2026 – present",
      points: [
        "Transportation and traffic engineering for infrastructure projects."
      ]
    },
    {
      role: "Research Assistant",
      org: "National University of Sciences and Technology (NUST)",
      years: "Jun 2024 – Dec 2025",
      points: ["Full-time research in traffic and transportation engineering."]
    },
    {
      role: "Intern",
      org: "National Highway Authority (NHA), Pakistan",
      years: "Sep 2022 – Oct 2022",
      points: ["Internship with the NHA's HRTC Cell."]
    },
    {
      role: "Chairperson (volunteer)",
      org: "IEEE",
      years: "Jul 2022 – Jul 2023",
      points: []
    }
  ],

  /* ---------- 8. SKILLS ---------- */
  skills: [
    { group: "Core areas", items: ["Transportation engineering", "Traffic engineering", "Road safety"] },
    { group: "Methods", items: ["Machine learning", "Data analysis"] },
    { group: "Planning and design", items: ["Highway design", "Infrastructure planning", "Sustainable development", "MS Project"] },
    { group: "Languages", items: ["English (professional)", "Urdu (native)"] }
  ],

  /* ---------- 9. AWARDS (newest first). Empty hides the box ---------- */
  awards: [
    // { year: "2025", title: "Award name", org: "Who gave it" },
  ],

  /* ---------- 10. TEACHING & SERVICE ---------- */
  teaching: [
  ],
  service: [
  ]
};
