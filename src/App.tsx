import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Atom, BarChart3, BookOpen,
  BriefcaseBusiness, Check, Code2, Database, Github, GraduationCap,
  Linkedin, Mail, Menu, Moon, Sun, X, Sparkles, BrainCircuit,
  Droplets, Send, Terminal, ChartNoAxesCombined, MapPin
} from 'lucide-react';

type Language = 'en' | 'fr' | 'ar';
type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  bullets: string[];
  tags: string[];
  icon: typeof Code2;
  accent: string;
};

const EMAIL = 'fatimazahraaitaziz@gmail.com';
const GITHUB = 'https://github.com/fatimazahra1l';
const LINKEDIN = 'https://www.linkedin.com/in/fatima-zahra-ait-aziz-72652424b/';

const copy = {
  en: {
    nav: { about: 'About', education: 'Education', experience: 'Experience', skills: 'Skills', projects: 'Projects', research: 'Research', achievements: 'Activities', contact: 'Contact' },
    hero: {
      status: "MASTER'S STUDENT · MAIM · 2026—2027", hello: "HELLO, I'M",
      title: 'Applied Mathematics & Artificial Intelligence',
      description: "Master's student exploring mathematical modeling, machine learning, data science and intelligent systems.",
      explore: 'Explore my work', contact: 'Get in touch', location: 'From Meknes · Studying in Nador, Morocco',
      open: 'OPEN TO PFE OPPORTUNITIES', scroll: 'SCROLL TO EXPLORE'
    },
    about: {
      eyebrow: 'ABOUT ME', titleA: 'Curiosity meets', titleB: 'computation.',
      subtitle: 'A little about my academic path and the questions that motivate me.',
      cardTitle: 'Building a bridge between mathematics and intelligent systems.',
      p1: "I am a Master's student in Applied Mathematics for Machine Intelligence (MAIM) at Université Mohammed Premier, Faculté des Sciences Appliquées de Nador. My academic interests bring together mathematical reasoning, statistical methods and computational approaches to understand and solve real-world problems.",
      p2: 'I enjoy learning across disciplines, from data-driven methods and algorithmic thinking to web technologies and innovation projects.',
      tags: ['Analytical thinking', 'Continuous learning', 'Team collaboration'],
      current: 'CURRENT STUDIES', degree: "Master's in MAIM", degreeSub: 'Applied Mathematics for Machine Intelligence',
      interests: 'AREAS OF INTEREST', interestsTitle: 'AI · Data · Modeling', interestsSub: 'Machine learning, statistics and scientific computing',
      goal: 'CURRENT GOAL', goalTitle: 'PFE Internship', goalSub: 'Open to opportunities in Morocco and internationally'
    },
    education: {
      eyebrow: 'EDUCATION', titleA: 'The academic', titleB: 'foundation.',
      subtitle: 'The learning path behind my interest in applied mathematics and intelligent technologies.',
      current: 'CURRENT', m2: "Master's Degree (M2) — MAIM", university: 'Université Mohammed Premier · Faculté Pluridisciplinaire de Nador (FPN)',
      field: 'Applied Mathematics for Machine Intelligence', faculty: 'Nador, Morocco · 2026–2027',
      previous: 'PREVIOUS STUDIES', licence: 'Licence d’Excellence — Applied Mathematics for AI',
      finalProject: 'Université Mohammed Premier · Faculté Pluridisciplinaire de Nador · Nov. 2024 – Aug. 2025',
      earlier: 'EARLIER EDUCATION', bts: 'BTS — Development of Information Systems',
      btsSub: 'Lycée Moulay Ismail, Morocco · 2022–2024',
      note: ''
    },
    skills: {
      eyebrow: 'TECHNICAL SKILLS', titleA: 'Tools for', titleB: 'thinking & building.',
      subtitle: 'A growing toolkit across programming, data, mathematical methods and development.',
      groups: ['Programming', 'AI & Data Science', 'Applied Mathematics', 'Tools & Platforms'],
      note: ''
    },
    projects: {
      eyebrow: 'SELECTED WORK', titleA: 'Projects with', titleB: 'purpose.',
      subtitle: 'Academic work, development projects and collaborative innovation experiences.',
      label: 'PROJECT', details: 'VIEW DETAILS', highlights: 'Project highlights'
    },
    research: {
      eyebrow: 'RESEARCH & INTERESTS', titleA: 'Questions worth', titleB: 'exploring.',
      subtitle: 'Themes that connect my academic background with the fields I want to keep exploring.',
      ai: 'Artificial Intelligence & Machine Learning', aiSub: 'Learning methods that extract patterns from data and support intelligent decision-making.',
      math: 'Applied Mathematics & Statistics', mathSub: 'Mathematical modeling, probability, statistical inference and optimization.',
      data: 'Data Science & Scientific Computing', dataSub: 'Computational tools and data-driven approaches for analyzing complex problems.'
    },
    achievements: {
      eyebrow: 'EVENTS & ACTIVITIES', titleA: 'Learning beyond the', titleB: 'classroom.',
      subtitle: 'A selection of collaborative and learning experiences.',
      ecoCat: 'DIA ESTEM MOROCCO · PROJECT PRESENTATION', ecoTitle: 'EcoFloWise — Innovation & IoT',
      ecoText: 'Presented a smart water-management concept with the project team, exploring water monitoring, leak detection and more sustainable resource use.',
      sessionCat: 'ONLINE SESSION · PARTICIPATION', sessionTitle: 'Leadership & Decision-Making',
      sessionText: 'Online session led by Redouane Morchadi. Explored decision-making with limited information, self-awareness in leadership, focus and prioritization.',
      note: ''
    },
    contact: {
      eyebrow: 'CONTACT', titleA: "Let's build something", titleB: 'meaningful.',
      description: 'I am open to PFE internship opportunities, collaborations and conversations around applied mathematics, AI and data science.',
      conversation: 'Start a conversation', linkedin: 'Connect on LinkedIn',
      location: 'From Meknes · Studying in Nador, Morocco', motto: 'MATHEMATICS × INTELLIGENCE',
      footer: 'Designed with curiosity. Built with purpose.'
    },
    modal: { close: 'Close', highlights: 'Project highlights' }
  },
  fr: {
    nav: { about: 'À propos', education: 'Formation', experience: 'Expérience', skills: 'Compétences', projects: 'Projets', research: 'Recherche', achievements: 'Activités', contact: 'Contact' },
    hero: {
      status: "ÉTUDIANTE EN MASTER · MAIM · 2026—2027", hello: 'BONJOUR, JE SUIS',
      title: 'Mathématiques appliquées & Intelligence artificielle',
      description: "Étudiante en master, je m'intéresse à la modélisation mathématique, au machine learning, à la science des données et aux systèmes intelligents.",
      explore: 'Découvrir mes projets', contact: 'Me contacter', location: 'Originaire de Meknès · Études à Nador, Maroc',
      open: 'OUVERTE AUX STAGES PFE', scroll: 'DÉFILER POUR EXPLORER'
    },
    about: {
      eyebrow: 'À PROPOS', titleA: 'La curiosité rencontre', titleB: 'le calcul.',
      subtitle: 'Mon parcours académique et les questions qui nourrissent ma curiosité.',
      cardTitle: 'Créer un lien entre les mathématiques et les systèmes intelligents.',
      p1: "Je suis étudiante en Master Mathématiques Appliquées à l'Intelligence des Machines (MAIM) à l'Université Mohammed Premier, Faculté des Sciences Appliquées de Nador. Mes intérêts académiques réunissent le raisonnement mathématique, les méthodes statistiques et les approches computationnelles pour comprendre et résoudre des problèmes réels.",
      p2: "J'aime apprendre à travers plusieurs disciplines, des méthodes fondées sur les données et la réflexion algorithmique aux technologies web et aux projets d'innovation.",
      tags: ['Esprit analytique', 'Apprentissage continu', 'Travail en équipe'],
      current: 'FORMATION ACTUELLE', degree: 'Master MAIM', degreeSub: "Mathématiques appliquées à l'intelligence des machines",
      interests: "CENTRES D'INTÉRÊT", interestsTitle: 'IA · Données · Modélisation', interestsSub: 'Machine learning, statistiques et calcul scientifique',
      goal: 'OBJECTIF ACTUEL', goalTitle: 'Stage PFE', goalSub: 'Ouverte aux opportunités au Maroc et à l’international'
    },
    education: {
      eyebrow: 'FORMATION', titleA: 'Les fondements', titleB: 'académiques.',
      subtitle: 'Un parcours qui nourrit mon intérêt pour les mathématiques appliquées et les technologies intelligentes.',
      current: 'EN COURS', m2: 'Master (M2) — MAIM', university: 'Université Mohammed Premier · Faculté Pluridisciplinaire de Nador (FPN)',
      field: "Mathématiques appliquées à l'intelligence des machines", faculty: 'Nador, Morocco · 2026–2027',
      previous: 'ÉTUDES PRÉCÉDENTES', licence: 'Licence d’Excellence — Mathématiques appliquées à l’IA',
      finalProject: 'Université Mohammed Premier · Faculté Pluridisciplinaire de Nador · Nov. 2024 – Août 2025',
      earlier: 'FORMATION ANTÉRIEURE', bts: 'BTS — Développement des systèmes d’information',
      btsSub: 'Lycée Moulay Ismail, Maroc · 2022–2024',
      note: ''
    },
    skills: {
      eyebrow: 'COMPÉTENCES TECHNIQUES', titleA: 'Des outils pour', titleB: 'réfléchir et créer.',
      subtitle: 'Un ensemble de compétences en programmation, données, méthodes mathématiques et développement.',
      groups: ['Programmation', 'IA & Science des données', 'Mathématiques appliquées', 'Outils & plateformes'],
      note: ''
    },
    projects: {
      eyebrow: 'PROJETS SÉLECTIONNÉS', titleA: 'Des projets avec', titleB: 'du sens.',
      subtitle: 'Travaux académiques, projets de développement et expériences d’innovation collaborative.',
      label: 'PROJET', details: 'VOIR LES DÉTAILS', highlights: 'Points clés du projet'
    },
    research: {
      eyebrow: 'RECHERCHE & INTÉRÊTS', titleA: 'Des questions à', titleB: 'explorer.',
      subtitle: 'Des thèmes qui relient mon parcours académique aux domaines que je souhaite approfondir.',
      ai: 'Intelligence artificielle & Machine Learning', aiSub: 'Des méthodes qui extraient des modèles à partir des données et soutiennent la prise de décision intelligente.',
      math: 'Mathématiques appliquées & Statistiques', mathSub: 'Modélisation mathématique, probabilités, statistique inférentielle et optimisation.',
      data: 'Science des données & Calcul scientifique', dataSub: 'Outils computationnels et approches fondées sur les données pour analyser des problèmes complexes.'
    },
    achievements: {
      eyebrow: 'ÉVÉNEMENTS & ACTIVITÉS', titleA: 'Apprendre au-delà de la', titleB: 'salle de cours.',
      subtitle: 'Quelques expériences de collaboration et d’apprentissage.',
      ecoCat: 'DIA ESTEM MOROCCO · PRÉSENTATION DE PROJET', ecoTitle: 'EcoFloWise — Innovation & IoT',
      ecoText: "Présentation en équipe d'un concept intelligent de gestion de l'eau, autour du suivi de la consommation, de la détection des fuites et d'une utilisation plus durable des ressources.",
      sessionCat: 'SESSION EN LIGNE · PARTICIPATION', sessionTitle: 'Leadership & prise de décision',
      sessionText: 'Session en ligne animée par Redouane Morchadi. Réflexion sur la prise de décision avec des informations limitées, la connaissance de soi, la concentration et la priorisation.',
      note: ''
    },
    contact: {
      eyebrow: 'CONTACT', titleA: 'Construisons quelque chose', titleB: 'qui a du sens.',
      description: "Je suis ouverte aux stages PFE, aux collaborations et aux échanges autour des mathématiques appliquées, de l'IA et de la science des données.",
      conversation: 'Démarrer une conversation', linkedin: 'Me retrouver sur LinkedIn',
      location: 'Originaire de Meknès · Études à Nador, Maroc', motto: 'MATHÉMATIQUES × INTELLIGENCE',
      footer: 'Conçu avec curiosité. Réalisé avec ambition.'
    },
    modal: { close: 'Fermer', highlights: 'Points clés du projet' }
  },
  ar: {
    nav: { about: 'نبذة عني', education: 'التعليم', experience: 'الخبرة', skills: 'المهارات', projects: 'المشاريع', research: 'البحث العلمي', achievements: 'الأنشطة', contact: 'تواصل معي' },
    hero: {
      status: 'طالبة ماستر · MAIM · 2026—2027', hello: 'مرحباً، أنا',
      title: 'الرياضيات التطبيقية والذكاء الاصطناعي',
      description: 'طالبة ماستر مهتمة بالنمذجة الرياضية والتعلم الآلي وعلوم البيانات والأنظمة الذكية.',
      explore: 'اكتشف مشاريعي', contact: 'تواصل معي', location: 'من مكناس · أتابع دراستي بالناظور، المغرب',
      open: 'منفتحة على فرص تدريب نهاية الدراسة', scroll: 'مرّر لاكتشاف المزيد'
    },
    about: {
      eyebrow: 'نبذة عني', titleA: 'حين يلتقي الفضول', titleB: 'بالحوسبة.',
      subtitle: 'لمحة عن مساري الأكاديمي والأسئلة التي تحفزني على التعلم.',
      cardTitle: 'بناء جسر بين الرياضيات والأنظمة الذكية.',
      p1: 'أنا طالبة ماستر في الرياضيات التطبيقية لذكاء الآلات (MAIM) بجامعة محمد الأول، كلية العلوم التطبيقية بالناظور. تجمع اهتماماتي الأكاديمية بين التفكير الرياضي والأساليب الإحصائية والمناهج الحاسوبية لفهم المشكلات الواقعية والعمل على حلها.',
      p2: 'أحب التعلم عبر مجالات متعددة، من الأساليب المعتمدة على البيانات والتفكير الخوارزمي إلى تقنيات الويب ومشاريع الابتكار.',
      tags: ['التفكير التحليلي', 'التعلم المستمر', 'العمل الجماعي'],
      current: 'الدراسة الحالية', degree: 'ماستر MAIM', degreeSub: 'الرياضيات التطبيقية لذكاء الآلات',
      interests: 'مجالات الاهتمام', interestsTitle: 'الذكاء الاصطناعي · البيانات · النمذجة', interestsSub: 'التعلم الآلي والإحصاء والحوسبة العلمية',
      goal: 'الهدف الحالي', goalTitle: 'تدريب نهاية الدراسة', goalSub: 'منفتحة على فرص بالمغرب وعلى المستوى الدولي'
    },
    education: {
      eyebrow: 'التعليم', titleA: 'الأساس', titleB: 'الأكاديمي.',
      subtitle: 'مساري الدراسي الذي عزز اهتمامي بالرياضيات التطبيقية والتقنيات الذكية.',
      current: 'حالياً', m2: 'ماستر (M2) — MAIM', university: 'جامعة محمد الأول · الكلية متعددة التخصصات بالناظور',
      field: 'الرياضيات التطبيقية لذكاء الآلات', faculty: 'الناظور، المغرب · 2026–2027',
      previous: 'الدراسات السابقة', licence: 'الإجازة المتميزة — الرياضيات التطبيقية للذكاء الاصطناعي',
      finalProject: 'جامعة محمد الأول · الكلية متعددة التخصصات بالناظور · نونبر 2024 – غشت 2025',
      earlier: 'التكوين السابق', bts: 'BTS — تطوير نظم المعلومات',
      btsSub: 'ثانوية مولاي إسماعيل، المغرب · 2022–2024',
      note: ''
    },
    skills: {
      eyebrow: 'المهارات التقنية', titleA: 'أدوات', titleB: 'للتفكير والبناء.',
      subtitle: 'مجموعة من المهارات في البرمجة والبيانات والأساليب الرياضية والتطوير.',
      groups: ['البرمجة', 'الذكاء الاصطناعي وعلوم البيانات', 'الرياضيات التطبيقية', 'الأدوات والمنصات'],
      note: ''
    },
    projects: {
      eyebrow: 'أعمال مختارة', titleA: 'مشاريع', titleB: 'بهدف واضح.',
      subtitle: 'أعمال أكاديمية ومشاريع تطوير وتجارب ابتكار جماعية.',
      label: 'مشروع', details: 'عرض التفاصيل', highlights: 'أهم نقاط المشروع'
    },
    research: {
      eyebrow: 'البحث والاهتمامات', titleA: 'أسئلة تستحق', titleB: 'الاستكشاف.',
      subtitle: 'مواضيع تربط خلفيتي الأكاديمية بالمجالات التي أطمح إلى التعمق فيها.',
      ai: 'الذكاء الاصطناعي والتعلم الآلي', aiSub: 'مناهج تستخرج الأنماط من البيانات وتدعم اتخاذ قرارات ذكية.',
      math: 'الرياضيات التطبيقية والإحصاء', mathSub: 'النمذجة الرياضية والاحتمالات والاستدلال الإحصائي والتحسين.',
      data: 'علوم البيانات والحوسبة العلمية', dataSub: 'أدوات حاسوبية ومناهج قائمة على البيانات لتحليل المشكلات المعقدة.'
    },
    achievements: {
      eyebrow: 'الفعاليات والأنشطة', titleA: 'التعلم خارج', titleB: 'قاعة الدراسة.',
      subtitle: 'بعض التجارب في التعاون والتعلم.',
      ecoCat: 'DIA ESTEM MOROCCO · تقديم مشروع', ecoTitle: 'EcoFloWise — الابتكار وإنترنت الأشياء',
      ecoText: 'تقديم تصور لنظام ذكي لتدبير المياه رفقة فريق المشروع، مع التركيز على مراقبة الاستهلاك واكتشاف التسربات والاستعمال المستدام للموارد.',
      sessionCat: 'جلسة عن بعد · مشاركة', sessionTitle: 'القيادة واتخاذ القرار',
      sessionText: 'جلسة عن بعد من تأطير Redouane Morchadi، تناولت اتخاذ القرار في ظل نقص المعلومات والوعي الذاتي في القيادة والتركيز وترتيب الأولويات.',
      note: ''
    },
    contact: {
      eyebrow: 'تواصل معي', titleA: 'لنبنِ شيئاً', titleB: 'ذا قيمة.',
      description: 'منفتحة على فرص تدريب نهاية الدراسة والتعاون والنقاش حول الرياضيات التطبيقية والذكاء الاصطناعي وعلوم البيانات.',
      conversation: 'ابدأ محادثة', linkedin: 'تواصل عبر LinkedIn',
      location: 'من مكناس · أتابع دراستي بالناظور، المغرب', motto: 'الرياضيات × الذكاء',
      footer: 'تصميم بدافع الفضول. وبناء بهدف واضح.'
    },
    modal: { close: 'إغلاق', highlights: 'أهم نقاط المشروع' }
  }
} as const;

