export interface LeadershipMember {
  name: string;
  nameAr: string;
  role: string;
  roleAr: string;
  avatar?: string;
}

export interface ActivityTrack {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  lead: string;
  leadAr: string;
  iconName?: string;
}

export interface RecruitmentRole {
  id: string;
  title: string;
  titleAr: string;
  track: string;
  trackAr: string;
  commitment: string;
  commitmentAr: string;
  deadline: string;
  requirements: string[];
  requirementsAr: string[];
}

export interface Organization {
  slug: string;
  name: string;
  nameAr: string;
  university: string;
  universityAr: string;
  universitySlug: string;
  category: string;
  categoryAr: string;
  founded: number;
  members: number;
  eventsCount: number;
  accreditationId: string;
  description: string;
  descriptionAr: string;
  aboutLong?: string;
  aboutLongAr?: string;
  recruitmentOpen: boolean;
  leadership: LeadershipMember[];
  initiatives: Array<{
    title: string;
    titleAr: string;
    desc: string;
    descAr: string;
  }>;
  tracks: ActivityTrack[];
  openRoles: RecruitmentRole[];
}

export interface EventItem {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  hostClub: string;
  hostClubAr: string;
  hostSlug: string;
  university: string;
  universityAr: string;
  universitySlug: string;
  category: string;
  categoryAr: string;
  date: string;
  time: string;
  location: string;
  locationAr: string;
  capacity: number;
  remainingSeats: number;
  status: 'open' | 'upcoming' | 'soldOut' | 'past';
  format: 'on-campus' | 'virtual';
  description: string;
  descriptionAr: string;
  agenda: Array<{
    time: string;
    title: string;
    titleAr: string;
  }>;
  speakers?: Array<{
    name: string;
    nameAr: string;
    role: string;
    roleAr: string;
    org: string;
    orgAr: string;
  }>;
}

export interface UniversityItem {
  slug: string;
  name: string;
  nameAr: string;
  governorate: string;
  governorateAr: string;
  founded: number;
  activeClubs: number;
  totalStudents: number;
  description: string;
  descriptionAr: string;
  coordinates: [number, number]; // [lng, lat]
  weeklyActivityVolume: number;
}

export interface BuildingPlacement {
  id: string;
  activitySlug: string;
  activityName: string;
  activityNameAr: string;
  category: string;
  categoryAr: string;
  universitySlug: string;
  universityName: string;
  universityNameAr: string;
  coordinates: [number, number]; // [lng, lat]
  membersCount: number;
  heightTier: 'small' | 'medium' | 'tall'; // <300: small, 300-800: medium, 800+: tall
  hasLitWindows: boolean; // Events happening in next 14 days
  hasRoofFlag: boolean; // Open recruitment applications
  hasBrassPlaque: boolean; // Verified activity
  isFaded: boolean; // Inactive for 90+ days
  nextEventTitle?: string;
  nextEventTitleAr?: string;
  nextEventDate?: string;
  accreditationId: string;
}

export const UNIVERSITIES: UniversityItem[] = [
  {
    slug: 'cairo-university',
    name: 'Cairo University',
    nameAr: 'جامعة القاهرة',
    governorate: 'Giza',
    governorateAr: 'الجيزة',
    founded: 1908,
    activeClubs: 38,
    totalStudents: 260000,
    coordinates: [31.2069, 30.0263],
    weeklyActivityVolume: 92,
    description: 'Egypt’s premier public university with historic student representation and nationally recognized technical societies.',
    descriptionAr: 'أم الجامعات المصرية وصاحبة أعرق تاريخ في التمثيل الطلابي والجمعيات العلمية والنقابية.',
  },
  {
    slug: 'ain-shams-university',
    name: 'Ain Shams University',
    nameAr: 'جامعة عين شمس',
    governorate: 'Cairo',
    governorateAr: 'القاهرة',
    founded: 1950,
    activeClubs: 32,
    totalStudents: 210000,
    coordinates: [31.2858, 30.0768],
    weeklyActivityVolume: 84,
    description: 'Renowned academic center producing internationally acclaimed social entrepreneurship and collegiate research teams.',
    descriptionAr: 'صرح أكاديمي رائد في ريادة الأعمال المجتمعية والمنافسات الطلابية الدولية.',
  },
  {
    slug: 'the-american-university-in-cairo',
    name: 'The American University in Cairo',
    nameAr: 'الجامعة الأمريكية بالقاهرة',
    governorate: 'Cairo',
    governorateAr: 'القاهرة',
    founded: 1919,
    activeClubs: 24,
    totalStudents: 7000,
    coordinates: [31.4988, 30.0194],
    weeklyActivityVolume: 78,
    description: 'Global liberal arts campus with dynamic civic engagement and student leadership forums.',
    descriptionAr: 'مؤسسة أكاديمية ذات حضور دولي وبيئة نشطة في مجالات العمل المدني والمحاكاة الدبلوماسية.',
  },
  {
    slug: 'alexandria-university',
    name: 'Alexandria University',
    nameAr: 'جامعة الإسكندرية',
    governorate: 'Alexandria',
    governorateAr: 'الإسكندرية',
    founded: 1938,
    activeClubs: 29,
    totalStudents: 185000,
    coordinates: [29.9194, 31.2078],
    weeklyActivityVolume: 74,
    description: 'Mediterranean research hub celebrated for automotive engineering and maritime student innovation.',
    descriptionAr: 'قطب أكاديمي وبحثي متميز في الهندسة الميكانيكية وابتكارات النقل والتصنيع.',
  },
];

