export interface Organization {
  slug: string;
  name: string;
  nameAr: string;
  university: string;
  universityAr: string;
  category: string;
  categoryAr: string;
  founded: number;
  members: number;
  eventsCount: number;
  accreditationId: string;
  description: string;
  descriptionAr: string;
  recruitmentOpen: boolean;
  leadership: Array<{
    name: string;
    nameAr: string;
    role: string;
    roleAr: string;
  }>;
  initiatives: Array<{
    title: string;
    titleAr: string;
    desc: string;
    descAr: string;
  }>;
}

export interface EventItem {
  slug: string;
  name: string;
  nameAr: string;
  hostClub: string;
  hostClubAr: string;
  hostSlug: string;
  university: string;
  universityAr: string;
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
}

export interface OpportunityItem {
  slug: string;
  title: string;
  titleAr: string;
  provider: string;
  providerAr: string;
  category: string;
  categoryAr: string;
  deadline: string;
  prizePool: string;
  prizePoolAr: string;
  eligibility: string;
  eligibilityAr: string;
}

export const ORGANIZATIONS: Organization[] = [
  {
    slug: 'ieee-cairo',
    name: 'IEEE Cairo University Student Branch',
    nameAr: 'فرع معهد مهندسي الكهرباء والإلكترونيات بجامعة القاهرة',
    university: 'Cairo University',
    universityAr: 'جامعة القاهرة',
    category: 'Engineering & Technology',
    categoryAr: 'الهندسة والابتكار',
    founded: 1998,
    members: 840,
    eventsCount: 36,
    accreditationId: 'ACCR-CU-2024-001',
    description: 'Leading student branch organizing technical schools, robotics summits, and collegiate engineering challenges.',
    descriptionAr: 'فرع طلابي رائد في تنظيم المدارس التقنية، ومسابقات الروبوتات والأنظمة المدمجة، والملتقيات الهندسية الجامعية.',
    recruitmentOpen: true,
    leadership: [
      { name: 'Kareem Khaled', nameAr: 'كريم خالد', role: 'Branch Chair', roleAr: 'رئيس الفرع الطلابي' },
      { name: 'Nour El-Din Mostafa', nameAr: 'نور الدين مصطفى', role: 'Vice Chair', roleAr: 'نائب الرئيس' },
      { name: 'Salma El-Mahdy', nameAr: 'سلمى المهدي', role: 'Technical Lead', roleAr: 'رئيس اللجنة التقنية' },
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
  },
  {
    slug: 'enactus-ainshams',
    name: 'Enactus Ain Shams',
    nameAr: 'إناكتس عين شمس',
    university: 'Ain Shams University',
    universityAr: 'جامعة عين شمس',
    category: 'Social Enterprise',
    categoryAr: 'ريادة الأعمال والمجتمع',
    founded: 2004,
    members: 620,
    eventsCount: 24,
    accreditationId: 'ACCR-ASU-2024-014',
    description: 'Student-led social innovation team building scalable entrepreneurial solutions with measurable community impact.',
    descriptionAr: 'فريق طلابي للابتكار الاجتماعي وتأسيس مشروعات ريادية ذات أثر تنموي مستدام تنافس دوليا.',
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
  },
  {
    slug: 'gdg-auc',
    name: 'Google Developer Student Clubs AUC',
    nameAr: 'مجتمع مطوري جوجل للطلبة بالجامعة الأمريكية بالقاهرة',
    university: 'The American University in Cairo',
    universityAr: 'الجامعة الأمريكية بالقاهرة',
    category: 'Software & AI',
    categoryAr: 'البرمجيات والذكاء الاصطناعي',
    founded: 2019,
    members: 1150,
    eventsCount: 42,
    accreditationId: 'ACCR-AUC-2024-022',
    description: 'Developer university chapter dedicated to modern web architectures, machine learning, and campus open-source projects.',
    descriptionAr: 'مجتمع جامعي يهدف إلى تمكين الطلاب في تقنيات الحوسبة السحابية، وعلوم البيانات، والذكاء الاصطناعي.',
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
  },
  {
    slug: 'racing-alex',
    name: 'Alexandria University Racing Team',
    nameAr: 'فريق سباقات كلية الهندسة بجامعة الإسكندرية',
    university: 'Alexandria University',
    universityAr: 'جامعة الإسكندرية',
    category: 'Automotive & Mechanical',
    categoryAr: 'الهندسة والميكانيكا',
    founded: 2012,
    members: 310,
    eventsCount: 18,
    accreditationId: 'ACCR-ALX-2024-005',
    description: 'Formula Student engineering society designing and manufacturing high-performance electric racing prototypes.',
    descriptionAr: 'فريق هندسي متخصص في تصميم وتصنيع سيارات السباق الكهربائية للمنافسة في مسابقات فورمولا الطلاب الدولية.',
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
  },
];

export const EVENTS: EventItem[] = [
  {
    slug: 'ai-hackathon-2026',
    name: 'Inter-University AI Hackathon 2026',
    nameAr: 'هاكاثون الذكاء الاصطناعي الجامعي 2026',
    hostClub: 'Google Developer Student Clubs AUC',
    hostClubAr: 'مجتمع مطوري جوجل بالجامعة الأمريكية',
    hostSlug: 'gdg-auc',
    university: 'The American University in Cairo',
    universityAr: 'الجامعة الأمريكية بالقاهرة',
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
  },
  {
    slug: 'industrial-summit-2026',
    name: 'Industrial Innovation Summit',
    nameAr: 'قمة الهندسة والابتكار الصناعي',
    hostClub: 'IEEE Cairo University',
    hostClubAr: 'فرع معهد مهندسي الكهرباء بالقاهرة',
    hostSlug: 'ieee-cairo',
    university: 'Cairo University',
    universityAr: 'جامعة القاهرة',
    category: 'Engineering',
    categoryAr: 'الهندسة',
    date: '2026-11-27',
    time: '10:00 - 16:30',
    location: 'Grand Celebration Hall, Faculty of Engineering',
    locationAr: 'قاعة الاحتفالات الكبرى، كلية الهندسة بالجيزة',
    capacity: 500,
    remainingSeats: 112,
    status: 'upcoming',
    format: 'on-campus',
    description: 'An executive collegiate symposium presenting student research in clean power grids, robotics, and smart manufacturing.',
    descriptionAr: 'ملتقى هندسي جامع يستعرض الأبحاث والمشروعات الطلابية في مجالات الطاقة النظيفة والروبوتات الصناعية.',
    agenda: [
      { time: '10:00', title: 'Keynote: Regional Smart Grids Evolution', titleAr: 'الكلمة الرئيسية: مستقبل الشبكات الذكية' },
      { time: '12:00', title: 'Panel: Industry 4.0 in Egypt', titleAr: 'حلقة نقاشية: تطبيقات الثورة الصناعية الرابعة بمصر' },
      { time: '15:00', title: 'Student Research Project Showcase', titleAr: 'معرض الأبحاث الطلابية والمشروعات التطبيقية' },
    ],
  },
  {
    slug: 'sustainable-enterprise-expo',
    name: 'Sustainable Enterprise Exhibition',
    nameAr: 'معرض المشروعات الريادية المستدامة',
    hostClub: 'Enactus Ain Shams',
    hostClubAr: 'إناكتس عين شمس',
    hostSlug: 'enactus-ainshams',
    university: 'Ain Shams University',
    universityAr: 'جامعة عين شمس',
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
    slug: 'formula-student-trials',
    name: 'Formula Student Track Trials',
    nameAr: 'تجارب مضمار سيارات فورمولا الطلاب',
    hostClub: 'Alexandria Racing Team',
    hostClubAr: 'فريق سباقات جامعة الإسكندرية',
    hostSlug: 'racing-alex',
    university: 'Alexandria University',
    universityAr: 'جامعة الإسكندرية',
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
    description: 'Mediterranean research hub celebrated for automotive engineering and maritime student innovation.',
    descriptionAr: 'قطب أكاديمي وبحثي متميز في الهندسة الميكانيكية وابتكارات النقل والتصنيع.',
  },
];

export const OPPORTUNITIES: OpportunityItem[] = [
  {
    slug: 'national-innovation-grant',
    title: 'National Collegiate Innovation Grant 2026',
    titleAr: 'منحة دعم الابتكار التكنولوجي للاتحادات الطلابية 2026',
    provider: 'Academy of Scientific Research & Mehwar',
    providerAr: 'أكاديمية البحث العلمي ومنصة محور',
    category: 'Engineering & Tech',
    categoryAr: 'الهندسة والتكنولوجيا',
    deadline: '2026-12-15',
    prizePool: '1,500,000 EGP',
    prizePoolAr: '1,500,000 جنيه مصري',
    eligibility: 'Accredited student organizations in Egyptian universities',
    eligibilityAr: 'الكيانات والاتحادات الطلابية المعتمدة رسميا بالجامعات المصرية',
  },
  {
    slug: 'mena-student-leadership-fellowship',
    title: 'MENA Student Governance Fellowship',
    titleAr: 'زمالة القيادات والتمثيل الطلابي لمنطقة الشرق الأوسط',
    provider: 'Youth Welfare Leadership Initiative',
    providerAr: 'مبادرة رعاية الشباب لتطوير القيادات الطلابية',
    category: 'Leadership & Policy',
    categoryAr: 'القيادة والحوكمة',
    deadline: '2026-12-30',
    prizePool: 'Fully Funded Executive Program',
    prizePoolAr: 'برنامج تنفيذي ممول بالكامل',
    eligibility: 'Elected student union officers and club presidents',
    eligibilityAr: 'رؤساء وأعضاء مجالس إدارات الاتحادات والأندية الطلابية',
  },
];