const projects: Project[] = [
  { number: '01', title: 'EcoFloWise', category: 'Innovation · IoT · Hackathon', description: 'A smart water-management concept addressing water scarcity and unnecessary water consumption.', bullets: ['Explored a solution combining flow monitoring, automated water control and anomaly detection.', 'Collaborated with a team on the project concept and its presentation.', 'Co-presented the project at DIA EsTem Morocco.'], tags: ['IoT Concept', 'Sustainability', 'Innovation', 'Team Presentation'], icon: Droplets, accent: 'cyan' },
  { number: '02', title: 'Real-Time Chat Application', category: 'Web Development · Laravel', description: 'A web-based chat application focused on direct communication between users.', bullets: ['Implemented one-to-one messaging.', 'Worked on real-time message exchange.', 'Built with Laravel, PHP, JavaScript and Blade.'], tags: ['Laravel', 'PHP', 'JavaScript', 'Blade'], icon: Send, accent: 'violet' },
  { number: '03', title: 'School Information Website', category: 'Web Development · WordPress', description: 'An informational website created to present a school and make its general information accessible online.', bullets: ['Organized and presented school information.', 'Created a simple website structure for visitors.'], tags: ['WordPress', 'Content Structure', 'Web Design'], icon: BookOpen, accent: 'blue' },
  { number: '04', title: 'Email Collection Website', category: 'Web Development · WordPress', description: 'A WordPress website with a subscription form for collecting visitors’ email addresses.', bullets: ['Created an email subscription interface.', 'Enabled visitors to register their email address through a sign-up form.'], tags: ['WordPress', 'Email Collection', 'Newsletter Form'], icon: Mail, accent: 'cyan' },
  { number: '05', title: 'AI in Finance & Algorithmic Trading', category: 'Licence Final-Year Project · Applied Mathematics', description: 'An academic exploration of the mathematical and algorithmic foundations behind automated trading systems.', bullets: ['Studied technical indicators used to analyze market trends.', 'Explored probability, statistics, optimization and stochastic approaches in financial analysis.', 'Examined algorithmic trading strategies, automated signals and risk analysis.'], tags: ['Financial Mathematics', 'Statistics', 'Optimization', 'Trading Algorithms'], icon: ChartNoAxesCombined, accent: 'violet' }
];

