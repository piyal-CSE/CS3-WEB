const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// ============================================
// LAB INFORMATION
// ============================================
const labInfo = {
  name: "CE³S Lab",
  fullName: "Circular Economy, Energy & Environmental Sustainability",
  institution: "University of New South Wales (UNSW), Sydney",
  description: "The CE³S Lab focuses on developing innovative solutions for environmental sustainability challenges. Our research spans from discrete element modelling for particle separation processes to comprehensive life cycle analyses of renewable energy systems.",
  mission: "Advancing sustainable solutions through research in solar panel recycling, discrete element modelling, waste-to-energy systems, and life cycle analysis.",
  stats: {
    totalPublications: 48,
    totalCitations: 2100,
    journalArticles: 35,
    conferencesPapers: 10,
    bookChapters: 3
  },
  researchAreas: [
    "Discrete Element Modelling",
    "Solar Panel Recycling",
    "Waste to Energy",
    "Circular Economy",
    "Life Cycle Analysis",
    "Techno-economic Analysis",
    "Exergy Analysis",
    "Renewable Energy Systems"
  ],
  contact: {
    email: "h.chowdhury@unsw.edu.au",
    phone: "+61487952352",
    address: "School of Chemical Engineering, UNSW Sydney, NSW 2052, Australia"
  },
  socialLinks: {
    googleScholar: "https://scholar.google.com/citations?user=YE2pEAIAAAAJ",
    researchGate: "https://www.researchgate.net/profile/Hemal-Chowdhury",
    linkedin: "https://www.linkedin.com/in/hemal-chowdhury86415317a"
  }
};

// ============================================
// TEAM MEMBERS (Lab Leader + Collaborators)
// ============================================
const teamMembers = [
  {
    id: "hemal-chowdhury",
    name: "Hemal Chowdhury",
    role: "Lab Leader & PhD Candidate",
    title: "PhD Candidate, School of Chemical Engineering",
    institution: "University of New South Wales (UNSW), Sydney",
    email: "h.chowdhury@unsw.edu.au",
    altEmail: "hemalunsw13@gmail.com",
    phone: "+61487952352",
    photo: "/images/hemal-chowdhury.jpg",
    photoPlaceholder: "HC",
    bio: "I am a PhD candidate at the University of New South Wales (UNSW), Sydney, specializing in Chemical Engineering. My research focuses on Discrete Element Modelling of End-of-Life Solar Panel Particle Separation Process in a Multi-Deck Banana Screen under the supervision of Professor Yansong Shen.",
    thesis: {
      title: "Discrete Element Modelling of End-of-Life Solar Panel Particle Separation Process in a Multi-Deck Banana Screen",
      supervisor: "Professor Yansong Shen",
      expectedCompletion: "August 2026"
    },
    stats: {
      publications: 35,
      citations: 1742,
      hIndex: 24,
      i10Index: 32
    },
    academicIds: {
      orcid: "0000-0001-6291-4236",
      scopus: "57196971861",
      wos: "OAJ-5947-2025"
    },
    socialLinks: {
      orcid: "https://orcid.org/0000-0001-6291-4236",
      googleScholar: "https://scholar.google.com/citations?user=YE2pEAIAAAAJ&hl=en",
      researchGate: "https://www.researchgate.net/profile/Hemal-Chowdhury",
      scopus: "https://www.scopus.com/authid/detail.uri?authorId=57196971861",
      linkedin: "https://www.linkedin.com/in/hemal-chowdhury86415317a"
    },
    researchInterests: ["Discrete Element Modelling", "Solar Panel Recycling", "Waste to Energy", "Circular Economy", "Life Cycle Analysis", "Techno-economic Analysis"],
    education: [
      { degree: "Doctor of Engineering in Chemical Engineering", institution: "University of New South Wales (UNSW), Sydney", year: "2023 - Present (Expected Aug 2026)" },
      { degree: "Bachelor of Science (BSc) in Mechanical Engineering", institution: "Chittagong University of Engineering & Technology (CUET), Bangladesh", year: "2014 - 2018" }
    ],
    employment: [
      { position: "Research Assistant", organization: "SunSPOT group, School of Photovoltaic and Renewable Energy Engineering, UNSW", period: "May 2023 - May 2024" },
      { position: "Maintenance Engineer", organization: "Bangladesh Steel and Re-rolling Mills (BSRM), Chattogram, Bangladesh", period: "May 2019 - February 2023" },
      { position: "Research Assistant (Remote)", organization: "King Fahd University of Petroleum and Minerals, Dhahran, Saudi Arabia", period: "January 2018 - June 2020" }
    ],
    awards: [
      { title: "UNSW Tuition Fee (TFS) Scholarship", description: "Full tuition fee scholarship with monthly stipend for Doctoral Study at University of New South Wales", year: "2023" }
    ],
    reviewerFor: [
      "Journal of Cleaner Production (Elsevier)",
      "Applied Energy (Elsevier)",
      "Energy (Elsevier)",
      "Energy Reports (Elsevier)",
      "Clean Technology and Environmental Policy (Springer)",
      "Discover Sustainability (Springer)",
      "Environmental Science and Pollution Research (Springer)",
      "Environmental Innovation and Technology (Elsevier)",
      "International Journal of Energy Research (John Wiley & Sons)",
      "Environmental Progress and Sustainable Energy (John Wiley & Sons Ltd)",
      "Environment, Development and Sustainability (Springer)",
      "Energy Resources: Part A (Taylor and Francis)"
    ],
    isLabLeader: true
  }
];

