import { CSE_SEM3_SUBJECTS, subjectById } from "./data";
import type { CurriculumSubject, StreamId, Subject } from "./types";

/**
 * The full curriculum map — every stream × every semester × every subject.
 *
 * Subject names follow standard MAKAUT / AICTE-style B.Tech curricula.
 * Semesters 1–2 are largely common across streams (with per-stream entries
 * so each stream+semester combination has its own shelf and subject pages).
 *
 * hasContent is true ONLY for the 4 CSE Semester 3 subjects whose authored
 * notes pack exists in lib/content.ts. Everything else is an honest
 * "content pack আসছে" subject: it has its own page and a working Notebook,
 * but no chapters/formulas/PYQ are faked for it.
 */

type RawEntry = [name: string, short: string];

const COMMON_1: RawEntry[] = [
  ["Mathematics I", "Math-I"],
  ["Physics I", "Physics"],
  ["Basic Electrical Engineering", "BEE"],
  ["Engineering Graphics & Design", "EGD"],
  ["English & Communication", "English"],
];

const COMMON_2: RawEntry[] = [
  ["Mathematics II", "Math-II"],
  ["Chemistry", "Chemistry"],
  ["Programming for Problem Solving (C)", "PPS (C)"],
  ["Basic Electronics Engineering", "Basic EC"],
  ["Engineering Mechanics", "Mechanics"],
  ["Workshop & Manufacturing Practice", "Workshop"],
];