export const ORGANIZATIONS: Organization[] = [
  {
    slug: 'ieee-cairo',
    name: 'IEEE Cairo University Student Branch',
    nameAr: 'فرع معهد مهندسي الكهرباء والإلكترونيات بجامعة القاهرة',
    university: 'Cairo University',
    universityAr: 'جامعة القاهرة',
    universitySlug: 'cairo-university',
    category: 'Engineering & Technology',
    categoryAr: 'الهندسة والابتكار',
    founded: 1998,
    members: 840,
    eventsCount: 36,
    accreditationId: 'ACCR-CU-2024-001',
    description: 'Leading student branch organizing technical schools, robotics summits, and collegiate engineering challenges.',
    descriptionAr: 'فرع طلابي رائد في تنظيم المدارس التقنية، ومسابقات الروبوتات والأنظمة المدمجة، والملتقيات الهندسية الجامعية.',
    aboutLong: 'Established in 1998 at Cairo University Faculty of Engineering, IEEE CUSB is one of the oldest and largest IEEE student branches in the Middle East. The branch bridges the gap between academic curricula and industrial applications through structured workshops, international hackathons, and regional tech symposia.',
    aboutLongAr: 'تأسس فرع معهد مهندسي الكهرباء والإلكترونيات بكلية الهندسة جامعة القاهرة عام 1998، ويعد من أقدم وأكبر الفروع الطلابية في المنطقة. يعمل الكيان على سد الفجوة بين المناهج الأكاديمية واحتياجات الصناعة عبر ورش عمل مكثفة ومسابقات هندسية ومؤتمرات تقنية سنوية.',
    recruitmentOpen: true,
    leadership: [
      { name: 'Kareem Khaled', nameAr: 'كريم خالد', role: 'Branch Chair', roleAr: 'رئيس الفرع الطلابي' },
      { name: 'Nour El-Din Mostafa', nameAr: 'نور الدين مصطفى', role: 'Vice Chair', roleAr: 'نائب الرئيس' },
      { name: 'Salma El-Mahdy', nameAr: 'سلمى المهدي', role: 'Technical Lead', roleAr: 'رئيس اللجنة التقنية' },
      { name: 'Youssef El-Deeb', nameAr: 'يوسف الديب', role: 'Logistics Director', roleAr: 'مسؤول العمليات الميدانية' },
    ],
    initiatives: [
      {
        title: 'Minds In Automation School',
        titleAr: 'مدرسة العقول المؤتمتة',
        desc: 'Term-long intensive tracks covering microcontrollers and industrial automation.',
        descAr: 'مسارات مكثفة تمتد لفصل دراسي كامل في المتحكمات الدقيقة والأنظمة الصناعية.',
      },
      {
        title: 'CubeSat Collegiate Challenge',
        titleAr: 'تحدي الأقمار الاصطناعية المصغرة',
        desc: 'Inter-university engineering contest for microsatellite subsystem modeling.',
        descAr: 'منافسة هندسية بين الجامعات لتصميم وتطوير النظم الفرعية للأقمار الصناعية المصغرة.',
      },
    ],
    tracks: [
      {
        id: 'track-embedded',
        name: 'Embedded Systems & Robotics',
        nameAr: 'الأنظمة المدمجة والروبوتات',
        description: 'Microcontroller architecture, RTOS, PCB layout design, and sensor integration.',
        descriptionAr: 'معمارية المتحكمات الدقيقة، وأنظمة التشغيل الزمنية، وتصميم الدوائر المطبوعة.',
        lead: 'Salma El-Mahdy',
        leadAr: 'سلمى المهدي',
      },
      {
        id: 'track-ai-iot',
        name: 'Artificial Intelligence & IoT',
        nameAr: 'الذكاء الاصطناعي وإنترنت الأشياء',
        description: 'Edge computing, computer vision for automated systems, and wireless node protocols.',
        descriptionAr: 'الحوسبة الطرفية، والرؤية الحاسوبية للأنظمة الذكية، وبروتوكولات الشبكات اللاسلكية.',
        lead: 'Amr El-Gohary',
        leadAr: 'عمرو الجوهري',
      },
      {
        id: 'track-operations',
        name: 'Logistics & Event Operations',
        nameAr: 'اللوجستيات وإدارة العمليات',
        description: 'Venue management, protocol compliance, campus permits, and crowd flow governance.',
        descriptionAr: 'إدارة وتجهيز القاعات، والتصاريح الجامعية، وتنظيم حركة الحشود الميدانية.',
        lead: 'Youssef El-Deeb',
        leadAr: 'يوسف الديب',
      },
      {
        id: 'track-media',
        name: 'Visual Identity & Publications',
        nameAr: 'الهوية البصرية والتوثيق',
        description: 'Brand continuity, typography, event photography, and technical journals.',
        descriptionAr: 'الحفاظ على اتساق الهوية البصرية، وتوثيق الأنشطة، وإصدار النشرات العلمية.',
        lead: 'Mariam El-Shazly',
        leadAr: 'مريم الشاذلي',
      },
    ],
    openRoles: [
      {
        id: 'role-1',
        title: 'Junior Embedded Instructor',
        titleAr: 'مدرب أنظمة مدمجة ومتحكمات',
        track: 'Embedded Systems & Robotics',
        trackAr: 'الأنظمة المدمجة والروبوتات',
        commitment: '6 hours / week',
        commitmentAr: '6 ساعات أسبوعيا',
        deadline: '2026-11-25',
        requirements: ['C/C++ proficiency', 'Experience with ARM Cortex microcontrollers', 'Public speaking ability'],
        requirementsAr: ['إتقان لغة C/C++', 'خبرة عملية في التعامل مع متحكمات ARM Cortex', 'مهارات تواصل وإلقاء جماهيري'],
      },
      {
        id: 'role-2',
        title: 'Campus Logistics Officer',
        titleAr: 'مسؤول تنظيم وميدان بالحرم الجامعي',
        track: 'Logistics & Event Operations',
        trackAr: 'اللوجستيات وإدارة العمليات',
        commitment: '8 hours / week',
        commitmentAr: '8 ساعات أسبوعيا',
        deadline: '2026-11-28',
        requirements: ['Registered engineering student', 'Leadership & crisis resolution', 'Familiarity with youth welfare protocol'],
        requirementsAr: ['طالب مقيد بكلية الهندسة', 'القدرة على حل المشكلات تحت الضغط', 'الإلمام بإجراءات رعاية الشباب'],
      },
    ],
  },
  {
    slug: 'enactus-ainshams',
    name: 'Enactus Ain Shams',
    nameAr: 'إناكتس عين شمس',
    university: 'Ain Shams University',
    universityAr: 'جامعة عين شمس',
    universitySlug: 'ain-shams-university',
    category: 'Social Enterprise',
    categoryAr: 'ريادة الأعمال والمجتمع',
    founded: 2004,
    members: 620,
    eventsCount: 24,
    accreditationId: 'ACCR-ASU-2024-014',
    description: 'Student-led social innovation team building scalable entrepreneurial solutions with measurable community impact.',
    descriptionAr: 'فريق طلابي للابتكار الاجتماعي وتأسيس مشروعات ريادية ذات أثر تنموي مستدام تنافس دوليا.',
    aboutLong: 'Enactus Ain Shams is a world-champion university team that utilizes the power of entrepreneurial action to improve the quality of life for communities in need throughout Egypt.',
    aboutLongAr: 'إناكتس عين شمس هو فريق جامعي حائز على بطولات دولية، يهدف إلى تمكين المجتمعات المحلية عبر مشروعات ريادية تلتزم بالاستدامة البيئية والجدوى الاقتصادية.',
    recruitmentOpen: false,
    leadership: [
      { name: 'Youssef Mansour', nameAr: 'يوسف منصور', role: 'Team Leader', roleAr: 'قائد الفريق' },
      { name: 'Hania Rostom', nameAr: 'هانية رستم', role: 'Project Director', roleAr: 'مدير المشروعات' },
    ],
    initiatives: [
      {
        title: 'Eco-Filters Nile Project',
        titleAr: 'مشروع الفلاتر الحيوية',
        desc: 'Sustainable water treatment solutions manufactured from organic agricultural waste.',
        descAr: 'حلول مستدامة لمعالجة المياه تعتمد على معالجة المخلفات الزراعية وتدويرها محليا.',
      },
    ],
    tracks: [
      {
        id: 'track-research',
        name: 'Field Research & Product R&D',
        nameAr: 'البحث الميداني والتطوير التقني',
        description: 'Conducting demographic feasibility and lab testing prototypes.',
        descriptionAr: 'إجراء دراسات الجدوى الميدانية والاختبارات المعملية للمنتجات.',
        lead: 'Hania Rostom',
        leadAr: 'هانية رستم',
      },
    ],
    openRoles: [],
  },
  {
    slug: 'gdg-auc',
    name: 'Google Developer Student Clubs AUC',
    nameAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية',
    university: 'The American University in Cairo',
    universityAr: 'الجامعة الأمريكية بالقاهرة',
    universitySlug: 'the-american-university-in-cairo',
    category: 'Software & AI',
    categoryAr: 'البرمجيات والذكاء الاصطناعي',
    founded: 2019,
    members: 1150,
    eventsCount: 42,
    accreditationId: 'ACCR-AUC-2024-022',
    description: 'Developer university chapter dedicated to modern web architectures, machine learning, and campus open-source projects.',
    descriptionAr: 'مجتمع جامعي يهدف إلى تمكين الطلاب في تقنيات الحوسبة السحابية، وعلوم البيانات، والذكاء الاصطناعي.',
    aboutLong: 'GDSC AUC bridges collegiate coders with Google technologies and Silicon Valley engineering practices. We host weekly sprints, open-source cohorts, and hackathons.',
    aboutLongAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية هو ملتقى للطلبة الشغوفين بهندسة البرمجيات، يتيح لهم بناء تطبيقات حقيقية والمشاركة في هاكاثونات دولية تحت إشراف نخبة من الخبراء.',
    recruitmentOpen: true,
    leadership: [
      { name: 'Tarek Sherif', nameAr: 'طارق شريف', role: 'Chapter Lead', roleAr: 'قائد المجتمع' },
      { name: 'Laila Zahran', nameAr: 'ليلى زهران', role: 'Machine Learning Co-Lead', roleAr: 'مسؤول مسار تعلم الآلة' },
    ],
    initiatives: [
      {
        title: 'Solution Challenge Incubator',
        titleAr: 'حاضنة حلول أهداف التنمية المستدامة',
        desc: 'Mentorship and cloud credits for teams building apps that address regional sustainability goals.',
        descAr: 'برنامج إرشادي ودعم سحابي للفرق الطلابية التي تطور حلولا رقمية لخدمة المجتمع المحلي.',
      },
    ],
    tracks: [
      {
        id: 'track-web-cloud',
        name: 'Web Engineering & Cloud',
        nameAr: 'تطوير الويب والحوسبة السحابية',
        description: 'Next.js, distributed databases, cloud architecture, and microservices.',
        descriptionAr: 'أطر عمل الويب المتقدمة، وقواعد البيانات الموزعة، والحوسبة السحابية.',
        lead: 'Tarek Sherif',
        leadAr: 'طارق شريف',
      },
      {
        id: 'track-ml',
        name: 'Applied Machine Learning',
        nameAr: 'التعلم الآلي التطبيقي',
        description: 'Transformers, prompt engineering, data pipelines, and PyTorch models.',
        descriptionAr: 'نماذج التعلم العميق، ومعالجة اللغات الطبيعية، وأنابيب البيانات.',
        lead: 'Laila Zahran',
        leadAr: 'ليلى زهران',
      },
    ],
    openRoles: [
      {
        id: 'role-gdsc-1',
        title: 'Fullstack Mentor',
        titleAr: 'مرشد برمجة وتطوير ويب',
        track: 'Web Engineering & Cloud',
        trackAr: 'تطوير الويب والحوسبة السحابية',
        commitment: '5 hours / week',
        commitmentAr: '5 ساعات أسبوعيا',
        deadline: '2026-11-30',
        requirements: ['React/Next.js experience', 'TypeScript proficiency', 'Git workflow competence'],
        requirementsAr: ['خبرة جيدة في React أو Next.js', 'إتقان لغة TypeScript', 'التمكن من بيئة Git'],
      },
    ],
  },
  {
    slug: 'racing-alex',
    name: 'Alexandria University Racing Team',
    nameAr: 'فريق سباقات كلية الهندسة بجامعة الإسكندرية',
    university: 'Alexandria University',
    universityAr: 'جامعة الإسكندرية',
    universitySlug: 'alexandria-university',
    category: 'Automotive & Mechanical',
    categoryAr: 'الهندسة والميكانيكا',
    founded: 2012,
    members: 310,
    eventsCount: 18,
    accreditationId: 'ACCR-ALX-2024-005',
    description: 'Formula Student engineering society designing and manufacturing high-performance electric racing prototypes.',
    descriptionAr: 'فريق هندسي متخصص في تصميم وتصنيع سيارات السباق الكهربائية للمنافسة في مسابقات فورمولا الطلاب الدولية.',
    aboutLong: 'Alexandria Racing Team (AUR) designs, engineers, tests, and races single-seater prototype electric vehicles at Formula Student competitions worldwide.',
    aboutLongAr: 'فريق سباقات جامعة الإسكندرية هو فريق طلابي يعمل على تصميم وبناء سيارات سباق أحادية المقعد للمنافسة في سباقات فورمولا الطلاب العالمية، واضعا معايير عالية في الأمان والأداء.',
    recruitmentOpen: true,
    leadership: [
      { name: 'Ahmed El-Gazzar', nameAr: 'أحمد الجزار', role: 'Team Captain', roleAr: 'قائد الفريق' },
      { name: 'Omar Badr', nameAr: 'عمر بدر', role: 'Powertrain Director', roleAr: 'مدير منظومة الدفع' },
    ],
    initiatives: [
      {
        title: 'EV Chassis Optimization Challenge',
        titleAr: 'تطوير الهياكل الخفيفة للمركبات الكهربائية',
        desc: 'Carbon composite research initiative reducing curb weight for electric racecars.',
        descAr: 'مبادرة بحثية لتطوير الألياف الكربونية وخفض وزن المركبات الكهربائية المشاركة بالسباقات.',
      },
    ],
    tracks: [
      {
        id: 'track-powertrain',
        name: 'Electric Powertrain & Battery',
        nameAr: 'منظومة الدفع الكهربائي والبطاريات',
        description: 'High-voltage accumulator design, BMS telemetry, and electric motor control.',
        descriptionAr: 'تصميم حزم البطاريات ذات الجهد العالي، وأنظمة التحكم وإدارة الطاقة.',
        lead: 'Omar Badr',
        leadAr: 'عمر بدر',
      },
      {
        id: 'track-chassis',
        name: 'Aerodynamics & Chassis',
        nameAr: 'الديناميكا الهوائية وهيكل السيارة',
        description: 'CFD simulations, carbon fiber manufacturing, and suspension kinematics.',
        descriptionAr: 'محاكاة ديناميكا الموائع الحسابية، وتصنيع ألياف الكربون، وهندسة التعليق.',
        lead: 'Ahmed El-Gazzar',
        leadAr: 'أحمد الجزار',
      },
    ],
    openRoles: [
      {
        id: 'role-aur-1',
        title: 'Battery Thermal Modeling Specialist',
        titleAr: 'أخصائي نمذجة حرارية للبطاريات',
        track: 'Electric Powertrain & Battery',
        trackAr: 'منظومة الدفع الكهربائي والبطاريات',
        commitment: '10 hours / week',
        commitmentAr: '10 ساعات أسبوعيا',
        deadline: '2026-11-22',
        requirements: ['Thermodynamics & Heat Transfer course completed', 'MATLAB/Simulink or ANSYS experience'],
        requirementsAr: ['اجتياز مقررات الديناميكا الحرارية وانتقال الحرارة', 'خبرة في برامج MATLAB أو ANSYS'],
      },
    ],
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'e-1',
    slug: 'ai-hackathon-2026',
    name: 'Inter-University AI Hackathon 2026',
    nameAr: 'هاكاثون الذكاء الاصطناعي الجامعي 2026',
    hostClub: 'Google Developer Student Clubs AUC',
    hostClubAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية',
    hostSlug: 'gdg-auc',
    university: 'The American University in Cairo',
    universityAr: 'الجامعة الأمريكية بالقاهرة',
    universitySlug: 'the-american-university-in-cairo',
    category: 'Software',
    categoryAr: 'البرمجيات',
    date: '2026-11-20',
    time: '09:00 - 18:00',
    location: 'Bassily Auditorium, New Cairo Campus',
    locationAr: 'قاعة باسيلي الكبرى، حرم القاهرة الجديدة',
    capacity: 350,
    remainingSeats: 48,
    status: 'open',
    format: 'on-campus',
    description: 'A 48-hour competitive sprint uniting top software developers from across MENA universities to construct generative AI systems.',
    descriptionAr: 'سباق برمجي يمتد على مدار يومين يجمع نخبة مطوري البرمجيات من جامعات مصر والمنطقة لبناء نماذج ذكاء اصطناعي تطبيقية.',
    agenda: [
      { time: '09:00', title: 'Opening Keynote & Challenge Briefing', titleAr: 'الجلسة الافتتاحية وإعلان محاور التحدي' },
      { time: '11:00', title: 'Sprint Phase 1: Architecture & Data Pipeline', titleAr: 'مرحلة التطوير الأولى: البنية البيانية' },
      { time: '14:00', title: 'Mentorship Rounds with Industry Engineers', titleAr: 'جلسات التوجيه الفني مع مهندسي الشركات' },
      { time: '17:00', title: 'Final Prototype Evaluation & Demos', titleAr: 'العروض التقديمية والتقييم النهائي' },
    ],
    speakers: [
      { name: 'Dr. Aly Hegazy', nameAr: 'د. علي حجازي', role: 'Staff AI Researcher', roleAr: 'باحث رئيسي في الذكاء الاصطناعي', org: 'DeepMind MENA', orgAr: 'ديب مايند' },
      { name: 'Nadine El-Bably', nameAr: 'نادين البابلي', role: 'Head of Engineering', roleAr: 'مدير قطاع الهندسة', org: 'Swvl', orgAr: 'سويفل' },
    ],
  },
  {
    id: 'e-2',
    slug: 'industrial-summit-2026',
    name: 'Industrial Innovation Summit',
    nameAr: 'قمة الهندسة والابتكار الصناعي',
    hostClub: 'IEEE Cairo University',
    hostClubAr: 'فرع معهد مهندسي الكهرباء بالقاهرة',
    hostSlug: 'ieee-cairo',
    university: 'Cairo University',
    universityAr: 'جامعة القاهرة',
    universitySlug: 'cairo-university',
    category: 'Engineering',
    categoryAr: 'الهندسة',
    date: '2026-11-27',
    time: '10:00 - 16:30',
    location: 'Grand Celebration Hall, Faculty of Engineering',
    locationAr: 'قاعة الاحتفالات الكبرى، كلية الهندسة بالجيزة',
    capacity: 500,
    remainingSeats: 112,
    status: 'open',
    format: 'on-campus',
    description: 'An executive collegiate symposium presenting student research in clean power grids, robotics, and smart manufacturing.',
    descriptionAr: 'ملتقى هندسي جامع يستعرض الأبحاث والمشروعات الطلابية في مجالات الطاقة النظيفة والروبوتات الصناعية.',
    agenda: [
      { time: '10:00', title: 'Keynote: Regional Smart Grids Evolution', titleAr: 'الكلمة الرئيسية: مستقبل الشبكات الذكية' },
      { time: '12:00', title: 'Panel: Industry 4.0 in Egypt', titleAr: 'حلقة نقاشية: تطبيقات الثورة الصناعية الرابعة بمصر' },
      { time: '15:00', title: 'Student Research Project Showcase', titleAr: 'معرض الأبحاث الطلابية والمشروعات التطبيقية' },
    ],
    speakers: [
      { name: 'Eng. Hisham Fekry', nameAr: 'م. هشام فكري', role: 'Automation Director', roleAr: 'مدير الأتمتة الصناعية', org: 'Siemens Egypt', orgAr: 'سيمنز مصر' },
    ],
  },
  {
    id: 'e-3',
    slug: 'sustainable-enterprise-expo',
    name: 'Sustainable Enterprise Exhibition',
    nameAr: 'معرض المشروعات الريادية المستدامة',
    hostClub: 'Enactus Ain Shams',
    hostClubAr: 'إناكتس عين شمس',
    hostSlug: 'enactus-ainshams',
    university: 'Ain Shams University',
    universityAr: 'جامعة عين شمس',
    universitySlug: 'ain-shams-university',
    category: 'Enterprise',
    categoryAr: 'ريادة الأعمال',
    date: '2026-12-04',
    time: '10:00 - 15:00',
    location: 'Zaafarana Palace Gardens',
    locationAr: 'ساحة قصر الزعفران، الحرم الجامعي بالعباسية',
    capacity: 220,
    remainingSeats: 0,
    status: 'soldOut',
    format: 'on-campus',
    description: 'Exhibition of collegiate sustainable startups presenting to angel investors, social funds, and venture directors.',
    descriptionAr: 'معرض يستعرض نماذج المشروعات الريادية المستدامة أمام لجان تحكيم وممثلي صناديق الاستثمار الاجتماعي.',
    agenda: [
      { time: '10:00', title: 'Exhibition Floor Opening', titleAr: 'افتتاح أجنحة المشروعات الطلابية' },
      { time: '12:30', title: 'Pitch Deck Stage', titleAr: 'عروض المشروعات أمام لجان التقييم' },
      { time: '14:30', title: 'Accreditation & Awards Ceremony', titleAr: 'توزيع شهادات الاعتماد والجوائز' },
    ],
  },
  {
    id: 'e-4',
    slug: 'formula-student-trials',
    name: 'Formula Student Track Trials',
    nameAr: 'تجارب مضمار سيارات فورمولا الطلاب',
    hostClub: 'Alexandria Racing Team',
    hostClubAr: 'فريق سباقات جامعة الإسكندرية',
    hostSlug: 'racing-alex',
    university: 'Alexandria University',
    universityAr: 'جامعة الإسكندرية',
    universitySlug: 'alexandria-university',
    category: 'Automotive',
    categoryAr: 'الميكانيكا',
    date: '2026-12-12',
    time: '08:30 - 16:00',
    location: 'Faculty of Engineering Testing Track, Chatby',
    locationAr: 'مضمار الاختبارات الفنية، كلية الهندسة بالشاطبي',
    capacity: 180,
    remainingSeats: 35,
    status: 'open',
    format: 'on-campus',
    description: 'Live dynamic validation of single-seat electric vehicle prototypes evaluating acceleration, telemetry, and braking response.',
    descriptionAr: 'اختبارات ميدانية لقياس كفاءة التسارع والتحكم والمكابح للمركبات الكهربائية المصنعة طلابيا.',
    agenda: [
      { time: '08:30', title: 'Scrutineering & Safety Inspections', titleAr: 'الفحص الفني واشتراطات الأمان' },
      { time: '11:00', title: 'Acceleration & Skid-pad Runs', titleAr: 'تجارب التسارع والمناورة' },
      { time: '14:00', title: 'Endurance Track Simulations', titleAr: 'اختبارات التحمل ومحاكاة السباق' },
    ],
  },
];

