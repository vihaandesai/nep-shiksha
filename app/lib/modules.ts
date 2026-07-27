// Types
export type Language = "hi" | "en" | "br";

export type Difficulty = "Easy" | "Medium" | "Advanced";

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface Module {
  id: string;
  title: string;
  titleHi: string;
  titleBr: string;
  description: string;
  duration: string;
  difficulty: Difficulty;
  thumbColor: string;
  videoUrl: string;
  questions: QuizQuestion[];
}

export const LANGUAGES: { code: Language; label: string; nativeLabel: string; flag: string }[] = [
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", flag: "🇮🇳" },
  { code: "en", label: "English", nativeLabel: "English", flag: "🇬🇧" },
  { code: "br", label: "Bihari", nativeLabel: "भोजपुरी", flag: "🌾" },
];

export const MODULES: Module[] = [
  {
    id: "foundational-literacy",
    title: "Foundational Literacy & Numeracy",
    titleHi: "आधारभूत साक्षरता एवं संख्या ज्ञान",
    titleBr: "आधारभूत पढ़ना-लिखना",
    description: "By 2025, every child should be able to read and do basic math by Grade 3.",
    duration: "4 min",
    difficulty: "Easy",
    thumbColor: "#C97B4F",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    questions: [
      {
        id: "fl1",
        text: "What is the NEP 2020 goal for foundational literacy?",
        options: ["Read by Grade 3", "Read by Grade 5", "Read by Grade 8"],
        correctIndex: 0,
      },
      {
        id: "fl2",
        text: "Which skills are included?",
        options: ["Reading only", "Reading + basic math", "Reading + writing only"],
        correctIndex: 1,
      },
      {
        id: "fl3",
        text: "Target year for universal foundational literacy?",
        options: ["2022", "2025", "2030"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "mother-tongue",
    title: "Mother Tongue & Multilingualism",
    titleHi: "मातृभाषा एवं बहुभाषिकता",
    titleBr: "मातृभाषा आ बहुभाषिकता",
    description: "Instruction should be in the mother tongue up to at least Grade 5, preferably Grade 8.",
    duration: "5 min",
    difficulty: "Easy",
    thumbColor: "#B85C38",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    questions: [
      {
        id: "mt1",
        text: "Until which grade should mother tongue be used?",
        options: ["Grade 3", "Grade 5", "Grade 10"],
        correctIndex: 1,
      },
      {
        id: "mt2",
        text: "Why is mother tongue instruction important?",
        options: ["It's cheaper", "Children learn better", "It's mandatory by law"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "competency-assessment",
    title: "Competency-Based Assessment",
    titleHi: "योग्यता-आधारित मूल्यांकन",
    titleBr: "योग्यता-आधारित मूल्यांकन",
    description: "Shift from rote memorisation to assessing understanding and application of knowledge.",
    duration: "6 min",
    difficulty: "Medium",
    thumbColor: "#9E4E2E",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    questions: [
      {
        id: "cb1",
        text: "What does competency-based assessment replace?",
        options: ["Rote memorisation", "All exams", "Project work"],
        correctIndex: 0,
      },
      {
        id: "cb2",
        text: "Board exams under NEP will be held:",
        options: ["Once, at end of year", "Twice per year", "Never"],
        correctIndex: 1,
      },
      {
        id: "cb3",
        text: "What is the focus of assessment?",
        options: ["Ranking students", "Understanding & application", "Memorising facts"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "inclusive-education",
    title: "Inclusive Education & Equity",
    titleHi: "समावेशी शिक्षा एवं समानता",
    titleBr: "समावेशी शिक्षा आ समानता",
    description: "Education for all — bridging gender, socio-economic, and regional gaps.",
    duration: "4 min",
    difficulty: "Easy",
    thumbColor: "#C97B4F",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    questions: [
      {
        id: "ie1",
        text: "NEP aims to achieve 100% Gross Enrolment Ratio by which year?",
        options: ["2025", "2030", "2035"],
        correctIndex: 2,
      },
      {
        id: "ie2",
        text: "Who does inclusive education target?",
        options: ["Urban students only", "All children, especially marginalised", "Private school students"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "teacher-development",
    title: "Teacher Development & Support",
    titleHi: "शिक्षक विकास एवं सहायता",
    titleBr: "शिक्षक विकास आ सहायता",
    description: "Four-year integrated teacher education programme and continuous professional development.",
    duration: "7 min",
    difficulty: "Advanced",
    thumbColor: "#9E4E2E",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    questions: [
      {
        id: "td1",
        text: "What is the new minimum qualification for teachers?",
        options: ["4-year integrated B.Ed", "2-year B.Ed", "B.A. only"],
        correctIndex: 0,
      },
      {
        id: "td2",
        text: "How often should teachers get professional development?",
        options: ["Never", "Continuously", "Once in career"],
        correctIndex: 1,
      },
      {
        id: "td3",
        text: "Who will regulate teacher education?",
        options: ["NCERT", "NCTE", "State governments"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "5+3+3+4",
    title: "New 5+3+3+4 Structure",
    titleHi: "नई 5+3+3+4 रचना",
    titleBr: "नई 5+3+3+4 रचना",
    description: "Replacing the 10+2 structure with a new pedagogical structure for ages 3-18.",
    duration: "5 min",
    difficulty: "Medium",
    thumbColor: "#B85C38",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    questions: [
      {
        id: "st1",
        text: "What replaces the 10+2 structure?",
        options: ["5+3+3+4", "8+4", "12+4"],
        correctIndex: 0,
      },
      {
        id: "st2",
        text: "What age range does the new structure cover?",
        options: ["3-18 years", "6-16 years", "5-15 years"],
        correctIndex: 0,
      },
      {
        id: "st3",
        text: "How many stages are in the new structure?",
        options: ["2", "3", "4"],
        correctIndex: 2,
      },
    ],
  },
];

export function getModuleTitle(mod: Module, lang: Language): string {
  if (lang === "hi") return mod.titleHi;
  if (lang === "br") return mod.titleBr;
  return mod.title;
}

export function getModule(id: string): Module | undefined {
  return MODULES.find((m) => m.id === id);
}