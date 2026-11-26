/**
 * Mohammed Ahmed Mohammed Al-Mqtai — Portfolio Interactions & i18n
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const THEME_KEY = 'portfolio-theme';
  const LANG_KEY = 'portfolio-lang';

  const root = document.documentElement;
  const header = document.getElementById('site-header');
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const metaDesc = document.querySelector('meta[name="description"]');

  /* ------------------------------------------------------------------------
     0. BILINGUAL TRANSLATION DICTIONARY (EN default / AR)
     ------------------------------------------------------------------------ */
  const translations = {
    en: {
      page_title: 'Mohammed Al-Mqtai | Flutter & Web Developer',
      meta_description:
        'Portfolio of Mohammed Ahmed Mohammed Al-Mqtai — Flutter & Web Developer and third-year Information Technology student at Al-Razi University.',
      skip_link: 'Skip to main content',
      brand_aria: 'Mohammed Al-Mqtai — Home',
      brand_name: 'Mohammed Al-Mqtai',
      brand_role: 'Flutter & Web Dev',
      lang_toggle_aria: 'Switch language to Arabic',
      theme_to_light: 'Switch to light mode',
      theme_to_dark: 'Switch to dark mode',
      menu_open_aria: 'Open navigation menu',
      menu_close_aria: 'Close navigation menu',

      nav_home: 'Home',
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_projects: 'Projects',
      nav_journey: 'Journey',
      nav_services: 'Services',
      nav_contact: 'Contact',

      hero_badge: 'IT Student \u2022 Al-Razi University (2024 \u2013 Present)',
      hero_title: 'Mohammed Ahmed<br><span class="gradient-text">Mohammed Al-Mqtai</span>',
      hero_alt_name: 'محمد أحمد محمد المقطعي',
      hero_subtitle:
        'Flutter & Web Developer <span class="divider-pipe" aria-hidden="true">|</span> Information Technology Student',
      hero_description:
        'I am an Information Technology student and aspiring software developer passionate about building mobile and web applications using modern technologies. My primary interests include Flutter application development, web development, database management, and crafting practical software solutions that address real-world challenges \u2014 combining technical knowledge with communication, problem-solving, creativity, and an entrepreneurial mindset.',
      hero_cta_projects: 'View Projects',
      hero_cta_contact: 'Contact Me',
      hero_hl1_label: 'Primary Focus',
      hero_hl1_val: 'Flutter & Web Apps',
      hero_hl2_label: 'Academic Level',
      hero_hl2_val: 'Third-Year IT Student',
      hero_hl3_label: 'Core Stack',
      hero_hl3_val: 'Dart, PHP, SQL, MySQL',

      about_eyebrow: 'About Me',
      about_title: 'Building Practical Solutions Through Code & Curiosity',
      profile_photo_alt: 'Mohammed Ahmed Mohammed Al-Mqtai',
      profile_placeholder_aria: 'Profile photo placeholder for Mohammed Ahmed Mohammed Al-Mqtai',
      profile_placeholder_caption: 'Profile Photo Placeholder',
      badge_name_key: 'Name',
      badge_name_val: 'Mohammed Al-Mqtai',
      badge_field_key: 'Field',
      badge_field_val: 'Information Technology',
      badge_uni_key: 'University',
      badge_uni_val: 'Al-Razi University',
      about_lead:
        'I am an Information Technology student at <strong>Al-Razi University</strong>, currently in my third academic year, with a strong passion for software development \u2014 particularly mobile application development using <strong>Flutter</strong> and modern web technologies.',
      about_p1:
        'My technical foundation spans <strong>Dart</strong>, <strong>Python fundamentals</strong>, <strong>Java OOP</strong>, <strong>C++</strong>, <strong>HTML</strong>, <strong>CSS</strong>, <strong>PHP</strong>, and <strong>SQL</strong>. I enjoy turning concepts into structured mobile applications, web platforms, administrative systems, and database-driven solutions.',
      about_p2:
        'Beyond writing code, I bring strong communication, persuasion, negotiation, customer relationship, and problem-solving skills. I am continuously improving both my technical and professional abilities, driven by a strong interest in combining software development, business thinking, and technology entrepreneurship.',
      pillar1_title: 'Mobile & Web Focus',
      pillar1_desc: 'Crafting responsive interfaces and multi-screen apps with Flutter, HTML, CSS, and PHP.',
      pillar2_title: 'Data & Systems',
      pillar2_desc: 'Designing organized database-driven workflows and practical administrative software.',
      pillar3_title: 'Communication & Vision',
      pillar3_desc: 'Bridging software engineering with negotiation, customer care, and entrepreneurial thinking.',

      skills_eyebrow: 'Technical & Professional Skills',
      skills_title: 'Tools, Technologies & Core Strengths',
      skills_subtitle:
        'An organized overview of the programming languages, frameworks, tools, and interpersonal skills I actively develop and apply.',
      skill_cat_1: 'Programming Languages',
      skill_cat_2: 'Mobile Development',
      skill_cat_3: 'Web Development',
      skill_cat_4: 'Database Management',
      skill_cat_5: 'Development Tools',
      skill_cat_6: 'Soft Skills',
      sk_dart: 'Dart',
      sk_python: 'Python (Fundamentals)',
      sk_java: 'Java (Object-Oriented Programming)',
      sk_cpp: 'C++',
      sk_html5: 'HTML5',
      sk_css3: 'CSS3',
      sk_php: 'PHP',
      sk_sql: 'SQL',
      sk_flutter: 'Flutter',
      sk_mobile_ui: 'Mobile UI Development',
      sk_multi_screen: 'Multi-Screen Application Development',
      sk_app_nav: 'Application Navigation',
      sk_auth_ui: 'Login and Authentication Interfaces',
      sk_android: 'Android Application Development',
      sk_html: 'HTML',
      sk_css: 'CSS',
      sk_frontend: 'Frontend Development',
      sk_backend_fund: 'Backend Development Fundamentals',
      sk_mysql: 'MySQL',
      sk_db_fund: 'Database Fundamentals',
      sk_data_mgmt: 'Data Management',
      sk_vscode: 'Visual Studio Code (VS Code)',
      sk_android_studio: 'Android Studio',
      sk_comm: 'Effective Communication',
      sk_persuasion: 'Persuasion and Negotiation',
      sk_crm: 'Customer Relationship Management',
      sk_problem: 'Problem-Solving',
      sk_teamwork: 'Teamwork',
      sk_creative: 'Creative Thinking',
      sk_fast_learn: 'Fast Learning',
      sk_presentation: 'Presentation Skills',
      sk_marketing: 'Marketing Skills',

      projects_eyebrow: 'Projects & Direction',
      projects_title: 'Featured Software Concepts & Builds',
      projects_subtitle:
        'Projects representing my core development focus across administrative systems, Flutter mobile apps, web platforms, and database management.',
      view_project_btn: 'View Project',

      proj1_pill: 'Project Concept / In Development',
      proj1_cat: 'Full-Scale Administrative Software',
      proj1_title: 'School Management System',
      proj1_desc:
        'A comprehensive school management system designed to streamline academic and administrative operations, including student management, teacher management, attendance, grades, and institutional administration.',

      proj2_pill: 'Practice & Ongoing Builds',
      proj2_cat: 'Mobile Development',
      proj2_title: 'Flutter Mobile Applications',
      proj2_desc:
        'Modern Android applications focused on intuitive user interfaces, smooth navigation, and practical functionality \u2014 including multi-screen flows and clean authentication screens.',

      proj3_pill: 'Academic & Personal Builds',
      proj3_cat: 'Web Development',
      proj3_title: 'Web Development Projects',
      proj3_desc:
        'Responsive websites and web-based solutions designed with clean interfaces, structured layouts, and modern web technologies connected to backend fundamentals.',

      proj4_pill: 'Data Architecture & Practice',
      proj4_cat: 'Database Development',
      proj4_title: 'Database Management Solutions',
      proj4_desc:
        'Database-driven solutions designed to organize information, manage records, and support efficient data operations through structured relational schemas.',

      journey_eyebrow: 'Academic & Technical Progression',
      journey_title: 'Learning Journey & Development',
      journey_subtitle: 'Key milestones in my academic studies and self-driven software development growth.',
      journey_focus_badge: 'Focus',
      j1_badge: '2024 \u2013 Present',
      j1_sub: 'Al-Razi University',
      j1_title: 'Academic Foundation',
      j1_desc:
        'Studying Information Technology and developing foundational knowledge in programming, databases, computer systems, and software development.',
      j2_sub: 'Flutter & Dart',
      j2_title: 'Mobile Application Development',
      j2_desc:
        'Developing skills in Flutter, mobile UI design, application navigation, and Android application development.',
      j3_sub: 'Frontend & Backend Fundamentals',
      j3_title: 'Web Development',
      j3_desc:
        'Learning and practicing HTML, CSS, PHP, and MySQL to build responsive websites and database-driven applications.',
      j4_sub: 'Software Engineering & Modern Technologies',
      j4_title: 'Continuous Technical Growth',
      j4_desc:
        'Expanding technical knowledge, exploring modern development practices, and working toward building integrated software solutions.',

      services_eyebrow: 'What I Build',
      services_title: 'Development Services & Capabilities',
      services_subtitle:
        'Areas where I apply my academic training and practical skills to deliver clean, functional digital solutions.',
      srv1_title: 'Mobile Application Development',
      srv1_desc:
        'Building modern Android applications using Flutter, with responsive interfaces and smooth user experiences.',
      srv2_title: 'Web Development',
      srv2_desc:
        'Designing and developing responsive websites using HTML, CSS, PHP, and modern web technologies.',
      srv3_title: 'Database Solutions',
      srv3_desc:
        'Building and managing structured databases using SQL and MySQL to organize and manage application data.',
      srv4_title: 'Administrative System Development',
      srv4_desc:
        'Developing practical software solutions for schools, institutions, and businesses to improve administrative workflows and information management.',

      obj_eyebrow: 'Career Objective',
      obj_title: 'Vision & Long-Term Direction',
      obj_lead:
        'My goal is to become a professional software developer specializing in mobile and web application development.',
      obj_p1:
        'I aim to advance toward <strong>Full Stack Development</strong>, gain practical experience through real-world projects, and collaborate with international technology companies. Alongside my engineering path, I am deeply interested in <strong>technology entrepreneurship</strong> and aspire to establish my own technology business in the future.',
      obj_p2:
        'My long-term vision is to combine software engineering, innovation, and business development to create valuable digital products and practical solutions that make a positive impact.',
      obj_item1_title: 'Full Stack Mastery',
      obj_item1_desc: 'Connecting mobile, frontend, backend, and database layers seamlessly.',
      obj_item2_title: 'Global Engineering',
      obj_item2_desc: 'Building real-world products and contributing to international tech teams.',
      obj_item3_title: 'Tech Entrepreneurship',
      obj_item3_desc: 'Transforming practical software ideas into sustainable digital businesses.',

      edu_eyebrow: 'Academic Background',
      edu_title: 'Education & Languages',
      edu_panel_title: 'Education',
      edu_uni_dt: 'University',
      edu_uni_dd: 'Al-Razi University',
      edu_major_dt: 'Major',
      edu_major_dd: 'Information Technology',
      edu_level_dt: 'Academic Level',
      edu_level_dd: 'Third-Year Student',
      edu_period_dt: 'Study Period',
      edu_period_dd: '2024 \u2013 Present',
      lang_panel_title: 'Languages',
      lang_ar_title: 'Arabic',
      lang_ar_desc: 'Primary & academic communication',
      lang_ar_level: 'Native',
      lang_en_title: 'English',
      lang_en_desc: 'Technical documentation & development',
      lang_en_level: 'Intermediate',

      int_eyebrow: 'Continuous Exploration',
      int_title: 'Future Learning & Technical Interests',
      int_subtitle: 'Technologies and domains I am actively exploring to expand my engineering breadth.',
      int_ai: 'Artificial Intelligence (AI)',
      int_cyber: 'Cybersecurity',
      int_fullstack: 'Full Stack Development',
      int_backend: 'Advanced Backend Development',
      int_swe: 'Software Engineering',
      int_ims: 'Integrated Management Systems',
      int_networks: 'Computer Networks',
      int_entrepreneurship: 'Technology Entrepreneurship',

      contact_eyebrow: 'Get In Touch',
      contact_title: 'Let\u2019s Connect & Collaborate',
      contact_subtitle:
        'Feel free to reach out regarding Flutter projects, web development, academic collaboration, or new opportunities.',
      contact_info_title: 'Contact Information',
      contact_intro:
        'Available for project discussions, learning collaborations, and software development inquiries.',
      contact_email_label: 'Email',
      contact_phone_label: 'Phone',
      social_heading: 'Social Profiles',
      social_note: '(Links to be added)',
      social_youtube: 'YouTube',
      social_linkedin: 'LinkedIn',
      social_github: 'GitHub',
      social_facebook: 'Facebook',

      form_heading: 'Send a Message',
      form_name_label: 'Full Name',
      form_name_ph: 'Enter your full name',
      form_email_label: 'Email Address',
      form_email_ph: 'you@example.com',
      form_subject_label: 'Subject',
      form_subject_ph: 'Project inquiry, collaboration, or question',
      form_message_label: 'Message',
      form_message_ph: 'Write your message here...',
      form_submit_btn: 'Send Message',
      form_err_required: 'Please complete all fields before submitting.',
      form_err_email: 'Please enter a valid email address.',
      form_success:
        'Your email client has been prepared with your message. You can also reach me directly at almqtymhmd9@gmail.com.',
      social_placeholder_msg:
        '{platform} link is currently a placeholder and will be updated with the official profile URL soon.',

      footer_name: 'Mohammed Ahmed Mohammed Al-Mqtai',
      footer_title: 'Flutter & Web Developer \u2022 Information Technology Student',
      footer_copy:
        '&copy; <span id="current-year">{year}</span> Mohammed Ahmed Mohammed Al-Mqtai. All rights reserved.',
      back_to_top: 'Back to top',

      modal_close_aria: 'Close project details',
      modal_tech_label: 'Technologies:',
      modal_note:
        'This entry showcases a project concept / ongoing build. A live repository or demo URL will be linked here once published.',
      modal_discuss_btn: 'Discuss This Project',
      modal_close_btn: 'Close',

      projects_data: {
        'school-management': {
          title: 'School Management System',
          category: 'Full-Scale Administrative Software',
          status: 'In Development / Concept Architecture',
          stack: 'Flutter, Python, SQL, and related technologies',
          description:
            'A comprehensive school management system designed to streamline academic and administrative operations, including student management, teacher management, attendance, grades, and institutional administration.'
        },
        'flutter-apps': {
          title: 'Flutter Mobile Applications',
          category: 'Mobile Development',
          status: 'Ongoing Practice & UI/Navigation Builds',
          stack: 'Flutter, Dart',
          description:
            'Modern Android applications focused on intuitive user interfaces, smooth navigation, multi-screen architectures, login/authentication interfaces, and practical functionality.'
        },
        'web-projects': {
          title: 'Web Development Projects',
          category: 'Web Development',
          status: 'Academic & Personal Learning Projects',
          stack: 'HTML, CSS, PHP, MySQL',
          description:
            'Responsive websites and web-based solutions designed with clean interfaces, structured layouts, and modern web technologies.'
        },
        'db-solutions': {
          title: 'Database Management Solutions',
          category: 'Database Development',
          status: 'Structured Database Practice & Modules',
          stack: 'SQL, MySQL, PHP',
          description:
            'Database-driven solutions designed to organize information, manage records, and support efficient data operations.'
        }
      }
    },

    ar: {
      page_title: 'محمد المقطعي | مطور تطبيقات Flutter ومواقع الويب',
      meta_description:
        'الملف الشخصي للمطور محمد أحمد محمد المقطعي — مطور Flutter وتطبيقات الويب وطالب تقنية معلومات في المستوى الثالث بجامعة الرازي.',
      skip_link: 'الانتقال إلى المحتوى الرئيسي',
      brand_aria: 'محمد المقطعي — الرئيسية',
      brand_name: 'محمد المقطعي',
      brand_role: 'مطور Flutter وويب',
      lang_toggle_aria: 'التبديل إلى اللغة الإنجليزية',
      theme_to_light: 'التبديل إلى الوضع الفاتح',
      theme_to_dark: 'التبديل إلى الوضع الداكن',
      menu_open_aria: 'فتح قائمة التنقل',
      menu_close_aria: 'إغلاق قائمة التنقل',

      nav_home: 'الرئيسية',
      nav_about: 'عني',
      nav_skills: 'المهارات',
      nav_projects: 'المشاريع',
      nav_journey: 'المسيرة',
      nav_services: 'الخدمات',
      nav_contact: 'تواصل معي',

      hero_badge: 'طالب تقنية معلومات \u2022 جامعة الرازي (2024 \u2013 حتى الآن)',
      hero_title: 'محمد أحمد<br><span class="gradient-text">محمد المقطعي</span>',
      hero_alt_name: 'Mohammed Ahmed Mohammed Al-Mqtai',
      hero_subtitle:
        'مطور تطبيقات Flutter ومواقع الويب <span class="divider-pipe" aria-hidden="true">|</span> طالب تقنية معلومات',
      hero_description:
        'أنا طالب في تخصص تقنية المعلومات ومطور برمجيات طموح شغوف ببناء تطبيقات الهواتف الذكية ومواقع الويب باستخدام التقنيات الحديثة. تشمل اهتماماتي الرئيسية تطوير تطبيقات Flutter، وتطوير الويب، وإدارة قواعد البيانات، وبناء حلول برمجية عملية تعالج تحديات واقعية \u2014 مع الجمع بين المعرفة التقنية ومهارات التواصل وحل المشكلات والإبداع وروح ريادة الأعمال.',
      hero_cta_projects: 'عرض المشاريع',
      hero_cta_contact: 'تواصل معي',
      hero_hl1_label: 'التركيز الأساسي',
      hero_hl1_val: 'تطبيقات Flutter والويب',
      hero_hl2_label: 'المستوى الدراسي',
      hero_hl2_val: 'طالب سنة ثالثة IT',
      hero_hl3_label: 'التقنيات الأساسية',
      hero_hl3_val: 'Dart و PHP و SQL و MySQL',

      about_eyebrow: 'نبذة عني',
      about_title: 'بناء حلول عملية من خلال البرمجة والشغف المستمر',
      profile_photo_alt: 'محمد أحمد محمد المقطعي',
      profile_placeholder_aria: 'إطار مخصص للصورة الشخصية لمحمد أحمد محمد المقطعي',
      profile_placeholder_caption: 'مساحة مخصصة للصورة الشخصية',
      badge_name_key: 'الاسم',
      badge_name_val: 'محمد المقطعي',
      badge_field_key: 'التخصص',
      badge_field_val: 'تقنية المعلومات',
      badge_uni_key: 'الجامعة',
      badge_uni_val: 'جامعة الرازي',
      about_lead:
        'أنا طالب في تخصص تقنية المعلومات بـ<strong>جامعة الرازي</strong>، أدرس حالياً في السنة الدراسية الثالثة، ولدي شغف كبير بتطوير البرمجيات \u2014 وخاصة تطوير تطبيقات الهواتف باستخدام <strong>Flutter</strong> وتقنيات الويب الحديثة.',
      about_p1:
        'تمتد معرفتي التقنية لتشمل <strong>Dart</strong>، و<strong>أساسيات Python</strong>، و<strong>البرمجة كائنية التوجه في Java</strong>، و<strong>C++</strong>، و<strong>HTML</strong>، و<strong>CSS</strong>، و<strong>PHP</strong>، و<strong>SQL</strong>. أستمتع بتحويل الأفكار إلى تطبيقات هاتف منظمة ومنصات ويب وأنظمة إدارية وحلول تعتمد على قواعد البيانات.',
      about_p2:
        'إلى جانب البرمجة، أمتلك مهارات في التواصل الفعّال والإقناع والتفاوض وإدارة علاقات العملاء وحل المشكلات. أعمل باستمرار على تطوير قدراتي التقنية والمهنية، مدفوعاً باهتمام قوي بالجمع بين تطوير البرمجيات والتفكير الإداري وريادة الأعمال التقنية.',
      pillar1_title: 'تطوير الهواتف والويب',
      pillar1_desc: 'تصميم واجهات متجاوبة وتطبيقات متعددة الشاشات باستخدام Flutter و HTML و CSS و PHP.',
      pillar2_title: 'البيانات والأنظمة',
      pillar2_desc: 'تصميم تدفقات عمل منظمة معتمدة على قواعد البيانات وبرمجيات إدارية عملية.',
      pillar3_title: 'التواصل والرؤية الريادية',
      pillar3_desc: 'الربط بين هندسة البرمجيات ومهارات التفاوض وخدمة العملاء والتفكير الريادي.',

      skills_eyebrow: 'المهارات التقنية والشخصية',
      skills_title: 'الأدوات والتقنيات ونقاط القوة',
      skills_subtitle:
        'عرض منظم للغات البرمجة وأطر العمل والأدوات والمهارات الشخصية التي أعمل على تطويرها وتطبيقها باستمرار.',
      skill_cat_1: 'لغات البرمجة',
      skill_cat_2: 'تطوير تطبيقات الهواتف',
      skill_cat_3: 'تطوير الويب',
      skill_cat_4: 'إدارة قواعد البيانات',
      skill_cat_5: 'أدوات التطوير',
      skill_cat_6: 'المهارات الشخصية',
      sk_dart: 'Dart',
      sk_python: 'Python (الأساسيات)',
      sk_java: 'Java (البرمجة كائنية التوجه OOP)',
      sk_cpp: 'C++',
      sk_html5: 'HTML5',
      sk_css3: 'CSS3',
      sk_php: 'PHP',
      sk_sql: 'SQL',
      sk_flutter: 'Flutter',
      sk_mobile_ui: 'تصميم واجهات تطبيقات الهواتف',
      sk_multi_screen: 'تطوير التطبيقات متعددة الشاشات',
      sk_app_nav: 'التنقل داخل التطبيقات',
      sk_auth_ui: 'واجهات تسجيل الدخول والمصادقة',
      sk_android: 'تطوير تطبيقات Android',
      sk_html: 'HTML',
      sk_css: 'CSS',
      sk_frontend: 'تطوير الواجهات الأمامية (Frontend)',
      sk_backend_fund: 'أساسيات تطوير الواجهات الخلفية (Backend)',
      sk_mysql: 'MySQL',
      sk_db_fund: 'أساسيات قواعد البيانات',
      sk_data_mgmt: 'إدارة البيانات',
      sk_vscode: 'Visual Studio Code (VS Code)',
      sk_android_studio: 'Android Studio',
      sk_comm: 'التواصل الفعّال',
      sk_persuasion: 'الإقناع والتفاوض',
      sk_crm: 'إدارة علاقات العملاء',
      sk_problem: 'حل المشكلات',
      sk_teamwork: 'العمل الجماعي',
      sk_creative: 'التفكير الإبداعي',
      sk_fast_learn: 'سرعة التعلم',
      sk_presentation: 'مهارات العرض والتقديم',
      sk_marketing: 'مهارات التسويق',

      projects_eyebrow: 'المشاريع والتوجه التقني',
      projects_title: 'أبرز المفاهيم البرمجية والتطبيقات',
      projects_subtitle:
        'مشاريع تمثل اهتماماتي الأساسية في الأنظمة الإدارية، وتطبيقات Flutter، ومنصات الويب، وإدارة قواعد البيانات.',
      view_project_btn: 'عرض المشروع',

      proj1_pill: 'فكرة مشروع / قيد التطوير',
      proj1_cat: 'برمجيات إدارية متكاملة',
      proj1_title: 'نظام إدارة المدارس',
      proj1_desc:
        'نظام شامل لإدارة المدارس مصمم لتبسيط العمليات الأكاديمية والإدارية، بما يشمل إدارة الطلاب والمعلمين، والحضور والغياب، والدرجات، والإدارة المؤسسية.',

      proj2_pill: 'تطبيقات عملية ومستمرة',
      proj2_cat: 'تطوير تطبيقات الهواتف',
      proj2_title: 'تطبيقات Flutter للهواتف',
      proj2_desc:
        'تطبيقات Android حديثة تركز على واجهات مستخدم بديهية، وتنقل سلس بين الشاشات، ووظائف عملية تشمل التدفقات متعددة الشاشات وواجهات تسجيل الدخول.',

      proj3_pill: 'مشاريع أكاديمية وشخصية',
      proj3_cat: 'تطوير الويب',
      proj3_title: 'مشاريع تطوير الويب',
      proj3_desc:
        'مواقع ويب متجاوبة وحلول معتمدة على الويب مصممة بواجهات نظيفة وهيكلة واضحة وتقنيات ويب حديثة مرتبطة بأساسيات الخادم وقواعد البيانات.',

      proj4_pill: 'هيكلة البيانات والتطبيق العملي',
      proj4_cat: 'تطوير قواعد البيانات',
      proj4_title: 'حلول إدارة قواعد البيانات',
      proj4_desc:
        'حلول معتمدة على قواعد البيانات مصممة لتنظيم المعلومات وإدارة السجلات ودعم عمليات البيانات بكفاءة عبر جداول علاقية مهيكلة.',

      journey_eyebrow: 'التدرج الأكاديمي والتقني',
      journey_title: 'رحلة التعلم والتطور',
      journey_subtitle: 'أبرز المحطات في مسيرتي الأكاديمية وتطوري الذاتي في مجال تطوير البرمجيات.',
      journey_focus_badge: 'تركيز',
      j1_badge: '2024 \u2013 حتى الآن',
      j1_sub: 'جامعة الرازي',
      j1_title: 'التأسيس الأكاديمي',
      j1_desc:
        'دراسة تخصص تقنية المعلومات وبناء معرفة أساسية في البرمجة وقواعد البيانات وأنظمة الحاسوب وتطوير البرمجيات.',
      j2_sub: 'Flutter و Dart',
      j2_title: 'تطوير تطبيقات الهواتف',
      j2_desc:
        'تطوير المهارات في إطار العمل Flutter، وتصميم واجهات الهواتف، والتنقل داخل التطبيقات، وتطوير تطبيقات Android.',
      j3_sub: 'أساسيات الواجهة الأمامية والخلفية',
      j3_title: 'تطوير الويب',
      j3_desc:
        'تعلم وممارسة HTML و CSS و PHP و MySQL لبناء مواقع ويب متجاوبة وتطبيقات مرتبطة بقواعد البيانات.',
      j4_sub: 'هندسة البرمجيات والتقنيات الحديثة',
      j4_title: 'النمو التقني المستمر',
      j4_desc:
        'توسيع المعرفة التقنية، واستكشاف ممارسات التطوير الحديثة، والعمل نحو بناء حلول برمجية متكاملة.',

      services_eyebrow: 'ما أقدمه',
      services_title: 'الخدمات والقدرات البرمجية',
      services_subtitle:
        'المجالات التي أطبق فيها دراستي الأكاديمية ومهاراتي العملية لتقديم حلول رقمية واضحة وفعالة.',
      srv1_title: 'تطوير تطبيقات الهواتف',
      srv1_desc:
        'بناء تطبيقات Android حديثة باستخدام Flutter مع واجهات متجاوبة وتجربة استخدام سلسة.',
      srv2_title: 'تطوير المواقع الإلكترونية',
      srv2_desc:
        'تصميم وتطوير مواقع ويب متجاوبة باستخدام HTML و CSS و PHP وتقنيات الويب الحديثة.',
      srv3_title: 'حلول قواعد البيانات',
      srv3_desc:
        'بناء وإدارة قواعد بيانات منظمة باستخدام SQL و MySQL لتنظيم بيانات التطبيقات وإدارتها بكفاءة.',
      srv4_title: 'تطوير الأنظمة الإدارية',
      srv4_desc:
        'تطوير حلول برمجية عملية للمدارس والمؤسسات والشركات لتحسين سير العمل الإداري وإدارة المعلومات.',

      obj_eyebrow: 'الهدف المهني',
      obj_title: 'الرؤية والتوجه المستقبلي',
      obj_lead:
        'هدفي هو أن أصبح مطور برمجيات محترفاً متخصصاً في تطوير تطبيقات الهواتف الذكية والويب.',
      obj_p1:
        'أسعى للتقدم نحو <strong>تطوير الويب والتطبيقات المتكامل (Full Stack)</strong>، واكتساب خبرة عملية عبر مشاريع واقعية، والعمل مع شركات تقنية دولية. وإلى جانب مساري الهندسي، أهتم بـ<strong>ريادة الأعمال التقنية</strong> وأطمح إلى تأسيس مشروعي التقني الخاص مستقبلاً.',
      obj_p2:
        'رؤيتي طويلة المدى هي الجمع بين هندسة البرمجيات والابتكار وتطوير الأعمال لإنشاء منتجات رقمية ذات قيمة وحلول عملية تحدث أثراً إيجابياً.',
      obj_item1_title: 'إتقان التطوير المتكامل',
      obj_item1_desc: 'الربط السلس بين تطبيقات الهواتف والواجهات الأمامية والخلفية وقواعد البيانات.',
      obj_item2_title: 'العمل التقني الدولي',
      obj_item2_desc: 'بناء منتجات واقعية والمساهمة ضمن فرق تقنية عالمية.',
      obj_item3_title: 'ريادة الأعمال التقنية',
      obj_item3_desc: 'تحويل الأفكار البرمجية العملية إلى مشاريع رقمية مستدامة.',

      edu_eyebrow: 'الخلفية الأكاديمية',
      edu_title: 'التعليم واللغات',
      edu_panel_title: 'التعليم',
      edu_uni_dt: 'الجامعة',
      edu_uni_dd: 'جامعة الرازي',
      edu_major_dt: 'التخصص',
      edu_major_dd: 'تقنية المعلومات',
      edu_level_dt: 'المستوى الدراسي',
      edu_level_dd: 'طالب في السنة الثالثة',
      edu_period_dt: 'فترة الدراسة',
      edu_period_dd: '2024 \u2013 حتى الآن',
      lang_panel_title: 'اللغات',
      lang_ar_title: 'العربية',
      lang_ar_desc: 'اللغة الأساسية والتواصل الأكاديمي',
      lang_ar_level: 'اللغة الأم',
      lang_en_title: 'الإنجليزية',
      lang_en_desc: 'المصادر التقنية والتطوير البرمجي',
      lang_en_level: 'متوسط',

      int_eyebrow: 'استكشاف مستمر',
      int_title: 'التعلم المستقبلي والاهتمامات التقنية',
      int_subtitle: 'المجالات والتقنيات التي أستكشفها لتوسيع معرفتي في هندسة البرمجيات.',
      int_ai: 'الذكاء الاصطناعي (AI)',
      int_cyber: 'الأمن السيبراني',
      int_fullstack: 'تطوير الويب المتكامل (Full Stack)',
      int_backend: 'تطوير الأنظمة الخلفية المتقدمة',
      int_swe: 'هندسة البرمجيات',
      int_ims: 'الأنظمة الإدارية المتكاملة',
      int_networks: 'شبكات الحاسوب',
      int_entrepreneurship: 'ريادة الأعمال التقنية',

      contact_eyebrow: 'تواصل معي',
      contact_title: 'لنتواصل ونتعاون معاً',
      contact_subtitle:
        'لا تتردد في التواصل معي بخصوص مشاريع Flutter أو تطوير الويب أو التعاون الأكاديمي أو الفرص الجديدة.',
      contact_info_title: 'معلومات التواصل',
      contact_intro:
        'متاح لمناقشة المشاريع، والتعاون في التعلم، والاستفسارات المتعلقة بتطوير البرمجيات.',
      contact_email_label: 'البريد الإلكتروني',
      contact_phone_label: 'رقم الهاتف',
      social_heading: 'الحسابات الاجتماعية',
      social_note: '(سيتم إضافة الروابط لاحقاً)',
      social_youtube: 'يوتيوب',
      social_linkedin: 'لينكدإن',
      social_github: 'جيت هب',
      social_facebook: 'فيسبوك',

      form_heading: 'أرسل رسالة',
      form_name_label: 'الاسم الكامل',
      form_name_ph: 'أدخل اسمك الكامل',
      form_email_label: 'البريد الإلكتروني',
      form_email_ph: 'you@example.com',
      form_subject_label: 'الموضوع',
      form_subject_ph: 'استفسار عن مشروع، تعاون، أو سؤال',
      form_message_label: 'الرسالة',
      form_message_ph: 'اكتب رسالتك هنا...',
      form_submit_btn: 'إرسال الرسالة',
      form_err_required: 'يرجى تعبئة جميع الحقول قبل الإرسال.',
      form_err_email: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
      form_success:
        'تم تجهيز برنامج البريد الإلكتروني برسالتك. يمكنك أيضاً مراسلتي مباشرة عبر almqtymhmd9@gmail.com.',
      social_placeholder_msg:
        'رابط {platform} هو رابط مؤقت حالياً وسيتم تحديثه بالرابط الرسمي للحساب قريباً.',

      footer_name: 'محمد أحمد محمد المقطعي',
      footer_title: 'مطور تطبيقات Flutter ومواقع الويب \u2022 طالب تقنية معلومات',
      footer_copy:
        '&copy; <span id="current-year">{year}</span> محمد أحمد محمد المقطعي. جميع الحقوق محفوظة.',
      back_to_top: 'العودة للأعلى',

      modal_close_aria: 'إغلاق تفاصيل المشروع',
      modal_tech_label: 'التقنيات المستخدمة:',
      modal_note:
        'يعرض هذا العنصر فكرة مشروع أو عملاً قيد التطوير. سيتم إضافة رابط المستودع البرمجي أو المعاينة المباشرة هنا عند نشره.',
      modal_discuss_btn: 'مناقشة هذا المشروع',
      modal_close_btn: 'إغلاق',

      projects_data: {
        'school-management': {
          title: 'نظام إدارة المدارس',
          category: 'برمجيات إدارية متكاملة',
          status: 'قيد التطوير / هيكلة المفهوم البرمجي',
          stack: 'Flutter و Python و SQL وتقنيات مساندة',
          description:
            'نظام شامل لإدارة المدارس مصمم لتبسيط العمليات الأكاديمية والإدارية، بما يشمل إدارة الطلاب والمعلمين، والحضور والغياب، والدرجات، والإدارة المؤسسية.'
        },
        'flutter-apps': {
          title: 'تطبيقات Flutter للهواتف',
          category: 'تطوير تطبيقات الهواتف',
          status: 'مشاريع تدريبية وبناء مستمر للواجهات والتنقل',
          stack: 'Flutter و Dart',
          description:
            'تطبيقات Android حديثة تركز على واجهات مستخدم بديهية، وتنقل سلس، وهيكلة متعددة الشاشات، وواجهات تسجيل دخول ومصادقة، ووظائف عملية.'
        },
        'web-projects': {
          title: 'مشاريع تطوير الويب',
          category: 'تطوير الويب',
          status: 'مشاريع تعلم أكاديمية وشخصية',
          stack: 'HTML و CSS و PHP و MySQL',
          description:
            'مواقع ويب متجاوبة وحلول معتمدة على الويب مصممة بواجهات نظيفة وهيكلة واضحة وتقنيات ويب حديثة.'
        },
        'db-solutions': {
          title: 'حلول إدارة قواعد البيانات',
          category: 'تطوير قواعد البيانات',
          status: 'تدريبات عملية ووحدات لقواعد البيانات المهيكلة',
          stack: 'SQL و MySQL و PHP',
          description:
            'حلول معتمدة على قواعد البيانات مصممة لتنظيم المعلومات وإدارة السجلات ودعم عمليات البيانات بكفاءة.'
        }
      }
    }
  };

  let currentLang = root.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  let activeModalProjectId = null;

  /* ------------------------------------------------------------------------
     1. DARK / LIGHT THEME TOGGLE (Default: Dark, Persisted in localStorage)
     ------------------------------------------------------------------------ */
  function updateThemeAria() {
    if (!themeToggle) return;
    const isLight = (root.getAttribute('data-theme') || 'dark') === 'light';
    const dict = translations[currentLang] || translations.en;
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute(
      'aria-label',
      isLight ? dict.theme_to_dark : dict.theme_to_light
    );
  }

  function applyTheme(theme) {
    const normalized = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', normalized);
    updateThemeAria();

    try {
      localStorage.setItem(THEME_KEY, normalized);
    } catch (error) {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------------------
     2. BILINGUAL LANGUAGE SWITCHER (Default: EN, Persisted in localStorage)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang, persist = true) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dict = translations[currentLang];
    const currentYear = String(new Date().getFullYear());

    root.setAttribute('lang', currentLang);
    root.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    document.title = dict.page_title;
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.meta_description);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key].replace('{year}', currentYear);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('alt', dict[key]);
      }
    });

    if (langToggle) {
      langToggle.setAttribute('aria-label', dict.lang_toggle_aria);
    }

    if (mobileMenuToggle) {
      const isOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute(
        'aria-label',
        isOpen ? dict.menu_close_aria : dict.menu_open_aria
      );
    }

    updateThemeAria();

    // Update modal content live if currently open
    if (activeModalProjectId && modalBackdrop && !modalBackdrop.hidden) {
      populateModal(activeModalProjectId);
    }

    // Clear transient form feedback message on language switch
    if (formFeedback) {
      formFeedback.textContent = '';
      formFeedback.className = 'form-feedback';
    }

    if (persist) {
      try {
        localStorage.setItem(LANG_KEY, currentLang);
      } catch (error) {
        // Ignore storage errors in restricted browsing contexts
      }
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ar' : 'en', true);
    });
  }

  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  function setMobileMenuOpen(isOpen) {
    if (!mobileMenuToggle || !mobileDrawer) return;
    const dict = translations[currentLang] || translations.en;
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenuToggle.setAttribute(
      'aria-label',
      isOpen ? dict.menu_close_aria : dict.menu_open_aria
    );
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  }

  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isOpen);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        setMobileMenuOpen(false);
        mobileMenuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        mobileDrawer.classList.contains('open') &&
        header &&
        !header.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && mobileDrawer.classList.contains('open')) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. SMOOTH SCROLLING & ACTIVE NAV LINK HIGHLIGHTING
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#' || targetId.endsWith('-placeholder')) {
        return;
      }

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerOffset = header ? header.offsetHeight + 10 : 76;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth'
      });

      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        setMobileMenuOpen(false);
      }
    });
  });

  function updateHeaderAndActiveNav() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }

    const scrollProbe = window.scrollY + (header ? header.offsetHeight + 80 : 140);
    let currentId = sections.length ? sections[0].id : 'home';

    for (const section of sections) {
      if (section.offsetTop <= scrollProbe) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateHeaderAndActiveNav, { passive: true });
  updateHeaderAndActiveNav();

  /* ------------------------------------------------------------------------
     5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const delay = Number(entry.target.dataset.delay || 0);
          if (delay > 0) {
            entry.target.style.transitionDelay = `${delay}ms`;
          }

          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     6. PROJECT DETAILS MODAL (Placeholder Preview Handler)
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalDismissBtn = document.getElementById('modal-dismiss');
  const modalContactLink = document.getElementById('modal-contact-link');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalStatus = document.getElementById('modal-status');
  const modalDescription = document.getElementById('modal-description');
  const modalStack = document.getElementById('modal-stack');

  let lastFocusedElement = null;

  function populateModal(projectId) {
    const dict = translations[currentLang] || translations.en;
    const project = dict.projects_data[projectId];
    if (!project) return;

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalCategory) modalCategory.textContent = project.category;
    if (modalStatus) modalStatus.textContent = project.status;
    if (modalDescription) modalDescription.textContent = project.description;
    if (modalStack) modalStack.textContent = project.stack;
  }

  function openProjectModal(trigger) {
    if (!modalBackdrop) return;
    const projectId = trigger.getAttribute('data-project-modal');
    if (!projectId) return;

    lastFocusedElement = trigger;
    activeModalProjectId = projectId;
    populateModal(projectId);

    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeModalProjectId = null;

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll('[data-project-modal]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      openProjectModal(btn);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);
  if (modalContactLink) modalContactLink.addEventListener('click', closeProjectModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modalBackdrop.hidden) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. CONTACT FORM & SOCIAL PLACEHOLDER HANDLING
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const dict = translations[currentLang] || translations.en;

      const fullName = contactForm.fullName.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!fullName || !email || !subject || !message) {
        formFeedback.textContent = dict.form_err_required;
        formFeedback.className = 'form-feedback is-error';
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.textContent = dict.form_err_email;
        formFeedback.className = 'form-feedback is-error';
        return;
      }

      const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${fullName}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:almqtymhmd9@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      formFeedback.textContent = dict.form_success;
      formFeedback.className = 'form-feedback is-success';
      contactForm.reset();
    });
  }

  document.querySelectorAll('[data-social-placeholder]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      if (!href.endsWith('-placeholder')) return;

      event.preventDefault();
      const dict = translations[currentLang] || translations.en;
      const labelSpan = link.querySelector('span');
      const platform =
        (labelSpan && labelSpan.textContent) ||
        link.dataset.socialPlaceholder ||
        'Social';

      if (formFeedback) {
        formFeedback.textContent = dict.social_placeholder_msg.replace('{platform}', platform);
        formFeedback.className = 'form-feedback';
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. INITIALIZE SAVED LANGUAGE (WITHOUT OVERWRITING DEFAULT WHEN UNSET)
     ------------------------------------------------------------------------ */
  let savedLang = null;
  try {
    savedLang = localStorage.getItem(LANG_KEY);
  } catch (error) {
    savedLang = null;
  }

  // Apply English by default if no preference was saved; otherwise restore saved preference
  applyLanguage(savedLang === 'ar' ? 'ar' : 'en', false);

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
