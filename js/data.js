/* ============================================================
   EDIT THIS FILE to update your whole website.
   Everything on the page is generated from the data below.
   Items marked  TODO  are placeholders - replace with your resume details.
   ============================================================ */

window.SITE = {
  name: "Rajshree Khandare",
  roles: [
    "Software & Data Engineer",
    "ML & GenAI Builder",
    "M.Tech @ IISc Bangalore",
    "Smart Manufacturing Learner"
  ],
  tagline:
    "I build data pipelines, ML models and LLM-powered tools, and I'm now exploring how AI meets smart manufacturing at IISc.",

  about: [
    "I'm a software engineer turned M.Tech student, with three years at CGI building data pipelines, ML models and LLM-powered tools for a client-facing dispatch optimization project.",
    "I'm now pursuing my M.Tech in Smart Manufacturing at the Indian Institute of Science, Bangalore, combining data, AI and engineering design.",
    "I've co-authored a paper at IEEE TENCON 2023 on vision transformers, and I enjoy shipping end-to-end projects, from a model to a live demo. Outside work, I paint."
  ],

  stats: [
    { value: 3, suffix: "", label: "Years at CGI" },
    { value: 1, suffix: "", label: "IEEE publication" },
    { value: 8, suffix: "", label: "Projects" },
    { value: 1, suffix: "", label: "Bronze Award" }
  ],

  links: {
    email: "rajshreekhandare2810@gmail.com",
    github: "https://github.com/rajshree2810",
    linkedin: "https://www.linkedin.com/in/rajshree-khandare-428b7b1b3",
    resume: ""                                  // TODO: e.g. "assets/resume.pdf" (put the PDF in /assets)
  },

  /* type: work | education | research */
  timeline: [
    {
      type: "education",
      period: "Jul 2026 - Present",
      title: "M.Tech, Smart Manufacturing",
      org: "Indian Institute of Science (IISc), Bengaluru",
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
      title: "Software Engineer",
      org: "CGI - Consultant to Government and Industries, Bengaluru",
      points: [
        "Used LLMs and prompt engineering to expand acronyms in job notes for a dispatch optimization project.",
        "Built a machine learning model with H2O Driverless AI (AutoML) to predict job completion time.",
        "Built data pipelines with Databricks, Azure and Spark DataFrames for a client-facing data engineering project.",
        "Resolved incomplete jeopardy jobs using Databricks PySpark in a PowerApps solution built from scratch.",
        "Designed a SharePoint List validation process so business users can update and verify job information.",
        "Served as offshore Lead and received the Bronze Award for outstanding performance and client satisfaction."
      ],
      tags: ["LLMs", "H2O Driverless AI", "Databricks", "Azure", "PySpark", "PowerApps"]
    },
    {
      type: "research",
      period: "Nov 2023",
      title: "Published at IEEE TENCON 2023",
      org: "Vision Outlooker-Based Hierarchical Food Classification",
      points: [
        "Co-authored a paper at the 2023 IEEE Region 10 Conference (TENCON 2023).",
        "Applied VOLO (Vision Outlooker), a vision transformer, to hierarchical food classification on the MAfood121 dataset."
      ],
      tags: ["Vision Transformers", "Deep Learning", "Computer Vision"]
    },
    {
      type: "education",
      period: "Jul 2019 - May 2023",
      title: "B.Tech, Electronics and Communication Engineering",
      org: "Visvesvaraya National Institute of Technology (VNIT), Nagpur",
      points: [
        "Undergraduate degree in Electronics and Communication Engineering.",
        "Built early projects in IoT and deep learning, including a home automation system and a food image classifier."
      ],
      tags: ["Electronics", "IoT", "Deep Learning"]
    }
  ],

  /* category: ml | data | design | software */
  projects: [
    {
      title: "Complaint Triage (NLP)",
      category: "ml",
      status: "Live demo",
      desc: "End-to-end NLP classifier on 65K public CFPB consumer complaints with a time-based split. TF-IDF + logistic regression (85.3% accuracy) beat a PyTorch text CNN and ran 4x faster. Runs live in the browser, with a PSI drift check, 11 tests and GitHub Actions CI.",
      tags: ["Python", "scikit-learn", "PyTorch", "JavaScript"],
      link: "https://rajshree2810.github.io/complaint-triage/"
    },
    {
      title: "Vision Transformer Food Classification",
      category: "ml",
      status: "IEEE TENCON 2023",
      desc: "Hierarchical food classification using VOLO (Vision Outlooker) on the MAfood121 dataset, addressing the limits of flat classifiers across many cuisines.",
      tags: ["Vision Transformers", "Deep Learning", "Python"],
      link: "https://doi.org/10.1109/TENCON58879.2023.10322530"
    },
    {
      title: "Job Completion Time Prediction",
      category: "ml",
      status: "CGI project",
      desc: "Machine learning model built with H2O Driverless AI (AutoML) to predict job completion time, plus LLM-based acronym expansion for job notes in a dispatch optimization project.",
      tags: ["H2O Driverless AI", "LLMs", "Prompt Engineering"],
      link: ""
    },
    {
      title: "Data Pipelines on Databricks",
      category: "data",
      status: "CGI project",
      desc: "Data pipelines with Databricks, Azure and Spark DataFrames for a client-facing project, and a PySpark fix for incomplete jeopardy jobs inside a PowerApps solution built from scratch.",
      tags: ["Databricks", "Azure", "PySpark", "PowerApps"],
      link: ""
    },
    {
      title: "Robotic Arm Water Dispenser",
      category: "design",
      status: "IISc project",
      desc: "Designed a robotic-arm water dispenser (Ward ID 03) with an analytical simulation and a bill of materials.",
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
    },
    {
      title: "Rental Platform for Tools and Equipment",
      category: "software",
      status: "Sep 2023",
      desc: "A rental platform for tools and equipment with Razorpay payments, using a Spring Boot backend for user operations and MongoDB for storage.",
      tags: ["Java", "Spring Boot", "MongoDB", "Razorpay"],
      link: ""
    },
    {
      title: "Home Automation with Google Assistant",
      category: "software",
      status: "Sep 2021",
      desc: "ESP32-based home automation controlled by Google Assistant, using Sinric Pro.",
      tags: ["Arduino", "ESP32", "IoT"],
      link: "https://youtu.be/uH_uPQNYnF0"
    }
  ],

  skills: [
    { group: "Languages", items: ["Python", "Java", "SQL", "PySpark"] },
    { group: "Generative AI", items: ["Large Language Models (LLMs)", "Prompt Engineering"] },
    { group: "Machine & Deep Learning", items: ["Predictive Modeling", "AutoML (H2O Driverless AI)", "CNNs", "Vision Transformers (ViT)"] },
    { group: "Data Engineering", items: ["Databricks", "Azure", "Apache Spark", "Hive Metastore", "Palantir Foundry", "Data Pipelines"] },
    { group: "Databases", items: ["MySQL", "MongoDB"] },
    { group: "Tools", items: ["GitHub", "Google Colab", "PowerApps", "SharePoint"] },
    { group: "Certifications", items: [
      { t: "Neural Networks and Deep Learning (Coursera)", url: "https://coursera.org/share/d4edf4e53cae8a74d67b2a339cacb9f1" },
      { t: "Structuring Machine Learning Projects (Coursera)", url: "https://coursera.org/share/d399f18ccd745c09c0ff5ba696fe5d36" }
    ] }
  ],

  /* Leave empty [] to hide the section */
  publications: [
    {
      year: "2023",
      title: "Vision Outlooker-Based Hierarchical Food Classification",
      venue: "2023 IEEE Region 10 Conference (TENCON 2023) - DOI: 10.1109/TENCON58879.2023.10322530",
      link: "https://doi.org/10.1109/TENCON58879.2023.10322530"
    }
  ],

  interests: [
    { icon: "🎨", title: "Painting", text: "I paint small themed tiles, from cartoons to coffee quotes, and have sold them at a campus art stall.", image: "assets/art-stall.jpg" },
    { icon: "🤖", title: "AI & Machine Learning", text: "Exploring GenAI, deep learning and how they can solve real problems." },
    { icon: "🏭", title: "Smart Manufacturing", text: "Interested in factories that sense, decide and adapt using data." },
    { icon: "✈️", title: "Travel & Nature", text: "Forts, hills and flame-of-the-forest trees: I love a good view." }
  ],

  gallery: [
    { src: "assets/iisc.jpg", cap: "At IISc, Bangalore" },
    { src: "assets/art-stall.jpg", cap: "My painted tile stall" },
    { src: "assets/cgi.jpg", cap: "My CGI days" },
    { src: "assets/garden.jpg", cap: "Bangalore bloom season" },
    { src: "assets/fort.jpg", cap: "Fort views" }
  ]
};
