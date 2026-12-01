import type { Subject, StreamId } from "./types";

export const STREAMS: { id: StreamId; label: string; bn: string }[] = [
  { id: "CSE", label: "Computer Science (CSE)", bn: "কম্পিউটার সায়েন্স" },
  { id: "IT", label: "Information Technology (IT)", bn: "ইনফরমেশন টেকনোলজি" },
  { id: "ECE", label: "Electronics & Communication (ECE)", bn: "ইলেকট্রনিক্স" },
  { id: "EE", label: "Electrical Engineering (EE)", bn: "ইলেকট্রিক্যাল" },
  { id: "ME", label: "Mechanical Engineering (ME)", bn: "মেকানিক্যাল" },
  { id: "CE", label: "Civil Engineering (CE)", bn: "সিভিল" },
];

/** The one fully live content pack in Phase 1. */
export const LIVE_PACK = { stream: "CSE" as StreamId, semester: 3 };

export const CSE_SEM3_SUBJECTS: Subject[] = [
  {
    id: "dsa",
    code: "PCC-CS-301",
    name: "Data Structures & Algorithms",
    short: "DSA",
    cover: "#2743A6",
    tagline: "Stack, tree, sorting — interview-er pran",
    chapters: ["stacks-queues", "trees-bst", "sorting-searching"],
  },
  {
    id: "coa",
    code: "PCC-CS-302",
    name: "Computer Organisation & Architecture",
    short: "COA",
    cover: "#7A4A12",
    tagline: "CPU bhetore asole ki ghote",
    chapters: ["number-systems", "cpu-pipelining"],
  },
  {
    id: "ade",
    code: "ESC-CS-301",
    name: "Analog & Digital Electronics",
    short: "ADE",
    cover: "#2E7D5B",
    tagline: "Gate theke flip-flop — digital duniya",
    chapters: ["logic-gates", "flip-flops"],
  },
  {
    id: "math3",
    code: "BSC-M-301",
    name: "Mathematics III — Probability & Statistics",
    short: "Math-III",
    cover: "#93355A",
    tagline: "সম্ভাবনা — exam-e nishchit number",
    chapters: ["probability-basics", "distributions"],
  },
];

export function subjectById(id: string): Subject | undefined {
  return CSE_SEM3_SUBJECTS.find((s) => s.id === id);
}

/** Subject *names* per stream + semester (names only where no full pack yet). */
const FIRST_YEAR_COMMON_1 = [
  "Mathematics I",
  "Physics",
  "Basic Electrical Engineering",
  "Programming for Problem Solving (C)",
  "Engineering Graphics & Design",
  "English & Communication",
];
const FIRST_YEAR_COMMON_2 = [
  "Mathematics II",
  "Chemistry",
  "Basic Electronics Engineering",
  "Data Structures (Intro)",
  "Engineering Mechanics",
  "Workshop / Manufacturing Practice",
];

