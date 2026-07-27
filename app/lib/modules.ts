// Types
export type Language = "hi" | "en" | "br";

export type Difficulty = "Easy" | "Medium" | "Advanced";

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface LessonPoint {
  hi: string;
  en: string;
  br: string;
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
  lessonPoints: LessonPoint[];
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
    videoUrl: "",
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
    lessonPoints: [
      { en: "NEP 2020 aims for every child to read and understand basic text by Grade 3.", hi: "NEP 2020 का लक्ष्य है कि हर बच्चा ग्रेड 3 तक बुनियादी टेक्स्ट पढ़ और समझ सके।", br: "NEP 2020 के लक्ष्य है कि हर बच्चा ग्रेड 3 तक बेसिक टेक्स्ट पढ़ि और समझि सके।" },
      { en: "Foundational literacy includes reading, writing, AND basic numeracy (math).", hi: "आधारभूत साक्षरता में पढ़ना, लिखना और बुनियादी गणित शामिल हैं।", br: "आधारभूत साक्षरता में पढ़ना, लिखना आ बेसिक गणित शामिल बा।" },
      { en: "The target year to achieve universal foundational literacy is 2025.", hi: "सार्वभौमिक आधारभूत साक्षरता प्राप्त करने का लक्ष्य वर्ष 2025 है।", br: "सार्वभौमिक आधारभूत साक्षरता प्राप्त करेके लक्ष्य वर्ष 2025 बा।" },
      { en: "Teachers should use activity-based learning, not rote memorisation, in early grades.", hi: "शिक्षकों को प्रारंभिक कक्षाओं में रटने के बजाय गतिविधि-आधारित शिक्षण का उपयोग करना चाहिए।", br: "शिक्षक के प्रारंभिक कक्षा में रटने के बजाय गतिविधि-आधारित शिक्षण के उपयोग करे के चाहीं।" },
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
    videoUrl: "",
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
    lessonPoints: [
      { en: "NEP 2020 says instruction should be in the mother tongue up to at least Grade 5, preferably Grade 8.", hi: "NEP 2020 कहता है कि शिक्षण कम से कम ग्रेड 5 तक, तकनीकी रूप से ग्रेड 8 तक मातृभाषा में होना चाहिए।", br: "NEP 2020 कहत बाड़ी कि शिक्षण कम से कम ग्रेड 5 तक, पसंदीदा रूप से ग्रेड 8 तक मातृभाषा में होखे के चाहीं।" },
      { en: "Children learn better and faster when taught in their home language.", hi: "बच्चे अपनी घर की भाषा में पढ़ाए जाने पर बेहतर और तेजी से सीखते हैं।", br: "बच्चा अपने घर के भाषा में पढ़ावल जाए पर बेहतर आ तेजी से सीखत बाड़े।" },
      { en: "Three languages will be taught, but no state will force a specific language on another state.", hi: "तीन भाषाएं पढ़ाई जाएंगी, लेकिन कोई राज्य किसी अन्य राज्य पर भाषा थोप नहीं सकेगा।", br: "तीन भाषा पढ़ावल जाई, लेकिन कवनो राज्य दूसरे राज्य पर भाषा थोप नहीं सकी।" },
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
    videoUrl: "",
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
    lessonPoints: [
      { en: "NEP 2020 shifts assessment from rote memorisation to understanding and application.", hi: "NEP 2020 मूल्यांकन को रटने से समझ और अनुप्रयोग की ओर बदलता है।", br: "NEP 2020 मूल्यांकन के रटने से समझ आ अनुप्रयोग की ओर बदलत बा।" },
      { en: "Board exams will be held twice a year to reduce pressure.", hi: "दबाव कम करने के लिए बोर्ड परीक्षाएं साल में दो बार होंगी।", br: "दबाव कम करे खातिर बोर्ड परीक्षा साल में दू बार होई।" },
      { en: "Students can keep their best score — no penalty for retaking.", hi: "छात्र अपना सर्वश्रेष्ठ स्कोर रख सकते हैं — दोबारा देने पर कोई दंड नहीं।", br: "छात्र अपना सबसे अच्छा स्कोर रखि सकत बाड़े — दोबारा देवे पर कवनो दंड नइखे।" },
      { en: "Assessment will focus on higher-order skills like analysis and critical thinking.", hi: "मूल्यांकन विश्लेषण और महत्वपूर्ण सोच जैसे उच्च-स्तरीय कौशल पर केंद्रित होगा।", br: "मूल्यांकन विश्लेषण आ क्रिटिकल सोच जइसन उच्च-स्तरीय कौशल पर केंद्रित होई।" },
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
    videoUrl: "",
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
    lessonPoints: [
      { en: "NEP 2020 aims for 100% Gross Enrolment Ratio in school education by 2035.", hi: "NEP 2020 का लक्ष्य 2035 तक स्कूली शिक्षा में 100% सकल नामांकन अनुपात है।", br: "NEP 2020 के लक्ष्य 2035 तक स्कूली शिक्षा में 100% सकल नामांकन अनुपात बा।" },
      { en: "Special focus on children from marginalised communities, girls, and rural areas.", hi: "वंचित समुदायों, लड़कियों और ग्रामीण क्षेत्रों के बच्चों पर विशेष ध्यान।", br: "वंचित समुदाय, लड़की आ ग्रामीण इलाका के बच्चा पर विशेष ध्यान।" },
      { en: "Children with disabilities will get equal access through inclusive classrooms.", hi: "विकलांग बच्चों को समावेशी कक्षाओं के माध्यम से समान पहुंच मिलेगी।", br: "विकलांग बच्चा के समावेशी कक्षा के माध्यम से समान पहुंच मिली।" },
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
    videoUrl: "",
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
    lessonPoints: [
      { en: "The new minimum qualification is a 4-year integrated B.Ed programme.", hi: "न्यूनतम योग्यता 4-वर्षीय एकीकृत बी.एड कार्यक्रम है।", br: "न्यूनतम योग्यता 4-वर्षीय एकीकृत बी.एड कार्यक्रम बा।" },
      { en: "Teachers will receive continuous professional development throughout their career.", hi: "शिक्षकों को अपने करियर में निरंतर पेशेवर विकास मिलेगा।", br: "शिक्षक के अपने करियर में लगातार पेशेवर विकास मिली।" },
      { en: "NCTE will regulate teacher education as a professional body.", hi: "NCTE एक पेशेवर निकाय के रूप में शिक्षक शिक्षा को विनियमित करेगा।", br: "NCTE एगो पेशेवर निकाय के रूप में शिक्षक शिक्षा के विनियमित करी।" },
      { en: "A national mission will help teachers use better teaching methods.", hi: "एक राष्ट्रीय मिशन शिक्षकों को बेहतर शिक्षण विधियों का उपयोग करने में मदद करेगा।", br: "एगो राष्ट्रीय मिशन शिक्षक के बेहतर शिक्षण विधि के उपयोग करे में मदद करी।" },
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
    videoUrl: "",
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
    lessonPoints: [
      { en: "NEP 2020 replaces the old 10+2 structure with a new 5+3+3+4 structure.", hi: "NEP 2020 पुरानी 10+2 रचना को नई 5+3+3+4 रचना से बदलता है।", br: "NEP 2020 पुरानी 10+2 रचना के नई 5+3+3+4 रचना से बदलत बा।" },
      { en: "The new structure covers ages 3-18 years (preschool through Grade 12).", hi: "नई रचना 3-18 वर्ष की आयु को कवर करती है (प्री-स्कूल से ग्रेड 12 तक)।", br: "नई रचना 3-18 वर्ष के उम्र को कवर करत बा (प्री-स्कूल से ग्रेड 12 तक)।" },
      { en: "The 4 stages are: Foundational (5 yrs), Preparatory (3 yrs), Middle (3 yrs), Secondary (4 yrs).", hi: "4 चरण हैं: आधारभूत (5 वर्ष), तैयारी (3 वर्ष), मध्य (3 वर्ष), माध्यमिक (4 वर्ष)।", br: "4 चरण बा: आधारभूत (5 वर्ष), तैयारी (3 वर्ष), मध्य (3 वर्ष), माध्यमिक (4 वर्ष)।" },
      { en: "Anganwadi centres will be integrated into the school system for early education.", hi: "आंगनवाड़ी केंद्र शुरुआती शिक्षा के लिए स्कूल प्रणाली में एकीकृत होंगे।", br: "आंगनवाड़ी केंद्र शुरुआती शिक्षा खातिर स्कूल सिस्टम में एकीकृत होई।" },
    ],
  },
];

export function getModuleTitle(mod: Module, lang: Language): string {
  if (lang === "hi") return mod.titleHi;
  if (lang === "br") return mod.titleBr;
  return mod.title;
}

export function getLessonPoint(point: LessonPoint, lang: Language): string {
  if (lang === "hi") return point.hi;
  if (lang === "br") return point.br;
  return point.en;
}

export function getModule(id: string): Module | undefined {
  return MODULES.find((m) => m.id === id);
}