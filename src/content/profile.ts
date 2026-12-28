import type { Localized } from "@/lib/i18n";

export type Job = {
  role: string;
  org: string;
  place?: string;
  period: string;
  points: string[];
};

/** Experience, education and skills, taken from the CV. */
export const experience: Localized<Job[]> = {
  tr: [
    {
      role: "AI Otomasyon ve Chatbot Geliştirici",
      org: "Freelance",
      period: "Aralık 2026 – devam ediyor",
      points: [
        "İşletmelere özel yapay zekâ destekli chatbot'lar ve iş süreci otomasyonları geliştiriyorum.",
        "Mobil uyumlu kurumsal web siteleri tasarlayıp yayına alıyorum.",
        "Meta Ads ve Google Ads kampanyalarını yönetiyorum.",
        "Sosyal medya hesaplarını ve içerik üretimini müşteri kazanımı odağıyla yürütüyorum.",
      ],
    },
    {
      role: "AI Otomasyon Uzmanı",
      org: "LG Electronics",
      place: "İstanbul",
      period: "Ekim 2026 – Aralık 2026",
      points: [
        "WhatsApp chatbot sistemini yönettim; günde ortalama 120 müşteriye hizmet verilmesini ve yaklaşık 2.000 mesaj gönderilmesini sağladım.",
        "Bakım ve iyileştirme çalışmalarıyla chatbot'u güncel ve çalışır durumda tuttum.",
        "Otomatik yanıt akışlarını düzenleyerek müşteri iletişimini geliştirdim.",
      ],
    },
    {
      role: "Teknik Destek, Huawei Projesi",
      org: "Teleperformance",
      place: "İstanbul",
      period: "Kasım 2025 – Temmuz 2026",
      points: [
        "Cihaz, yazılım ve bağlantı sorunlarında günde ortalama 40'ın üzerinde teknik destek talebini çözdüm.",
        "%90 müşteri memnuniyeti skoruna ulaştım.",
        "Sistem hatalarını doğru analiz ederek tekrarlayan olay yükseltmelerini azalttım.",
      ],
    },
    {
      role: "IT Stajyeri (gönüllü)",
      org: "Çağlayan Adliyesi",
      place: "İstanbul",
      period: "Ağustos 2025 – Eylül 2025",
      points: [
        "İş istasyonları ve ağ cihazları için yapılandırılmış kablolama yaptım.",
        "Active Directory alan üyeliklerini kurdum, kimlik doğrulama sorunlarını çözdüm.",
        "Donanım, yazıcı ve ağ yapılandırmasıyla son kullanıcılara destek verdim.",
      ],
    },
    {
      role: "Siber Güvenlik Stajyeri",
      org: "Ölçsan Teknoloji",
      place: "İstanbul",
      period: "Temmuz 2024 – Eylül 2024",
      points: [
        "ISO 27001'e uygun sızma testleri yaparak müşteri sistemlerindeki güvenlik açıklarını tespit edip giderdim.",
        "Güvenlik değerlendirme projelerinde liderlik sorumluluğu üstlendim.",
        "İleri seviye Kali Linux ve güvenlik araçları eğitimini tamamladım.",
      ],
    },
  ],
  en: [
    {
      role: "AI Automation and Chatbot Developer",
      org: "Freelance",
      period: "December 2026 – present",
      points: [
        "I build custom AI-powered chatbots and business process automations for companies.",
        "I design and launch mobile-friendly corporate websites.",
        "I manage Meta Ads and Google Ads campaigns.",
        "I run social media accounts and content production with a focus on customer acquisition.",
      ],
    },
    {
      role: "AI Automation Specialist",
      org: "LG Electronics",
      place: "Istanbul",
      period: "October 2026 – December 2026",
      points: [
        "Managed the WhatsApp chatbot system, serving an average of 120 customers a day and sending about 2,000 messages.",
        "Kept the chatbot up to date and running through maintenance and improvement work.",
        "Improved customer communication by refining the automated reply flows.",
      ],
    },
    {
      role: "Technical Support, Huawei Project",
      org: "Teleperformance",
      place: "Istanbul",
      period: "November 2025 – July 2026",
      points: [
        "Resolved an average of more than 40 technical support requests a day covering device, software and connection issues.",
        "Reached a 90% customer satisfaction score.",
        "Reduced repeat escalations by analysing system errors accurately.",
      ],
    },
    {
      role: "IT Intern (volunteer)",
      org: "Çağlayan Courthouse",
      place: "Istanbul",
      period: "August 2025 – September 2025",
      points: [
        "Installed structured cabling for workstations and network devices.",
        "Set up Active Directory domain memberships and resolved authentication issues.",
        "Supported end users with hardware, printer and network configuration.",
      ],
    },
    {
      role: "Cybersecurity Intern",
      org: "Ölçsan Teknoloji",
      place: "Istanbul",
      period: "July 2024 – September 2024",
      points: [
        "Carried out penetration tests in line with ISO 27001, finding and fixing vulnerabilities in client systems.",
        "Took on leadership responsibility in security assessment projects.",
        "Completed advanced training in Kali Linux and security tools.",
      ],
    },
  ],
};

