import type { Messages } from './en';

/** Every piece of text on the site, in Arabic (Modern Standard Arabic). */
export const ar: Messages = {
  meta: {
    title: 'محمود علي زيد – مهندس Full Stack أول',
    description:
      'مهندس Full Stack أول بخبرة تزيد على 7 سنوات في React و TypeScript، أبني تطبيقات متكاملة بـ Node.js و PostgreSQL وميزات ذكاء اصطناعي عبر Claude API.',
  },
  skipLink: 'انتقل إلى المحتوى',
  nav: {
    label: 'القائمة الرئيسية',
    menu: 'القائمة',
    about: 'نبذة',
    skills: 'المهارات',
    projects: 'المشاريع',
    experience: 'الخبرة',
    contact: 'تواصل',
  },
  language: {
    switchTo: 'English',
    switchLabel: 'التبديل إلى الإنجليزية',
  },
  newTab: '(يفتح في تبويب جديد)',
  hero: {
    status: 'متاح لفرص Full Stack جديدة',
    greeting: 'مرحباً، أنا',
    name: 'محمود علي زيد',
    role: 'مهندس Full Stack أول',
    separator: '، ',
    tagline:
      'أبني تطبيقات ويب سريعة وسهلة الاستخدام بـ React و TypeScript، تعمل خلفها Node.js و PostgreSQL، ومؤخراً ميزات ذكاء اصطناعي يمكن الوثوق بها.',
    location: 'عمّان، الأردن · مستعد للانتقال',
    primaryCta: 'شاهد أعمالي',
    secondaryCta: 'تواصل معي',
  },
  about: {
    title: 'نبذة عني',
    paragraphs: [
      'أنا مهندس Full Stack، عملت أكثر من 7 سنوات في Optimum Partners، وهي شركة استشارات برمجية في عمّان، أبني تطبيقات ويب لعملاء دوليين. كان معظم عملي في الواجهات الأمامية: React و Next.js و TypeScript و Angular، ومكتبات مكوّنات مشتركة في Storybook، وواجهات مبنية من تصاميم Figma.',
      'خلال ذلك طوّرت خدمات Node.js و Express، ومؤخراً تعمّقت أكثر في جهة الخادم: بنيت لتطبيق TaskFlow واجهة API بـ Express على PostgreSQL، مع نظام تسجيل دخول كتبته بنفسي و50 اختبار تكامل.',
      'وأبني كذلك ميزات ذكاء اصطناعي عبر Claude API، من وكيل بحث يستدعي الأدوات في حلقة، إلى ميزات تحوّل ملاحظة عادية إلى مهام. وأهتم بما لا يراه المستخدم: التحقق مما يعيده النموذج، وحدود الاستخدام، والتكلفة، وإبقاء المفاتيح على الخادم.',
    ],
    factsLabel: 'معلومات سريعة',
    facts: [
      { label: 'الخبرة', value: 'أكثر من 7 سنوات' },
      { label: 'مكان الإقامة', value: 'عمّان، الأردن' },
      { label: 'منفتح على', value: 'الانتقال إلى بلد آخر' },
      { label: 'التعليم', value: 'بكالوريوس هندسة البرمجيات، جامعة فيلادلفيا' },
      { label: 'اللغات', value: 'العربية (اللغة الأم)، الإنجليزية (مستوى مهني)' },
    ],
  },
  skills: {
    title: 'المهارات',
    intro: 'الأدوات التي أستخدمها يومياً، مقسّمة حسب طريقة استخدامي لها.',
    groups: {
      frontend: 'الواجهات الأمامية',
      backend: 'الخادم',
      databases: 'قواعد البيانات',
      ai: 'الذكاء الاصطناعي',
      testing: 'الاختبارات',
      tools: 'أدوات وممارسات',
    },
  },
  projects: {
    title: 'المشاريع',
    intro:
      'تطبيقان مفتوحا المصدر بنيتهما مؤخراً. كلاهما يشغّل ميزات الذكاء الاصطناعي على الخادم، فلا يصل مفتاح الـ API إلى المتصفح أبداً.',
    highlightsLabel: 'أبرز النقاط',
    stackLabel: 'التقنيات',
    code: 'الكود على GitHub',
    items: {
      cinescope: {
        name: 'CineScope',
        tagline: 'اكتشاف الأفلام والمسلسلات بالذكاء الاصطناعي',
        description:
          'تصفّح الأفلام والمسلسلات من TMDb وابحث عنها واحفظها، أو صِف ما تحب أن تشاهده، بالعربية أو الإنجليزية، ويجده لك وكيل ذكاء اصطناعي.',
        highlights: [
          'وكيل بحث: يستدعي Claude ثلاث أدوات من TMDb في حلقة تصل إلى خمس جولات، وتظهر كل عملية بحث على الصفحة لحظة حدوثها.',
          'لا عناوين مختلَقة: كل اقتراح يُطابَق مع ما أعادته الأدوات فعلاً، والإجابة يجب أن تطابق JSON schema.',
          'حوالي 0.05 دولار لكل بحث، بفضل prompt caching وحدّ لكل زائر، مع إبقاء المفتاح على الخادم.',
        ],
        imageAlt:
          'البحث الذكي في CineScope: طلب لفيلم يشبه Inception لكن أخف، وعمليات البحث الثلاث التي أجراها الوكيل، وستة اقتراحات مع سبب لكل منها.',
      },
      taskflow: {
        name: 'TaskFlow',
        tagline: 'تطبيق مهام Full Stack بالذكاء الاصطناعي',
        description:
          'تطبيق مهام بحسابات للمستخدمين، مبني بالكامل: واجهة Next.js، و API بـ Express على PostgreSQL، وذكاء اصطناعي يحوّل ملاحظة عشوائية إلى مهام بتواريخ.',
        highlights: [
          'REST API مع Prisma: جداول مترابطة، و migrations بإصدارات، وتحقق من المدخلات بـ zod، وشكل واحد للأخطاء في كل مكان.',
          'تسجيل دخول مبني من الصفر: تشفير كلمات المرور بـ Argon2id، و httpOnly cookies، وتخزين hash للـ token فقط، وحدّ لمحاولات الدخول.',
          '50 اختبار تكامل على قاعدة بيانات منفصلة، منها محاولات لقراءة مهام مستخدم آخر أو تعديلها على كل مسار.',
          'ثلاث ميزات ذكاء اصطناعي (من ملاحظة إلى مهام، ومن مهمة إلى خطوات، وخطة اليوم)، كل منها يُتحقق منه بـ schema وتراجعه أنت قبل الحفظ.',
        ],
        imageAlt:
          'لوحة TaskFlow: أعداد المهام، وشريط إنجاز بنسبة 29%، وخطة يومية من الذكاء الاصطناعي ترتّب خمس مهام مع سبب لكل منها.',
      },
    },
    architecture: {
      title: 'كيف تترابط أجزاء TaskFlow',
      nodes: [
        { name: 'المتصفح', note: 'Session cookie' },
        { name: 'Next.js', note: 'الصفحات والـ proxy ومسارات AI' },
        { name: 'Express API', note: 'الدخول والتحقق' },
        { name: 'PostgreSQL', note: 'عبر Prisma' },
      ],
      ai: { name: 'Claude API', note: 'يستدعيه Next.js من الخادم' },
    },
  },
  experience: {
    title: 'الخبرة',
    intro: 'أكثر من 7 سنوات في بناء تطبيقات الويب وإطلاقها، معظمها في شركة واحدة.',
    items: [
      {
        role: 'مطوّر Full Stack وذكاء اصطناعي',
        company: 'مشاريع مستقلة',
        period: '2026 – الآن',
        points: [
          'بناء ميزات LLM عبر Claude API: استخدام الأدوات والوكلاء، و structured outputs، و prompt caching، والبث المباشر، وضبط التكلفة.',
          'بنيت CineScope و TaskFlow ونشرتهما مفتوحَي المصدر، ثم طوّرت TaskFlow إلى تطبيق Full Stack بـ Express API و PostgreSQL.',
          'أعمل مع Claude Code كشريك برمجة ذكي في التخطيط للتعديلات ومراجعتها واختبارها.',
        ],
      },
      {
        role: 'مطوّر Full Stack أول',
        company: 'Optimum Partners، عمّان',
        period: '2022 – 2026',
        points: [
          'سلّمت أكثر من 10 تطبيقات ويب لشركات وعملاء دوليين، معظمها بـ React و TypeScript.',
          'صمّمت مكتبات مكوّنات React مشتركة في Storybook، وحوّلت تصاميم Figma إلى واجهات متجاوبة.',
          'ربطت الواجهات بـ REST و GraphQL APIs، وأضفت endpoints جديدة لخدمات Node.js و Express.',
          'حسّنت الأداء بـ memoization و lazy loading و code splitting، وعملت على تطبيقات Next.js بـ server-side rendering.',
          'درّبت مطوّرين جدداً، وأجريت مراجعات الكود، وشاركت في المقابلات التقنية.',
        ],
      },
      {
        role: 'مطوّر Full Stack',
        company: 'Optimum Partners، عمّان',
        period: '2019 – 2022',
        points: [
          'بنيت تطبيقات ويب متجاوبة بـ React و JavaScript و TypeScript.',
          'صنعت مكوّنات واجهة قابلة لإعادة الاستخدام وربطتها بخدمات REST و GraphQL.',
          'أضفت ميزات لخدمات Node.js و Express قائمة، وسلّمت إصلاحات وتحسينات أداء ضمن فرق Scrum.',
        ],
      },
    ],
  },
  contact: {
    title: 'تواصل',
    heading: 'لنعمل معاً',
    intro:
      'أبحث عن فرص Full Stack جديدة، ومستعد للانتقال. البريد الإلكتروني أسرع طريقة للتواصل معي.',
    email: 'البريد الإلكتروني',
    copy: 'نسخ',
    copyLabel: 'نسخ عنوان البريد الإلكتروني',
    copied: 'تم النسخ',
    copiedAnnouncement: 'تم نسخ عنوان البريد الإلكتروني',
    cv: 'تحميل السيرة الذاتية',
    cvNote: 'PDF، صفحتان، بالإنجليزية',
  },
  footer: {
    builtWith: 'صُمّم بـ React و TypeScript و Vite.',
    backToTop: 'العودة إلى الأعلى',
  },
};