const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'PHP', 'HTML', 'CSS'] },
  { title: 'AI & Data Science', icon: BrainCircuit, items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'PyTorch', 'TensorFlow'] },
  { title: 'Applied Mathematics', icon: BarChart3, items: ['Probability & Statistics', 'Optimization', 'Mathematical Modeling', 'Numerical Analysis', 'Monte Carlo Simulation'] },
  { title: 'Tools & Platforms', icon: Terminal, items: ['Git & GitHub', 'Jupyter Notebook', 'LaTeX', 'Qiskit', 'React', 'Laravel', 'WordPress', 'SPSS', 'R', 'Microsoft Office (Word, Excel, PowerPoint)', 'Google Workspace', 'Trello', 'Outlook', 'Microsoft Teams'] }
];

const navIds = ['about', 'education', 'experience', 'skills', 'projects', 'research', 'achievements', 'contact'] as const;

function SectionHeading({ index, eyebrow, titleA, titleB, subtitle }: { index: string; eyebrow: string; titleA: string; titleB: string; subtitle: string }) {
  return <div className="section-heading"><div className="eyebrow"><span>{index}</span><i />{eyebrow}</div><h2>{titleA} <span className="gradient-text">{titleB}</span></h2><p>{subtitle}</p></div>;
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

/** Animated network background inspired by the reference design. */
function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0, height = 0, frame = 0;
    let points: { x: number; y: number; vx: number; vy: number; r: number; hue: number }[] = [];
    const makePoints = () => {
      const count = Math.min(85, Math.max(35, Math.floor((width * height) / 18000)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34, vy: (Math.random() - 0.5) * 0.34,
        r: Math.random() * 1.7 + 1, hue: Math.random() > 0.5 ? 185 : 275
      }));
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth; height = window.innerHeight;
      canvas.width = width * dpr; canvas.height = height * dpr;
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makePoints();
    };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.dataset.theme === 'light';
      const lineAlpha = isLight ? 0.11 : 0.18;
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j], dx = p.x - q.x, dy = p.y - q.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 145) {
            ctx.strokeStyle = `rgba(130, 145, 210, ${lineAlpha * (1 - distance / 145)})`;
            ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 95%, 72%, ${isLight ? 0.75 : 0.95})`; ctx.shadowBlur = 9;
        ctx.shadowColor = `hsla(${p.hue}, 95%, 70%, .55)`; ctx.fill(); ctx.shadowBlur = 0;
      }
      if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener('resize', resize);
    if (reduceMotion) frame = 0;
    return () => { window.removeEventListener('resize', resize); if (frame) window.cancelAnimationFrame(frame); };
  }, []);
  return <canvas ref={canvasRef} className="network-background" aria-hidden="true" />;
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try { return (localStorage.getItem('portfolio-theme') as 'dark' | 'light') || 'dark'; } catch { return 'dark'; }
  });
  const [language, setLanguage] = useState<Language>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [progress, setProgress] = useState(0);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* storage may be unavailable */ }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const mailto = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent('Portfolio inquiry')}`;

  return (
    <div className="portfolio-app" lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <NetworkBackground />
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#hero" onClick={closeMenu}>
            <span className="brand-mark">FZ</span><span><b>FATIMA ZAHRA</b><small>// MAIM</small></span>
          </a>
          <nav className="desktop-nav">
            {navIds.map(id => <a key={id} href={`#${id}`}>{t.nav[id]}</a>)}
          </nav>
          <div className="nav-actions">
            <div className="language-switcher">
              {(['en', 'fr', 'ar'] as Language[]).map(lang => (
                <button key={lang} type="button" className={`language-btn ${language === lang ? 'active' : ''}`} onClick={() => { setLanguage(lang); closeMenu(); }} aria-label={`Switch to ${lang}`} aria-pressed={language === lang}>
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <button className="icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button className="icon-button mobile-menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {menuOpen && <nav className="mobile-nav">{navIds.map(id => <a key={id} href={`#${id}`} onClick={closeMenu}>{t.nav[id]}<ArrowUpRight size={14} /></a>)}</nav>}
      </header>

      <main>
        <section id="hero" className="hero section-shell">
          <div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="hero-grid" />
          <div className="hero-content">
            <div className="status-pill"><span className="pulse-dot" />{t.hero.status}</div>
            <div className="hero-layout">
              <div className="hero-copy">
                <p className="mono-label">{t.hero.hello}</p>
                <h1>Fatima Zahra<br /><span className="gradient-text">Ait Aziz.</span></h1>
                <h2>{t.hero.title}</h2>
                <p className="hero-description">{t.hero.description}</p>
                <div className="hero-buttons">
                  <a className="button-primary" href="#projects">{t.hero.explore} <ArrowRight size={17} /></a>
                  <a className="button-secondary" href={mailto}><Mail size={16} /> {t.hero.contact}</a>
                </div>
                <div className="social-links">
                  <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
                  <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
                  <span className="social-divider" />
                  <span className="location-label"><MapPin size={14} /> {t.hero.location}</span>
                </div>
              </div>
              <div className="portrait-wrap">
                <div className="portrait-orbit orbit-a" /><div className="portrait-orbit orbit-b" />
                <div className="portrait-frame"><img src="/images/profile.webp" alt="Portrait of Fatima Zahra Ait Aziz" /></div>
                <div className="portrait-caption"><span className="caption-dot" /> {t.hero.open}</div>
                <div className="floating-chip chip-top"><BrainCircuit size={16} /> AI & ML</div>
                <div className="floating-chip chip-bottom"><BarChart3 size={16} /> Applied Mathematics</div>
              </div>
            </div>
            <a href="#about" className="scroll-cue"><span>{t.hero.scroll}</span><ArrowDown size={14} /></a>
          </div>
        </section>

        <section id="about" className="content-section">
          <div className="container">
            <SectionHeading index="01" eyebrow={t.about.eyebrow} titleA={t.about.titleA} titleB={t.about.titleB} subtitle={t.about.subtitle} />
            <div className="about-grid">
              <Reveal><article className="glass-card about-card">
                <div className="card-index">01 / PROFILE</div><h3>{t.about.cardTitle}</h3>
                <p>{t.about.p1}</p><p>{t.about.p2}</p>
                <div className="about-tags">{t.about.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </article></Reveal>
              <div className="about-side">
                <Reveal delay={0.08}><article className="mini-card glass-card"><div className="mini-icon"><GraduationCap size={20} /></div><div><span className="mini-label">{t.about.current}</span><h4>{t.about.degree}</h4><p>{t.about.degreeSub}</p></div></article></Reveal>
                <Reveal delay={0.16}><article className="mini-card glass-card"><div className="mini-icon blue"><Sparkles size={20} /></div><div><span className="mini-label">{t.about.interests}</span><h4>{t.about.interestsTitle}</h4><p>{t.about.interestsSub}</p></div></article></Reveal>
                <Reveal delay={0.24}><article className="mini-card glass-card"><div className="mini-icon cyan"><BriefcaseBusiness size={20} /></div><div><span className="mini-label">{t.about.goal}</span><h4>{t.about.goalTitle}</h4><p>{t.about.goalSub}</p></div></article></Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="content-section section-alt">
          <div className="container">
            <SectionHeading index="02" eyebrow={t.education.eyebrow} titleA={t.education.titleA} titleB={t.education.titleB} subtitle={t.education.subtitle} />
            <div className="timeline">
              <Reveal><div className="timeline-item"><div className="timeline-marker"><GraduationCap size={18} /></div><div className="timeline-date">2026 — 2027 · {t.education.current}</div><article className="glass-card timeline-card">
                <div className="timeline-top"><div><h3>{t.education.m2}</h3><p className="institution">{t.education.university}</p></div><span className="current-tag">{t.education.current}</span></div>
                <p>{t.education.field}</p><p className="muted-copy">{t.education.faculty}</p>
              </article></div></Reveal>
              <Reveal delay={0.1}><div className="timeline-item"><div className="timeline-marker muted-marker"><BookOpen size={17} /></div><div className="timeline-date">{t.education.previous}</div><article className="glass-card timeline-card"><h3>{t.education.licence}</h3><p className="muted-copy">{t.education.finalProject}</p></article></div></Reveal>
              <Reveal delay={0.2}><div className="timeline-item"><div className="timeline-marker muted-marker"><BookOpen size={17} /></div><div className="timeline-date">{t.education.earlier}</div><article className="glass-card timeline-card"><h3>{t.education.bts}</h3><p className="muted-copy">{t.education.btsSub}</p></article></div></Reveal>
              <Reveal delay={0.3}><div className="timeline-item"><div className="timeline-marker muted-marker"><BookOpen size={17} /></div><div className="timeline-date">2021 — 2022</div><article className="glass-card timeline-card"><h3>Baccalauréat Scientifique — Physical Sciences</h3><p className="muted-copy">Lycée Toulal, Morocco</p></article></div></Reveal>
            </div>
            
          </div>
        </section>

        <section id="experience" className="content-section">
          <div className="container">
            <SectionHeading index="03" eyebrow={language === 'fr' ? 'EXPÉRIENCE PROFESSIONNELLE' : language === 'ar' ? 'الخبرة المهنية' : 'PROFESSIONAL EXPERIENCE'} titleA={language === 'fr' ? 'Expériences' : language === 'ar' ? 'تجارب' : 'Practical'} titleB={language === 'fr' ? 'professionnelles.' : language === 'ar' ? 'مهنية.' : 'experience.'} subtitle={language === 'fr' ? 'Stages en développement web, accompagnement bureautique et gestion opérationnelle.' : language === 'ar' ? 'تداريب في تطوير الويب والتكوين على أدوات المكتب والمهام التشغيلية.' : 'Internships in web development, office-software training and operational support.'} />
            <div className="timeline">
              <Reveal><div className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={18} /></div><div className="timeline-date">OCT 2024 — NOV 2024 · MOROCCO</div><article className="glass-card timeline-card"><h3>Web Development Intern — NEURASET</h3><p>Created a WordPress e-commerce webpage, delivered training in Microsoft Word, Excel and PowerPoint, and supported sales and order tracking.</p><div className="project-tags"><span>WordPress</span><span>Office Training</span><span>Sales Support</span></div></article></div></Reveal>
              <Reveal delay={0.1}><div className="timeline-item"><div className="timeline-marker muted-marker"><BriefcaseBusiness size={18} /></div><div className="timeline-date">JUN 2024 — JUL 2024 · MEKNÈS, MOROCCO</div><article className="glass-card timeline-card"><h3>Web Development Intern — Med You In</h3><p>Developed a real-time chat website with Laravel, implemented user authentication and messaging features, and used Git/GitHub for version control and collaboration.</p><div className="project-tags"><span>Laravel</span><span>PHP</span><span>JavaScript</span><span>Git & GitHub</span></div></article></div></Reveal>
              <Reveal delay={0.2}><div className="timeline-item"><div className="timeline-marker muted-marker"><BriefcaseBusiness size={18} /></div><div className="timeline-date">JUN 2023 — JUL 2023 · MEKNÈS, MOROCCO</div><article className="glass-card timeline-card"><h3>Web Development Intern — iTec Zone</h3><p>Created an informational website for a school using WordPress, PHP and CSS, adapting the interface for different screen sizes.</p><div className="project-tags"><span>WordPress</span><span>PHP</span><span>CSS</span><span>Responsive Design</span></div></article></div></Reveal>
            </div>
          </div>
        </section>

        <section id="skills" className="content-section">
          <div className="container">
            <SectionHeading index="04" eyebrow={t.skills.eyebrow} titleA={t.skills.titleA} titleB={t.skills.titleB} subtitle={t.skills.subtitle} />
            <div className="skills-grid">{skills.map((group, i) => <Reveal key={group.title} delay={i * 0.06}><article className="glass-card skill-card">
              <div className="skill-card-head"><span className={`skill-icon skill-${i}`}><group.icon size={19} /></span><span className="card-index">0{i + 1} / SKILLS</span></div>
              <h3>{t.skills.groups[i]}</h3><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </article></Reveal>)}</div>
            <div className="section-heading compact-heading"><div className="eyebrow"><span>+</span><i />{language === 'fr' ? 'LANGUES' : language === 'ar' ? 'اللغات' : 'LANGUAGES'}</div></div>
            <div className="interest-grid">
              <Reveal><article className="interest-card glass-card"><h3>Arabic</h3><p>{language === 'fr' ? 'Langue maternelle' : language === 'ar' ? 'اللغة الأم' : 'Native'}</p></article></Reveal>
              <Reveal delay={0.08}><article className="interest-card glass-card"><h3>French</h3><p>{language === 'fr' ? 'Niveau professionnel' : language === 'ar' ? 'مستوى مهني' : 'Professional'}</p></article></Reveal>
              <Reveal delay={0.16}><article className="interest-card glass-card"><h3>English</h3><p>{language === 'fr' ? 'Niveau professionnel' : language === 'ar' ? 'مستوى مهني' : 'Professional'}</p></article></Reveal>
            </div>
            
          </div>
        </section>

        <section id="projects" className="content-section section-alt">
          <div className="container">
            <SectionHeading index="05" eyebrow={t.projects.eyebrow} titleA={t.projects.titleA} titleB={t.projects.titleB} subtitle={t.projects.subtitle} />
            <div className="projects-grid">{projects.map((project, i) => <Reveal key={project.number} delay={(i % 2) * 0.07}>
              <button className={`glass-card project-card accent-${project.accent}`} onClick={() => setSelected(project)}>
                <div className="project-top"><span className="project-number">{project.number} / {t.projects.label}</span><span className="project-open"><ArrowUpRight size={17} /></span></div>
                <div className="project-icon"><project.icon size={22} /></div><span className="project-category">{project.category}</span>
                <h3>{project.title}</h3><p>{project.description}</p>
                <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-more">{t.projects.details} <ArrowRight size={14} /></div>
              </button>
            </Reveal>)}</div>
          </div>
        </section>

        <section id="research" className="content-section">
          <div className="container">
            <SectionHeading index="06" eyebrow={t.research.eyebrow} titleA={t.research.titleA} titleB={t.research.titleB} subtitle={t.research.subtitle} />
            <div className="interest-grid">
              <Reveal><article className="interest-card glass-card"><div className="interest-icon"><BrainCircuit size={22} /></div><h3>{t.research.ai}</h3><p>{t.research.aiSub}</p></article></Reveal>
              <Reveal delay={0.08}><article className="interest-card glass-card"><div className="interest-icon blue"><BarChart3 size={22} /></div><h3>{t.research.math}</h3><p>{t.research.mathSub}</p></article></Reveal>
              <Reveal delay={0.16}><article className="interest-card glass-card"><div className="interest-icon cyan"><Database size={22} /></div><h3>{t.research.data}</h3><p>{t.research.dataSub}</p></article></Reveal>
            </div>
          </div>
        </section>

        <section id="achievements" className="content-section section-alt">
          <div className="container">
            <SectionHeading index="07" eyebrow={t.achievements.eyebrow} titleA={t.achievements.titleA} titleB={t.achievements.titleB} subtitle={t.achievements.subtitle} />
            <div className="achievement-grid">
              <Reveal><article className="glass-card achievement-card"><div className="achievement-symbol"><Droplets size={20} /></div><div><span className="project-category">{t.achievements.ecoCat}</span><h3>{t.achievements.ecoTitle}</h3><p>{t.achievements.ecoText}</p></div></article></Reveal>
              <Reveal delay={0.1}><article className="glass-card achievement-card"><div className="achievement-symbol blue-symbol"><Sparkles size={20} /></div><div><span className="project-category">{t.achievements.sessionCat}</span><h3>{t.achievements.sessionTitle}</h3><p>{t.achievements.sessionText}</p></div></article></Reveal>
            </div>
            
          </div>
        </section>

        <section id="contact" className="content-section contact-section">
          <div className="container"><div className="contact-panel glass-card"><div className="ambient ambient-contact" />
            <div className="contact-content">
              <div className="eyebrow"><span>08</span><i />{t.contact.eyebrow}</div>
              <h2>{t.contact.titleA}<br /><span className="gradient-text">{t.contact.titleB}</span></h2>
              <p>{t.contact.description}</p>
              <div className="contact-actions">
                <a className="button-primary" href={mailto}><Mail size={16} /> {t.contact.conversation} <ArrowUpRight size={17} /></a>
                <a className="button-secondary" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={16} /> {t.contact.linkedin}</a>
              </div>
              <div className="contact-social">
                <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
                <a href={mailto}><Mail size={16} /> {EMAIL}</a>
                <span><MapPin size={15} /> {t.contact.location}</span>
              </div>
            </div>
            <div className="contact-decoration"><div className="deco-ring ring-one" /><div className="deco-ring ring-two" /><div className="deco-core"><Atom size={42} /></div><span className="deco-label">{t.contact.motto}</span></div>
          </div></div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner">
        <a className="brand" href="#hero"><span className="brand-mark">FZ</span><span><b>FATIMA ZAHRA</b><small>// MAIM</small></span></a>
        <p>{t.contact.footer}</p><span>© {new Date().getFullYear()} Fatima Zahra Ait Aziz</span>
      </div></footer>

      <AnimatePresence>
        {selected && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
          <motion.div className="project-modal glass-card" initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={e => e.stopPropagation()}>
            <button className="modal-close icon-button" onClick={() => setSelected(null)} aria-label={t.modal.close}><X size={18} /></button>
            <span className="project-category">{selected.number} · {selected.category}</span><h2>{selected.title}</h2><p>{selected.description}</p>
            <h4>{t.modal.highlights}</h4><ul>{selected.bullets.map(b => <li key={b}><Check size={15} />{b}</li>)}</ul>
            <div className="project-tags">{selected.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}

export default App;