export const education: Localized<{ title: string; org: string; period: string; text?: string }[]> = {
  tr: [
    {
      title: "Bilişim Güvenliği Teknolojisi, ön lisans",
      org: "İstanbul Bilgi Üniversitesi",
      period: "Ağustos 2023 – Temmuz 2025",
      text: "Mezun",
    },
    {
      title: "Siber Güvenlik Analisti Programı",
      org: "Akbank Gençlik Akademisi ve Ağ Yöneticileri Derneği (AYD)",
      period: "Ocak 2025 – Haziran 2025",
      text: "Tehdit tespiti, log analizi ve olay müdahalesinde temel SOC analisti yetkinliği.",
    },
  ],
  en: [
    {
      title: "Information Security Technology, associate degree",
      org: "Istanbul Bilgi University",
      period: "August 2023 – July 2025",
      text: "Graduated",
    },
    {
      title: "Cybersecurity Analyst Program",
      org: "Akbank Youth Academy and the Network Administrators Association (AYD)",
      period: "January 2025 – June 2025",
      text: "Foundational SOC analyst skills in threat detection, log analysis and incident response.",
    },
  ],
};

export const courses: Localized<string[]> = {
  tr: [
    "Cisco CyberOps eğitimi",
    "CCNA: Introduction to Networks",
    "Linux Unhatched",
    "İleri seviye Kali Linux ve güvenlik araçları eğitimi",
  ],
  en: [
    "Cisco CyberOps training",
    "CCNA: Introduction to Networks",
    "Linux Unhatched",
    "Advanced Kali Linux and security tools training",
  ],
};

export const languages: Localized<{ name: string; level: string }[]> = {
  tr: [
    { name: "Türkçe", level: "Ana dil" },
    { name: "İngilizce", level: "C1, ileri seviye" },
  ],
  en: [
    { name: "Turkish", level: "Native" },
    { name: "English", level: "C1, advanced" },
  ],
};

export type SkillGroup = { name: string; items: string[] };