// ============================================
// COLLABORATORS
// ============================================
const collaborators = [
  {
    id: "richard-corkish",
    name: "Dr. Richard Corkish",
    title: "Former COO, Australian Centre for Advanced Photovoltaics (ACAP)",
    institution: "School of Photovoltaic and Renewable Energy Engineering, UNSW Sydney",
    email: "r.corkish@unsw.edu.au",
    photo: "/images/richard-corkish.jpg",
    photoPlaceholder: "RC",
    bio: "Dr. Richard Corkish is a renowned expert in photovoltaic and renewable energy engineering with extensive experience in solar energy research and development.",
    researchInterests: ["Photovoltaics", "Solar Energy", "Renewable Energy Systems", "PV Recycling"],
    collaborations: 6,
    jointPublications: []
  },
  {
    id: "elza-bontempi",
    name: "Professor Elza Bontempi",
    title: "Professor",
    institution: "Department of Mechanical and Industrial Engineering, University of Brescia, Italy",
    email: "elza.bontempi@unibs.it",
    photo: "/images/elza-bontempi.jpg",
    photoPlaceholder: "EB",
    bio: "Professor Elza Bontempi is an expert in materials science and environmental sustainability, specializing in waste management and circular economy solutions.",
    researchInterests: ["Materials Science", "Waste Management", "Circular Economy", "Environmental Sustainability"],
    collaborations: 4,
    jointPublications: []
  },
  {
    id: "sadiq-sait",
    name: "Professor Sadiq M. Sait",
    title: "Professor",
    institution: "Department of Computer Engineering, King Fahd University of Petroleum & Minerals, Saudi Arabia",
    email: "sadiq@kfupm.edu.sa",
    photo: "/images/sadiq-sait.jpg",
    photoPlaceholder: "SS",
    bio: "Professor Sadiq M. Sait is a distinguished researcher with expertise in optimization algorithms and their applications in engineering and energy systems.",
    researchInterests: ["Optimization Algorithms", "Computer Engineering", "Energy Systems", "Sustainable Development"],
    collaborations: 18,
    jointPublications: []
  },
  {
    id: "tamal-chowdhury",
    name: "Tamal Chowdhury",
    title: "Researcher & Primary Collaborator",
    institution: "Co-author on 30+ publications",
    email: "",
    photo: "/images/tamal-chowdhury.jpg",
    photoPlaceholder: "TC",
    bio: "Tamal Chowdhury is a prolific researcher and primary collaborator with extensive contributions to renewable energy, exergy analysis, and sustainability research.",
    researchInterests: ["Renewable Energy", "Exergy Analysis", "Sustainability", "Waste to Energy", "Biogas Production"],
    collaborations: 32,
    jointPublications: []
  },
  {
    id: "piyal-chowdhury",
    name: "Piyal Chowdhury",
    title: "Researcher",
    institution: "Collaborator on Solar Panel Recycling Research",
    email: "",
    photo: "/images/piyal-chowdhury.jpg",
    photoPlaceholder: "PC",
    bio: "Piyal Chowdhury is an active researcher contributing to circular economy and photovoltaic recycling research with a focus on sustainable material recovery.",
    researchInterests: ["Solar Panel Recycling", "Circular Economy", "Biochar", "Green Solvents", "Sustainable Materials"],
    collaborations: 8,
    jointPublications: []
  }
];