export const MAP_PLACEMENTS: BuildingPlacement[] = [
  {
    id: 'b-cu-ieee',
    activitySlug: 'ieee-cairo',
    activityName: 'IEEE Cairo University Student Branch',
    activityNameAr: 'فرع معهد مهندسي الكهرباء بجامعة القاهرة',
    category: 'Engineering',
    categoryAr: 'الهندسة والابتكار',
    universitySlug: 'cairo-university',
    universityName: 'Cairo University',
    universityNameAr: 'جامعة القاهرة',
    coordinates: [31.2069, 30.0263],
    membersCount: 840,
    heightTier: 'tall',
    hasLitWindows: true,
    hasRoofFlag: true,
    hasBrassPlaque: true,
    isFaded: false,
    nextEventTitle: 'Industrial Innovation Summit',
    nextEventTitleAr: 'قمة الهندسة والابتكار الصناعي',
    nextEventDate: '2026-11-27',
    accreditationId: 'ACCR-CU-2024-001',
  },
  {
    id: 'b-cu-racing',
    activitySlug: 'cu-racing',
    activityName: 'Cairo University Racing Team',
    activityNameAr: 'فريق سباقات كلية الهندسة بالقاهرة',
    category: 'Automotive',
    categoryAr: 'الميكانيكا والتصنيع',
    universitySlug: 'cairo-university',
    universityName: 'Cairo University',
    universityNameAr: 'جامعة القاهرة',
    coordinates: [31.2085, 30.0245],
    membersCount: 420,
    heightTier: 'medium',
    hasLitWindows: false,
    hasRoofFlag: false,
    hasBrassPlaque: true,
    isFaded: false,
    accreditationId: 'ACCR-CU-2024-009',
  },
  {
    id: 'b-asu-enactus',
    activitySlug: 'enactus-ainshams',
    activityName: 'Enactus Ain Shams',
    activityNameAr: 'إناكتس عين شمس',
    category: 'Social Enterprise',
    categoryAr: 'ريادة الأعمال والمجتمع',
    universitySlug: 'ain-shams-university',
    universityName: 'Ain Shams University',
    universityNameAr: 'جامعة عين شمس',
    coordinates: [31.2858, 30.0768],
    membersCount: 620,
    heightTier: 'medium',
    hasLitWindows: true,
    hasRoofFlag: false,
    hasBrassPlaque: true,
    isFaded: false,
    nextEventTitle: 'Sustainable Enterprise Exhibition',
    nextEventTitleAr: 'معرض المشروعات الريادية المستدامة',
    nextEventDate: '2026-12-04',
    accreditationId: 'ACCR-ASU-2024-014',
  },
  {
    id: 'b-asu-gdg',
    activitySlug: 'gdg-asu',
    activityName: 'GDG on Campus Ain Shams',
    activityNameAr: 'مجتمع مطوري جوجل بجامعة عين شمس',
    category: 'Software & AI',
    categoryAr: 'البرمجيات والذكاء الاصطناعي',
    universitySlug: 'ain-shams-university',
    universityName: 'Ain Shams University',
    universityNameAr: 'جامعة عين شمس',
    coordinates: [31.2882, 30.0785],
    membersCount: 950,
    heightTier: 'tall',
    hasLitWindows: true,
    hasRoofFlag: true,
    hasBrassPlaque: true,
    isFaded: false,
    accreditationId: 'ACCR-ASU-2024-018',
  },
  {
    id: 'b-auc-gdsc',
    activitySlug: 'gdg-auc',
    activityName: 'Google Developer Student Clubs AUC',
    activityNameAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية',
    category: 'Software & AI',
    categoryAr: 'البرمجيات والذكاء الاصطناعي',
    universitySlug: 'the-american-university-in-cairo',
    universityName: 'The American University in Cairo',
    universityNameAr: 'الجامعة الأمريكية بالقاهرة',
    coordinates: [31.4988, 30.0194],
    membersCount: 1150,
    heightTier: 'tall',
    hasLitWindows: true,
    hasRoofFlag: true,
    hasBrassPlaque: true,
    isFaded: false,
    nextEventTitle: 'Inter-University AI Hackathon 2026',
    nextEventTitleAr: 'هاكاثون الذكاء الاصطناعي الجامعي 2026',
    nextEventDate: '2026-11-20',
    accreditationId: 'ACCR-AUC-2024-022',
  },
  {
    id: 'b-alex-racing',
    activitySlug: 'racing-alex',
    activityName: 'Alexandria University Racing Team',
    activityNameAr: 'فريق سباقات كلية الهندسة بجامعة الإسكندرية',
    category: 'Automotive & Mechanical',
    categoryAr: 'الهندسة والميكانيكا',
    universitySlug: 'alexandria-university',
    universityName: 'Alexandria University',
    universityNameAr: 'جامعة الإسكندرية',
    coordinates: [29.9194, 31.2078],
    membersCount: 310,
    heightTier: 'medium',
    hasLitWindows: true,
    hasRoofFlag: true,
    hasBrassPlaque: true,
    isFaded: false,
    nextEventTitle: 'Formula Student Track Trials',
    nextEventTitleAr: 'تجارب مضمار سيارات فورمولا الطلاب',
    nextEventDate: '2026-12-12',
    accreditationId: 'ACCR-ALX-2024-005',
  },
  {
    id: 'b-alex-inactive',
    activitySlug: 'astronomy-alex',
    activityName: 'Alexandria Collegiate Astronomy Society',
    activityNameAr: 'الجمعية الفلكية لطلاب جامعة الإسكندرية',
    category: 'Sciences',
    categoryAr: 'العلوم والفلك',
    universitySlug: 'alexandria-university',
    universityName: 'Alexandria University',
    universityNameAr: 'جامعة الإسكندرية',
    coordinates: [29.9220, 31.2055],
    membersCount: 140,
    heightTier: 'small',
    hasLitWindows: false,
    hasRoofFlag: false,
    hasBrassPlaque: true,
    isFaded: true, // Inactive for 90+ days
    accreditationId: 'ACCR-ALX-2023-088',
  },
];

