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
    "I am a software and data engineer with three years of experience at CGI, where I built machine learning models, data pipelines and LLM-powered tools for a client-facing dispatch optimization project.",
    "I am now pursuing my M.Tech in Smart Manufacturing at the Indian Institute of Science, Bengaluru, where I am learning to apply data and AI to engineering and manufacturing problems.",
    "My work spans Databricks and Azure pipelines, AutoML and vision transformers, and in 2023 I co-authored a paper on hierarchical food classification at IEEE TENCON. I enjoy taking an idea all the way from a model to something people can use, like my Complaint Triage project, which runs live in the browser.",
    "I am looking for opportunities in GenAI, deep learning, machine learning and data engineering. Outside work, I paint."
  ],

  location: "Bengaluru, Karnataka",

  links: {
    email: "rajshreekhandare2810@gmail.com",
    github: "https://github.com/rajshree2810",
    linkedin: "https://www.linkedin.com/in/rajshree-khandare-428b7b1b3",
    resume: ""                                  // TODO: e.g. "assets/resume.pdf" (put the PDF in /assets)
  },

  /* Sorted by start date, newest first.
     type: education | work | project | publication            */
  timeline: [
    {
      type: "project",
      period: "December 2026",
      title: "Complaint Triage (NLP)",
      summary: "NLP classifier on 65K CFPB consumer complaints (85.3% accuracy) with a live in-browser demo.",
      metrics: [{ v: "65K", l: "complaints" }, { v: "85.3%", l: "accuracy" }, { v: "4x", l: "faster than CNN" }, { v: "11", l: "tests" }],
      org: "Python, scikit-learn, PyTorch, JavaScript",
      points: [
        "Built an end-to-end NLP classifier on 65K public CFPB consumer complaints with a time-based split; compared TF-IDF + logistic regression (85.3% accuracy) against a PyTorch text CNN, and the simpler model won and ran 4x faster.",
        "Deployed a live in-browser demo on GitHub Pages by porting the model to JavaScript and checking it matches the Python model; added a PSI drift-check module, 11 tests and GitHub Actions CI."
      ],
      tags: ["NLP", "PyTorch", "scikit-learn", "GitHub Actions"],
      links: [{ t: "Live demo", url: "https://rajshree2810.github.io/complaint-triage/" }, { t: "GitHub", url: "https://github.com/rajshree2810/complaint-triage" }]
    },
    {
      type: "education",
      period: "July 2026 - Present",
      title: "Master of Technology in Smart Manufacturing",
      org: "Indian Institute of Science (IISc)",
      place: "Bengaluru, Karnataka",
      points: [
        "Coursework across Creative Engineering Design, Digital Manufacturing and Operations Management.",
        "Design projects include a robotic-arm water dispenser and a team chair model."
      ],
      tags: ["Smart Manufacturing", "Digital Manufacturing", "Design"]
    },
    {
      type: "publication",
      period: "November 2023",
      title: "Vision Outlooker-Based Hierarchical Food Classification",
      org: "2023 IEEE Region 10 Conference (TENCON 2023)",
      points: [
        "Co-authored a paper published in the 2023 IEEE Region 10 Conference (TENCON 2023). DOI: 10.1109/TENCON58879.2023.10322530.",
        "Applied VOLO (Vision Outlooker), a modern vision transformer, to perform hierarchical food classification on the MAfood121 dataset, addressing the limits of flat classifiers across many cuisines and food items.",
        "Explored Vision Transformers (ViTs) to overcome CNN limitations such as varied image appearance, overfitting and long-distance dependencies, with VOLO encoding fine-level information into token representations."
      ],
      tags: ["VOLO", "Vision Transformers", "MAfood121", "Hierarchical Classification"],
      links: [{ t: "Read paper (DOI)", url: "https://doi.org/10.1109/TENCON58879.2023.10322530" }]
    },
    {
      type: "project",
      period: "September 2023",
      title: "Rental Platform for Tools and Equipment",
      summary: "Tool and equipment rental platform with Razorpay payments, built on Spring Boot and MongoDB.",
      org: "Java, Spring Boot, MongoDB",
      points: [
        "Developed a rental platform for purchasing tools and equipment, integrated with Razorpay for payments. Built the backend with Spring Boot for user operations and MongoDB for data storage."
      ],
      tags: ["Java", "Spring Boot", "MongoDB", "Razorpay"]
    },
    {
      type: "work",
      period: "July 2023 - July 2026",
      title: "Software Engineer",
      org: "CGI - Consultant to Government and Industries",
      place: "Bengaluru, Karnataka",
      points: [
        "Used Java Full Stack development during CGI's initial training program.",
        "Used LLMs and prompt engineering to expand acronyms in job notes for a dispatch optimization project.",
        "Built a machine learning model with H2O Driverless AI (AutoML) to predict job completion time.",
        "Built data pipelines with Databricks, Azure and Spark DataFrames for a client-facing data engineering project.",
        "Resolved incomplete jeopardy jobs using Databricks PySpark in a PowerApps solution built from scratch.",
        "Designed a SharePoint List validation process so business users can update and verify job information.",
        "Served as offshore Lead; received the Bronze Award for outstanding performance and client satisfaction."
      ],
      highlights: ["Bronze Award", "Offshore Lead", "3 years"],
      tags: ["Java Full Stack", "LLMs", "H2O Driverless AI", "Databricks", "Azure", "PySpark", "PowerApps", "SharePoint"]
    },
    {
      type: "project",
      period: "September 2021",
      title: "Home Automation Using Google Assistant",
      summary: "ESP32 home automation controlled by Google Assistant through Sinric Pro.",
      org: "Arduino, ESP32",
      points: [
        "Built an ESP32 home automation system with Google Assistant control, using Sinric Pro."
      ],
      tags: ["ESP32", "Arduino", "Sinric Pro", "IoT"],
      links: [{ t: "Demo video", url: "https://youtu.be/uH_uPQNYnF0" }]
    },
    {
      type: "education",
      period: "July 2019 - May 2023",
      title: "Bachelor of Technology in Electronics and Communication Engineering",
      org: "Visvesvaraya National Institute of Technology (VNIT)",
      place: "Nagpur, Maharashtra",
      points: [],
      tags: []
    }
  ],

  /* Extra projects not on the resume timeline (shown in Projects section only) */
  extraProjects: [
    { title: "Robotic Arm Water Dispenser", period: "2026", summary: "Robotic-arm water dispenser design with an analytical simulation and a bill of materials.", category: "design", status: "IISc project",
      points: ["Designed a robotic-arm water dispenser (Ward ID 03) with an analytical simulation and a bill of materials."], tags: ["Robotics", "Simulation", "BOM"] },
    { title: "Chair Design Model", period: "2026", summary: "Team-built physical chair model for Creative Engineering Design.", category: "design", status: "IISc team project",
      points: ["A team-built physical chair model for Creative Engineering Design, taken from concept to presentation."], tags: ["Product Design", "Prototyping", "Teamwork"] }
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
      year: "Nov 2023",
      title: "Vision Outlooker-Based Hierarchical Food Classification",
      venue: "2023 IEEE Region 10 Conference (TENCON 2023) | DOI: 10.1109/TENCON58879.2023.10322530",
      points: [
        "Applied VOLO (Vision Outlooker), a modern vision transformer, to perform hierarchical food classification on the MAfood121 dataset.",
        "Explored ViTs to overcome CNN limitations such as varied image appearance, overfitting and long-distance dependencies."
      ],
      link: "https://doi.org/10.1109/TENCON58879.2023.10322530"
    }
  ],

  interests: [
    { icon: "🎨", title: "Painting", text: "I paint small themed tiles, from cartoons to coffee quotes, and have sold them at a campus art stall." },
    { icon: "🤖", title: "AI & Machine Learning", text: "Exploring GenAI, deep learning and how they can solve real problems." },
    { icon: "🏭", title: "Smart Manufacturing", text: "Interested in factories that sense, decide and adapt using data." }
  ]
};
