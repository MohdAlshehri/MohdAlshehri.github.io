// ============================================================
// المشاريع — كل مشروع كتلة واحدة فيها العربي والإنجليزي
// group: "work" يظهر في «مشاريع مختارة»، و "product" في «منتجات رقمية وتجارب»
// mock: شكل المعاينة المرسومة (booking, attendance, portal, accreditation,
//        files, report, assistant, wathiq, library, legal, fund, excel)
// لإضافة مشروع: انسخ كتلة كاملة والصقها، وغيّر slug إلى اسم إنجليزي فريد بدون مسافات
// ============================================================

export const projects = [
  // ------------------------------------------------------------ WORK
  {
    mockTitle: { ar: "ملف الاعتماد المؤسسي", en: "Institutional Accreditation File" },
    slug: "institutional-accreditation",
    group: "work",
    mock: "accreditation",
    year: "2026",
    title: { ar: "الاعتماد المؤسسي من الهيئة السعودية للتخصصات الصحية", en: "SCFHS Institutional Accreditation" },
    summary: {
      ar: "أنسّق ملف الاعتماد المؤسسي للمستشفى السعودي الألماني – عسير، ليصبح منشأة صحية أكاديمية معتمدة للتدريب.",
      en: "I coordinate the institutional accreditation file for Saudi German Hospital – Aseer, on its path to becoming an accredited academic training institution.",
    },
    sector: { ar: "الحوكمة والاعتماد", en: "Governance & Accreditation" },
    role: {
      ar: "منسق ملف الاعتماد بتكليف من الممثل النظامي للشؤون الأكاديمية والتدريب (DIO)، منذ أكتوبر 2026",
      en: "Accreditation file coordinator, assigned by the Designated Institutional Official (DIO), since October 2026",
    },
    before: {
      ar: ["بيانات موزعة على الأقسام", "تراخيص تحتاج متابعة", "محاضر لجان متفرقة", "مستندات مطلوبة للزيارة"],
      en: ["Data spread across departments", "Licenses to track", "Scattered committee minutes", "Documents due for the visit"],
    },
    need: {
      ar: "الاعتماد المؤسسي يتطلب ملفاً متكاملاً يثبت جاهزية المنشأة كاملة: المدربين، والمتدربين، وبرامج الإقامة، والحوكمة. والبيانات موزعة على أقسام وبرامج متعددة.",
      en: "Institutional accreditation requires a complete file proving the readiness of the entire institution: trainers, trainees, residency programs and governance. The data, however, was spread across many departments and programs.",
    },
    approach: {
      ar: [
        "جمعت بيانات المدربين وتراخيصهم المهنية وتابعت صلاحيتها.",
        "أعددت بيانات المتدربين من أطباء الإقامة (Residents).",
        "جهّزت ملفات برامج الإقامة ومستنداتها وإحصاءاتها.",
        "وثّقت مستندات الحوكمة واجتماعات اللجان ومخرجاتها.",
        "أعددت التقارير والإحصاءات المطلوبة لمعايير الاعتماد.",
        "عرضت المستندات والشواهد على فريق الهيئة أثناء الزيارة، بالتعاون مع الـ DIO ونائبه (D.DIO).",
      ],
      en: [
        "Compiled trainer data and professional licenses, and tracked their validity.",
        "Prepared trainee data for all residents.",
        "Prepared residency program files, documents and statistics.",
        "Documented governance records, committee meetings and their outcomes.",
        "Prepared the reports and statistics required by the accreditation standards.",
        "Presented the documents and evidence to the SCFHS team during the visit, alongside the DIO and Deputy DIO.",
      ],
    },
    results: {
      ar: ["زيارة الهيئة تمت بنجاح في ديسمبر 2026", "العمل مستمر منذ أكتوبر 2026", "الهدف: الاعتماد المؤسسي الكامل للمنشأة"],
      en: ["SCFHS site visit successfully completed in December 2026", "Work ongoing since October 2026", "Goal: full institutional accreditation"],
    },
    tools: ["Google Sheets", "Google Drive", "Notion", "Dropbox", { ar: "أدوات الذكاء الاصطناعي", en: "AI tools" }],
  },
  {
    slug: "hall-booking",
    group: "work",
    mock: "booking",
    year: "2026",
    title: { ar: "أتمتة حجز القاعات التدريبية", en: "Training Hall Booking Automation" },
    summary: {
      ar: "عشر قاعات في نظام حجز واحد، مع نموذج ذكي لطلبات المستأجرين من داخل المستشفى وخارجه.",
      en: "Ten training halls in one booking system, with a smart request form for internal and external organizers.",
    },
    sector: { ar: "أكاديمية طبية", en: "Medical Academy" },
    role: { ar: "تحليل الإجراء، تصميم النظام، التشغيل والتدريب", en: "Process analysis, system design, rollout and training" },
    before: {
      ar: ["دفتر حجوزات ورقي", "اتصالات وتنسيق يدوي", "تعارض في المواعيد", "بيانات مستأجر ناقصة"],
      en: ["Paper booking log", "Calls and manual coordination", "Double bookings", "Incomplete requester details"],
    },
    need: {
      ar: "كانت حجوزات القاعات تُدار يدوياً، فتتكرر التعارضات ويضيع وقت الفريق في التنسيق، ولا توجد صورة واضحة لإشغال القاعات.",
      en: "Hall bookings were managed manually, so double bookings kept happening, the team lost time coordinating, and no one had a clear view of hall occupancy.",
    },
    approach: {
      ar: [
        "ربطت القاعات العشر بتقويم رقمي موحد يُدار مركزياً.",
        "صممت نموذجاً رقمياً لطلبات المستأجرين يجمع كل البيانات المطلوبة من أول مرة.",
        "فعّلت إشعارات بريدية تلقائية فور تسجيل أي طلب لضمان سرعة الاستجابة.",
        "جعلت إدارة الحجوزات ممكنة من الجهاز المكتبي أو تطبيق الجوال.",
      ],
      en: [
        "Connected all ten halls to one centrally managed digital calendar.",
        "Designed a digital request form for external organizers that captures every required detail the first time.",
        "Set up automatic email alerts the moment a request is submitted, ensuring a fast response.",
        "Made bookings manageable from a desktop or the mobile app.",
      ],
    },
    results: {
      ar: ["انتهاء التعارضات والأخطاء اليدوية", "انتقال كامل من الورق إلى الرقمي", "رفع الكفاءة التشغيلية في إدارة الحجوزات"],
      en: ["No more double bookings or manual errors", "A complete shift from paper to digital", "Greater operational efficiency in booking management"],
    },
    tools: ["Teamup", "Google Forms", "Google Sheets"],
  },
  {
    slug: "smart-attendance",
    group: "work",
    mock: "attendance",
    year: "2026",
    fitTitle: true,
    title: { ar: "النظام الذكي لتتبع الحضور والمشاركة", en: "Smart Attendance & Participation Tracking" },
    summary: {
      ar: "حضور الأطباء المقيمين يُسجّل رقمياً، وتُحفظ أوراق التحضير الموقعة تلقائياً، وتُستخرج الإحصاءات فوراً.",
      en: "Resident attendance is recorded digitally, signed sheets are archived automatically, and statistics are available instantly.",
    },
    sector: { ar: "التعليم الطبي", en: "Medical Education" },
    role: { ar: "تصميم المسار والنماذج ولوحات المتابعة", en: "Flow, forms and dashboard design" },
    before: {
      ar: ["أوراق تحضير مطبوعة", "أرشفة في ملفات", "حساب النسب يدوياً", "تأخر في التقارير"],
      en: ["Printed sign-in sheets", "Filed in folders", "Rates calculated by hand", "Late reports"],
    },
    need: {
      ar: "متابعة حضور قرابة 150 متدرباً في عدة برامج كانت تعتمد على الورق، والتقارير تتأخر ولا تعكس الإجازات والتدوير.",
      en: "Tracking attendance for around 150 trainees across several programs relied on paper, and reports came late and didn’t account for leave or rotations.",
    },
    approach: {
      ar: [
        "رصدت الحضور عبر نماذج رقمية دقيقة لكل نشاط.",
        "ربطت كل ورقة تحضير موقعة بأرشيف منظم يُحفظ آلياً.",
        "بنيت تحليلات حضور تلقائية لكل متدرب تراعي التدوير والإجازات.",
      ],
      en: [
        "Captured attendance through precise digital forms for each activity.",
        "Linked every signed attendance sheet to an organized, automatically saved archive.",
        "Built automatic per-trainee attendance analytics that account for rotations and leave.",
      ],
    },
    results: {
      ar: ["تقارير وإحصاءات فورية", "توثيق مزدوج رقمي وورقي", "متابعة أسهل للتقييم الدوري"],
      en: ["Instant reports and statistics", "Dual digital and paper records", "Easier periodic evaluations"],
    },
    tools: ["Google Forms", "Google Drive", "Google Sheets", "Data Studio"],
  },
  {
    fitTitle: true,
    slug: "academy-statistics-portal",
    group: "work",
    mock: "portal",
    year: "2026",
    title: { ar: "بوابة إحصاءات وفوترة الأكاديمية", en: "Academy Statistics & Billing Portal" },
    summary: {
      ar: "بوابة حية ثنائية اللغة تجمع التدريب السريري ودورات دعم الحياة وبرامج البورد السعودي والعربي والتطوير المهني CPD في شاشة واحدة.",
      en: "A live bilingual portal that brings clinical training, life support courses, Saudi and Arab Board programs, and CPD together in one view.",
    },
    sector: { ar: "إدارة أكاديمية", en: "Academy Management" },
    role: { ar: "تصميم البيانات واللوحات، بناء البوابة بأدوات الذكاء الاصطناعي", en: "Data and dashboard design; portal built with AI tools" },
    before: {
      ar: ["جداول متفرقة لكل برنامج", "تجميع يدوي للأرقام", "فواتير تُحسب بالآلة", "لا رؤية للإدارة"],
      en: ["Separate sheets per program", "Numbers compiled by hand", "Invoices on a calculator", "No visibility for management"],
    },
    need: {
      ar: "إدارة الأكاديمية تحتاج أرقاماً دقيقة ومحدثة عن المتدربين والإيرادات، بينما البيانات موزعة على ملفات كثيرة.",
      en: "Academy management needed accurate, up-to-date figures on trainees and revenue, but the data was spread across many files.",
    },
    approach: {
      ar: [
        "صممت قالب بيانات رئيسياً موحداً لكل قسم: إعدادات، ملف المتدربين، سجل التدوير والفوترة، الملخص المالي.",
        "بنيت لوحات منفصلة لأقسام: التدريب السريري، ودورات دعم الحياة، وبرامج البورد السعودي والعربي، والتطوير المهني CPD.",
        "جعلت البوابة تتحدث تلقائياً كلما تغيّرت البيانات، مع عرض خاص للجهات الشريكة.",
      ],
      en: [
        "Designed a unified master data template for each section: settings, trainee records, rotation and billing log, and financial summary.",
        "Built separate dashboards for each section: clinical training, life support courses, Saudi and Arab Board programs, and CPD.",
        "Made the portal update automatically whenever data changes, with a dedicated view for partner institutions.",
      ],
    },
    results: {
      ar: ["رؤية تنفيذية لحظية", "دقة أعلى في الفوترة", "قرارات أسرع مبنية على البيانات"],
      en: ["Real-time executive view", "More accurate billing", "Faster data-driven decisions"],
    },
    tools: ["Google Sheets", { ar: "أدوات الذكاء الاصطناعي", en: "AI tools" }],
  },
  {
    slug: "accreditation-readiness",
    group: "work",
    mock: "accreditation",
    year: "2026",
    title: { ar: "قالب الجاهزية لزيارات الاعتماد", en: "Accreditation Visit Readiness Template" },
    summary: {
      ar: "نموذج تشغيلي موحد لمعايير الهيئة السعودية للتخصصات الصحية، أسهم في اعتماد برنامج الأعصاب ورفع درجة الحوكمة.",
      en: "A unified operating template for SCFHS standards that supported the Neurology program’s accreditation and raised the governance score.",
    },
    sector: { ar: "الحوكمة والاعتماد", en: "Governance & Accreditation" },
    role: { ar: "منسق البرنامج، إعداد الشواهد وتقديمها في الزيارة", en: "Program coordinator; prepared the evidence and presented it during the visit" },
    before: {
      ar: ["معايير في ملف PDF", "شواهد في مجلدات متفرقة", "سؤال: ماذا بقي؟", "قلق قبل الزيارة"],
      en: ["Standards in a PDF", "Evidence in scattered folders", "“What’s still missing?”", "Pre-visit stress"],
    },
    need: {
      ar: "زيارات الاعتماد تتطلب شواهد كثيرة لكل معيار، ولم تكن هناك طريقة موحدة لمعرفة ما اكتمل وما بقي.",
      en: "Accreditation visits require extensive evidence for each standard, and there was no single way to see what was complete and what was still missing.",
    },
    approach: {
      ar: [
        "بنيت قالباً يربط كل معيار بشواهده وحالته ومسؤوله.",
        "أتمتّ حوكمة بيانات المدربين: التصنيف المهني، عقود العمل، الشهادات.",
        "أعددت لوحة جاهزية لمراجعة حوكمة الربع الثالث ومعايير ATA1 وATA2.",
        "نظّمت أرشيفاً للسياسات والقرارات ومحاضر الاجتماعات لكل برنامج.",
      ],
      en: [
        "Built a template linking each standard to its evidence, status and owner.",
        "Automated trainer records governance: professional classification, employment contracts and certificates.",
        "Prepared a readiness dashboard for the Q3 governance review and the ATA1 and ATA2 standards.",
        "Organized an archive of policies, decisions and meeting minutes for every program.",
      ],
    },
    results: {
      ar: ["اعتماد كامل لبرنامج الأعصاب", "الحوكمة من 64٪ إلى 77٪ خلال شهرين", "اعتماد القالب على مستوى المؤسسة والبرامج", "إشادة فريق تقييم الهيئة والإدارة"],
      en: ["Full accreditation for the Neurology program", "Governance score raised from 64% to 77% in two months", "Template adopted at the institutional and program levels", "Commended by the SCFHS survey team and management"],
    },
    tools: ["Google Sheets", "Google Drive", "Notion"],
  },
  {
    slug: "trainee-trainer-files",
    group: "work",
    mock: "files",
    year: "2026",
    title: { ar: "ملفات المتدربين والمدربين", en: "Trainee & Trainer Records" },
    summary: {
      ar: "منصة مركزية لبيانات المتدربين ومرفقاتهم ونتائجهم، مع ترميز لوني ينبّه قبل انتهاء التراخيص والدورات.",
      en: "A central platform for trainee data, attachments and results, with color-coded alerts before licenses and courses expire.",
    },
    sector: { ar: "التعليم الطبي", en: "Medical Education" },
    role: { ar: "تصميم هيكل البيانات ونظام التنبيهات", en: "Data structure and alert system design" },
    before: {
      ar: ["ملفات ورقية لكل طبيب", "تواريخ انتهاء منسية", "بحث طويل عن مرفق", "نتائج متفرقة"],
      en: ["A paper file for every doctor", "Missed expiry dates", "Endless searching for attachments", "Scattered results"],
    },
    need: {
      ar: "متابعة تراخيص الهيئة ودورات BLS وACLS لكل طبيب مقيم يدوياً كانت تعرّض البرنامج لمخالفات غير مقصودة.",
      en: "Manually tracking SCFHS licenses and BLS and ACLS courses for every resident left the program exposed to unintentional non-compliance.",
    },
    approach: {
      ar: [
        "أنشأت ملفاً رقمياً موحداً لكل متدرب: البيانات، المرفقات، نتائج الاختبارات الشهرية.",
        "فعّلت ترميزاً لونياً تلقائياً: أخضر ساري، أصفر يقترب، أحمر منتهٍ.",
        "طبّقت المنطق نفسه على ملفات المدربين وتصنيفاتهم وعقودهم.",
      ],
      en: [
        "Created a single digital record for each trainee: personal details, attachments and monthly exam results.",
        "Set up automatic color coding: green for valid, amber for expiring soon, red for expired.",
        "Applied the same logic to trainer records, classifications and contracts.",
      ],
    },
    results: {
      ar: ["لا ترخيص ينتهي دون علم", "وصول فوري لأي مرفق", "استمرارية التوافق الإداري"],
      en: ["No license expires unnoticed", "Instant access to any attachment", "Ongoing administrative compliance"],
    },
    tools: ["Google Sheets", "Google Drive"],
  },
  {
    slug: "doctors-daily-report",
    group: "work",
    mock: "report",
    year: "2026",
    title: { ar: "التقرير اليومي للأطباء", en: "Doctors’ Daily Report" },
    summary: {
      ar: "متابعة رقمية للتقرير الصباحي والأنشطة اليومية للأطباء المقيمين، بدل الكشوف المطبوعة.",
      en: "Digital tracking of residents’ morning report and daily activities, replacing printed sheets.",
    },
    sector: { ar: "التعليم الطبي", en: "Medical Education" },
    role: { ar: "رقمنة الإجراء وتصميم التقرير", en: "Process digitization and report design" },
    before: {
      ar: ["كشف يومي مطبوع", "تجميع أسبوعي يدوي", "صعوبة معرفة المتغيب", "لا مؤشرات"],
      en: ["A printed daily sheet", "Manual weekly compilation", "Hard to spot absences", "No indicators"],
    },
    need: {
      ar: "التقرير الصباحي نشاط تعليمي يومي، ومتابعته ورقياً لا تعطي البرنامج صورة عن الالتزام والمشاركة.",
      en: "The morning report is a daily teaching activity, and tracking it on paper gave the program no clear picture of commitment or participation.",
    },
    approach: {
      ar: [
        "صممت تسجيلاً يومياً سريعاً من الجوال لكل جلسة: المقدّم، الحالة، الحضور.",
        "جهّزت ملخصاً تلقائياً يومياً وأسبوعياً لكل برنامج.",
        "أضفت مؤشرات مشاركة لكل طبيب تُستخدم في التقييم.",
      ],
      en: [
        "Designed quick mobile logging for each session: presenter, case and attendance.",
        "Set up an automatic daily and weekly summary per program.",
        "Added participation indicators for each doctor, used in performance evaluations.",
      ],
    },
    results: {
      ar: ["صورة يومية واضحة للبرنامج", "توفير وقت التجميع الأسبوعي", "شواهد جاهزة للاعتماد"],
      en: ["A clear daily view of the program", "No more time lost on weekly compilation", "Accreditation-ready evidence"],
    },
    tools: ["Google Forms", "Google Sheets", "Data Studio"],
  },
  {
    slug: "academy-assistant",
    group: "work",
    mock: "assistant",
    year: "2026",
    title: { ar: "مساعد الأكاديمية الذكي", en: "Smart Academy Assistant" },
    summary: {
      ar: "مساعد بالذكاء الاصطناعي يجيب الفريق والمتدربين عن الإجراءات والسياسات والنماذج المعتمدة.",
      en: "An AI assistant that answers staff and trainee questions about approved procedures, policies and forms.",
    },
    sector: { ar: "أكاديمية طبية", en: "Medical Academy" },
    role: { ar: "الفكرة، تجهيز المعرفة، تصميم التجربة", en: "Concept, knowledge preparation, experience design" },
    before: {
      ar: ["نفس الأسئلة كل يوم", "سياسات في ملفات طويلة", "انتظار رد الموظف", "إجابات غير موحدة"],
      en: ["The same questions every day", "Policies buried in long files", "Waiting for staff replies", "Inconsistent answers"],
    },
    need: {
      ar: "أسئلة متكررة عن الإجراءات والنماذج تستهلك وقت الفريق، والإجابة موجودة أصلاً في سياسات معتمدة.",
      en: "Repeated questions about procedures and forms took up staff time, even though the answers already existed in approved policies.",
    },
    approach: {
      ar: [
        "جمعت السياسات والإجراءات والنماذج في قاعدة معرفة منظمة.",
        "جهّزت مساعداً يجيب بالعربية والإنجليزية ويشير إلى المصدر.",
        "جعلته يحوّل السؤال للموظف المختص عندما لا تكفي الإجابة.",
      ],
      en: [
        "Compiled policies, procedures and forms into an organized knowledge base.",
        "Set up an assistant that answers in Arabic and English and cites its sources.",
        "Configured it to refer questions to the right staff member when an answer isn’t enough.",
      ],
    },
    results: {
      ar: ["إجابات فورية وموحدة", "وقت أقل في الأسئلة المتكررة", "وصول أسهل للسياسات"],
      en: ["Instant, consistent answers", "Less time spent on repeated questions", "Easier access to policies"],
    },
    tools: [{ ar: "أدوات الذكاء الاصطناعي", en: "AI tools" }, "Google Drive"],
  },

  // ------------------------------------------------------------ PRODUCTS
  {
    slug: "wathiq",
    group: "product",
    mock: "wathiq",
    year: "2026",
    title: { ar: "واثق — نظام تشغيل الجمعيات", en: "Wathiq: An Operating System for Non-Profits" },
    summary: {
      ar: "منصة سحابية تدير بها الجمعيات الأهلية عملياتها وحوكمتها ومؤشراتها في مكان واحد.",
      en: "A cloud platform where non-profit associations manage their operations, governance and KPIs in one place.",
    },
    sector: { ar: "القطاع غير الربحي", en: "Non-Profit Sector" },
    role: { ar: "التحليل، النموذج الأولي، قرارات النطاق", en: "Analysis, prototype, scope decisions" },
    before: {
      ar: ["ملفات إكسل لكل قسم", "حوكمة على الورق", "تقارير مجلس متأخرة", "كل جمعية تبدأ من الصفر"],
      en: ["An Excel file per department", "Governance on paper", "Late board reports", "Every association starting from scratch"],
    },
    need: {
      ar: "الجمعيات الأهلية الصغيرة تحتاج نظاماً متكاملاً بسعر مناسب، بدل أدوات متفرقة لا تتحدث مع بعضها.",
      en: "Small associations need an integrated, affordable system instead of disconnected tools that don’t talk to each other.",
    },
    approach: {
      ar: [
        "صممت منصة متعددة الجمعيات، لكل جمعية بياناتها المعزولة.",
        "اعتمدت تسجيل الجمعية برقم ترخيصها مع التحقق منه.",
        "قررت أن البيانات لا تُحذف أبداً، وتبقى للقراءة فقط إذا توقف الحساب.",
      ],
      en: [
        "Designed a multi-tenant platform with isolated data per association.",
        "Set up association registration by license number, with verification.",
        "Established that data is never deleted; it becomes read-only if an account is paused.",
      ],
    },
    results: {
      ar: ["نموذج أولي مكتمل", "مبني على تجربة جمعية حقيقية", "جاهز لمرحلة التطوير"],
      en: ["A complete prototype", "Built on a real association’s experience", "Ready for the development phase"],
    },
    tools: [{ ar: "أدوات الذكاء الاصطناعي", en: "AI tools" }],
  },
  {
    slug: "digital-libraries",
    group: "product",
    mock: "library",
    year: "2026",
    title: { ar: "المكتبات الرقمية", en: "Digital Libraries" },
    summary: {
      ar: "مكتبة تصفح بأسلوب الكتاب الحقيقي لمؤلفات العلماء والمشايخ والأكاديميين، بلا تكلفة استضافة.",
      en: "A flipbook-style online library for the works of scholars, sheikhs and academics, at zero hosting cost.",
    },
    sector: { ar: "نشر رقمي", en: "Digital Publishing" },
    role: { ar: "التصميم والبناء والتسليم", en: "Design, build and handover" },
    before: {
      ar: ["كتب PDF في مجلد مشترك", "روابط تضيع في القروبات", "لا واجهة تليق بالمؤلف", "صعوبة الوصول من الجوال"],
      en: ["PDFs in a shared folder", "Links lost in group chats", "No showcase worthy of the author", "Hard to read on mobile devices"],
    },
    need: {
      ar: "المؤلفون ينشرون كتبهم كملفات متفرقة، ولا يوجد مكان واحد أنيق يجمعها ويسهل مشاركته.",
      en: "Authors shared their books as scattered files, with no single, elegant place to collect and share them.",
    },
    approach: {
      ar: [
        "بنيت موقع مكتبة بتصفح يشبه الكتاب الورقي.",
        "سهّلت رفع الغلاف والكتاب لإضافة إصدارات جديدة.",
        "سلّمت المكتبة كاملة لصاحبها على حسابه دون تكاليف شهرية.",
      ],
      en: [
        "Built a library website with realistic, book-like page turning.",
        "Simplified uploading covers and books for new titles.",
        "Handed the library over to the owner’s own account, with no monthly costs.",
      ],
    },
    results: {
      ar: ["أول مكتبة: 36 كتاباً", "تكرار التجربة لمؤلفين آخرين", "إضافة إصدارات جديدة بشكل دوري"],
      en: ["First library: 36 books", "Replicated for other authors", "New titles added regularly"],
    },
    tools: ["GitHub Pages", { ar: "أدوات الذكاء الاصطناعي", en: "AI tools" }],
  },
  {
    slug: "law-office-automation",
    group: "product",
    mock: "legal",
    year: "2026",
    title: { ar: "منظومة أتمتة مكتب محاماة", en: "Law Office Automation" },
    summary: {
      ar: "العقود والوكالات والجلسات في منظومة واحدة على أدوات Google، بتنبيهات تلقائية وتقويم موحد.",
      en: "Contracts, powers of attorney and court hearings in one Google-based system, with automatic alerts and a shared calendar.",
    },
    sector: { ar: "قطاع قانوني", en: "Legal Sector" },
    role: { ar: "تحليل الاحتياج، تصميم المنظومة، التنفيذ", en: "Needs analysis, system design, delivery" },
    before: {
      ar: ["أكثر من 100 عقد ورقي", "مواعيد جلسات في الذاكرة", "وكالات تنتهي دون تنبيه", "ملفات بلا فهرسة"],
      en: ["100+ paper contracts", "Hearing dates kept in memory", "Powers of attorney expiring unnoticed", "Unindexed files"],
    },
    need: {
      ar: "مكتب يحتاج تنظيم عقوده وجلساته بأبسط طريقة ممكنة، دون أنظمة معقدة أو تكاليف تشغيل.",
      en: "The office needed to organize its contracts and court hearings as simply as possible, without complex systems or running costs.",
    },
    approach: {
      ar: [
        "صممت نماذج إدخال للعقود والوكالات، وقاعدة بيانات في جداول Google.",
        "أتمتّ توليد المستندات من قوالب معتمدة.",
        "ربطت الجلسات بالتقويم مع تنبيهات بالبريد.",
      ],
      en: [
        "Designed entry forms for contracts and powers of attorney, with Google Sheets as the database.",
        "Automated document generation from approved templates.",
        "Synced court hearings to the calendar with email reminders.",
      ],
    },
    results: {
      ar: ["تشغيل بلا تكلفة شهرية", "جاهز للانتقال إلى Google Workspace", "واجهة واضحة لفريق المكتب"],
      en: ["Zero monthly running costs", "Ready to migrate to Google Workspace", "A clear interface for the office team"],
    },
    tools: ["Google Forms", "Google Sheets", "Google Docs", "Google Calendar"],
  },
  {
    slug: "nonprofit-excel-systems",
    group: "product",
    mock: "excel",
    year: "2025",
    title: { ar: "أنظمة إدارية للقطاع غير الربحي", en: "Management Systems for Non-Profits" },
    summary: {
      ar: "أربعة أنظمة جاهزة: لوحة الحوكمة، الحضور والإجازات، الموارد البشرية، الرواتب ونهاية الخدمة.",
      en: "Four ready-to-use systems: a governance dashboard, attendance and leave, HR, and payroll with end-of-service benefits.",
    },
    sector: { ar: "القطاع غير الربحي", en: "Non-Profit Sector" },
    role: { ar: "التحليل والتصميم والتنفيذ", en: "Analysis, design and delivery" },
    before: {
      ar: ["حسابات رواتب يدوية", "إجازات في رسائل", "مؤشرات حوكمة غير واضحة", "لا قوالب موحدة"],
      en: ["Manual payroll", "Leave requests in messages", "Unclear governance indicators", "No standard templates"],
    },
    need: {
      ar: "الجمعيات الصغيرة لا تملك ميزانية أنظمة كبيرة، لكنها تحتاج أدوات منضبطة لإدارة الموظفين والحوكمة.",
      en: "Small associations can’t afford large systems, yet they need reliable tools to manage staff and governance.",
    },
    approach: {
      ar: [
        "صممت أنظمة إكسل جاهزة للاستخدام بلا تدريب طويل.",
        "حميت المعادلات وأضفت لوحات ملخصة تلقائية.",
        "وحّدت القوالب لتصلح لأكثر من جهة.",
      ],
      en: [
        "Designed ready-to-use Excel systems that require no lengthy training.",
        "Protected the formulas and added automatic summary dashboards.",
        "Standardized the templates to work across organizations.",
      ],
    },
    results: {
      ar: ["أربعة أنظمة جاهزة", "مستخدمة في جمعيات فعلية", "أساس لمنصة واثق"],
      en: ["Four ready-to-use systems", "In use by active associations", "The foundation for Wathiq"],
    },
    tools: ["Microsoft Excel"],
  },
];

export const workProjects = projects.filter((p) => p.group === "work");
export const productProjects = projects.filter((p) => p.group === "product");