/** CSE Semester 3 is injected from data.ts (the live content pack). */
const RAW: Record<StreamId, Record<number, RawEntry[]>> = {
  CSE: {
    1: COMMON_1,
    2: COMMON_2,
    4: [
      ["Discrete Mathematics", "Discrete Math"],
      ["Design & Analysis of Algorithms", "DAA"],
      ["Operating Systems", "OS"],
      ["Object Oriented Programming (Java)", "OOP (Java)"],
      ["Microprocessors & Microcontrollers", "MPMC"],
      ["Formal Language & Automata Theory", "FLAT"],
    ],
    5: [
      ["Database Management Systems", "DBMS"],
      ["Computer Networks", "CN"],
      ["Compiler Design", "Compiler"],
      ["Software Engineering", "SE"],
      ["Artificial Intelligence", "AI"],
      ["Web Technology", "Web Tech"],
    ],
    6: [
      ["Machine Learning", "ML"],
      ["Distributed Systems", "DS"],
      ["Information & Network Security", "INS"],
      ["Cloud Computing", "Cloud"],
      ["Data Mining & Warehousing", "DM"],
      ["Computer Graphics", "CG"],
    ],
    7: [
      ["Big Data Analytics", "Big Data"],
      ["Internet of Things", "IoT"],
      ["Blockchain Technology", "Blockchain"],
      ["Natural Language Processing", "NLP"],
      ["Quantum Computing", "Quantum"],
      ["Project Management & Entrepreneurship", "PM&E"],
    ],
    8: [
      ["Deep Learning", "DL"],
      ["Cyber Security & Forensics", "Cyber Sec"],
      ["Soft Computing", "Soft Comp"],
      ["Augmented & Virtual Reality", "AR/VR"],
      ["Major Project", "Project"],
    ],
  },
  IT: {
    1: COMMON_1,
    2: COMMON_2,
    3: [
      ["Data Structures & Algorithms", "DSA"],
      ["Computer Organisation", "CO"],
      ["Digital Electronics", "Digital EC"],
      ["Mathematics III", "Math-III"],
      ["Object Oriented Programming", "OOP"],
      ["Data Communication", "DC"],
    ],
    4: [
      ["Operating Systems", "OS"],
      ["Database Management Systems", "DBMS"],
      ["Computer Networks", "CN"],
      ["Theory of Computation", "TOC"],
      ["Java Programming", "Java"],
      ["Microprocessors & Interfacing", "MPI"],
    ],
    5: [
      ["Software Engineering", "SE"],
      ["Web Technology", "Web Tech"],
      ["Compiler Design", "Compiler"],
      ["Data Science", "Data Sci"],
      ["Cryptography & Network Security", "CNS"],
      ["Computer Graphics", "CG"],
    ],
    6: [
      ["Machine Learning", "ML"],
      ["Cloud Computing", "Cloud"],
      ["Mobile Application Development", "MAD"],
      ["Data Mining & Warehousing", "DM"],
      ["Internet of Things", "IoT"],
      ["Distributed Systems", "DS"],
    ],
    7: [
      ["Big Data Analytics", "Big Data"],
      ["Blockchain Technology", "Blockchain"],
      ["DevOps & CI/CD", "DevOps"],
      ["Artificial Intelligence", "AI"],
      ["Natural Language Processing", "NLP"],
      ["Project I", "Project"],
    ],
    8: [
      ["Deep Learning", "DL"],
      ["Cyber Forensics", "Forensics"],
      ["Soft Computing", "Soft Comp"],
      ["Major Project", "Project"],
      ["Seminar & Comprehensive Viva", "Seminar"],
    ],
  },
  ECE: {
    1: COMMON_1,
    2: COMMON_2,
    3: [
      ["Electronic Devices", "ED"],
      ["Digital System Design", "DSD"],
      ["Signals & Systems", "S&S"],
      ["Network Theory", "Networks"],
      ["Analog Electronics", "Analog EC"],
      ["Mathematics III", "Math-III"],
    ],
    4: [
      ["Analog Communication", "Analog Comm"],
      ["Microprocessors & Microcontrollers", "MPMC"],
      ["Electromagnetic Waves & Antennas", "EM Waves"],
      ["Control Systems", "Control"],
      ["Analog Integrated Circuits", "AIC"],
      ["Probability & Random Processes", "PRP"],
    ],
    5: [
      ["Digital Communication", "Digital Comm"],
      ["Digital Signal Processing", "DSP"],
      ["VLSI Design", "VLSI"],
      ["Embedded Systems", "Embedded"],
      ["Computer Networks", "CN"],
      ["Microwave Engineering", "Microwave"],
    ],
    6: [
      ["Wireless & Mobile Communication", "Wireless"],
      ["Optical Communication", "Optical Comm"],
      ["Antenna & Wave Propagation", "Antenna"],
      ["IoT & Sensor Networks", "IoT Sensors"],
      ["Satellite Communication", "Satellite"],
      ["Information Theory & Coding", "ITC"],
    ],
    7: [
      ["Radar & Navigation Systems", "Radar"],
      ["Advanced VLSI Design", "Adv VLSI"],
      ["Biomedical Electronics", "Biomedical"],
      ["5G & Advanced Communication", "5G"],
      ["Robotics & Automation", "Robotics"],
      ["Project I", "Project"],
    ],
    8: [
      ["Nanoelectronics", "Nano EC"],
      ["Wireless Sensor Networks", "WSN"],
      ["Speech & Image Processing", "SIP"],
      ["Major Project", "Project"],
      ["Seminar & Comprehensive Viva", "Seminar"],
    ],
  },
  EE: {
    1: COMMON_1,
    2: COMMON_2,
    3: [
      ["Circuit Theory & Networks", "Circuits"],
      ["Electrical Machines I", "Machines I"],
      ["Analog & Digital Electronics", "ADE"],
      ["Electromagnetic Field Theory", "EMFT"],
      ["Electrical Measurement & Instrumentation", "EMI"],
      ["Mathematics III", "Math-III"],
    ],
    4: [
      ["Electrical Machines II", "Machines II"],
      ["Power Systems I", "PS-I"],
      ["Control Systems", "Control"],
      ["Microprocessors & Microcontrollers", "MPMC"],
      ["Signals & Systems", "S&S"],
      ["Numerical Methods", "Numerical"],
    ],
    5: [
      ["Power Systems II", "PS-II"],
      ["Power Electronics", "PE"],
      ["Electrical Drives", "Drives"],
      ["Utilisation of Electric Power", "UEP"],
      ["High Voltage Engineering", "HVE"],
      ["Renewable Energy Sources", "RES"],
    ],
    6: [
      ["Switchgear & Protection", "S&P"],
      ["Power System Operation & Control", "PSOC"],
      ["Electric Vehicles", "EV"],
      ["SCADA & Automation", "SCADA"],
      ["HVDC Transmission", "HVDC"],
      ["Energy Audit & Management", "EAM"],
    ],
    7: [
      ["Smart Grid", "Smart Grid"],
      ["FACTS & Power Quality", "FACTS"],
      ["Advanced Power Electronics", "Adv PE"],
      ["Project I", "Project"],
      ["Industrial Training & Seminar", "Seminar"],
    ],
    8: [
      ["Energy Management & Audit", "EMA"],
      ["Power Plant Engineering", "PPE"],
      ["Electric Vehicle Technology", "EV Tech"],
      ["Major Project", "Project"],
      ["Comprehensive Viva", "Viva"],
    ],
  },
  ME: {
    1: COMMON_1,
    2: COMMON_2,
    3: [
      ["Engineering Thermodynamics", "Thermo"],
      ["Strength of Materials", "SOM"],
      ["Material Science & Engineering", "Mat Sci"],
      ["Manufacturing Processes", "Mfg Proc"],
      ["Engineering Drawing & CAD", "Engg CAD"],
      ["Mathematics III", "Math-III"],
    ],
    4: [
      ["Fluid Mechanics", "FM"],
      ["Theory of Machines", "TOM"],
      ["Applied Thermodynamics", "App Thermo"],
      ["Strength of Materials II", "SOM-II"],
      ["Manufacturing Technology", "Mfg Tech"],
      ["Metrology & Instrumentation", "Metrology"],
    ],
    5: [
      ["Heat & Mass Transfer", "HMT"],
      ["Design of Machine Elements", "DME"],
      ["Internal Combustion Engines", "IC Engines"],
      ["Dynamics of Machines", "DOM"],
      ["Turbo Machines", "Turbo"],
      ["Numerical Methods", "Numerical"],
    ],
    6: [
      ["Refrigeration & Air Conditioning", "RAC"],
      ["CAD/CAM", "CAD/CAM"],
      ["Power Plant Engineering", "PPE"],
      ["Robotics & Automation", "Robotics"],
      ["Automobile Engineering", "Auto"],
      ["Industrial Engineering & Management", "IE&M"],
    ],
    7: [
      ["Finite Element Analysis", "FEA"],
      ["Mechatronics", "Mechatronics"],
      ["Renewable Energy Engineering", "Renewable"],
      ["Operations Research", "OR"],
      ["Mechanical Vibrations", "Vibrations"],
      ["Project I", "Project"],
    ],
    8: [
      ["Computational Fluid Dynamics", "CFD"],
      ["Product Design & Development", "PDD"],
      ["Advanced Manufacturing Processes", "Adv Mfg"],
      ["Major Project", "Project"],
      ["Seminar & Comprehensive Viva", "Seminar"],
    ],
  },
  CE: {
    1: COMMON_1,
    2: COMMON_2,
    3: [
      ["Surveying", "Surveying"],
      ["Strength of Materials", "SOM"],
      ["Building Materials & Construction", "BMC"],
      ["Fluid Mechanics", "FM"],
      ["Engineering Geology", "Geology"],
      ["Mathematics III", "Math-III"],
    ],
    4: [
      ["Structural Analysis I", "SA-I"],
      ["Soil Mechanics", "Soil Mech"],
      ["Transportation Engineering I", "TE-I"],
      ["Concrete Technology", "Concrete"],
      ["Hydraulics & Hydraulic Machines", "Hydraulics"],
      ["Environmental Engineering I", "Env-I"],
    ],
    5: [
      ["Design of RC Structures", "RCC"],
      ["Geotechnical Engineering", "Geotech"],
      ["Transportation Engineering II", "TE-II"],
      ["Hydrology & Water Resources", "Hydrology"],
      ["Environmental Engineering II", "Env-II"],
      ["Structural Analysis II", "SA-II"],
    ],
    6: [
      ["Design of Steel Structures", "Steel"],
      ["Foundation Engineering", "Foundation"],
      ["Estimation, Costing & Valuation", "Estimation"],
      ["Irrigation Engineering", "Irrigation"],
      ["Construction Planning & Management", "CPM"],
      ["Earthquake Engineering", "Earthquake"],
    ],
    7: [
      ["Advanced Structural Design", "Adv Structures"],
      ["Remote Sensing & GIS", "RS & GIS"],
      ["Traffic Engineering", "Traffic"],
      ["Ground Improvement Techniques", "GIT"],
      ["Project I", "Project"],
      ["Industrial Training & Seminar", "Seminar"],
    ],
    8: [
      ["Bridge Engineering", "Bridges"],
      ["Construction Management & Safety", "CM&S"],
      ["Disaster Management", "Disaster Mgmt"],
      ["Major Project", "Project"],
      ["Seminar & Comprehensive Viva", "Seminar"],
    ],
  },
};