/** Languages, frameworks and tools shown on the home page. */
export const technologies: Localized<SkillGroup[]> = {
  tr: [
    { name: "Yazılım dilleri", items: ["Python", "TypeScript", "JavaScript", "Rust", "PHP", "SQL", "HTML", "CSS"] },
    { name: "Framework ve altyapı", items: ["Next.js", "React", "FastAPI", "Prisma", "Tauri", "WebRTC", "MySQL", "PostgreSQL", "Docker", "Linux"] },
    { name: "Yapay zekâ ve otomasyon", items: ["OpenAI API", "Claude API", "WhatsApp Business API", "Telegram Bot", "n8n", "Make", "Zapier", "REST API", "Webhook"] },
    { name: "Pazarlama", items: ["Google Ads", "Meta Ads", "Meta Pixel", "SEO", "A/B testi"] },
    { name: "Güvenlik", items: ["Kali Linux", "Wireshark", "Nmap", "Metasploit", "ISO 27001"] },
  ],
  en: [
    { name: "Programming languages", items: ["Python", "TypeScript", "JavaScript", "Rust", "PHP", "SQL", "HTML", "CSS"] },
    { name: "Frameworks and infrastructure", items: ["Next.js", "React", "FastAPI", "Prisma", "Tauri", "WebRTC", "MySQL", "PostgreSQL", "Docker", "Linux"] },
    { name: "AI and automation", items: ["OpenAI API", "Claude API", "WhatsApp Business API", "Telegram Bot", "n8n", "Make", "Zapier", "REST API", "Webhook"] },
    { name: "Marketing", items: ["Google Ads", "Meta Ads", "Meta Pixel", "SEO", "A/B testing"] },
    { name: "Security", items: ["Kali Linux", "Wireshark", "Nmap", "Metasploit", "ISO 27001"] },
  ],
};

/** The CV's full skill list, shown on the about page. */
export const skills: Localized<SkillGroup[]> = {
  tr: [
    { name: "Yapay zekâ ve otomasyon", items: ["Chatbot geliştirme", "LLM", "Prompt engineering", "OpenAI API", "Claude API", "WhatsApp Business API", "Telegram Bot", "n8n", "Make", "Zapier", "REST API", "Webhook", "Python otomasyonu", "İş süreci otomasyonu"] },
    { name: "Yazılım ve veri", items: ["Python", "FastAPI", "SQL / MySQL", "PHP", "JavaScript", "TypeScript", "Next.js", "HTML", "CSS", "GitHub", "MS Office"] },
    { name: "Dijital pazarlama", items: ["Meta Ads", "Google Ads", "Meta Pixel", "ROAS / CPA", "A/B testi", "SEO", "Lead generation", "Sosyal medya yönetimi", "İçerik üretimi", "Web tasarım"] },
    { name: "Siber güvenlik", items: ["Sızma testi", "Log analizi", "IDS/IPS", "ISO 27001", "Kali Linux", "Wireshark", "Nmap", "Metasploit"] },
    { name: "IT destek ve sistem", items: ["Help desk", "Sorun giderme", "Ticketing", "SLA", "Uzak destek (AnyDesk)", "Microsoft 365", "Active Directory", "Windows Server", "Linux", "Shell scripting", "TCP/IP", "DNS/DHCP", "VPN", "Routing ve switching"] },
  ],
  en: [
    { name: "AI and automation", items: ["Chatbot development", "LLM", "Prompt engineering", "OpenAI API", "Claude API", "WhatsApp Business API", "Telegram Bot", "n8n", "Make", "Zapier", "REST API", "Webhook", "Python automation", "Business process automation"] },
    { name: "Software and data", items: ["Python", "FastAPI", "SQL / MySQL", "PHP", "JavaScript", "TypeScript", "Next.js", "HTML", "CSS", "GitHub", "MS Office"] },
    { name: "Digital marketing", items: ["Meta Ads", "Google Ads", "Meta Pixel", "ROAS / CPA", "A/B testing", "SEO", "Lead generation", "Social media management", "Content production", "Web design"] },
    { name: "Cybersecurity", items: ["Penetration testing", "Log analysis", "IDS/IPS", "ISO 27001", "Kali Linux", "Wireshark", "Nmap", "Metasploit"] },
    { name: "IT support and systems", items: ["Help desk", "Troubleshooting", "Ticketing", "SLA", "Remote support (AnyDesk)", "Microsoft 365", "Active Directory", "Windows Server", "Linux", "Shell scripting", "TCP/IP", "DNS/DHCP", "VPN", "Routing and switching"] },
  ],
};