export const SUBJECT_NAMES: Record<StreamId, Record<number, string[]>> = {
  CSE: {
    1: FIRST_YEAR_COMMON_1,
    2: FIRST_YEAR_COMMON_2,
    3: CSE_SEM3_SUBJECTS.map((s) => s.name),
    4: [
      "Discrete Mathematics",
      "Operating Systems",
      "Object Oriented Programming (Java)",
      "Design & Analysis of Algorithms",
      "Microprocessors & Microcontrollers",
      "Formal Language & Automata Theory",
    ],
    5: [
      "Database Management Systems",
      "Computer Networks",
      "Compiler Design",
      "Software Engineering",
      "Web Technology",
      "Artificial Intelligence (Intro)",
    ],
    6: [
      "Machine Learning",
      "Distributed Systems",
      "Information Security",
      "Cloud Computing",
      "Data Mining & Data Warehousing",
      "Mobile Computing",
    ],
    7: [
      "Big Data Analytics",
      "Internet of Things",
      "Blockchain Technology",
      "Natural Language Processing",
      "Project Management & Entrepreneurship",
      "Elective III",
    ],
    8: ["Deep Learning", "Cyber Security & Forensics", "Soft Computing", "Elective IV", "Elective V", "Major Project"],
  },
  IT: {
    1: FIRST_YEAR_COMMON_1,
    2: FIRST_YEAR_COMMON_2,
    3: ["Data Structures & Algorithms", "Computer Organisation", "Digital Electronics", "Mathematics III", "Object Oriented Programming", "IT Essentials"],
    4: ["Operating Systems", "Database Management Systems", "Computer Networks I", "Theory of Computation", "Java Programming", "Microprocessors"],
    5: ["Software Engineering", "Computer Networks II", "Web Technology", "Compiler Design", "Data Science (Intro)", "Elective I"],
    6: ["Information Security", "Cloud Computing", "Machine Learning", "Mobile Application Development", "Data Mining", "Elective II"],
    7: ["Big Data Analytics", "Internet of Things", "Blockchain", "DevOps", "Elective III", "Project I"],
    8: ["Deep Learning", "Cyber Forensics", "Elective IV", "Elective V", "Major Project", "Seminar"],
  },
  ECE: {
    1: FIRST_YEAR_COMMON_1,
    2: FIRST_YEAR_COMMON_2,
    3: ["Analog Electronics", "Digital Electronics", "Signals & Systems", "Mathematics III", "Network Theory", "Electronic Devices"],
    4: ["Analog Communication", "Microprocessors & Microcontrollers", "Electromagnetic Waves", "Control Systems", "Digital Signal Processing (Intro)", "IC Design"],
    5: ["Digital Communication", "VLSI Design", "Antenna & Wave Propagation", "Embedded Systems", "Computer Networks", "Elective I"],
    6: ["Wireless & Mobile Communication", "Optical Communication", "Satellite Communication", "IoT & Sensors", "Elective II", "Project I"],
    7: ["Radar & Navigation", "Advanced VLSI", "Biomedical Electronics", "Elective III", "Project II", "Industrial Training"],
    8: ["5G & Beyond", "Robotics (Intro)", "Elective IV", "Elective V", "Major Project", "Seminar"],
  },
  EE: {
    1: FIRST_YEAR_COMMON_1,
    2: FIRST_YEAR_COMMON_2,
    3: ["Circuit Theory", "Electrical Machines I", "Analog & Digital Electronics", "Mathematics III", "Electromagnetic Fields", "Measurements & Instrumentation"],
    4: ["Electrical Machines II", "Power Systems I", "Control Systems", "Microprocessors", "Signals & Systems", "Electrical Drives (Intro)"],
    5: ["Power Systems II", "Power Electronics", "Utilisation of Electric Power", "High Voltage Engineering", "Elective I", "Electrical Design"],
    6: ["Switchgear & Protection", "Renewable Energy Systems", "Electric Vehicles", "SCADA & Automation", "Elective II", "Project I"],
    7: ["Smart Grid", "Power System Operation & Control", "Elective III", "Project II", "Industrial Training", "Seminar"],
    8: ["FACTS & HVDC", "Energy Management", "Elective IV", "Elective V", "Major Project", "Comprehensive Viva"],
  },
  ME: {
    1: FIRST_YEAR_COMMON_1,
    2: FIRST_YEAR_COMMON_2,
    3: ["Thermodynamics", "Strength of Materials", "Engineering Mechanics II", "Mathematics III", "Manufacturing Processes", "Material Science"],
    4: ["Fluid Mechanics", "Theory of Machines", "Applied Thermodynamics", "Machine Drawing & CAD", "Metrology & Instrumentation", "Numerical Methods"],
    5: ["Heat Transfer", "Design of Machine Elements", "IC Engines", "Manufacturing Technology", "Dynamics of Machines", "Elective I"],
    6: ["Refrigeration & Air Conditioning", "CAD/CAM", "Power Plant Engineering", "Robotics (Intro)", "Elective II", "Project I"],
    7: ["Finite Element Analysis", "Mechatronics", "Renewable Energy", "Elective III", "Project II", "Industrial Training"],
    8: ["Automobile Engineering", "Operations Research", "Elective IV", "Elective V", "Major Project", "Seminar"],
  },
  CE: {
    1: FIRST_YEAR_COMMON_1,
    2: FIRST_YEAR_COMMON_2,
    3: ["Surveying", "Strength of Materials", "Building Materials & Construction", "Mathematics III", "Engineering Geology", "Fluid Mechanics I"],
    4: ["Structural Analysis I", "Soil Mechanics", "Transportation Engineering I", "Fluid Mechanics II", "Concrete Technology", "Environmental Engineering I"],
    5: ["Design of RC Structures", "Geotechnical Engineering", "Transportation Engineering II", "Hydrology & Water Resources", "Environmental Engineering II", "Elective I"],
    6: ["Design of Steel Structures", "Foundation Engineering", "Estimation & Costing", "Irrigation Engineering", "Elective II", "Project I"],
    7: ["Earthquake Engineering", "Advanced Structural Design", "Remote Sensing & GIS", "Elective III", "Project II", "Industrial Training"],
    8: ["Construction Management", "Bridge Engineering", "Elective IV", "Elective V", "Major Project", "Seminar"],
  },
};

export function subjectNamesFor(stream: StreamId, semester: number): string[] {
  return SUBJECT_NAMES[stream]?.[semester] ?? [];
}

export function isLivePack(stream: StreamId, semester: number): boolean {
  return stream === LIVE_PACK.stream && semester === LIVE_PACK.semester;
}
