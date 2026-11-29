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
  { id: 'scenes', label: 'جولة في البيت' },
  { id: 'engineering', label: 'التصميم الهندسي' },
  { id: 'solutions', label: 'الحلول والخدمات' },
  { id: 'process', label: 'مراحل التنفيذ' },
  { id: 'faq', label: 'الأسئلة الشائعة' },
];

export const solutions = [
  { icon: 'light', title: 'الإضاءة الذكية', detail: 'اضبط السطوع وشغّل مشاهد إضاءة تناسب كل وقت.' },
  { icon: 'climate', title: 'التحكّم بالتكييف', detail: 'اضبط حرارة كل مساحة وجدول تشغيلها حسب روتينك.' },
  { icon: 'curtain', title: 'الستائر والأجهزة', detail: 'تحكّم بالستائر والأجهزة المتوافقة من مكان واحد.' },
  { icon: 'camera', title: 'كاميرات المراقبة', detail: 'تابع المداخل والمساحات التي تهمّك من مكان واحد.' },
  { icon: 'lock', title: 'الإنتركم والتحكّم بالدخول', detail: 'تواصل مع الزوّار وأدِر الدخول حسب النظام المختار.' },
  { icon: 'audio', title: 'الصوت متعدد الغرف', detail: 'شغّل الصوت في مساحة واحدة أو وزّعه على عدة غرف.' },
];

export const technology = [
  { name: 'ORVIBO', category: 'علامة تجارية', detail: 'واجهات تحكّم وأجهزة للمنزل الذكي.' },
  { name: 'Interra', category: 'علامة تجارية', detail: 'لوحات تحكّم وأجهزة متوافقة مع KNX.' },
  { name: 'KNX', category: 'تقنية تكامل', detail: 'معيار لأتمتة المباني وربط أنظمتها.' },
  { name: 'Zigbee', category: 'تقنية تكامل', detail: 'اتصال لاسلكي بين الأجهزة المتوافقة.' },
];

export const processSteps = [
  { title: 'الاستشارة والتصميم', detail: 'نفهم احتياجك ونراجع المخططات لتحديد النقاط والأنظمة.' },
  { title: 'التوريد والتركيب', detail: 'ننسّق التوريد والتركيب مع فرق الكهرباء والتشطيب.' },
  { title: 'البرمجة والاختبار', detail: 'نبرمج المشاهد ونختبر تشغيل الأنظمة مع بعض.' },
  { title: 'التشغيل والتسليم', detail: 'نراجع التشغيل معك ونشرح لك طريقة الاستخدام.' },
];

export const questions = [
  { question: 'متى أبدأ التخطيط للمنزل الذكي؟',
    answer: 'الأفضل أثناء التصميم أو قبل أعمال الكهرباء والتشطيب، عشان نحدّد التمديدات ونقاط التحكّم والمواقع المناسبة للأجهزة مبكرًا.' },
  { question: 'هل أقدر أركّب النظام بعد التشطيب؟',
    answer: 'نعم، قد تناسب بعض المشروعات حلول لاسلكية أو تجهيزات تستفيد من البنية الموجودة. نحدّد الخيارات بعد مراجعة الموقع والأنظمة المطلوبة.' },
  { question: 'إيه اللي يحدّد تكلفة المشروع؟',
    answer: 'تعتمد التكلفة على مساحة المشروع وعدد نقاط التحكّم ونوع التجهيزات ونطاق التركيب والبرمجة. نحدّد النطاق بعد الاستشارة.' },
];

export const projectTypes = [
  { value: 'villa', label: 'فيلا' }, { value: 'apartment', label: 'شقّة' },
  { value: 'commercial', label: 'تجاري' }, { value: 'other', label: 'أخرى' },
];

export const projectStages = [
  { value: 'design', label: 'التصميم' }, { value: 'construction', label: 'الإنشاء' },
  { value: 'finishing', label: 'التشطيب' }, { value: 'completed', label: 'مكتمل' },
];