/** Notebook-cover colour rotation for non-content subjects. */
const PALETTE = [
  "#2743A6", "#7A4A12", "#2E7D5B", "#93355A", "#1F6E6B",
  "#5B4A9E", "#A63D2A", "#4A6741", "#33608C", "#8C3363",
];

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildCurriculum(): CurriculumSubject[] {
  const out: CurriculumSubject[] = [];
  (Object.keys(RAW) as StreamId[]).forEach((stream) => {
    for (let semester = 1; semester <= 8; semester++) {
      if (stream === "CSE" && semester === 3) {
        // The live content pack — ids/codes/covers come from data.ts so the
        // existing subject pages, reader, formulas, PYQ and cards keep working.
        CSE_SEM3_SUBJECTS.forEach((s) => {
          out.push({
            id: s.id,
            name: s.name,
            short: s.short,
            stream,
            semester,
            code: s.code,
            cover: s.cover,
            tagline: s.tagline,
            hasContent: true,
            contentId: s.id,
          });
        });
        continue;
      }
      const entries = RAW[stream][semester] ?? [];
      entries.forEach(([name, short], i) => {
        out.push({
          id: `${stream.toLowerCase()}-s${semester}-${slugify(name)}`,
          name,
          short,
          stream,
          semester,
          cover: PALETTE[(i + semester) % PALETTE.length],
          tagline: `${stream} · Semester ${semester}`,
          hasContent: false,
        });
      });
    }
  });
  return out;
}

export const CURRICULUM: CurriculumSubject[] = buildCurriculum();

export function subjectsFor(stream: StreamId, semester: number): CurriculumSubject[] {
  return CURRICULUM.filter((s) => s.stream === stream && s.semester === semester);
}

export function curriculumById(id: string): CurriculumSubject | undefined {
  return CURRICULUM.find((s) => s.id === id);
}

export function curriculumNamesFor(stream: StreamId, semester: number): string[] {
  return subjectsFor(stream, semester).map((s) => s.name);
}

/** The authored content-pack subject behind a curriculum entry, if any. */
export function contentSubjectOf(entry: CurriculumSubject): Subject | undefined {
  if (!entry.hasContent) return undefined;
  return subjectById(entry.contentId ?? entry.id);
}
