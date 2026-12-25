export type StreamKey = 'all' | 'science' | 'arts' | 'commerce' | 'skills';

export interface CourseItem {
  id: string;
  title: string;
  level: 'Undergraduate' | 'Postgraduate' | 'Diploma & Certificate';
  stream: Exclude<StreamKey, 'all'>;
  duration: string;
  description: string;
  departments: string[];
}

export interface DepartmentGroup {
  stream: Exclude<StreamKey, 'all'>;
  label: string;
  summary: string;
  departments: string[];
}

export interface FacilityItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  span?: 'wide' | 'normal';
}

export interface EventItem {
  id: string;
  title: string;
  category: 'Cultural' | 'Academic' | 'Sports & Service';
  schedule: string;
  description: string;
}

export interface GallerySlot {
  id: string;
  title: string;
  caption: string;
  aspect: '16:9' | '4:3';
  recommended: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  detail: string;
}

export const COLLEGE_INFO = {
  shortName: 'Vivekanand College',
  fullName: 'Vivekanand Arts, Sardar Dalipsingh Commerce and Science College',
  city: 'Chhatrapati Sambhajinagar',
  legacyCity: 'Aurangabad',
  state: 'Maharashtra, India',
  established: 1971,
  founder: "Late Pandharinath Patil alias 'Bhau'",
  trust: 'Vivekanand Shikshan Sanstha',
  affiliation: 'Dr. Babasaheb Ambedkar Marathwada University (BAMU)',
  principal: 'Dr. D. R. Shengule',
  accreditation: 'NAAC Accredited · ISO 9001:2015 Certified · UGC CPE Status',
  campusArea: '4 Acres',
  addressLine1: 'Samarth Nagar, near Kranti Chowk Police Station',
  addressLine2: 'Chhatrapati Sambhajinagar (Aurangabad), Maharashtra – 431001, India',
  phones: ['0240-2365802', '0240-2365801', '0240-2365800'],
  emails: ['info@vivekanandcollege.edu.in', 'principal@vivekanandcollege.edu.in'],
  website: 'https://www.vivekanandcollege.edu.in',
  websiteDisplay: 'www.vivekanandcollege.edu.in',
  coordinates: {
    lat: 19.8789,
    lng: 75.3248,
    display: '19.8789° N, 75.3248° E',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Vivekanand+Arts+Sardar+Dalipsingh+Commerce+and+Science+College+Samarth+Nagar+Aurangabad',
  vision:
    'To prepare new generations to pursue their aspirations and enable them to contribute meaningfully towards society.',
  mission: [
    'Educate students to the highest level of achievement to make them employable and capable entrepreneurs.',
    'Create pathways assisting students in reaching educational goals through sustained capacity-building support.',
    'Equip students with practical competencies through specialized, skill-oriented programs aligned with modern industry.',
  ],
};

export const KEY_METRICS = [
  { value: '1971', label: 'Year Established', detail: 'Founded by Vivekanand Shikshan Sanstha' },
  { value: '4 Acres', label: 'Urban Campus', detail: 'Samarth Nagar, Chhatrapati Sambhajinagar' },
  { value: '20+', label: 'Academic Departments', detail: 'Arts, Commerce, Science & Skill Units' },
  { value: 'BAMU', label: 'University Affiliation', detail: 'ISO 9001:2015 · NAAC Accredited' },
];

export const HISTORY_MILESTONES: MilestoneItem[] = [
  {
    year: '1971',
    title: 'Foundation of Vivekanand College',
    detail:
      "Established in Samarth Nagar by visionary educationist Late Pandharinath Patil alias 'Bhau' under Vivekanand Shikshan Sanstha to expand higher education access across Marathwada.",
  },
  {
    year: 'Multi-Faculty',
    title: 'Expansion into Arts, Commerce & Science',
    detail:
      'Built comprehensive undergraduate and postgraduate programs serving learners from Chhatrapati Sambhajinagar, Jalna, Beed, Buldhana, and surrounding rural districts.',
  },
  {
    year: 'Recognition',
    title: 'NAAC, UGC CPE & ISO Certification',
    detail:
      'Earned NAAC accreditation, recognition as a College with Potential for Excellence by the UGC, and ISO 9001:2015 quality certification for academic governance.',
  },
  {
    year: 'Present',
    title: 'Skill-First & NEP-2020 Readiness',
    detail:
      'Integrating digital computing labs, vocational courses, research facilities, competitive exam coaching (MPSC/UPSC), and NEP-2020 academic workshops.',
  },
];

export const DEPARTMENT_GROUPS: DepartmentGroup[] = [
  {
    stream: 'science',
    label: 'Science & Technology',
    summary: 'Foundational sciences paired with computing, life sciences, and applied research laboratories.',
    departments: [
      'Physics',
      'Chemistry',
      'Mathematics',
      'Botany',
      'Zoology',
      'Computer Science',
      'Biotechnology & Microbiology',
      'Dairy Science & Technology',
    ],
  },
  {
    stream: 'arts',
    label: 'Humanities & Arts',
    summary: 'Languages, social sciences, public policy, behavioral studies, and performing arts.',
    departments: [
      'English',
      'Marathi',
      'Hindi',
      'History',
      'Political Science',
      'Economics',
      'Public Administration',
      'Sociology',
      'Psychology',
      'Music',
    ],
  },
  {
    stream: 'commerce',
    label: 'Commerce & Management',
    summary: 'Accounting, corporate finance, taxation, entrepreneurship, and business administration.',
    departments: [
      'Department of Commerce',
      'Business Administration (BBA)',
      'Computer Applications (BCA)',
      'Management Studies',
    ],
  },
  {
    stream: 'skills',
    label: 'Skill & Support Units',
    summary: 'Co-curricular leadership, employability training, athletic conditioning, and community service.',
    departments: [
      'Community College & Skill Development Cell',
      'National Cadet Corps (NCC)',
      'National Service Scheme (NSS)',
      'Sports & Physical Education',
      'Competitive Exam Guidance (MPSC / UPSC)',
    ],
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'bsc-general',
    title: 'B.Sc. (Core Sciences)',
    level: 'Undergraduate',
    stream: 'science',
    duration: '3 Years',
    description:
      'Core scientific foundations in Physics, Chemistry, Mathematics, Botany, and Zoology supported by dedicated practical laboratories.',
    departments: ['Physics', 'Chemistry', 'Mathematics', 'Botany', 'Zoology'],
  },
  {
    id: 'bsc-cs',
    title: 'B.Sc. Computer Science & IT',
    level: 'Undergraduate',
    stream: 'science',
    duration: '3 Years',
    description:
      'Software engineering, data structures, database systems, and web technologies delivered inside networked computing labs.',
    departments: ['Computer Science'],
  },
  {
    id: 'bsc-bio',
    title: 'B.Sc. Biotechnology, Microbiology & Dairy Science',
    level: 'Undergraduate',
    stream: 'science',
    duration: '3 Years',
    description:
      'Applied biological sciences focusing on microbial analysis, molecular techniques, and regional dairy technology.',
    departments: ['Biotechnology & Microbiology', 'Dairy Science & Technology'],
  },
  {
    id: 'msc',
    title: 'M.Sc. Postgraduate Specializations',
    level: 'Postgraduate',
    stream: 'science',
    duration: '2 Years',
    description:
      'Advanced postgraduate study and research projects guided by faculty and supported by the Central Research Facility.',
    departments: ['Physics', 'Chemistry', 'Computer Science', 'Biotechnology & Microbiology'],
  },
  {
    id: 'ba',
    title: 'B.A. (Humanities & Social Sciences)',
    level: 'Undergraduate',
    stream: 'arts',
    duration: '3 Years',
    description:
      'Interdisciplinary undergraduate degree across languages, economics, governance, psychology, history, sociology, and music.',
    departments: ['English', 'Marathi', 'Hindi', 'History', 'Economics', 'Psychology'],
  },
  {
    id: 'ma',
    title: 'M.A. Postgraduate Programs',
    level: 'Postgraduate',
    stream: 'arts',
    duration: '2 Years',
    description:
      'In-depth postgraduate scholarship in literature, public administration, political science, history, and economics.',
    departments: ['English', 'Marathi', 'Political Science', 'Public Administration', 'Economics'],
  },
  {
    id: 'bcom',
    title: 'B.Com. (Commerce & Accountancy)',
    level: 'Undergraduate',
    stream: 'commerce',
    duration: '3 Years',
    description:
      'Comprehensive training in financial accounting, auditing, corporate law, banking, and Indian economic policy.',
    departments: ['Department of Commerce'],
  },
  {
    id: 'bba-bca',
    title: 'BBA & BCA Programs',
    level: 'Undergraduate',
    stream: 'commerce',
    duration: '3 Years',
    description:
      'Career-focused undergraduate programs blending business management leadership with modern software applications.',
    departments: ['Business Administration (BBA)', 'Computer Applications (BCA)'],
  },
  {
    id: 'mcom-mms',
    title: 'M.Com. & Management Studies (MMS)',
    level: 'Postgraduate',
    stream: 'commerce',
    duration: '2 Years',
    description:
      'Postgraduate commerce and management curricula preparing graduates for financial analysis, corporate roles, and entrepreneurship.',
    departments: ['Department of Commerce', 'Management Studies'],
  },
  {
    id: 'bvoc-diploma',
    title: 'B.Voc., Diploma & Skill Certificates',
    level: 'Diploma & Certificate',
    stream: 'skills',
    duration: '6 Months – 3 Years',
    description:
      'Short-term professional certifications and vocational degree tracks designed under the Community College & Skill Development Cell.',
    departments: ['Community College & Skill Development Cell'],
  },
  {
    id: 'mpsc-upsc',
    title: 'Competitive Examination Guidance',
    level: 'Diploma & Certificate',
    stream: 'skills',
    duration: 'Ongoing Cohort',
    description:
      'Structured mentoring, current affairs briefings, and reading room access supporting aspirants preparing for MPSC and UPSC exams.',
    departments: ['Competitive Exam Guidance (MPSC / UPSC)'],
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'library',
    index: '01',
    title: 'Central & Departmental Libraries',
    subtitle: 'Print Archive & Digital Resources',
    description:
      'A rich central library complemented by specialized departmental collections serving undergraduate, postgraduate, and research scholars.',
    highlights: ['Extensive Textbooks & Reference Works', 'Academic Journals & Periodicals', 'Digital Databases & Reading Room'],
    span: 'wide',
  },
  {
    id: 'labs',
    index: '02',
    title: 'Science & Computing Laboratories',
    subtitle: 'Hands-On Practical Infrastructure',
    description:
      'Updated laboratories for Physics, Chemistry, Life Sciences, Dairy Science, and Computer Science outfitted with internet-connected systems.',
    highlights: ['Dedicated IT & Coding Labs', 'Biotech & Microbiology Units', 'ICT-Enabled Smart Classrooms'],
  },
  {
    id: 'research',
    index: '03',
    title: 'Central Research Facility',
    subtitle: 'Faculty & Student Inquiry',
    description:
      'Dedicated institutional research setup enabling project guidance, experimental analysis, and scholarly publication across streams.',
    highlights: ['Postgraduate Research Support', 'Interdisciplinary Seminars', 'Academic Mentorship'],
  },
  {
    id: 'auditorium',
    index: '04',
    title: 'Auditorium & Seminar Halls',
    subtitle: 'Conferences & Cultural Stage',
    description:
      'Multi-purpose gathering halls designed for national seminars, NEP-2020 workshops, guest lectures, and annual cultural programs.',
    highlights: ['Multi-Purpose Main Hall', 'Guest Lecture Venues', 'Acoustic Presentation Setup'],
  },
  {
    id: 'sports',
    index: '05',
    title: 'Sports Ground & Indoor Arena',
    subtitle: 'Athletics & Physical Education',
    description:
      'Spacious campus playground supporting team conditioning and inter-collegiate tournaments across outdoor and indoor disciplines.',
    highlights: ['Cricket & Football Field', 'Volleyball, Kabaddi & Kho-Kho', 'Indoor Table Activities'],
    span: 'wide',
  },
  {
    id: 'support',
    index: '06',
    title: 'Campus Utilities & Student Cells',
    subtitle: 'Welfare, Career & Safety',
    description:
      'Holistic student support infrastructure ensuring a safe, inclusive, and career-oriented campus experience every day.',
    highlights: ['Placement & Career Cell', 'Canteen & First-Aid Support', 'Anti-Ragging & Grievance Cells'],
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'annual-gathering',
    title: 'Annual Social Gathering & Youth Festivals',
    category: 'Cultural',
    schedule: 'Annual Calendar',
    description:
      'Campus-wide celebration showcasing music, theatre, dance, literary competitions, and student creative performances.',
  },
  {
    id: 'theatre-camp',
    title: 'Dance & Acting Training Camps',
    category: 'Cultural',
    schedule: 'Semester Workshops',
    description:
      'Dedicated training sessions nurturing stagecraft, classical and contemporary expression, and university-level representation.',
  },
  {
    id: 'nep-seminars',
    title: 'National Seminars & NEP-2020 Workshops',
    category: 'Academic',
    schedule: 'Quarterly Series',
    description:
      'Conferences and faculty-student dialogues examining curriculum modernization, multidisciplinary learning, and regional research.',
  },
  {
    id: 'guest-lectures',
    title: 'Guest Lectures & Soft-Skills Drives',
    category: 'Academic',
    schedule: 'Monthly Sessions',
    description:
      'Interactive talks by industry leaders, alumni, and scholars paired with personality development and employability bootcamps.',
  },
  {
    id: 'ncc-nss',
    title: 'NCC Parades & NSS Community Camps',
    category: 'Sports & Service',
    schedule: 'Year-Round Initiatives',
    description:
      'Leadership training, civic outreach, blood donation drives, environmental cleanliness campaigns, and rural development camps.',
  },
  {
    id: 'intercollegiate-sports',
    title: 'Inter-Collegiate Athletic Tournaments',
    category: 'Sports & Service',
    schedule: 'Sports Season',
    description:
      'Competitive trials and university-level meets in cricket, kabaddi, kho-kho, volleyball, football, and track events.',
  },
];

export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: 'aerial-hero',
    title: 'Aerial Campus View',
    caption: 'Primary drone/aerial photograph used in Scene 2 holographic reconstruction and the homepage hero.',
    aspect: '16:9',
    recommended: '1920×1080 or higher · Drone / Wide shot',
  },
  {
    id: 'main-building',
    title: 'Main Academic Building',
    caption: 'Entrance facade and courtyard at Samarth Nagar campus.',
    aspect: '4:3',
    recommended: 'Upload actual campus photograph',
  },
  {
    id: 'central-library',
    title: 'Central Library & Reading Hall',
    caption: 'Print stacks, reference desk, and digital study terminals.',
    aspect: '4:3',
    recommended: 'Upload actual library photograph',
  },
  {
    id: 'science-labs',
    title: 'Science & Computer Laboratories',
    caption: 'Practical lab benches and networked computing suites.',
    aspect: '4:3',
    recommended: 'Upload actual laboratory photograph',
  },
  {
    id: 'auditorium-hall',
    title: 'Auditorium & Seminar Hall',
    caption: 'Stage for national conferences, workshops, and youth festivals.',
    aspect: '4:3',
    recommended: 'Upload actual auditorium photograph',
  },
  {
    id: 'sports-ground',
    title: 'Campus Playground & Athletics',
    caption: 'Outdoor ground hosting cricket, kabaddi, kho-kho, and NCC drills.',
    aspect: '4:3',
    recommended: 'Upload actual playground photograph',
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Check Eligibility',
    detail: 'UG candidates require 10+2 (HSC) or equivalent in the relevant stream. PG candidates require a recognized Bachelor’s degree.',
  },
  {
    step: '02',
    title: 'Submit Application',
    detail: 'Apply through the college admission portal or campus office according to the Dr. Babasaheb Ambedkar Marathwada University schedule.',
  },
  {
    step: '03',
    title: 'Merit-Based Selection',
    detail: 'Seat allocation is strictly merit-based, evaluated from qualifying examination marks and applicable Maharashtra reservation norms.',
  },
  {
    step: '04',
    title: 'Verify & Enroll',
    detail: 'Complete original document verification at the Samarth Nagar campus office and confirm fee submission to finalize enrollment.',
  },
];

export const PROGRAM_OPTIONS = [
  'B.Sc. Computer Science & IT',
  'B.Sc. (Core Sciences)',
  'B.Sc. Biotechnology / Microbiology / Dairy Science',
  'B.A. (Humanities & Social Sciences)',
  'B.Com. (Commerce & Accountancy)',
  'BBA (Business Administration)',
  'BCA (Computer Applications)',
  'B.Voc. / Diploma / Skill Certificate',
  'M.Sc. Postgraduate',
  'M.A. Postgraduate',
  'M.Com. / MMS Postgraduate',
];