// ============================================
// PUBLICATIONS DATABASE
// ============================================
const publications = {
  journals: [
    { id: 1, title: "Necessity for recycling photovoltaic glass: Managing resource constraints and environmental impacts of antimony in terawatt scale photovoltaics", authors: ["Piyal Chowdhury", "Tamal Chowdhury", "Hemal Chowdhury", "Richard Corkish", "Nathan L. Chang"], journal: "Solar Energy Materials and Solar Cells", year: 2026, volume: "295, 114012", citations: 0, doi: "", tags: ["Solar Panel Recycling", "Photovoltaics"], memberIds: ["hemal-chowdhury"] },
    { id: 2, title: "Standardization as a pathway to a circular PV industry: Addressing material recovery and design challenges", authors: ["Piyal Chowdhury", "Hemal Chowdhury", "Tamal Chowdhury", "Richard Corkish"], journal: "Solar Energy Materials and Solar Cells", year: 2026, volume: "296, 114067", citations: 0, doi: "", tags: ["Circular Economy", "PV Industry"], memberIds: ["hemal-chowdhury"] },
    { id: 3, title: "Green solvents for end-of-life photovoltaic module recycling: Mechanisms, applications, environmental and economic perspectives", authors: ["Piyal Chowdhury", "Tamal Chowdhury", "Priyom Das", "Hemal Chowdhury", "Elza Bontempi", "Richard Corkish"], journal: "Solar Energy Materials and Solar Cells", year: 2026, volume: "295, 113964", citations: 0, doi: "", tags: ["Green Solvents", "PV Recycling"], memberIds: ["hemal-chowdhury"] },
    { id: 4, title: "Superquadric DEM study of the particle separation process in a multi-deck banana vibrating screen", authors: ["Hemal Chowdhury", "Zhouzun Xie", "Yansong Shen"], journal: "Advanced Powder Technology, Elsevier", year: 2025, volume: "36, 9", citations: 0, doi: "", tags: ["DEM", "Particle Separation"], memberIds: ["hemal-chowdhury"] },
    { id: 5, title: "Food waste to biochar; a potential sustainable solution for Australia: a comprehensive review", authors: ["Piyal Chowdhury", "Tamal Chowdhury", "Hemal Chowdhury", "Elza Bontempi"], journal: "Carbon Research, Springer", year: 2025, volume: "4, 41", citations: 0, doi: "", tags: ["Biochar", "Food Waste"], memberIds: ["hemal-chowdhury"] },
    { id: 6, title: "Current Scenario of Solar Energy Applications in Bangladesh: Techno-Economic Perspective, Policy Implementation, and Possibility of the Integration of Artificial Intelligence", authors: ["Monirul Islam Miskat", "Protap Sarkar", "Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Energies, MDPI", year: 2023, volume: "16(3):1494", citations: 45, doi: "", tags: ["Solar Energy", "Bangladesh", "AI"], memberIds: ["hemal-chowdhury"] },
    { id: 7, title: "A Simulation Study of Resiliency Analysis of the Solar PV Irrigation System against the Grid Outages", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Environmental Science and Pollution Research, Springer", year: 2022, volume: "", citations: 28, doi: "", tags: ["Solar PV", "Irrigation", "Resiliency"], memberIds: ["hemal-chowdhury"] },
    { id: 8, title: "Are mega-events super spreaders of infectious diseases similar to COVID-19? A look into Tokyo 2020 Olympics and Paralympics", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "Elza Bontempi", "et al."], journal: "Environmental Science and Pollution Research, Springer", year: 2022, volume: "30, 10099–10109", citations: 35, doi: "", tags: ["COVID-19", "Public Health"], memberIds: ["hemal-chowdhury"] },
    { id: 9, title: "Role of Biogas in Achieving Sustainable Development Goals in Rohingya Refugee Camps in Bangladesh", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "Ayyoob Sharifi", "Richard Corkish", "Sadiq M Sait"], journal: "Sustainability, MDPI", year: 2022, volume: "14, 11842", citations: 42, doi: "", tags: ["Biogas", "SDGs", "Refugee Camps"], memberIds: ["hemal-chowdhury"] },
    { id: 10, title: "Sizing of an Island Standalone Hybrid System Considering Economic and Environmental Parameters", authors: ["Tamal Chowdhury", "et al.", "Hemal Chowdhury"], journal: "Energies, MDPI", year: 2022, volume: "15, 5940", citations: 38, doi: "", tags: ["Hybrid System", "Island Electrification"], memberIds: ["hemal-chowdhury"] },
    { id: 11, title: "Resilience Analysis of a PV/Battery System of Health Care Centers in Rohingya Refugee Camp", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "Energy, Elsevier", year: 2022, volume: "263, Part (A), 125634", citations: 56, doi: "", tags: ["PV/Battery", "Healthcare", "Refugee Camp"], memberIds: ["hemal-chowdhury"] },
    { id: 12, title: "Outage Survivability Investigation of a PV/Battery/CHP System in a Hospital Building in Texas", authors: ["Kazi Sifatul Islam", "et al.", "Hemal Chowdhury"], journal: "Sustainability, MDPI", year: 2022, volume: "14(22), 14965", citations: 15, doi: "", tags: ["PV/Battery/CHP", "Hospital", "Texas"], memberIds: ["hemal-chowdhury"] },
    { id: 13, title: "Synthesis of biodiesel from chicken skin waste: an economic and environmental biofuel feedstock in Bangladesh", authors: ["Hemal Chowdhury", "Pranta Barua", "Tamal Chowdhury", "et al."], journal: "Environmental Science and Pollution Research, Springer", year: 2021, volume: "28, 37679–37688", citations: 68, doi: "", tags: ["Biodiesel", "Chicken Waste", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 14, title: "Design of a Stand-Alone Energy Hybrid System for a Makeshift Health Care Center", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "Journal of Building Engineering, Elsevier", year: 2021, volume: "40, 102346", citations: 52, doi: "", tags: ["Hybrid System", "Healthcare"], memberIds: ["hemal-chowdhury"] },
    { id: 15, title: "Energy and exergy assessment with updated Reistad estimates: A case study in the transportation sector of Bangladesh", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Energy Science and Engineering, Wiley", year: 2021, volume: "9(9), 1349-1358", citations: 45, doi: "", tags: ["Exergy", "Transportation", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 16, title: "Estimating marine plastic pollution from COVID-19 face masks in coastal regions", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "Sadiq M. Sait"], journal: "Marine Pollution Bulletin, Elsevier", year: 2021, volume: "168, 112419", citations: 185, doi: "10.1016/j.marpolbul.2021.112419", tags: ["Marine Pollution", "COVID-19", "Plastic"], memberIds: ["hemal-chowdhury"] },
    { id: 17, title: "Bioethanol Production from Forest Residues and Life Cycle Cost Analysis of Bioethanol-Gasoline Blend", authors: ["Nazia Hossain", "et al.", "Hemal Chowdhury"], journal: "Journal of Environmental Chemical Engineering, Elsevier", year: 2021, volume: "9(4), 105542", citations: 78, doi: "", tags: ["Bioethanol", "Life Cycle Analysis"], memberIds: ["hemal-chowdhury"] },
    { id: 18, title: "Energy, emission, profitability and sustainability analyses of a grid-connected solar power plant proposed in airport sites of Bangladesh", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Environmental Science and Pollution Research, Springer", year: 2021, volume: "28, 61369–61379", citations: 62, doi: "", tags: ["Solar Power", "Airport", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 19, title: "Estimation of the healthcare waste generation during COVID-19 pandemic in Bangladesh", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "Science of the Total Environment, Elsevier", year: 2021, volume: "811, 152295", citations: 125, doi: "10.1016/j.scitotenv.2021.152295", tags: ["Healthcare Waste", "COVID-19", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 20, title: "Exergetic Sustainability Analysis of Industrial Furnace: A Case Study", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Environmental Science and Pollution Research, Springer", year: 2020, volume: "28, 12881–12888", citations: 55, doi: "", tags: ["Exergy", "Industrial Furnace"], memberIds: ["hemal-chowdhury"] },
    { id: 21, title: "A case study to application of exergy-based indicators to address the sustainability of Bangladesh residential sector", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "Sustainable Energy Technologies and Assessments, Elsevier", year: 2020, volume: "37, 100615", citations: 65, doi: "", tags: ["Exergy", "Residential Sector", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 22, title: "Latest Advancements on Livestock Waste Management and Biogas Production: Bangladesh's perspective", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "Journal of Cleaner Production, Elsevier", year: 2020, volume: "272, 122818", citations: 98, doi: "", tags: ["Livestock Waste", "Biogas", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 23, title: "Potential of Biogas and Bioelectricity Production from Rohingya Camp in Bangladesh", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Energy, Elsevier", year: 2020, volume: "214, 118837", citations: 95, doi: "", tags: ["Biogas", "Bioelectricity", "Rohingya Camp"], memberIds: ["hemal-chowdhury"] },
    { id: 24, title: "Energy, exergy and sustainability analyses of Bangladesh's power generation sector", authors: ["Shahariar Hossain", "Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Energy Reports, Elsevier", year: 2020, volume: "6, 868-878", citations: 88, doi: "", tags: ["Energy", "Exergy", "Power Generation"], memberIds: ["hemal-chowdhury"] },
    { id: 25, title: "Developing and evaluating a Stand-alone Hybrid Energy System for Rohingya Refugee Community in Bangladesh", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "Energy, Elsevier", year: 2020, volume: "191, 116568", citations: 112, doi: "", tags: ["Hybrid Energy", "Rohingya", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 26, title: "Commercial Diesel Application Scenario and Potential of Alternative Biodiesel from Waste Chicken Skin in Bangladesh", authors: ["Pranta Barua", "et al.", "Hemal Chowdhury"], journal: "Environmental Technology and Innovation, Elsevier", year: 2020, volume: "20, 101139", citations: 45, doi: "", tags: ["Biodiesel", "Chicken Skin", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 27, title: "Energy, Exergy, and Sustainability Analyses of the Agricultural Sector in Bangladesh", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "Sustainability, MDPI", year: 2020, volume: "12(11), 4447", citations: 72, doi: "", tags: ["Exergy", "Agriculture", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 28, title: "Potential of power generation from chicken waste-based biodiesel, economic and environmental analysis", authors: ["Pranta Barua", "Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "SN Applied Science, Springer", year: 2020, volume: "2, 330", citations: 35, doi: "", tags: ["Biodiesel", "Chicken Waste", "Power Generation"], memberIds: ["hemal-chowdhury"] },
    { id: 29, title: "Assessing the Theoretical Prospects of Bioethanol Production as a Biofuel from Agricultural Residues in Bangladesh", authors: ["Monirul Islam Miskat", "et al.", "Hemal Chowdhury"], journal: "Sustainability, MDPI", year: 2020, volume: "12(20), 8583", citations: 58, doi: "", tags: ["Bioethanol", "Agricultural Residues"], memberIds: ["hemal-chowdhury"] },
    { id: 30, title: "An overview of the hydropower production potential in Bangladesh to meet the energy requirements", authors: ["Monirul Islam Miskat", "et al.", "Hemal Chowdhury"], journal: "Environmental Engineering Research", year: 2021, volume: "26(6): 200514", citations: 42, doi: "", tags: ["Hydropower", "Bangladesh", "Energy"], memberIds: ["hemal-chowdhury"] },
    { id: 31, title: "Integrating sustainability analysis with sectoral exergy analysis: A case study of rural residential sector of Bangladesh", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Energy and Buildings, Elsevier", year: 2019, volume: "202, 109397", citations: 72, doi: "", tags: ["Exergy", "Residential", "Sustainability"], memberIds: ["hemal-chowdhury"] },
    { id: 32, title: "Is the commercial sector of Bangladesh sustainable? – Viewing via an exergetic approach", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], journal: "Journal of Cleaner Production, Elsevier", year: 2019, volume: "228, 544-556", citations: 85, doi: "", tags: ["Exergy", "Commercial Sector", "Bangladesh"], memberIds: ["hemal-chowdhury"] },
    { id: 33, title: "A study on exergetic efficiency vis-à-vis sustainability of industrial sector in Bangladesh", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "et al."], journal: "Journal of Cleaner Production, Elsevier", year: 2019, volume: "231, 297-306", citations: 92, doi: "", tags: ["Exergy", "Industrial Sector", "Sustainability"], memberIds: ["hemal-chowdhury"] },
    { id: 34, title: "Experimental Investigation, Techno-Economic Analysis and Environmental Impact of Bioethanol Production from Banana Stem", authors: ["Nazia Hossain", "et al.", "Hemal Chowdhury"], journal: "Energies, MDPI", year: 2019, volume: "12(20), 3947", citations: 65, doi: "", tags: ["Bioethanol", "Banana Stem"], memberIds: ["hemal-chowdhury"] },
    { id: 35, title: "Energy, exergy, sustainability, and emission analysis of industrial air compressors", authors: ["Jefferson dos Santos Mascarenhas", "Hemal Chowdhury", "et al."], journal: "Journal of Cleaner Production, Elsevier", year: 2019, volume: "231, 183-195", citations: 78, doi: "", tags: ["Exergy", "Air Compressors", "Industrial"], memberIds: ["hemal-chowdhury"] }
  ],
  books: [
    { id: 1, title: "Edible bio-oil production from microalgae", authors: ["Nazia Hossain", "Tamal Chowdhury", "Hemal Chowdhury", "et al."], book: "Microalgae Cultivation, Recovery of Compounds and Applications", publisher: "Elsevier", year: 2021, pages: "91-116", isbn: "9780128212189", doi: "https://doi.org/10.1016/B978-0-12-821218-9.00004-9", memberIds: ["hemal-chowdhury"] },
    { id: 2, title: "Membrane-based technologies for industrial wastewater treatment and resource recovery", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], book: "Membrane-Based Hybrid Processes for Wastewater Treatment", publisher: "Elsevier", year: 2021, pages: "403-421", isbn: "9780128238042", doi: "https://doi.org/10.1016/B978-0-12-823804-2.00005-7", memberIds: ["hemal-chowdhury"] },
    { id: 3, title: "Biofuel production from food waste biomass and application of machine learning for process management", authors: ["Hemal Chowdhury", "Tamal Chowdhury", "et al."], book: "Advanced Technology for the Conversion of Waste into Fuels and Chemicals", publisher: "Elsevier", year: 2021, pages: "77-99", isbn: "9780128235270", doi: "https://doi.org/10.1016/B978-0-12-823139-5.00004-6", memberIds: ["hemal-chowdhury"] }
  ],
  conferences: [
    { id: 1, title: "A Study on Renewable Energy in Smart Grid", authors: ["Pranta Barua", "Tamal Chowdhury", "Hemal Chowdhury", "et al."], conference: "National Conference on Energy Technology and Industrial Automation 2018 (NCETIA 2018)", location: "CUET, Chattogram, Bangladesh", year: 2018, isbn: "978-984-34-5487-4", memberIds: ["hemal-chowdhury"] },
    { id: 2, title: "Feasibility Study of Hybrid Renewable Energy System for Electrification of Kutubdia", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], conference: "5th International Conference on Mechanical, Industrial & Energy Engineering (ICMIEE 2018)", location: "KUET, Khulna, Bangladesh", year: 2018, isbn: "978-984-34-5263-3", memberIds: ["hemal-chowdhury"] },
    { id: 3, title: "Feasibility of Integrated Pico Hydro System at Choto Komoldoho, Mirsharai", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], conference: "ICMIEE 2018", location: "KUET, Khulna, Bangladesh", year: 2018, isbn: "978-984-34-5263-3", memberIds: ["hemal-chowdhury"] },
    { id: 4, title: "Biodiesel Production from Chicken Skin: A Green Energy for Bangladesh", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], conference: "ICMIEE 2018", location: "KUET, Khulna, Bangladesh", year: 2018, isbn: "978-984-34-5263-3", memberIds: ["hemal-chowdhury"] },
    { id: 5, title: "Economic Viability of Biomass Power plant in Bangladesh", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], conference: "ICMIEE 2018", location: "KUET, Khulna, Bangladesh", year: 2018, isbn: "978-984-34-5263-3", memberIds: ["hemal-chowdhury"] },
    { id: 6, title: "Barriers against the Development of Solar Cooker & its Solution", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], conference: "ICMIEE 2018", location: "KUET, Khulna, Bangladesh", year: 2018, isbn: "978-984-34-5263-3", memberIds: ["hemal-chowdhury"] },
    { id: 7, title: "Analysis of a Solar PV system for Aeration system in Aquaculture", authors: ["Tamal Chowdhury", "Hemal Chowdhury", "et al."], conference: "ICMIEE 2018", location: "KUET, Khulna, Bangladesh", year: 2018, isbn: "978-984-34-5263-3", memberIds: ["hemal-chowdhury"] },
    { id: 8, title: "Performance Analysis of Nylon Made Vortex Tube", authors: ["Tirtha Sen Gupta", "et al.", "Hemal Chowdhury"], conference: "ICMIEE 2018", location: "KUET, Khulna, Bangladesh", year: 2018, isbn: "978-984-34-5263-3", memberIds: ["hemal-chowdhury"] },
    { id: 9, title: "Waste Heat Recovery in Industries: Alternative Way to Reduction of Thermal Pollution", authors: ["Pranta Barua", "Hemal Chowdhury", "et al."], conference: "International Conference on Mechanical Engineering and Renewable Energy 2017 (ICMERE2017)", location: "CUET, Chattogram, Bangladesh", year: 2017, issn: "2221-2213", memberIds: ["hemal-chowdhury"] },
    { id: 10, title: "Waste Heat Thermal Storage System a Way to Renewable Energy", authors: ["Tamal Chowdhury", "et al.", "Hemal Chowdhury"], conference: "International Conference on Mechanical, Industrial and Materials Engineering 2017 (ICMIME2017)", location: "RUET, Rajshahi, Bangladesh", year: 2017, isbn: "978-984-34-3476-0", memberIds: ["hemal-chowdhury"] }
  ]
};

// ============================================
// RESEARCH PROGRAMS
// ============================================
const researchPrograms = [
  {
    id: 1,
    title: "Solar Panel Recycling & Circular Economy",
    description: "With millions of tonnes of solar waste expected by 2050, efficient recycling is crucial. Our research develops innovative processes for recycling end-of-life photovoltaic panels using discrete element modelling and advanced separation techniques.",
    projects: [
      { title: "DEM Study of Particle Separation", description: "Superquadric DEM study of particle separation in multi-deck banana vibrating screens for efficient solar panel material recovery." },
      { title: "Green Solvents for PV Recycling", description: "Research on environmentally friendly solvents for end-of-life photovoltaic module recycling with economic and environmental analysis." },
      { title: "Circular PV Industry Standards", description: "Developing standardization pathways for material recovery and design challenges in the circular PV industry." }
    ]
  },
  {
    id: 2,
    title: "Waste-to-Energy & Biogas Systems",
    description: "Our research explores sustainable energy solutions from waste streams, including biogas production, biodiesel synthesis, and bioethanol development from agricultural and food waste.",
    projects: [
      { title: "Biogas from Refugee Camps", description: "Developing biogas and bioelectricity systems for sustainable development goals in Rohingya refugee communities." },
      { title: "Biodiesel from Waste", description: "Synthesis of biodiesel from chicken skin waste as an economic and environmental biofuel feedstock." },
      { title: "Livestock Waste Management", description: "Latest advancements in livestock waste management and biogas production technologies." }
    ]
  },
  {
    id: 3,
    title: "Energy & Exergy Analysis",
    description: "Comprehensive energy and exergy analyses across industrial, residential, commercial, and transportation sectors to assess sustainability and efficiency.",
    projects: [
      { title: "Industrial Sector Sustainability", description: "Exergetic efficiency analysis of industrial sectors including furnaces and air compressors." },
      { title: "Power Generation Analysis", description: "Energy, exergy and sustainability analyses of power generation sectors." },
      { title: "Transportation Sector", description: "Energy and exergy assessment with updated Reistad estimates for transportation sustainability." }
    ]
  },
  {
    id: 4,
    title: "Environmental Impact & COVID-19 Research",
    description: "Research on environmental impacts including marine plastic pollution from COVID-19 face masks and healthcare waste generation during the pandemic.",
    projects: [
      { title: "Marine Plastic Pollution", description: "Estimating marine plastic pollution from COVID-19 face masks in coastal regions (185 citations)." },
      { title: "Healthcare Waste", description: "Estimation of healthcare waste generation during COVID-19 pandemic (125 citations)." },
      { title: "Mega-Events & Disease Spread", description: "Analysis of mega-events as potential super spreaders of infectious diseases." }
    ]
  }
];

// ============================================
// API ENDPOINTS
// ============================================

// Lab Info
app.get('/api/lab', (req, res) => {
  res.json(labInfo);
});

// Team Members
app.get('/api/team', (req, res) => {
  res.json(teamMembers);
});

app.get('/api/team/:id', (req, res) => {
  const member = teamMembers.find(m => m.id === req.params.id);
  if (member) {
    res.json(member);
  } else {
    res.status(404).json({ error: 'Member not found' });
  }
});

// Collaborators
app.get('/api/collaborators', (req, res) => {
  res.json(collaborators);
});

app.get('/api/collaborators/:id', (req, res) => {
  const collaborator = collaborators.find(c => c.id === req.params.id);
  if (collaborator) {
    res.json(collaborator);
  } else {
    res.status(404).json({ error: 'Collaborator not found' });
  }
});

// Publications
app.get('/api/publications', (req, res) => {
  const { type, memberId, year, sort } = req.query;
  let result = { ...publications };
  
  if (type) {
    result = { [type]: publications[type] || [] };
  }
  
  if (memberId) {
    Object.keys(result).forEach(key => {
      result[key] = result[key].filter(p => p.memberIds && p.memberIds.includes(memberId));
    });
  }
  
  if (year) {
    Object.keys(result).forEach(key => {
      result[key] = result[key].filter(p => p.year === parseInt(year));
    });
  }
  
  if (sort === 'citations') {
    Object.keys(result).forEach(key => {
      result[key] = result[key].sort((a, b) => (b.citations || 0) - (a.citations || 0));
    });
  } else if (sort === 'year') {
    Object.keys(result).forEach(key => {
      result[key] = result[key].sort((a, b) => b.year - a.year);
    });
  }
  
  res.json(result);
});

app.get('/api/publications/journals', (req, res) => {
  res.json(publications.journals);
});

app.get('/api/publications/books', (req, res) => {
  res.json(publications.books);
});

app.get('/api/publications/conferences', (req, res) => {
  res.json(publications.conferences);
});

// Research Programs
app.get('/api/research', (req, res) => {
  res.json(researchPrograms);
});

app.get('/api/research/:id', (req, res) => {
  const program = researchPrograms.find(p => p.id === parseInt(req.params.id));
  if (program) {
    res.json(program);
  } else {
    res.status(404).json({ error: 'Research program not found' });
  }
});

// Stats
app.get('/api/stats', (req, res) => {
  const totalCitations = publications.journals.reduce((sum, p) => sum + (p.citations || 0), 0);
  res.json({
    journals: publications.journals.length,
    books: publications.books.length,
    conferences: publications.conferences.length,
    totalPublications: publications.journals.length + publications.books.length + publications.conferences.length,
    totalCitations,
    teamMembers: teamMembers.length,
    collaborators: collaborators.length
  });
});

// Contact form
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  console.log('Contact form submission:', { name, email, subject, message });
  res.json({ success: true, message: 'Message received successfully' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`CE³S Lab Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});