export function getOrganizationBySlug(slug: string): Organization | undefined {
  return ORGANIZATIONS.find((org) => org.slug === slug);
}

export function getEventBySlug(slug: string): EventItem | undefined {
  return EVENTS.find((e) => e.slug === slug || e.id === slug);
}

export function getUniversityBySlug(slug: string): UniversityItem | undefined {
  return UNIVERSITIES.find((u) => u.slug === slug);
}

export interface CompletenessItem {
  id: string;
  label: string;
  labelAr: string;
  completed: boolean;
}

export interface StudentProfile {
  handle: string;
  name: string;
  nameAr: string;
  avatarUrl?: string;
  headline: string;
  headlineAr: string;
  university: string;
  universityAr: string;
  faculty: string;
  facultyAr: string;
  graduationYear: number;
  isVerified: boolean;
  verificationId: string;
  bio: string;
  bioAr: string;
  email: string;
  github?: string;
  linkedin?: string;
  location: string;
  locationAr: string;
  completeness: number;
  completenessChecklist: CompletenessItem[];
}

export interface StudentTicket {
  id: string;
  eventId: string;
  eventName: string;
  eventNameAr: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventLocationAr: string;
  hostClub: string;
  hostClubAr: string;
  hostSlug: string;
  ticketNumber: string;
  category: string;
  categoryAr: string;
  status: 'active' | 'checked_in' | 'past';
}

