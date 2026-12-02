export const navigation = [
  { id: 'scenes', page: 'home', fragment: 'scenes' },
  { id: 'engineering', page: 'home', fragment: 'engineering' },
  { id: 'solutions', page: 'home', fragment: 'solutions' },
  { id: 'knx', page: 'knx', fragment: undefined },
  { id: 'zigbee', page: 'zigbee', fragment: undefined },
  { id: 'process', page: 'home', fragment: 'process' },
  { id: 'about', page: 'home', fragment: 'about' },
] as const;

export const sceneKeys = ['day', 'night', 'away'] as const;
export const projectTypes = ['villa', 'apartment', 'commercial', 'other'] as const;
export const projectStages = ['design', 'construction', 'finishing', 'completed'] as const;

const en = {
  title: 'MAR.tech | Your home, one touch away',
  description: 'MAR.tech designs and installs smart lighting, shading, climate control, and security for homes and businesses in Egypt.',
  nav: {
    scenes: 'Home Tour', engineering: 'Engineering', solutions: 'Solutions',
    knx: 'KNX', zigbee: 'Zigbee', process: 'Process', about: 'About Us',
  },
  skipLink: 'Skip to content',
  homeLink: 'MAR.tech home',
  mainNav: 'Main navigation',
  footerNav: 'Footer navigation',
  menu: 'Main menu',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  requestConsultation: 'Request a consultation',
  hero: {
    eyebrow: 'Smart home solutions', title: 'Your home,', emphasis: 'one touch away.',
    description: 'Control lighting, curtains, and climate from one place. We plan the installation and test every scene before handover.',
    imageAlt: '3D model of a smart living room with recessed lighting, curtains, and a control panel above a floor plan',
    services: 'Explore our solutions',
  },
  tour: {
    title: 'A scene for', emphasis: 'every moment.',
    description: 'Choose a scene on the control panel to see the home change.',
    control: 'Home control panel', tabs: 'Home scenes', features: 'Devices in this scene',
  },
  scenes: {
    day: {
      label: 'Morning', title: 'Ease into the morning.',
      description: 'The curtains open gradually while the air conditioning brings the room to your preferred temperature.',
      features: [
        { icon: 'curtain', label: 'Curtains' }, { icon: 'climate', label: 'Climate' },
        { icon: 'knx', label: 'Devices' },
      ],
    },
    night: {
      label: 'Evening', title: 'Wind down with softer light.',
      description: 'Set warm lighting and play audio in selected rooms with a single scene.',
      features: [{ icon: 'light', label: 'Lighting' }, { icon: 'audio', label: 'Multi-room audio' }],
    },
    away: {
      label: 'Away', title: 'Check in while you’re out.',
      description: 'Check your cameras and intercom, and manage access while you’re away.',
      features: [
        { icon: 'camera', label: 'Cameras' }, { icon: 'audio', label: 'Intercom' },
        { icon: 'lock', label: 'Access control' },
      ],
    },
  },
  engineering: {
    title: 'Design starts', emphasis: 'with the floor plan.',
    description: 'See how a smart home comes together as the model settles onto a dimensioned plan with device locations and wiring routes.',
    caption: 'An illustrative floor plan with dimensions and control points. A 3D model of the home descends onto the plan, then rises to reveal it again.',
    planning: {
      title: 'Smart Home Design & Planning',
      detail: 'We draw up a custom plan for your project so you can see how the system fits your space and agree on device locations and control points before installation.',
      tagline: 'Plan It Right. Build It Smart.',
    },
    layers: 'Engineering design layers', floorPlan: 'Architectural plan',
    controlPoints: 'Devices and control points', network: 'Wiring network',
    action: 'Discuss your floor plan',
  },
  solutions: {
    eyebrow: 'Solutions and services', title: 'Smarter control', emphasis: 'in every space',
    description: 'Choose the systems you need and bring them together around your daily routine.',
    cards: [
      { icon: 'light', title: 'Smart lighting', detail: 'Adjust brightness and set lighting scenes for different times of day.' },
      { icon: 'climate', title: 'Climate control', detail: 'Set the temperature and schedule for each space around your routine.' },
      { icon: 'curtain', title: 'Curtains and devices', detail: 'Manage compatible curtains and devices from one place.' },
      { icon: 'camera', title: 'Security cameras', detail: 'Monitor entrances and the spaces that matter to you.' },
      { icon: 'lock', title: 'Intercom and access control', detail: 'Talk to visitors and manage entry through your chosen system.' },
      { icon: 'audio', title: 'Multi-room audio', detail: 'Play audio in one room or share it across several spaces.' },
    ],
  },
  brands: {
    eyebrow: 'Brand choice', title: 'More room to choose',
    description: 'We select compatible devices from a wide range of brands based on what your project needs.',
    caption: 'We work with some of the most trusted brands worldwide.',
    criteria: [
      { icon: 'link', label: 'Compatibility' },
      { icon: 'shield', label: 'Safety' },
      { icon: 'certificate', label: 'Warranty' },
    ],
  },
  process: {
    eyebrow: 'Project stages', title: 'From first consultation to handover',
    steps: [
      { title: 'Consultation and design', detail: 'We review your priorities and plans to identify control points and systems.' },
      { title: 'Supply and installation', detail: 'We coordinate supply and installation with your electrical and finishing teams.' },
      { title: 'Programming and testing', detail: 'We program scenes and test how the systems work together.' },
      { title: 'Commissioning and handover', detail: 'We walk you through the system and show you how to use it.' },
    ],
  },
  support: {
    label: 'Support and collaboration', aftercare: 'Support after handover',
    aftercareDetail: 'We help you operate and maintain the system after handover. Your project proposal sets out the warranty coverage.',
    partners: 'For architects and interior designers',
    partnersDetail: 'We work with you from the design stage to coordinate plans, control points, and site preparations before installation.',
    action: 'Discuss a collaboration',
  },
  about: {
    eyebrow: 'About MAR.tech', title: 'Quality workmanship', emphasis: 'sets us apart.',
    description: 'Our vision is to make smart homes in Egypt easy to use and dependable every day. We design each system around the way you live, from the first control point to the final scene.',
    standards: 'Our standards for every project',
    checklist: [
      'We review the plans and wiring before installation.',
      'We test the devices and scenes together before handover.',
      'We show you how the system works and support you after handover.',
    ],
    clients: {
      title: 'Our Clients',
      arabGulf: 'Arab Gulf for Construction',
      alRowad: 'Pioneers Co.',
    },
  },
  consultation: {
    eyebrow: 'Get in touch', emphasis: 'for your project.',
    description: 'Tell us what you’re working on and what stage you’re at. We’ll get in touch to understand what you need and discuss the next step.',
    received: 'We received your request.',
    confirmation: 'The MAR.tech team will contact you on the phone number you provided.',
    returnHome: 'Back to top', formTitle: 'Project details',
    name: 'Full name', namePlaceholder: 'Your full name',
    phone: 'Phone number', phonePlaceholder: 'Include the country code',
    projectType: 'Project type', chooseType: 'Select type',
    projectStage: 'Project stage', chooseStage: 'Select stage',
    location: 'Project location', locationPlaceholder: 'City or area',
    inquiry: 'Tell us what you need', optional: '(optional)',
    inquiryPlaceholder: 'Describe your project and the systems you’d like to control',
    submitting: 'Sending…', submit: 'Send consultation request',
    privacy: 'We use your information to contact you about this request.',
    sendError: 'We couldn’t send your request. Please try again.',
    connectionError: 'We couldn’t reach the consultation service. Please try again.',
    types: { villa: 'Villa', apartment: 'Apartment', commercial: 'Commercial', other: 'Other' },
    stages: { design: 'Design', construction: 'Construction', finishing: 'Finishing', completed: 'Completed' },
    errors: {
      name: 'Enter your full name in 100 characters or fewer.',
      phone: 'Enter a valid phone number so we can reach you.',
      projectType: 'Select a project type.', projectStage: 'Select a project stage.',
      location: 'Enter the city or area in 120 characters or fewer.',
      inquiry: 'Enter your inquiry in 1,500 characters or fewer.',
    },
  },
  protocolPage: {
    home: 'Home', eyebrow: 'Smart home systems', action: 'Discuss your project',
    gallery: 'Featured devices',
    photos: {
      'interra-touch-panel': { caption: 'Touch control panel', alt: 'Black wall panel with a grid of colorful controls' },
      'interra-room-controller': { caption: 'Room controller', alt: 'Brushed gold controller with a color temperature display' },
      'hdl-touch-panel': { caption: 'Touch control panel', alt: 'Horizontal black touchscreen beside a bronze-ringed dial' },
      'hdl-curtain-keypad': { caption: 'Curtain keypad', alt: 'Black four-button keypad with controls for sheer and blackout curtains' },
      'orvibo-mixpad-10': { caption: 'MixPad 10 control panel', alt: 'Wide black touchscreen with a brushed metal speaker grille' },
      'orvibo-mixswitch': { caption: 'MixSwitch scene switch', alt: 'Four-part graphite switch mounted on a dark wall' },
      'orvibo-v5-lock': { caption: 'V5 smart lock', alt: 'Front and back of a black door lock with an illuminated keypad' },
    },
  },
  knxPage: {
    partners: 'KNX technology partners',
    partnerDetail: 'We select compatible devices and control interfaces from these brands to suit each project.',
  },
  protocols: {
    knx: {
      heading: 'KNX Smart Automation',
      title: 'One system for the whole building',
      detail: 'MAR.tech designs KNX systems for homes, hotels, and commercial spaces. Lighting, climate, and curtains work together, so you can control the space from one system.',
      cards: [
        { icon: 'light', title: 'Intelligent lighting', detail: 'Dim the lights, save scenes, or let sensors adjust lighting based on room occupancy and available daylight.' },
        { icon: 'climate', title: 'Guest room management (GRMS)', detail: 'Give guests unified control of lighting, climate, curtains, and room services, while helping hotels manage energy use.' },
        { icon: 'knx', title: 'Why KNX?', detail: 'An open international standard lets compatible devices from different manufacturers work together. That gives you more choice when fitting out or expanding the system.' },
      ],
    },
    zigbee: {
      heading: 'Zigbee Smart Automation',
      title: 'Wireless control that fits your home',
      detail: 'MAR.tech selects Zigbee devices from international brands such as ORVIBO for homes in Egypt. We look for solid build quality, modern finishes, and reliable everyday control.',
      cards: [
        { icon: 'plan', title: 'Design and finishes', detail: 'Choose smart switches and control panels with finishes that complement your interiors.' },
        { icon: 'wireless', title: 'Connected home controls', detail: 'Bring compatible lighting, curtains, and climate controls together on one wireless system, with scenes for your daily routine.' },
        { icon: 'shield', title: 'Value within your budget', detail: 'We compare build quality, features, and compatibility to recommend devices that fit your needs and budget.' },
      ],
    },
  },
};

