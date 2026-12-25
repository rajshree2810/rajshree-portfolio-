/* ============================================================
   EDIT THIS FILE to update your whole website.
   Everything on the page is generated from the data below.
   Items marked  TODO  are placeholders - replace with your resume details.
   ============================================================ */

window.SITE = {
  name: "Rajshree Khandare",
  roles: [
    "Data Engineer",
    "ML & GenAI Enthusiast",
    "M.Tech @ IISc Bangalore",
    "Smart Manufacturing Learner"
  ],
  tagline:
    "I build data pipelines and machine learning systems, and I'm now exploring how AI meets smart manufacturing at IISc.",

  about: [
    "I'm a data engineering and ML professional with three years of industry experience at CGI, where I worked on Databricks-based pipelines and predictive models.",
    "I'm currently pursuing my M.Tech in Smart Manufacturing at the Indian Institute of Science, Bangalore, bringing together data, AI and engineering design.",
    "Outside of work, I paint, and I like turning small ideas into things people can actually use."
  ],

  stats: [
    { value: 3, suffix: "+", label: "Years in industry" },
    { value: 2, suffix: "", label: "Degrees (B.Tech, M.Tech)" },
    { value: 4, suffix: "+", label: "Projects built" },
    { value: 1, suffix: "", label: "Painting stall run" }
  ],

  links: {
    email: "",                                  // TODO: your email
    github: "",                                 // TODO: https://github.com/<username>
    linkedin: "",                               // TODO: https://linkedin.com/in/<you>
    resume: ""                                  // TODO: e.g. "assets/resume.pdf" (put the PDF in /assets)
  },

  /* type: work | education  -> shown on the timeline */
  timeline: [
    {
      type: "education",
      period: "2025 - Present",                 // TODO: confirm years
      title: "M.Tech, Smart Manufacturing",
      org: "Indian Institute of Science (IISc), Bangalore",
      points: [
        "Coursework across Creative Engineering Design, Digital Manufacturing and Operations Management.",
        "Design projects including a robotic-arm water dispenser and a team chair model.",
        "Focus on applying data and AI to manufacturing systems."
      ],
      tags: ["Digital Manufacturing", "Design", "Operations"]
    },
    {
      type: "work",
      period: "Jul 2023 - Jul 2026",
      title: "Data Engineer / ML",                // TODO: exact designation
      org: "CGI",
      points: [
        "Built and maintained data pipelines and ML workflows on Databricks.",
        "Developed a job completion time prediction model using H2O Driverless AI.",
        "Worked with Hive Metastore and Palantir Foundry in production data environments."
        // TODO: add your resume's quantified achievements here
      ],
      tags: ["Databricks", "H2O Driverless AI", "Hive Metastore", "Palantir Foundry"]
    },
    {
      type: "education",
      period: "- 2023",                          // TODO: add start year
      title: "B.Tech",                            // TODO: add branch
      org: "Visvesvaraya National Institute of Technology (VNIT), Nagpur",
      points: [
        "Undergraduate degree in engineering.",
        "Foundation for a career in data, machine learning and problem solving."
        // TODO: add CGPA, achievements, clubs
      ],
      tags: ["Engineering"]
    }
  ],

  /* category: ml | design | data */
  projects: [
    {
      title: "Customer Complaint Triage",
      category: "ml",
      status: "In progress",
      desc: "An end-to-end ML app that classifies and routes public CFPB consumer complaints, with an API and a hosted UI.",
      tags: ["NLP", "Classification", "API", "Web UI"],
      link: ""                                  // TODO: GitHub / live demo link
    },
    {
      title: "Job Completion Time Prediction",
      category: "ml",
      status: "Industry project",
      desc: "Predictive model for job completion time built with H2O Driverless AI on a Databricks data platform at CGI.",
      tags: ["H2O Driverless AI", "Databricks", "Regression"],
      link: ""
    },
    {
      title: "Robotic Arm Water Dispenser",
      category: "design",
      status: "IISc project",
      desc: "Designed a robotic-arm dispenser (Ward ID 03) with an analytical simulation and a bill of materials.",
      tags: ["Robotics", "Simulation", "BOM"],
      link: ""
    },
    {
      title: "Chair Design Model",
      category: "design",
      status: "IISc team project",
      desc: "A team-built physical chair model for Creative Engineering Design, taken from concept to presentation.",
      tags: ["Product Design", "Prototyping", "Teamwork"],
      link: ""
    }
    // TODO: add more projects from your resume
  ],

  skills: [
    { group: "Data Engineering", items: ["Databricks", "Hive Metastore", "Palantir Foundry", "SQL", "Python"] },   // TODO: align with resume
    { group: "Machine Learning & GenAI", items: ["H2O Driverless AI", "Deep Learning", "NLP", "GenAI"] },
    { group: "Engineering & Design", items: ["Digital Manufacturing", "Simulation", "Product Design", "Operations Management"] },
    { group: "Tools", items: ["Git & GitHub", "LaTeX / Overleaf", "Jupyter"] }
  ],

  /* Leave empty [] to hide the section */
  publications: [
    {
      year: "20XX",                               // TODO
      title: "Your publication title goes here",  // TODO
      venue: "Journal / Conference name",         // TODO
      link: ""
    }
  ],

  interests: [
    { icon: "🎨", title: "Painting", text: "I paint small themed tiles, from cartoons to coffee quotes, and have sold them at a campus art stall.", image: "assets/art-stall.jpg" },
    { icon: "🤖", title: "AI & Machine Learning", text: "Exploring GenAI, deep learning and how they can solve real problems." },
    { icon: "🏭", title: "Smart Manufacturing", text: "Interested in factories that sense, decide and adapt using data." },
    { icon: "✈️", title: "Travel & Nature", text: "Forts, hills and flame-of-the-forest trees: I love a good view." }
    // TODO: add your own hobbies
  ],

  gallery: [
    { src: "assets/iisc.jpg", cap: "At IISc, Bangalore" },
    { src: "assets/art-stall.jpg", cap: "My painted tile stall" },
    { src: "assets/cgi.jpg", cap: "My CGI days" },
    { src: "assets/garden.jpg", cap: "Bangalore bloom season" },
    { src: "assets/fort.jpg", cap: "Fort views" }
  ]
};