export interface StudentActivityMembership {
  id: string;
  activitySlug: string;
  activityName: string;
  activityNameAr: string;
  role: string;
  roleAr: string;
  roleType: 'board' | 'officer' | 'lead' | 'member';
  university: string;
  universityAr: string;
  period: string;
  periodAr: string;
  hasStudioAccess: boolean;
}

export interface SavedOpportunity {
  id: string;
  type: 'recruitment' | 'event';
  title: string;
  titleAr: string;
  organization: string;
  organizationAr: string;
  organizationSlug: string;
  deadline: string;
  daysRemaining: number;
  link: string;
  badgeText: string;
  badgeTextAr: string;
}

export interface VerifiedTimelineItem {
  id: string;
  type: 'leadership' | 'checked_in_event' | 'studio_task' | 'session_attended';
  title: string;
  titleAr: string;
  activitySlug: string;
  activityName: string;
  activityNameAr: string;
  date: string;
  verificationId: string;
  verifiedBy: string;
  verifiedByAr: string;
  description: string;
  descriptionAr: string;
  associatedSkills: string[];
}

export interface SkillEvidenceItem {
  title: string;
  titleAr: string;
  activityName: string;
  activityNameAr: string;
  date: string;
}

export interface SkillWithEvidence {
  id: string;
  name: string;
  status: 'accepted' | 'pending_suggestion' | 'rejected';
  evidenceCount: number;
  evidenceList: SkillEvidenceItem[];
}

export interface VerifiedCertificate {
  id: string;
  title: string;
  titleAr: string;
  issuer: string;
  issuerAr: string;
  issuerSlug: string;
  credentialId: string;
  issueDate: string;
  gradeOrRole?: string;
  gradeOrRoleAr?: string;
  signatureAuthority: string;
  signatureAuthorityAr: string;
}

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  handle: 'nour-el-din',
  name: 'Nour El-Din Mahmoud',
  nameAr: 'نور الدين محمود',
  avatarUrl: '',
  headline: 'Computer Engineering Senior & Technical Lead',
  headlineAr: 'طالب بالسنة النهائية بهندسة الحاسبات وقائد تقني',
  university: 'Cairo University',
  universityAr: 'جامعة القاهرة',
  faculty: 'Faculty of Engineering',
  facultyAr: 'كلية الهندسة',
  graduationYear: 2027,
  isVerified: true,
  verificationId: 'MHW-STU-2024-88412',
  bio: 'Passionate about distributed systems, university student empowerment, and architecting reliable digital infrastructure for collegiate societies in Egypt and MENA.',
  bioAr: 'مهتم بالنظم البرمجية الموزعة، وتمكين المجتمعات الطلابية، وبناء البنى الرقمية الموثوقة للأنشطة والاتحادات الطلابية في مصر والعالم العربي.',
  email: 'nour.mahmoud@eng.cu.edu.eg',
  github: 'https://github.com/nourmahmoud',
  linkedin: 'https://linkedin.com/in/nourmahmoud',
  location: 'Giza, Egypt',
  locationAr: 'الجيزة، مصر',
  completeness: 82,
  completenessChecklist: [
    {
      id: 'basic_info',
      label: 'Personal details & faculty affiliation',
      labelAr: 'البيانات الشخصية والتبعية الأكاديمية',
      completed: true,
    },
    {
      id: 'email_verification',
      label: 'University email domain verified',
      labelAr: 'توثيق النطاق الجامعي الرسمي',
      completed: true,
    },
    {
      id: 'first_event',
      label: 'First verified event check-in',
      labelAr: 'أول حضور موثق لفعالية طلابية',
      completed: true,
    },
    {
      id: 'first_role',
      label: 'Verified committee membership or role',
      labelAr: 'توثيق عضوية أو دور قيادي معتمد',
      completed: true,
    },
    {
      id: 'skills_review',
      label: 'Review and accept suggested skills',
      labelAr: 'مراجعة المهارات المقترحة واعتمادها',
      completed: false,
    },
    {
      id: 'portfolio_links',
      label: 'Connect professional portfolio and links',
      labelAr: 'ربط روابط الأعمال ومعرض المشاريع',
      completed: false,
    },
  ],
};

export const STUDENT_PROFILES: StudentProfile[] = [DEFAULT_STUDENT_PROFILE];

export const STUDENT_TICKETS: StudentTicket[] = [
  {
    id: 'tkt-ai-881',
    eventId: 'ai-hackathon-2026',
    eventName: 'Inter-University AI Hackathon 2026',
    eventNameAr: 'هاكاثون الذكاء الاصطناعي الجامعي 2026',
    eventDate: '2026-11-20',
    eventTime: '09:00 - 18:00',
    eventLocation: 'Moataz Al Alfi Hall, New Cairo Campus',
    eventLocationAr: 'قاعة معتز الألفي، حرم القاهرة الجديدة',
    hostClub: 'GDG on Campus - AUC',
    hostClubAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية بالقاهرة',
    hostSlug: 'gdg-auc',
    ticketNumber: 'MHW-TKT-0941',
    category: 'Hackathon Participant',
    categoryAr: 'مشارك في الهاكاثون',
    status: 'active',
  },
  {
    id: 'tkt-ind-203',
    eventId: 'industrial-summit-2026',
    eventName: 'Annual Engineering & Industrial Summit',
    eventNameAr: 'الملتقى الهندسي والصناعي السنوي',
    eventDate: '2026-12-05',
    eventTime: '10:00 - 16:30',
    eventLocation: 'Main Conference Center, Faculty of Engineering',
    eventLocationAr: 'مركز المؤتمرات الرئيسي، كلية الهندسة بجامعة القاهرة',
    hostClub: 'IEEE Cairo University Student Branch',
    hostClubAr: 'فرع معهد مهندسي الكهرباء والإلكترونيات بجامعة القاهرة',
    hostSlug: 'ieee-cairo',
    ticketNumber: 'MHW-TKT-1182',
    category: 'Delegate Pass',
    categoryAr: 'تصريح حضور للملتقى',
    status: 'active',
  },
  {
    id: 'tkt-sus-550',
    eventId: 'sustainable-enterprise-expo',
    eventName: 'Sustainable Social Enterprise Expo',
    eventNameAr: 'معرض المبادرات المجتمعية المستدامة',
    eventDate: '2026-10-15',
    eventTime: '11:00 - 17:00',
    eventLocation: 'Faculty of Commerce Grand Hall, Abbassia',
    eventLocationAr: 'القاعة الكبرى بكلية التجارة، العباسية',
    hostClub: 'Enactus Ain Shams University',
    hostClubAr: 'إناكتس جامعة عين شمس',
    hostSlug: 'enactus-ainshams',
    ticketNumber: 'MHW-TKT-0419',
    category: 'Attended',
    categoryAr: 'تم الحضور',
    status: 'checked_in',
  },
];

export const STUDENT_ACTIVITIES: StudentActivityMembership[] = [
  {
    id: 'act-ieee',
    activitySlug: 'ieee-cairo',
    activityName: 'IEEE Cairo University Student Branch',
    activityNameAr: 'فرع معهد مهندسي الكهرباء والإلكترونيات بجامعة القاهرة',
    role: 'Technical Committee Lead',
    roleAr: 'رئيس اللجنة التقنية',
    roleType: 'lead',
    university: 'Cairo University',
    universityAr: 'جامعة القاهرة',
    period: '2025 - Present',
    periodAr: '2025 - حتى الآن',
    hasStudioAccess: true,
  },
  {
    id: 'act-gdg',
    activitySlug: 'gdg-auc',
    activityName: 'GDG on Campus - AUC',
    activityNameAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية بالقاهرة',
    role: 'Active Core Team Member',
    roleAr: 'عضو الفريق التقني الأساسي',
    roleType: 'member',
    university: 'The American University in Cairo',
    universityAr: 'الجامعة الأمريكية بالقاهرة',
    period: '2024 - Present',
    periodAr: '2024 - حتى الآن',
    hasStudioAccess: false,
  },
];

export const SAVED_OPPORTUNITIES: SavedOpportunity[] = [
  {
    id: 'op-1',
    type: 'recruitment',
    title: 'Frontend Engineering Fellow',
    titleAr: 'زميل هندسة الواجهات الأمامية',
    organization: 'IEEE Cairo University Student Branch',
    organizationAr: 'فرع IEEE بجامعة القاهرة',
    organizationSlug: 'ieee-cairo',
    deadline: '2026-11-25',
    daysRemaining: 4,
    link: '/a/ieee-cairo',
    badgeText: 'Recruitment',
    badgeTextAr: 'فرصة انضمام',
  },
  {
    id: 'op-2',
    type: 'event',
    title: 'Formula Student Track Trials',
    titleAr: 'تجارب مضمار سيارات فورمولا الطلاب',
    organization: 'Alexandria University Racing Team',
    organizationAr: 'فريق سباقات جامعة الإسكندرية',
    organizationSlug: 'racing-alex',
    deadline: '2026-12-01',
    daysRemaining: 10,
    link: '/e/racing-trials',
    badgeText: 'Event',
    badgeTextAr: 'فعالية',
  },
  {
    id: 'op-3',
    type: 'recruitment',
    title: 'Social Impact Project Lead',
    titleAr: 'قائد مسار الأثر المجتمعي',
    organization: 'Enactus Ain Shams University',
    organizationAr: 'إناكتس جامعة عين شمس',
    organizationSlug: 'enactus-ainshams',
    deadline: '2026-12-10',
    daysRemaining: 19,
    link: '/a/enactus-ainshams',
    badgeText: 'Recruitment',
    badgeTextAr: 'فرصة انضمام',
  },
];

