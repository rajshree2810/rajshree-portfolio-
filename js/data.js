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
    "I am a Master's student at the Indian Institute of Science (IISc), Bengaluru, studying Smart Manufacturing and learning to apply data and AI to engineering and manufacturing problems.",
    "Before this, I spent three years as a software and data engineer at CGI, building machine learning models, data pipelines and LLM-powered tools.",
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
      title: "CareGuard: Hospital Equipment Reliability Agent",
      summary: "An agent that predicts which hospital machine fails next, finds similar real FDA failure reports, and drafts a work order for a human to approve.",
      metrics: [{ v: "4", l: "RUL models" }, { v: "6/10", l: "top-risk caught" }, { v: "244", l: "tool calls, all ok" }, { v: "50", l: "assets in demo" }],
      org: "Python, PyTorch, XGBoost, scikit-learn, openFDA, JavaScript",
      points: [
        "Remaining-life models (Ridge, XGBoost, 1D-CNN, LSTM) on NASA C-MAPSS. The LSTM scored best on the harder FD003 and FD004 sets, XGBoost on FD001 and FD002.",
        "Tool-calling agent: forecasts life left, finds the drifting sensor, retrieves similar real FDA MAUDE malfunction reports, and drafts a work order with cited evidence. An engineer approves or rejects it.",
        "Ranks assets better than an age-based schedule (6 of the 10 truly most-at-risk in its top 10, against 4). Hospital-style live dashboard on Vercel. C-MAPSS is an aircraft-engine stand-in for device data."
      ],
      tags: ["Agentic AI", "PyTorch", "Time series", "RAG", "Human-in-the-loop"],
      links: [{ t: "Live demo", url: "https://careguard-tau.vercel.app" }, { t: "GitHub", url: "https://github.com/rajshree2810/careguard" }]
    },
    {
      type: "project",
      period: "December 2026",
      title: "Complaint Triage (NLP)",
      summary: "Classifies 65K consumer complaints at 85.3% accuracy, with a live in-browser demo.",
      metrics: [{ v: "65K", l: "complaints" }, { v: "85.3%", l: "accuracy" }, { v: "4x", l: "faster than CNN" }, { v: "11", l: "tests" }],
      org: "Python, scikit-learn, PyTorch, JavaScript",
      points: [
        "NLP classifier on 65K public CFPB complaints (time-based split). TF-IDF + logistic regression (85.3% accuracy) beat a PyTorch text CNN and ran 4x faster.",
        "Live in-browser demo on GitHub Pages, with a PSI drift check, 11 tests and GitHub Actions CI."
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
      points: [],
      tags: []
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
      summary: "Tool and equipment rental platform with Razorpay payments.",
      org: "Java, Spring Boot, MongoDB, Angular",
      points: [
        "Rental platform for purchasing tools and equipment, integrated with Razorpay for payments.",
        "Spring Boot backend for user operations and MongoDB for data storage.",
        "Angular front end, with a live demo on Vercel that runs on sample data."
      ],
      tags: ["Java", "Spring Boot", "MongoDB", "Angular", "Razorpay"],
      links: [{ t: "Live demo", url: "https://rent-hub-ten-lemon.vercel.app" }, { t: "GitHub", url: "https://github.com/rajshree2810/Rent_Hub" }]
    },
    {
      type: "work",
      period: "July 2023 - July 2026",
      title: "Software Engineer",
      org: "CGI - Consultant to Government and Industries",
      place: "Bengaluru, Karnataka",
      points: [
        "Trained in Java full-stack development during the company's initial training program.",
        "Applied LLMs and prompt engineering to clean up and expand abbreviations in free-text records.",
        "Built a predictive ML model with H2O Driverless AI (AutoML) for a time-estimation use case.",
        "Built data pipelines with Databricks, Azure and Spark DataFrames.",
        "Built a PySpark data-quality workflow on Databricks, delivered through a PowerApps app built from scratch.",
        "Designed a SharePoint List validation process so business users can update and verify data.",
        "Served as offshore Lead and received the Bronze Award for outstanding performance."
      ],
      highlights: ["Bronze Award", "Offshore Lead"],
      tags: ["Java Full Stack", "LLMs", "H2O Driverless AI", "Databricks", "Azure", "PySpark", "PowerApps", "SharePoint"]
    },
    {
      type: "project",
      period: "September 2021",
      title: "Home Automation Using Google Assistant",
      summary: "ESP32 home automation controlled by Google Assistant.",
      org: "Arduino, ESP32",
      points: [
        "ESP32 home automation system with Google Assistant control.",
        "Built using Sinric Pro."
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

  extraProjects: [],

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
    
    { icon: "🤖", title: "AI & Machine Learning", text: "Exploring GenAI, deep learning and how they can solve real problems." },
    { icon: "🏭", title: "Smart Manufacturing", text: "Interested in factories that sense, decide and adapt using data." },
    { icon: "🎨", title: "Painting", text: "I paint on canvas in my free time. It is how I switch off and play with colour. Tap a painting to view it full size.",
      gallery: [
        { src: "assets/art-floral.jpg", thumb: "assets/art-floral-t.jpg", title: "Floral crown" },
        { src: "assets/art-rama.jpg", thumb: "assets/art-rama-t.jpg", title: "Rama and the squirrel" }
      ] }
  ]
};
