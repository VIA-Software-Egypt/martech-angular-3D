export const scenes = [
  {
    key: 'day', label: 'الصباح', time: '07:00', title: 'صباح على مهلك.',
    description: 'ترتفع الستائر تدريجيًا، ويجهّز التكييف المكان على درجة الحرارة اللي تختارها.',
    features: [
      { icon: 'curtain', label: 'الستائر' }, { icon: 'climate', label: 'التكييف' },
      { icon: 'knx', label: 'الأجهزة' },
    ],
  },
  {
    key: 'night', label: 'المساء', time: '19:00', title: 'المساء بنور أهدى.',
    description: 'إضاءة دافئة وصوت في الغرف اللي تختارها، بإعداد واحد للمشهد كله.',
    features: [{ icon: 'light', label: 'الإضاءة' }, { icon: 'audio', label: 'صوت متعدد الغرف' }],
  },
  {
    key: 'away', label: 'خارج البيت', time: '', title: 'اطمّن وإنت برّه.',
    description: 'تابع الكاميرات والإنتركم، وتحكّم في الدخول من مكانك.',
    features: [
      { icon: 'camera', label: 'الكاميرات' }, { icon: 'audio', label: 'الإنتركم' },
      { icon: 'lock', label: 'التحكّم في الدخول' },
    ],
  },
] as const;

export const navigation = [
  { id: 'scenes', label: 'مشاهد البيت' },
  { id: 'engineering', label: 'التصميم الهندسي' },
  { id: 'about', label: 'عن الشركة' },
  { id: 'systems', label: 'الأنظمة' },
  { id: 'process', label: 'مراحل التنفيذ' },
  { id: 'faq', label: 'الأسئلة الشائعة' },
  { id: 'collaboration', label: 'للمهندسين' },
];

export const processSteps = [
  { title: 'الاستشارة', detail: 'نفهم احتياجاتك ونراجع مرحلة المشروع.' },
  { title: 'التصميم والمراجعة', detail: 'نحدّد نقاط التحكّم ونناقش المخطط معك.' },
  { title: 'التوريد والتركيب', detail: 'نركّب الأجهزة ونبرمجها حسب طريقة الاستخدام.' },
  { title: 'الاختبار والتسليم', detail: 'نختبر النظام ونشرح لك طريقة تشغيله.' },
];

export const questions = [
  { question: 'أبدأ في أي مرحلة من التشطيب؟',
    answer: 'مراجعة المخططات قبل تمديد الكهرباء تساعدنا نحدّد نقاط التحكّم ومسارات الربط مبكرًا.' },
  { question: 'ينفع بعد انتهاء التشطيب؟',
    answer: 'ممكن حسب التجهيزات الموجودة. بنراجع المكان عشان نحدد إذا كان الحل اللاسلكي أو حل آخر أنسب للمشروع.' },
  { question: 'التكلفة بتتحدد على أساس إيه؟',
    answer: 'حسب المساحة، وعدد الأنظمة ونقاط التحكّم، والتجهيزات اللي محتاجها المشروع.' },
];

export const projectTypes = [
  { value: 'villa', label: 'فيلا' }, { value: 'apartment', label: 'شقّة' },
  { value: 'commercial', label: 'تجاري' }, { value: 'other', label: 'أخرى' },
];

export const projectStages = [
  { value: 'design', label: 'التصميم' }, { value: 'construction', label: 'الإنشاء' },
  { value: 'finishing', label: 'التشطيب' }, { value: 'completed', label: 'مكتمل' },
];