export const VERIFIED_TIMELINE_ITEMS: VerifiedTimelineItem[] = [
  {
    id: 'timeline-1',
    type: 'leadership',
    title: 'Technical Committee Lead',
    titleAr: 'رئيس اللجنة التقنية',
    activitySlug: 'ieee-cairo',
    activityName: 'IEEE Cairo University Student Branch',
    activityNameAr: 'فرع معهد مهندسي الكهرباء والإلكترونيات بجامعة القاهرة',
    date: '2025 - Present',
    verificationId: 'ACCR-CU-2025-0104',
    verifiedBy: 'Cairo University Student Branch Board & Faculty Advisor',
    verifiedByAr: 'الهيئة الإدارية للفرع ورائد الجمعية بكلية الهندسة',
    description: 'Led technical curriculum development, architected official internal portals, and mentored 45 student engineers across web, mobile, and embedded tracks.',
    descriptionAr: 'الإشراف على المسارات التقنية، وبناء المنصات الرقمية الداخلية للفرع، وتدريب 45 طالباً في هندسة الويب والأنظمة المدمجة.',
    associatedSkills: ['Team Leadership', 'Next.js', 'System Architecture', 'Mentorship'],
  },
  {
    id: 'timeline-2',
    type: 'studio_task',
    title: 'Delivered Collegiate Registration Service',
    titleAr: 'إنجاز بوابة التسجيل الموحدة للمؤتمرات',
    activitySlug: 'ieee-cairo',
    activityName: 'IEEE Cairo University Student Branch',
    activityNameAr: 'فرع معهد مهندسي الكهرباء والإلكترونيات بجامعة القاهرة',
    date: 'August 2025',
    verificationId: 'TASK-CU-2025-088',
    verifiedBy: 'Vice President of Operations',
    verifiedByAr: 'نائب الرئيس لشؤون العمليات',
    description: 'Implemented high-concurrency ticket validation pipeline handling 1,200 concurrent student scans during annual summit.',
    descriptionAr: 'تطوير وتشغيل نظام فحص تذاكر المؤتمر عالي الاعتمادية بقدرة استيعابية بلغت 1200 طالب.',
    associatedSkills: ['TypeScript', 'API Integration', 'Idempotency'],
  },
  {
    id: 'timeline-3',
    type: 'checked_in_event',
    title: 'Inter-University AI Hackathon Finalist',
    titleAr: 'المشاركة المتأهلة في هاكاثون الذكاء الاصطناعي الجامعي',
    activitySlug: 'gdg-auc',
    activityName: 'GDG on Campus - AUC',
    activityNameAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية بالقاهرة',
    date: 'November 2025',
    verificationId: 'CHECKIN-AUC-2025-992',
    verifiedBy: 'AUC Dean of Student Affairs & Chapter Lead',
    verifiedByAr: 'عمادة شؤون الطلاب وقائد الفرع الطلابي',
    description: 'Built bilingual speech-to-text accessibility extension for Egyptian Arabic university lectures in 48-hour sprint.',
    descriptionAr: 'تطوير أداة مساعدة نطق ذكية للمحاضرات الجامعية بالعامية المصرية والفصحى خلال 48 ساعة.',
    associatedSkills: ['Python', 'Applied Machine Learning', 'Rapid Prototyping'],
  },
  {
    id: 'timeline-4',
    type: 'session_attended',
    title: 'Microservices & Enterprise Reliability Workshop',
    titleAr: 'ورشة عمل البنى البرمجية الموزعة وموثوقية النظم',
    activitySlug: 'ieee-cairo',
    activityName: 'IEEE Cairo University Student Branch',
    activityNameAr: 'فرع معهد مهندسي الكهرباء والإلكترونيات بجامعة القاهرة',
    date: 'February 2025',
    verificationId: 'ATTEND-CU-2025-021',
    verifiedBy: 'IEEE Computer Society Chapter Chair',
    verifiedByAr: 'رئيس جمعية الحاسبات بفرع IEEE',
    description: 'Completed 18 instructional hours on event-driven architectures, observability, and distributed database consistency.',
    descriptionAr: 'إتمام 18 ساعة تدريبية مكثفة في هندسة البرمجيات الموزعة والاعتمادية ومراقبة النظم.',
    associatedSkills: ['Distributed Systems', 'Observability'],
  },
];

export const STUDENT_SKILLS: SkillWithEvidence[] = [
  {
    id: 'sk-1',
    name: 'Next.js & React',
    status: 'accepted',
    evidenceCount: 2,
    evidenceList: [
      {
        title: 'Technical Committee Lead',
        titleAr: 'رئيس اللجنة التقنية',
        activityName: 'IEEE Cairo University',
        activityNameAr: 'IEEE جامعة القاهرة',
        date: '2025',
      },
      {
        title: 'Delivered Collegiate Registration Service',
        titleAr: 'إنجاز بوابة التسجيل الموحدة للمؤتمرات',
        activityName: 'IEEE Cairo University',
        activityNameAr: 'IEEE جامعة القاهرة',
        date: '2025',
      },
    ],
  },
  {
    id: 'sk-2',
    name: 'TypeScript & Node.js',
    status: 'accepted',
    evidenceCount: 2,
    evidenceList: [
      {
        title: 'Delivered Collegiate Registration Service',
        titleAr: 'إنجاز بوابة التسجيل الموحدة للمؤتمرات',
        activityName: 'IEEE Cairo University',
        activityNameAr: 'IEEE جامعة القاهرة',
        date: '2025',
      },
    ],
  },
  {
    id: 'sk-3',
    name: 'Team Leadership & Mentorship',
    status: 'accepted',
    evidenceCount: 3,
    evidenceList: [
      {
        title: 'Technical Committee Lead',
        titleAr: 'رئيس اللجنة التقنية',
        activityName: 'IEEE Cairo University',
        activityNameAr: 'IEEE جامعة القاهرة',
        date: '2025',
      },
    ],
  },
  {
    id: 'sk-4',
    name: 'Event Operations & Access Control',
    status: 'accepted',
    evidenceCount: 2,
    evidenceList: [
      {
        title: 'Delivered Collegiate Registration Service',
        titleAr: 'إنجاز بوابة التسجيل الموحدة للمؤتمرات',
        activityName: 'IEEE Cairo University',
        activityNameAr: 'IEEE جامعة القاهرة',
        date: '2025',
      },
    ],
  },
  {
    id: 'sk-5',
    name: 'Distributed Systems & Observability',
    status: 'pending_suggestion',
    evidenceCount: 1,
    evidenceList: [
      {
        title: 'Microservices & Enterprise Reliability Workshop',
        titleAr: 'ورشة عمل البنى البرمجية الموزعة وموثوقية النظم',
        activityName: 'IEEE Cairo University',
        activityNameAr: 'IEEE جامعة القاهرة',
        date: '2025',
      },
    ],
  },
  {
    id: 'sk-6',
    name: 'Applied Machine Learning',
    status: 'pending_suggestion',
    evidenceCount: 1,
    evidenceList: [
      {
        title: 'Inter-University AI Hackathon Finalist',
        titleAr: 'المشاركة المتأهلة في هاكاثون الذكاء الاصطناعي الجامعي',
        activityName: 'GDG on Campus - AUC',
        activityNameAr: 'GDG الجامعة الأمريكية',
        date: '2025',
      },
    ],
  },
];

export const VERIFIED_CERTIFICATES: VerifiedCertificate[] = [
  {
    id: 'cert-1',
    title: 'Leadership & Technical Directorship Accreditation',
    titleAr: 'اعتماد القيادة والإدارة التقنية للأنشطة الطلابية',
    issuer: 'IEEE Cairo University Student Branch',
    issuerAr: 'فرع معهد مهندسي الكهرباء والإلكترونيات بجامعة القاهرة',
    issuerSlug: 'ieee-cairo',
    credentialId: 'CERT-CU-2025-LDR-049',
    issueDate: '2025-09-30',
    gradeOrRole: 'Distinction with Honors',
    gradeOrRoleAr: 'مرتبة شرف للقيادة المتميزة',
    signatureAuthority: 'Dr. Faculty Counselor & Branch Chair',
    signatureAuthorityAr: 'رائد الفرع الطلابي ورئيس مجلس الإدارة',
  },
  {
    id: 'cert-2',
    title: 'Collegiate Hackathon Excellence Award',
    titleAr: 'شهادة التميز في هاكاثون الجامعات المصرية',
    issuer: 'GDG on Campus - AUC',
    issuerAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية بالقاهرة',
    issuerSlug: 'gdg-auc',
    credentialId: 'CERT-AUC-2025-HCK-118',
    issueDate: '2025-11-22',
    gradeOrRole: 'Top 3 Finalist',
    gradeOrRoleAr: 'المركز الثالث على مستوى الجامعات',
    signatureAuthority: 'AUC Dean of Student Affairs & Chapter Lead',
    signatureAuthorityAr: 'عمادة شؤون الطلاب وقائد الفرع الطلابي',
  },
];

