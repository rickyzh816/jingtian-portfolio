const themes = ["", "theme-forest", "theme-nightfall"];
const toggleButton = document.querySelector(".theme-toggle");
const langButton = document.querySelector(".lang-toggle");
const revealItems = document.querySelectorAll(".reveal");

let themeIndex = 0;
let currentLang = "en";

const translations = {
  en: {
    title: "Jingtian (Ricky) Zhang | Graduate Software Engineer Portfolio",
    description:
      "Jingtian (Ricky) Zhang's portfolio website showcasing software engineering, backend delivery, projects, and contact information.",
    langToggle: "中文",
    navAbout: "About",
    navSkills: "Skills",
    navProjects: "Projects",
    navExperience: "Experience",
    navEducation: "Education",
    navContact: "Contact",
    heroEyebrow: "Graduate Software Engineer Portfolio",
    heroTitleLead: "Software Engineer",
    heroTitleAccent: "with data and product depth.",
    heroText:
      "Melbourne-based graduate candidate with production full-stack internship experience, strong CS fundamentals, and hands-on work across backend systems, web platforms, and data-driven products.",
    heroPrimary: "View Projects",
    heroSecondary: "Download Resume",
    fact1Label: "Target Roles",
    fact1Value: "Graduate Software Engineer / Backend Engineer / Full-Stack Engineer",
    fact2Label: "Location",
    fact2Value: "Melbourne, Australia",
    fact3Label: "Strengths",
    fact3Value: "Shipping features, backend logic, full-stack delivery",
    cardLabel: "Open To Work",
    cardTitle: "Graduate software engineering roles from late 2026 onward",
    cardText:
      "Best fit for teams that want an engineer who can build features end to end, work across backend and frontend, and communicate clearly with product-focused teams.",
    point1: "Java, Python, TypeScript, SQL, C",
    point2: "Next.js, Flutter, Supabase, Firebase, PostgreSQL",
    point3: "English, Mandarin, Cantonese",
    aboutTag: "Profile",
    aboutTitle:
      "A graduate engineer profile that is easier for hiring teams to trust quickly.",
    aboutItem1:
      "Built production-facing web features, backend workflows, dashboards, and full-stack student projects across internship and university settings.",
    aboutItem2:
      "Strong fit for graduate software engineering roles that value implementation, debugging, systems thinking, and cross-functional collaboration.",
    aboutItem3:
      "Particularly interested in fintech, platform products, and engineering teams where software quality and business impact both matter.",
    skillsTag: "Skills",
    skillsTitle:
      "The stack is grouped the way engineers and recruiters usually scan it.",
    skillsCore: "Core",
    skillsCoreTitle: "Programming",
    skillsCoreText:
      "Java, Python, TypeScript, SQL, C, object-oriented design, algorithms, and debugging.",
    skillsModels: "Backend",
    skillsModelsTitle: "Backend & Data",
    skillsModelsText:
      "REST APIs, PostgreSQL, Supabase, Firebase, data modelling, analytics workflows, and machine learning integration.",
    skillsBuild: "Delivery",
    skillsBuildTitle: "Product Delivery",
    skillsBuildText:
      "Next.js, Flutter, system integration, production bug fixing, Jira, Confluence, and cross-team delivery.",
    projectsTag: "Projects",
    projectsTitle:
      "These projects now read more like engineering evidence than portfolio decoration.",
    project1Title: "Predictive Analytics for Cyber Attack Prevention",
    project1Meta: "Python · Dash · Plotly · ARIMA · Isolation Forest",
    project1Point1:
      "Built a unified monitoring dashboard for cyberattack analysis, anomaly detection, and forecasting instead of keeping those capabilities in separate tools.",
    project1Point2:
      "Integrated GeoIP enrichment, Isolation Forest, and ARIMA into one workflow so users could move from raw patterns to prediction in the same interface.",
    project1Point3:
      "Improved usability and runtime performance with interactive maps, severity visualisation, callback optimisation, and modular architecture.",
    project2Title: "QX Web Company Directory & CRM Platform",
    project2Meta: "Next.js · TypeScript · Supabase · PostgreSQL",
    project2Point1:
      "Contributed to a production platform used by real clients, shipping admin and public-facing features instead of working on a mock internal project.",
    project2Point2:
      "Delivered CRUD flows, bilingual content support, ranking logic, and authentication checks across the CRM and directory system.",
    project2Point3:
      "Resolved build failures, environment issues, and inconsistent data behaviour to improve release stability and day-to-day usability.",
    project3Title: "NutriGenPlate iOS Health App",
    project3Meta: "Flutter · Python · Firebase · Gemini API · REST API",
    project3Point1:
      "Led full-stack development of an iOS health app that combined mobile UX, backend APIs, AI-based food recognition, and cloud data sync.",
    project3Point2:
      "Integrated Firebase, Gemini API, Sign in with Apple, Apple Pay, and HealthKit into one product flow closer to a commercial app than a classroom prototype.",
    project3Point3:
      "Designed a layered data management approach to support offline access, reliable synchronisation, and low-latency UI updates.",
    experienceTag: "Experience",
    experienceTitle:
      "The work history now supports an SDE interview narrative more directly.",
    timeline2026Title: "Backend & Full-Stack Developer Intern, QX Tech",
    timeline2026Meta: "Next.js · TypeScript · Supabase · PostgreSQL",
    timeline2026Point1:
      "Shipped production-facing features across admin workflows and public-facing pages for a bilingual CRM and company directory platform.",
    timeline2026Point2:
      "Implemented CRUD logic, auth and access-control checks, content workflows, and backend-connected UI behaviour.",
    timeline2026Point3:
      "Resolved build, configuration, and data-consistency issues that directly affected release stability and client usage.",
    timeline2025Title: "Data Analyst Intern, BRR Technology Solutions",
    timeline2025Meta: "Python · Dash · Plotly · APIs · ML Workflows",
    timeline2025Point1:
      "Collected, cleaned, and processed data from APIs, spreadsheets, and datasets for repeatable downstream analysis.",
    timeline2025Point2:
      "Built dashboards, automation scripts, and machine learning workflows rather than stopping at one-off analysis outputs.",
    timeline2025Point3:
      "Strengthened software engineering habits in data-heavy environments through scripting, documentation, and reproducible delivery.",
    timeline2024Title: "Leadership & Competitive Sport",
    timeline2024Text:
      "Active in the University of Melbourne Chinese Cultural Association, a key player in Melbourne Metro football, and a competitive amateur tennis player with UTR 4.51.",
    educationTag: "Education",
    educationTitle:
      "Academic background stays separate so the engineering work history remains clear and credible.",
    educationDegree1: "Master of Information Technology (Distributed Computing)",
    educationTime1: "March 2026 - Expected July 2027",
    educationDegree2: "Bachelor of Science (Computing and Software Systems)",
    educationTime2: "February 2023 - December 2025",
    educationNote:
      "Relevant coursework: Database Systems, Algorithms, Data Processing, Probability, Statistics, Object Oriented Software Development, Computer Systems, and IT Project.",
    extraTag: "Signals",
    extraTitle:
      "These details support the “worth interviewing” judgment without distracting from engineering ability.",
    extraItem1:
      "Metro football league first-team player in Melbourne, showing consistency, teamwork, and competitiveness.",
    extraItem2: "Active amateur tennis competitor with current UTR 4.51.",
    extraItem3: "Trilingual communication ability: English, Mandarin, and Cantonese.",
    contactTag: "Contact",
    contactTitle:
      "Ready for graduate software engineering, backend, and full-stack opportunities.",
    contactEmail: "Email: rickyzh816@gmail.com",
    contactPhone: "Phone: (+61) 478 929 285",
    contactLocation: "Melbourne, VIC, Australia",
    contactLinkedIn: "LinkedIn: linkedin.com/in/jingtianzhang816",
    contactGithub: "GitHub: github.com/rickyzh816",
    contactButton: "Send an Interview Invitation",
    themeButton: "Change Theme"
  },
  zh: {
    title: "张景天 Ricky | 软件工程求职主页",
    description:
      "张景天 Ricky 的个人求职网站，展示软件工程、后端开发、项目经历与联系方式。",
    langToggle: "EN",
    navAbout: "关于",
    navSkills: "技能",
    navProjects: "项目",
    navExperience: "经历",
    navEducation: "教育",
    navContact: "联系",
    heroEyebrow: "软件工程求职主页",
    heroTitleLead: "软件工程方向",
    heroTitleAccent: "兼具数据和产品理解。",
    heroText:
      "目前在墨尔本，拥有生产级全栈实习经验和扎实的计算机基础，做过后端系统、Web 平台和数据驱动型产品。",
    heroPrimary: "查看项目",
    heroSecondary: "下载简历",
    fact1Label: "目标岗位",
    fact1Value: "毕业生软件工程师 / 后端工程师 / 全栈工程师",
    fact2Label: "所在城市",
    fact2Value: "墨尔本，澳大利亚",
    fact3Label: "核心优势",
    fact3Value: "功能交付、后端逻辑、全栈实现",
    cardLabel: "正在求职",
    cardTitle: "可申请 2026 年末起的软件工程岗位",
    cardText:
      "适合需要工程师能够端到端交付功能、覆盖前后端并与产品团队顺畅沟通的团队。",
    point1: "Java、Python、TypeScript、SQL、C",
    point2: "Next.js、Flutter、Supabase、Firebase、PostgreSQL",
    point3: "英语、普通话、粤语",
    aboutTag: "个人概况",
    aboutTitle:
      "从招聘方视角看，现在这个简介更像一位值得进入面试的软件工程毕业生。",
    aboutItem1:
      "做过真实生产环境中的 Web 功能开发、后端流程、仪表盘和全栈学生项目。",
    aboutItem2:
      "适合重视实现能力、调试能力、系统思维和跨团队协作的毕业生软件工程岗位。",
    aboutItem3:
      "重点关注金融科技、平台型产品，以及同时看重软件质量和业务影响的工程团队。",
    skillsTag: "技能",
    skillsTitle:
      "技能分组也改成了工程团队和招聘方更常见的阅读方式。",
    skillsCore: "核心",
    skillsCoreTitle: "编程能力",
    skillsCoreText:
      "Java、Python、TypeScript、SQL、C、面向对象设计、算法和调试。",
    skillsModels: "后端",
    skillsModelsTitle: "后端与数据",
    skillsModelsText:
      "REST API、PostgreSQL、Supabase、Firebase、数据建模、分析流程和机器学习集成。",
    skillsBuild: "交付",
    skillsBuildTitle: "产品交付",
    skillsBuildText:
      "Next.js、Flutter、系统集成、生产问题修复、Jira、Confluence 和跨团队交付。",
    projectsTag: "项目",
    projectsTitle: "项目现在更像工程能力证据，而不是单纯展示页。",
    project1Title: "网络攻击预测分析系统",
    project1Meta: "Python · Dash · Plotly · ARIMA · Isolation Forest",
    project1Point1:
      "搭建统一监控仪表盘，把网络攻击分析、异常检测和预测能力放在同一个系统里，而不是分散在多个工具中。",
    project1Point2:
      "将 GeoIP 数据增强、Isolation Forest 和 ARIMA 串成完整流程，使用户可以在同一界面里从原始模式直接走到预测结果。",
    project1Point3:
      "通过交互地图、严重度可视化、回调优化和模块化结构，提升可用性与运行性能。",
    project2Title: "QX Web 企业目录与 CRM 平台",
    project2Meta: "Next.js · TypeScript · Supabase · PostgreSQL",
    project2Point1:
      "参与真实客户在用的生产平台开发，交付后台和前台功能，而不是只做演示型内部项目。",
    project2Point2:
      "完成 CRUD 流程、双语内容支持、排名逻辑和鉴权检查，覆盖 CRM 与企业目录系统的核心环节。",
    project2Point3:
      "修复构建失败、环境配置问题和数据异常，提升发布稳定性和日常使用体验。",
    project3Title: "NutriGenPlate iOS 健康应用",
    project3Meta: "Flutter · Python · Firebase · Gemini API · REST API",
    project3Point1:
      "主导一款 iOS 健康应用的全栈开发，整合移动端体验、后端 API、AI 食物识别和云端数据同步。",
    project3Point2:
      "将 Firebase、Gemini API、Sign in with Apple、Apple Pay 和 HealthKit 串成统一产品流程，使其更接近商业化应用而不是课程原型。",
    project3Point3:
      "设计分层数据管理方案，支持离线访问、可靠同步和低延迟界面更新。",
    experienceTag: "经历",
    experienceTitle: "这段经历现在更直接支持软件工程方向的面试叙事。",
    timeline2026Title: "QX Tech 后端与全栈开发实习生",
    timeline2026Meta: "Next.js · TypeScript · Supabase · PostgreSQL",
    timeline2026Point1:
      "在双语 CRM 与企业目录平台中交付真实生产功能，覆盖后台流程和前台页面。",
    timeline2026Point2:
      "实现 CRUD 逻辑、鉴权与权限控制、内容流程以及后端联动的 UI 行为。",
    timeline2026Point3:
      "修复构建、配置和数据一致性问题，直接提升发布稳定性和客户使用体验。",
    timeline2025Title: "BRR Technology Solutions 数据分析实习生",
    timeline2025Meta: "Python · Dash · Plotly · APIs · 机器学习流程",
    timeline2025Point1:
      "从 API、表格和数据集中采集、清洗和处理数据，为后续分析建立可复用输入。",
    timeline2025Point2:
      "交付仪表盘、自动化脚本和机器学习流程，而不是停留在一次性分析结果。",
    timeline2025Point3:
      "通过脚本、文档和可复现流程，在数据密集型软件环境中强化工程习惯。",
    timeline2024Title: "组织与竞技体育",
    timeline2024Text:
      "参与墨尔本大学中国学生文化协会活动工作，同时长期参加墨尔本 Metro 足球联赛，并以业余身份参加 UTR 网球比赛，当前 UTR 为 4.51。",
    educationTag: "教育",
    educationTitle: "教育背景单独放置后，工程经历会更清楚、更可信。",
    educationDegree1: "信息技术硕士（分布式计算）",
    educationTime1: "2026 年 3 月 - 预计 2027 年 7 月",
    educationDegree2: "理学学士（计算与软件系统）",
    educationTime2: "2023 年 2 月 - 2025 年 12 月",
    educationNote:
      "相关课程包括数据库系统、算法、数据处理、概率统计、面向对象软件开发、计算机系统和 IT 项目。",
    extraTag: "补充信号",
    extraTitle:
      "这些细节能增加“值得给面试机会”的判断，而不会喧宾夺主。",
    extraItem1:
      "在墨尔本 Metro 足球联赛中担任主力，体现稳定投入、团队协作和竞争意识。",
    extraItem2: "长期参加业余网球比赛，当前 UTR 为 4.51。",
    extraItem3: "具备英语、普通话、粤语三语沟通能力。",
    contactTag: "联系",
    contactTitle: "目前可以申请毕业生软件工程、后端和全栈相关机会。",
    contactEmail: "邮箱：rickyzh816@gmail.com",
    contactPhone: "电话：(+61) 478 929 285",
    contactLocation: "地点：Melbourne, VIC, Australia",
    contactLinkedIn: "LinkedIn：linkedin.com/in/jingtianzhang816",
    contactGithub: "GitHub：github.com/rickyzh816",
    contactButton: "发送面试邀请",
    themeButton: "切换主题"
  }
};

function applyTranslations(lang) {
  const copy = translations[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = copy.title;

  const meta = document.querySelector("meta[name='description']");
  if (meta) {
    meta.setAttribute("content", copy.description);
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[key]) {
      element.textContent = copy[key];
    }
  });
}

toggleButton?.addEventListener("click", () => {
  document.body.classList.remove(...themes.filter(Boolean));
  themeIndex = (themeIndex + 1) % themes.length;

  if (themes[themeIndex]) {
    document.body.classList.add(themes[themeIndex]);
  }
});

langButton?.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "zh" : "en";
  applyTranslations(currentLang);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));

applyTranslations(currentLang);