const ar: typeof en = {
  title: 'MAR.tech | كل تفاصيل بيتك بلمسة واحدة',
  description: 'MAR.tech تصمّم وتنفّذ أنظمة ذكية للإضاءة والستائر والتكييف والأمان للمساحات السكنية والتجارية في مصر.',
  nav: {
    scenes: 'جولة في البيت', engineering: 'التصميم الهندسي', solutions: 'الحلول',
    knx: 'KNX', zigbee: 'Zigbee', process: 'مراحل التنفيذ', about: 'عن الشركة',
  },
  skipLink: 'انتقل إلى المحتوى',
  homeLink: 'MAR.tech، الصفحة الرئيسية',
  mainNav: 'التنقل الرئيسي',
  footerNav: 'روابط تذييل الصفحة',
  menu: 'القائمة الرئيسية',
  openMenu: 'افتح القائمة',
  closeMenu: 'أغلق القائمة',
  requestConsultation: 'اطلب استشارة',
  hero: {
    eyebrow: 'حلول المنازل الذكية', title: 'كل تفاصيل بيتك', emphasis: 'بلمسة واحدة.',
    description: 'تحكّم في الإضاءة والستائر والتكييف من مكان واحد، بتنفيذ مدروس واختبار لكل مشهد قبل التسليم.',
    imageAlt: 'مجسّم لغرفة معيشة ذكية بإضاءة مخفية وستائر ولوحة تحكّم، يعلو مخطّطًا هندسيًا',
    services: 'استكشف خدماتنا',
  },
  tour: {
    title: 'مشهد يناسب', emphasis: 'كل لحظة.',
    description: 'اختار مشهد من لوحة التحكّم وشوف البيت بيتغيّر قدامك.',
    control: 'لوحة تحكّم البيت', tabs: 'مشاهد البيت', features: 'أجهزة المشهد',
  },
  scenes: {
    day: {
      label: 'الصباح', title: 'صباح على مهلك.',
      description: 'ترتفع الستائر تدريجيًا، ويجهّز التكييف المكان على درجة الحرارة اللي تختارها.',
      features: [
        { icon: 'curtain', label: 'الستائر' }, { icon: 'climate', label: 'التكييف' },
        { icon: 'knx', label: 'الأجهزة' },
      ],
    },
    night: {
      label: 'المساء', title: 'المساء بنور أهدى.',
      description: 'إضاءة دافئة وصوت في الغرف اللي تختارها، بإعداد واحد للمشهد كله.',
      features: [{ icon: 'light', label: 'الإضاءة' }, { icon: 'audio', label: 'صوت متعدد الغرف' }],
    },
    away: {
      label: 'خارج البيت', title: 'اطمّن وإنت برّه.',
      description: 'تابع الكاميرات والإنتركم، وتحكّم في الدخول من مكانك.',
      features: [
        { icon: 'camera', label: 'الكاميرات' }, { icon: 'audio', label: 'الإنتركم' },
        { icon: 'lock', label: 'التحكّم في الدخول' },
      ],
    },
  },
  engineering: {
    title: 'التصميم يبدأ', emphasis: 'من المخطّط.',
    description: 'شوف إزاي البيت الذكي بيتكوّن لما المجسّم ينزل فوق مخطّط الأبعاد وأماكن الأجهزة ومسارات التوصيلات.',
    caption: 'مخطّط توضيحي بالأبعاد ونقاط التحكّم. ينزل عليه مجسّم ثلاثي الأبعاد للبيت، ثم يرتفع ليظهر المخطّط مجددًا.',
    planning: {
      title: 'تصميم وتخطيط المنزل الذكي',
      detail: 'بنجهّز مخطّط مخصّص لمشروعك عشان تشوف توزيع النظام في بيتك، وتتفق معانا على أماكن الأجهزة ونقاط التحكّم قبل التنفيذ.',
      tagline: 'خطّط صح. نفّذ بذكاء.',
    },
    layers: 'طبقات التصميم الهندسي', floorPlan: 'المخطّط المعماري',
    controlPoints: 'الأجهزة ونقاط التحكّم', network: 'شبكة التوصيلات',
    action: 'ناقش مخطّط مشروعك',
  },
  solutions: {
    eyebrow: 'الحلول والخدمات', title: 'تحكّم أذكى', emphasis: 'في كل مساحة',
    description: 'اختر الأنظمة اللي تحتاجها، واربطها في تجربة واحدة تناسب روتينك.',
    cards: [
      { icon: 'light', title: 'الإضاءة الذكية', detail: 'اضبط السطوع وشغّل مشاهد إضاءة تناسب كل وقت.' },
      { icon: 'climate', title: 'التحكّم بالتكييف', detail: 'اضبط حرارة كل مساحة وجدول تشغيلها حسب روتينك.' },
      { icon: 'curtain', title: 'الستائر والأجهزة', detail: 'تحكّم بالستائر والأجهزة المتوافقة من مكان واحد.' },
      { icon: 'camera', title: 'كاميرات المراقبة', detail: 'تابع المداخل والمساحات التي تهمّك من مكان واحد.' },
      { icon: 'lock', title: 'الإنتركم والتحكّم بالدخول', detail: 'تواصل مع الزوّار وأدِر الدخول حسب النظام المختار.' },
      { icon: 'audio', title: 'الصوت متعدد الغرف', detail: 'شغّل الصوت في مساحة واحدة أو وزّعه على عدة غرف.' },
    ],
  },
  brands: {
    eyebrow: 'اختيار العلامات التجارية', title: 'اختيارات أوسع لمشروعك',
    description: 'بنختار أجهزة متوافقة من مجموعة واسعة من العلامات التجارية حسب احتياجات مشروعك.',
    caption: 'بنتعامل مع مجموعة من العلامات التجارية الأكثر ثقة عالميًا.',
    criteria: [
      { icon: 'link', label: 'التوافق' },
      { icon: 'shield', label: 'السلامة' },
      { icon: 'certificate', label: 'الضمان' },
    ],
  },
  process: {
    eyebrow: 'مراحل تنفيذ المشروع', title: 'من أول استشارة للتسليم',
    steps: [
      { title: 'الاستشارة والتصميم', detail: 'نفهم احتياجك ونراجع المخططات لتحديد النقاط والأنظمة.' },
      { title: 'التوريد والتركيب', detail: 'ننسّق التوريد والتركيب مع فرق الكهرباء والتشطيب.' },
      { title: 'البرمجة والاختبار', detail: 'نبرمج المشاهد ونختبر تشغيل الأنظمة مع بعض.' },
      { title: 'التشغيل والتسليم', detail: 'نراجع التشغيل معك ونشرح لك طريقة الاستخدام.' },
    ],
  },
  support: {
    label: 'الدعم والتعاون', aftercare: 'الدعم بعد التسليم',
    aftercareDetail: 'نساعدك في التشغيل والصيانة بعد التسليم. وتتحدّد تغطية الضمان في عرض المشروع.',
    partners: 'للمهندسين ومصممي الديكور',
    partnersDetail: 'نتعاون من مرحلة التصميم لتنسيق المخططات ونقاط التحكّم وتجهيزات الموقع قبل التنفيذ.',
    action: 'تواصل بخصوص التعاون',
  },
  about: {
    eyebrow: 'عن MAR.tech', title: 'جودة التنفيذ', emphasis: 'هي اللي بتميّزنا.',
    description: 'رؤيتنا في MAR.tech إن البيت الذكي في مصر يبقى سهل الاستخدام ويعتمد عليه كل يوم. بنصمّم كل نظام حول طريقة عيشك، من اختيار نقاط التحكّم لحد ضبط المشاهد.',
    standards: 'معاييرنا في كل مشروع',
    checklist: [
      'بنراجع المخطّط والتوصيلات قبل التركيب.',
      'بنختبر الأجهزة والمشاهد مع بعض قبل التسليم.',
      'بنراجع التشغيل معك وبندعمك بعد التسليم.',
    ],
    clients: {
      title: 'عملائنا',
      arabGulf: 'الخليج العربي للمقاولات',
      alRowad: 'شركة الرواد',
    },
  },
  consultation: {
    eyebrow: 'التواصل', emphasis: 'لمشروعك.',
    description: 'شاركنا تفاصيل مشروعك ومرحلته. هنتواصل معك عشان نفهم احتياجك ونناقش الخطوة الجاية.',
    received: 'استلمنا طلبك.',
    confirmation: 'فريق MAR.tech هيتواصل معك على رقم الهاتف اللي سجلته.',
    returnHome: 'العودة لبداية الصفحة', formTitle: 'بيانات المشروع',
    name: 'الاسم الكامل', namePlaceholder: 'الاسم بالكامل',
    phone: 'رقم الهاتف', phonePlaceholder: 'اكتب الرقم مع رمز الدولة',
    projectType: 'نوع المشروع', chooseType: 'اختر النوع',
    projectStage: 'مرحلة المشروع', chooseStage: 'اختر المرحلة',
    location: 'موقع المشروع', locationPlaceholder: 'المدينة أو المنطقة',
    inquiry: 'تفاصيل طلبك', optional: '(اختياري)',
    inquiryPlaceholder: 'احكيلنا عن مشروعك وإيه الأنظمة اللي حابب تتحكّم فيها',
    submitting: 'جاري الإرسال…', submit: 'إرسال طلب الاستشارة',
    privacy: 'نستخدم بياناتك للتواصل معك بخصوص الطلب.',
    sendError: 'تعذّر إرسال الطلب. جرّب مرة تانية.',
    connectionError: 'تعذّر الاتصال بخدمة الاستشارات. جرّب مرة تانية.',
    types: { villa: 'فيلا', apartment: 'شقّة', commercial: 'تجاري', other: 'أخرى' },
    stages: { design: 'التصميم', construction: 'الإنشاء', finishing: 'التشطيب', completed: 'مكتمل' },
    errors: {
      name: 'اكتب اسمك الكامل، بحد أقصى 100 حرف.',
      phone: 'اكتب رقم هاتف صحيح عشان نقدر نتواصل معك.',
      projectType: 'اختر نوع المشروع.', projectStage: 'اختر مرحلة المشروع.',
      location: 'اكتب المدينة أو المنطقة، بحد أقصى 120 حرفًا.',
      inquiry: 'اكتب تفاصيل الطلب في 1500 حرف أو أقل.',
    },
  },
  protocolPage: {
    home: 'الصفحة الرئيسية', eyebrow: 'أنظمة المنزل الذكي', action: 'ناقش احتياجات مشروعك',
    gallery: 'أجهزة مختارة',
    photos: {
      'interra-touch-panel': { caption: 'لوحة تحكّم باللمس', alt: 'لوحة حائط سوداء بأزرار تحكّم ملوّنة على الشاشة' },
      'interra-room-controller': { caption: 'وحدة تحكّم بالغرفة', alt: 'وحدة تحكّم بلمسة نهائية ذهبية وشاشة ملوّنة لدرجة الحرارة' },
      'hdl-touch-panel': { caption: 'لوحة تحكّم باللمس', alt: 'شاشة لمس أفقية سوداء بجوار قرص تحكّم بإطار برونزي' },
      'hdl-curtain-keypad': { caption: 'لوحة تحكّم بالستائر', alt: 'لوحة سوداء بأربعة أزرار للتحكّم في الستائر الشفافة والمعتمة' },
      'orvibo-mixpad-10': { caption: 'لوحة تحكّم MixPad 10', alt: 'شاشة لمس سوداء عريضة بجوار شبكة سماعة معدنية' },
      'orvibo-mixswitch': { caption: 'مفتاح مشاهد MixSwitch', alt: 'مفتاح رمادي داكن بأربعة أجزاء على حائط داكن' },
      'orvibo-v5-lock': { caption: 'قفل ذكي V5', alt: 'الوجه الأمامي والخلفي لقفل باب أسود بلوحة أرقام مضيئة' },
    },
  },
  knxPage: {
    partners: 'شركاؤنا في تقنيات KNX',
    partnerDetail: 'بنختار الأجهزة وواجهات التحكّم المتوافقة من العلامات دي حسب احتياجات كل مشروع.',
  },
  protocols: {
    knx: {
      heading: 'الأتمتة الذكية بنظام KNX',
      title: 'نظام واحد للتحكّم في المبنى',
      detail: 'في MAR.tech بنصمّم أنظمة KNX للبيوت والفنادق والمشروعات التجارية، ونربط الإضاءة والتكييف والستائر عشان تتحكّم في المكان من نظام واحد.',
      cards: [
        { icon: 'light', title: 'إضاءة ذكية', detail: 'اضبط شدة الإضاءة واحفظ مشاهدك المفضّلة، أو خلّي الحساسات تضبط الإضاءة تلقائيًا حسب وجود أشخاص في الغرفة وضوء النهار.' },
        { icon: 'climate', title: 'إدارة غرف النزلاء (GRMS)', detail: 'الضيف يقدر يتحكّم في الإضاءة والتكييف والستائر وخدمات الغرفة من مكان واحد، والفندق يقدر يدير استهلاك الطاقة في الغرف.' },
        { icon: 'knx', title: 'ليه KNX؟', detail: 'معيار دولي مفتوح يسمح لأجهزة متوافقة من شركات مختلفة تشتغل مع بعض، ويديك مرونة في اختيار الأجهزة وتوسيع النظام مع الوقت.' },
      ],
    },
    zigbee: {
      heading: 'الأتمتة الذكية بنظام Zigbee',
      title: 'تحكّم لاسلكي يناسب بيتك',
      detail: 'في MAR.tech بنختار للبيوت في مصر أجهزة Zigbee من علامات عالمية زي ORVIBO، وبنركّز على جودة التصنيع والتشطيب العصري والاعتمادية في الاستخدام اليومي.',
      cards: [
        { icon: 'plan', title: 'تصميم وتشطيب', detail: 'اختار مفاتيح ولوحات تحكّم ذكية بتشطيبات تناسب خامات وألوان الديكور.' },
        { icon: 'wireless', title: 'أجهزة تشتغل مع بعض', detail: 'اربط الإضاءة والستائر والتكييف المتوافقين في نظام لاسلكي واحد، واضبط مشاهد تناسب روتين يومك.' },
        { icon: 'shield', title: 'قيمة تناسب ميزانيتك', detail: 'بنقارن جودة التصنيع والوظائف وتوافق الأجهزة عشان نرشّح لك التجهيزات اللي تناسب احتياجك وميزانيتك.' },
      ],
    },
  },
};

export const translations = { en, ar };