export function getStudentProfileByHandle(handle: string): StudentProfile | undefined {
  return STUDENT_PROFILES.find((p) => p.handle === handle) || (handle === 'nour-el-din' ? DEFAULT_STUDENT_PROFILE : undefined);
}

export function getStudentTickets(): StudentTicket[] {
  return STUDENT_TICKETS;
}

export function getStudentActivities(): StudentActivityMembership[] {
  return STUDENT_ACTIVITIES;
}

export function getStudentSavedOpportunities(): SavedOpportunity[] {
  return SAVED_OPPORTUNITIES;
}

export function getStudentTimeline(): VerifiedTimelineItem[] {
  return VERIFIED_TIMELINE_ITEMS;
}

export function getStudentSkills(): SkillWithEvidence[] {
  return STUDENT_SKILLS;
}

export function getStudentCertificates(): VerifiedCertificate[] {
  return VERIFIED_CERTIFICATES;
}

export interface StudioMember {
  id: string;
  name: string;
  nameAr: string;
  studentId: string;
  role: 'President' | 'Vice-Chair' | 'Treasurer' | 'HR Director' | 'Track Head' | 'Member';
  roleAr: string;
  track: string;
  trackAr: string;
  joined: string;
  status: 'active' | 'suspended' | 'alumni';
  attendanceRate: number | null; // null displays "No data"
  tasksCompleted: number | null;
  performanceIndex: number | null;
}

export interface StudioSession {
  id: string;
  topic: string;
  topicAr: string;
  track: string;
  trackAr: string;
  date: string;
  time: string;
  venue: string;
  expectedAttendees: number;
  presentCount: number;
  lateCount: number;
  absentCount: number;
  status: 'scheduled' | 'live' | 'completed';
  qrPayload: string;
}

export interface StudioTask {
  id: string;
  title: string;
  titleAr: string;
  track: string;
  trackAr: string;
  status: 'backlog' | 'in_progress' | 'review' | 'done';
  priority: 'high' | 'medium' | 'low';
  assigneeName: string;
  dueDate: string;
  isOverdue: boolean;
}

export interface StudioApplicant {
  id: string;
  name: string;
  faculty: string;
  university: string;
  trackApplied: string;
  stage: 'applied' | 'interview' | 'accepted' | 'rejected';
  score: number;
  evaluationNotes: string;
}

export interface StudioPocket {
  id: string;
  name: string;
  nameAr: string;
  receivedMinor: number;
  committedMinor: number;
  spentMinor: number;
}

export interface StudioLedgerEntry {
  id: string;
  groupId: string;
  timestamp: string; // Africa/Cairo format
  pocketId: string;
  entryType: 'debit' | 'credit';
  amountMinor: number;
  description: string;
  descriptionAr: string;
  status: 'posted' | 'reversed';
  reversalOfId?: string;
}

export interface StudioExpenseRequest {
  id: string;
  title: string;
  titleAr: string;
  amountMinor: number;
  requesterId: string;
  requesterName: string;
  pocketId: string;
  category: string;
  currentStep: 'draft' | 'submitted' | 'track_head' | 'treasurer' | 'paid';
  requiresDualApproval: boolean;
  trackHeadApproved: boolean;
  treasurerApproved: boolean;
  receiptUrl?: string;
}

export interface AdminVerificationItem {
  id: string;
  activitySlug: string;
  activityName: string;
  activityNameAr: string;
  universityName: string;
  accreditationRef: string;
  applicantPresident: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: string;
}

export const STUDIO_MEMBERS: StudioMember[] = [
  {
    id: 'mem-1',
    name: 'Karim Khaled Abdelrahman',
    nameAr: 'كريم خالد عبد الرحمن',
    studentId: '20220194',
    role: 'President',
    roleAr: 'رئيس النشاط',
    track: 'Executive Board',
    trackAr: 'الهيئة العليا',
    joined: '2023-09-15',
    status: 'active',
    attendanceRate: 0.96,
    tasksCompleted: 24,
    performanceIndex: 0.95,
  },
  {
    id: 'mem-2',
    name: 'Nour El-Din Mahmoud',
    nameAr: 'نور الدين محمود',
    studentId: '20230881',
    role: 'Track Head',
    roleAr: 'مسؤول مسار',
    track: 'Web & Systems Track',
    trackAr: 'مسار الويب والنظم',
    joined: '2024-02-01',
    status: 'active',
    attendanceRate: 0.94,
    tasksCompleted: 19,
    performanceIndex: 0.92,
  },
  {
    id: 'mem-3',
    name: 'Salma Tarek El-Mahdy',
    nameAr: 'سلمى طارق المهدي',
    studentId: '20231142',
    role: 'Treasurer',
    roleAr: 'أمين الصندوق',
    track: 'Finance & Treasury',
    trackAr: 'المالية والموازنة',
    joined: '2023-10-01',
    status: 'active',
    attendanceRate: 0.91,
    tasksCompleted: 16,
    performanceIndex: 0.90,
  },
  {
    id: 'mem-4',
    name: 'Youssef Ahmed El-Deeb',
    nameAr: 'يوسف أحمد الديب',
    studentId: '20241005',
    role: 'Track Head',
    roleAr: 'مسؤول مسار',
    track: 'Logistics & Venue Operations',
    trackAr: 'الميدان واللوجستيات',
    joined: '2024-03-10',
    status: 'active',
    attendanceRate: 0.88,
    tasksCompleted: 14,
    performanceIndex: 0.86,
  },
  {
    id: 'mem-5',
    name: 'Mariam Sherif El-Shazly',
    nameAr: 'مريم شريف الشاذلي',
    studentId: '20241299',
    role: 'Member',
    roleAr: 'عضو نشط',
    track: 'Web & Systems Track',
    trackAr: 'مسار الويب والنظم',
    joined: '2025-02-15',
    status: 'active',
    attendanceRate: 0.85,
    tasksCompleted: 8,
    performanceIndex: 0.84,
  },
  {
    id: 'mem-6',
    name: 'Omar Hesham El-Banna',
    nameAr: 'عمر هشام البنا',
    studentId: '20250012',
    role: 'Member',
    roleAr: 'عضو جديد',
    track: 'Web & Systems Track',
    trackAr: 'مسار الويب والنظم',
    joined: '2026-11-01',
    status: 'active',
    attendanceRate: null, // Zero recorded activity -> must display "No data"
    tasksCompleted: null,
    performanceIndex: null,
  },
];

export const STUDIO_SESSIONS: StudioSession[] = [
  {
    id: 'ses-1',
    topic: 'Distributed Systems & High-Concurrency APIs',
    topicAr: 'النظم البرمجية الموزعة والواجهات البرمجية المتزامنة',
    track: 'Web & Systems Track',
    trackAr: 'مسار الويب والنظم',
    date: '2026-11-12',
    time: '14:00 - 16:30',
    venue: 'Hall 3101, Faculty of Engineering',
    expectedAttendees: 45,
    presentCount: 38,
    lateCount: 4,
    absentCount: 3,
    status: 'scheduled',
    qrPayload: 'https://mehwar.edu/attend/ses-1-live-auth',
  },
  {
    id: 'ses-2',
    topic: 'Venue Logistics & Floor Safety Drill',
    topicAr: 'لوجستيات القاعات وخطة السلامة الميدانية للمؤتمرات',
    track: 'Logistics & Venue Operations',
    trackAr: 'الميدان واللوجستيات',
    date: '2026-11-15',
    time: '11:00 - 13:00',
    venue: 'Conference Center B, Campus Grounds',
    expectedAttendees: 30,
    presentCount: 27,
    lateCount: 2,
    absentCount: 1,
    status: 'scheduled',
    qrPayload: 'https://mehwar.edu/attend/ses-2-live-auth',
  },
];

export const STUDIO_TASKS: StudioTask[] = [
  {
    id: 'task-1',
    title: 'Finalize QR Scanner Hardware & Audio Cues',
    titleAr: 'تجهيز أجهزة فحص التذاكر والإشارات الصوتية',
    track: 'Web & Systems Track',
    trackAr: 'مسار الويب والنظم',
    status: 'in_progress',
    priority: 'high',
    assigneeName: 'Nour El-Din Mahmoud',
    dueDate: '2026-11-10',
    isOverdue: false,
  },
  {
    id: 'task-2',
    title: 'Submit Engineering Dean Hall Reservation',
    titleAr: 'تقديم خطاب حجز القاعة الكبرى لعمادة الكلية',
    track: 'Logistics & Venue Operations',
    trackAr: 'الميدان واللوجستيات',
    status: 'backlog',
    priority: 'high',
    assigneeName: 'Youssef Ahmed El-Deeb',
    dueDate: '2026-11-06',
    isOverdue: true, // Urgent overdue task
  },
  {
    id: 'task-3',
    title: 'Review Midterm Expense Invoices & Receipts',
    titleAr: 'مراجعة فواتير وإيصالات المشتريات النصف سنوية',
    track: 'Finance & Treasury',
    trackAr: 'المالية والموازنة',
    status: 'review',
    priority: 'medium',
    assigneeName: 'Salma Tarek El-Mahdy',
    dueDate: '2026-11-14',
    isOverdue: false,
  },
  {
    id: 'task-4',
    title: 'Publish Annual Technical Track Curriculum',
    titleAr: 'نشر المنهج التدريبي لمسار هندسة البرمجيات',
    track: 'Web & Systems Track',
    trackAr: 'مسار الويب والنظم',
    status: 'done',
    priority: 'medium',
    assigneeName: 'Mariam Sherif El-Shazly',
    dueDate: '2026-10-28',
    isOverdue: false,
  },
];

export const STUDIO_POCKETS: StudioPocket[] = [
  {
    id: 'pocket-gen',
    name: 'General Operating Pocket',
    nameAr: 'جيب العمليات العامة',
    receivedMinor: 15000000, // 150,000.00 EGP
    committedMinor: 3200000, // 32,000.00 EGP (Approved)
    spentMinor: 4800000,     // 48,000.00 EGP (Paid)
    // Available = 150,000 - 48,000 - 32,000 = 70,000.00 EGP (7,000,000 piastres)
  },
  {
    id: 'pocket-event',
    name: 'Events Budget Pocket',
    nameAr: 'جيب ميزانيات الفعاليات',
    receivedMinor: 22000000, // 220,000.00 EGP
    committedMinor: 6500000, // 65,000.00 EGP
    spentMinor: 8900000,     // 89,000.00 EGP
    // Available = 220,000 - 89,000 - 65,000 = 66,000.00 EGP (6,600,000 piastres)
  },
  {
    id: 'pocket-kit',
    name: 'Workshops & Kits Pocket',
    nameAr: 'جيب الورش التدريبية والمعدات',
    receivedMinor: 8000000,  // 80,000.00 EGP
    committedMinor: 1200000, // 12,000.00 EGP
    spentMinor: 3100000,     // 31,000.00 EGP
    // Available = 80,000 - 31,000 - 12,000 = 37,000.00 EGP (3,700,000 piastres)
  },
];

export const STUDIO_LEDGER: StudioLedgerEntry[] = [
  {
    id: 'LEDGER-001',
    groupId: 'TXG-2026-091',
    timestamp: '2026-11-01 10:15',
    pocketId: 'pocket-gen',
    entryType: 'credit',
    amountMinor: 5000000, // 50,000.00 EGP
    description: 'Corporate annual partnership grant deposit via InstaPay',
    descriptionAr: 'إيداع منحة الشراكة السنوية للشركات عبر إنستاباي',
    status: 'posted',
  },
  {
    id: 'LEDGER-002',
    groupId: 'TXG-2026-104',
    timestamp: '2026-11-03 12:40',
    pocketId: 'pocket-event',
    entryType: 'debit',
    amountMinor: 1450000, // 14,500.00 EGP
    description: 'Auditorium AV equipment rental advance payment',
    descriptionAr: 'دفعة مقدمة لإيجار معدات الصوت والإضاءة للمسرح',
    status: 'posted',
  },
  {
    id: 'LEDGER-003',
    groupId: 'TXG-2026-118',
    timestamp: '2026-11-04 16:20',
    pocketId: 'pocket-kit',
    entryType: 'debit',
    amountMinor: 820000, // 8,200.00 EGP
    description: 'Procurement of 50 microcontroller hardware kits',
    descriptionAr: 'شراء 50 حقيبة إلكترونية وميكروكنترولر للورش',
    status: 'posted',
  },
  {
    id: 'LEDGER-004',
    groupId: 'TXG-2026-125',
    timestamp: '2026-11-05 14:10',
    pocketId: 'pocket-gen',
    entryType: 'debit',
    amountMinor: 450000, // 4,500.00 EGP
    description: 'Incorrect catering invoice double payment',
    descriptionAr: 'سداد مكرر بالخطأ لفاتورة ضيافة',
    status: 'reversed',
  },
  {
    id: 'LEDGER-005',
    groupId: 'TXG-2026-125',
    timestamp: '2026-11-05 14:35',
    pocketId: 'pocket-gen',
    entryType: 'credit',
    amountMinor: 450000, // 4,500.00 EGP
    description: 'Reversal of entry LEDGER-004 (Correction of duplicate catering payment)',
    descriptionAr: 'قيد عكسي لتسوية LEDGER-004 (تصحيح السداد المكرر)',
    status: 'posted',
    reversalOfId: 'LEDGER-004',
  },
];

export const STUDIO_EXPENSES: StudioExpenseRequest[] = [
  {
    id: 'EXP-2026-041',
    title: 'High-Density Badge Printing & Lanyards',
    titleAr: 'طباعة شارات الحضور والأشرطة المعلقة للمؤتمر',
    amountMinor: 350000, // 3,500.00 EGP
    requesterId: 'mem-4',
    requesterName: 'Youssef Ahmed El-Deeb',
    pocketId: 'pocket-event',
    category: 'Operations',
    currentStep: 'track_head',
    requiresDualApproval: false,
    trackHeadApproved: false,
    treasurerApproved: false,
  },
  {
    id: 'EXP-2026-042',
    title: 'Industrial Automation Lab Hardware Kits',
    titleAr: 'حقائب التدريب العملي لمختبر التحكم الآلي',
    amountMinor: 780000, // 7,800.00 EGP (Exceeds 5,000 EGP -> Dual-approval required)
    requesterId: 'mem-2',
    requesterName: 'Nour El-Din Mahmoud',
    pocketId: 'pocket-kit',
    category: 'Hardware',
    currentStep: 'treasurer',
    requiresDualApproval: true,
    trackHeadApproved: true,
    treasurerApproved: false,
  },
];

export const STUDIO_APPLICANTS: StudioApplicant[] = [
  {
    id: 'app-1',
    name: 'Ziad Mohamed Fathy',
    faculty: 'Engineering, 2nd Year',
    university: 'Cairo University',
    trackApplied: 'Web & Systems Track',
    stage: 'interview',
    score: 4.8,
    evaluationNotes: 'Strong knowledge of React, Next.js, and HTTP protocols. Good portfolio of university projects.',
  },
  {
    id: 'app-2',
    name: 'Habiba Ashraf Nabil',
    faculty: 'Computer Science, 1st Year',
    university: 'Cairo University',
    trackApplied: 'Web & Systems Track',
    stage: 'applied',
    score: 4.2,
    evaluationNotes: 'Completed CS50, passionate about web standards and accessible design.',
  },
  {
    id: 'app-3',
    name: 'Ahmed Mostafa Radi',
    faculty: 'Engineering, 3rd Year',
    university: 'Cairo University',
    trackApplied: 'Logistics & Venue Operations',
    stage: 'accepted',
    score: 5.0,
    evaluationNotes: 'Previous experience in event coordination and crowd safety. Excellent communication skills.',
  },
];

export const ADMIN_VERIFICATION_QUEUE: AdminVerificationItem[] = [
  {
    id: 'ver-1',
    activitySlug: 'racing-cairo',
    activityName: 'Cairo Formula Student Racing',
    activityNameAr: 'فريق سباقات فورمولا طلاب هندسة القاهرة',
    universityName: 'Cairo University',
    accreditationRef: 'DOC-YOUTH-CU-2026-099',
    applicantPresident: 'Hesham Mostafa Kamel',
    status: 'pending',
    appliedDate: '2026-11-02',
  },
  {
    id: 'ver-2',
    activitySlug: 'biotech-ainshams',
    activityName: 'Biomedical Innovation Society',
    activityNameAr: 'جمعية الابتكار الطبي الحيوي بجامعة عين شمس',
    universityName: 'Ain Shams University',
    accreditationRef: 'DOC-YOUTH-ASU-2026-141',
    applicantPresident: 'Farah Hossam Eldin',
    status: 'pending',
    appliedDate: '2026-11-04',
  },
];

export function getStudioMembers(): StudioMember[] {
  return STUDIO_MEMBERS;
}

export function getStudioSessions(): StudioSession[] {
  return STUDIO_SESSIONS;
}

export function getStudioTasks(): StudioTask[] {
  return STUDIO_TASKS;
}

export function getStudioPockets(): StudioPocket[] {
  return STUDIO_POCKETS;
}

export function getStudioLedger(): StudioLedgerEntry[] {
  return STUDIO_LEDGER;
}

export function getStudioExpenses(): StudioExpenseRequest[] {
  return STUDIO_EXPENSES;
}

export function getStudioApplicants(): StudioApplicant[] {
  return STUDIO_APPLICANTS;
}

export function getAdminVerificationQueue(): AdminVerificationItem[] {
  return ADMIN_VERIFICATION_QUEUE;
}


