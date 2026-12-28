import type { Localized } from "@/lib/i18n";
import type { ProjectKey, ServiceKey } from "@/lib/routes";

export type ProjectContent = {
  name: string;
  kind: string;
  summary: string;
  description: string;
  problem: string;
  features: string[];
  status: string;
  /** Describes the illustration for screen readers. */
  visualAlt: string;
};

export type Project = {
  stack: string[];
  service: ServiceKey;
  category: "ai" | "software" | "security";
  /** The CV lists this project as available on GitHub. */
  onGithub?: boolean;
  content: Localized<ProjectContent>;
};

export const projects: Record<ProjectKey, Project> = {
  beauty: {
    stack: ["Next.js", "Prisma", "WhatsApp Business API"],
    service: "ai",
    category: "ai",
    content: {
      tr: {
        name: "Güzellik Merkezi WhatsApp Asistanı ve Yönetim Paneli",
        kind: "İşletme projesi",
        summary: "Müşteri sorularını yanıtlayıp randevu alan bir WhatsApp asistanı ve her şeyi tek yerden izleyen bir panel.",
        description:
          "Proje iki parçadan oluşuyor. WhatsApp asistanı müşterinin sorusunu yanıtlıyor ve randevu alıyor. Yönetim paneli ise randevuları, müşterileri ve ödemeleri tek ekranda topluyor. Panel bir güzellik merkezinde aktif olarak kullanılıyor.",
        problem:
          "Bir güzellik merkezinde randevu trafiğinin büyük bölümü mesajla yürür. Her soruyu elle yanıtlamak, randevuyu ayrı yere yazmak ve ödemeyi ayrıca takip etmek hem zaman alır hem de kayıtların birbirinden kopmasına yol açar.",
        features: [
          "WhatsApp üzerinden gelen müşteri sorularını yanıtlama",
          "Yazışma içinde randevu alma",
          "Randevu takibi",
          "Müşteri kayıtlarının takibi",
          "Ödeme takibi",
        ],
        status: "Panel aktif kullanımda",
        visualAlt: "Solda randevu isteyen bir WhatsApp yazışması, sağda haftalık randevu takvimi gösteren temsili arayüz",
      },
      en: {
        name: "Beauty Center WhatsApp Assistant and Admin Panel",
        kind: "Business project",
        summary: "A WhatsApp assistant that answers questions and books appointments, with one panel to follow it all.",
        description:
          "The project has two parts. The WhatsApp assistant answers customer questions and takes appointments. The admin panel brings appointments, customers and payments together on one screen. The panel is in active use at a beauty center.",
        problem:
          "At a beauty center, most booking traffic runs through messages. Answering every question by hand, writing the appointment down elsewhere and tracking payments separately takes time and leaves records disconnected.",
        features: [
          "Answers customer questions on WhatsApp",
          "Takes appointments inside the conversation",
          "Appointment tracking",
          "Customer record tracking",
          "Payment tracking",
        ],
        status: "Panel in active use",
        visualAlt: "Illustrative interface with a WhatsApp booking conversation on the left and a weekly appointment calendar on the right",
      },
    },
  },
  remote: {
    stack: ["Rust", "Tauri", "React", "WebRTC", "PostgreSQL", "Docker"],
    service: "cloud",
    category: "software",
    content: {
      tr: {
        name: "Uzak Masaüstü: AnyDesk Benzeri Uygulama",
        kind: "Kişisel proje",
        summary: "Canlı ekran, ses, dosya aktarımı ve sohbet sunan, uçtan uca şifreli bir Windows uygulaması.",
        description:
          "Bir bilgisayara uzaktan bağlanmak için geliştirdiğim Windows uygulaması. Görüntü ve ses WebRTC üzerinden aktarılıyor, bağlantı uçtan uca şifreleniyor. Uygulamanın üyelik sistemli PostgreSQL sunucusunu Docker ile VPS üzerinde yayına aldım.",
        problem:
          "Uzaktan destek araçları genellikle başka şirketlerin sunucularına bağlıdır. Bu proje, uygulamanın da sunucunun da bana ait olduğu bir uzaktan bağlantı sisteminin nasıl kurulacağını uygulamalı olarak çözüyor.",
        features: [
          "1080p canlı ekran aktarımı",
          "Ses aktarımı",
          "Dosya aktarımı",
          "Bağlantı sırasında sohbet",
          "Uçtan uca şifreleme",
          "Üyelik sistemli kendi sunucusu",
        ],
        status: "Geliştiriliyor, sunucusu yayında",
        visualAlt: "Uzaktaki bir ekranı, bağlantı şeridini ve sohbet panelini gösteren temsili uygulama penceresi",
      },
      en: {
        name: "Remote Desktop: An AnyDesk-Style Application",
        kind: "Personal project",
        summary: "An end-to-end encrypted Windows app with live screen, audio, file transfer and chat.",
        description:
          "A Windows application I built for connecting to a computer remotely. Video and audio travel over WebRTC and the connection is end-to-end encrypted. I deployed its PostgreSQL server, which includes a membership system, to a VPS with Docker.",
        problem:
          "Remote support tools usually depend on another company's servers. This project works through what it takes to build a remote connection system where both the application and the server are my own.",
        features: [
          "Live screen sharing at 1080p",
          "Audio streaming",
          "File transfer",
          "Chat during the connection",
          "End-to-end encryption",
          "Its own server with a membership system",
        ],
        status: "In development, server is live",
        visualAlt: "Illustrative application window showing a remote screen, a connection bar and a chat panel",
      },
    },
  },
  research: {
    stack: ["Python", "Telegram Bot", "LLM", "Linux (VPS)"],
    service: "ai",
    category: "ai",
    content: {
      tr: {
        name: "Müşteri Araştırma ve Raporlama Otomasyonu",
        kind: "Kişisel proje",
        summary: "Yerel işletmeleri araştıran, dijital eksiklerini belirleyen ve her sabah Telegram'a rapor gönderen sistem.",
        description:
          "Python ile kurduğum sistem yerel işletmeleri araştırıyor ve dijital eksiklerini belirliyor. Ardından yapay zekâ ile örnek bir site ve mesaj taslağı hazırlıyor. Sonuçlar her sabah Telegram'a rapor olarak geliyor. Sistem Linux sunucuda zamanlanmış görevlerle çalışıyor.",
        problem:
          "Potansiyel müşteri araştırması, aynı kontrollerin her işletme için baştan yapıldığı bir iştir. Sistem bu tekrarı üstleniyor ve güne hazır bir listeyle başlamayı sağlıyor.",
        features: [
          "Yerel işletme araştırması",
          "Dijital eksiklerin belirlenmesi",
          "Yapay zekâ ile örnek site hazırlama",
          "Yapay zekâ ile mesaj taslağı hazırlama",
          "Her sabah Telegram raporu",
        ],
        status: "Sunucuda çalışıyor",
        visualAlt: "Araştırma adımlarını ve sonunda gönderilen sabah raporunu gösteren temsili arayüz",
      },
      en: {
        name: "Client Research and Reporting Automation",
        kind: "Personal project",
        summary: "A system that researches local businesses, finds their digital gaps and reports to Telegram every morning.",
        description:
          "The system, which I built in Python, researches local businesses and identifies their digital gaps. It then uses AI to prepare a sample site and a draft message. The results arrive on Telegram as a report every morning. It runs on a Linux server with scheduled jobs.",
        problem:
          "Researching potential clients means repeating the same checks from scratch for every business. The system takes over that repetition so the day starts with a ready list.",
        features: [
          "Local business research",
          "Identification of digital gaps",
          "Sample site prepared with AI",
          "Draft message prepared with AI",
          "Telegram report every morning",
        ],
        status: "Running on a server",
        visualAlt: "Illustrative interface showing the research steps and the morning report sent at the end",
      },
    },
  },
  novatech: {
    stack: ["n8n", "JavaScript"],
    service: "ai",
    category: "ai",
    onGithub: true,
    content: {
      tr: {
        name: "NovaTech Müşteri Destek Chatbot'u",
        kind: "Chatbot projesi",
        summary: "Ürün, sipariş ve destek sorularını ayırt eden, destek kaydı açabilen Türkçe bir chatbot.",
        description:
          "n8n ve JavaScript ile kurduğum akış, gelen soruyu önce sınıflandırıyor: ürün, sipariş veya destek. Ardından soruyu yanıtlıyor, gerektiğinde destek kaydı açıyor ve var olan kaydın durumunu sorguluyor.",
        problem:
          "Destek kanalına gelen her soru aynı yanıtı gerektirmez. Ürün bilgisi, sipariş sorusu ve teknik sorun birbirine karıştığında hem yanıt gecikir hem de açılması gereken kayıt unutulur.",
        features: [
          "Soruları ürün, sipariş ve destek olarak sınıflandırma",
          "Soruları Türkçe yanıtlama",
          "Destek kaydı açma",
          "Kayıt durumunu sorgulama",
        ],
        status: "Geliştirildi, GitHub'da",
        visualAlt: "Gelen mesajı üç kola ayıran otomasyon akışını gösteren temsili arayüz",
      },
      en: {
        name: "NovaTech Customer Support Chatbot",
        kind: "Chatbot project",
        summary: "A Turkish-language chatbot that tells product, order and support questions apart and can open tickets.",
        description:
          "The flow, built with n8n and JavaScript, first classifies the incoming question as product, order or support. It then answers, opens a support ticket when needed and looks up the status of existing tickets.",
        problem:
          "Not every question in a support channel needs the same kind of answer. When product information, order questions and technical issues mix, replies slow down and tickets that should be opened are forgotten.",
        features: [
          "Classifies questions as product, order or support",
          "Answers questions in Turkish",
          "Opens support tickets",
          "Looks up ticket status",
        ],
        status: "Built, on GitHub",
        visualAlt: "Illustrative automation flow that splits an incoming message into three branches",
      },
    },
  },
  astrology: {
    stack: ["Python", "FastAPI", "NASA JPL"],
    service: "web",
    category: "software",
    content: {
      tr: {
        name: "Astroloji Analiz Motoru",
        kind: "Kişisel proje",
        summary: "Doğum haritası hesaplayan ve sonuçları NASA JPL verileriyle karşılaştırarak doğrulanan web uygulaması.",
        description:
          "Python ve FastAPI ile geliştirdiğim web uygulaması doğum haritası hesaplıyor. Hesaplanan gezegen konumlarını, NASA JPL verileriyle karşılaştıran testlerle doğruladım.",
        problem:
          "Doğum haritası, gezegen konumlarının doğru hesaplanmasına dayanır. Hesaptaki küçük bir hata sonucun tamamını etkiler. Bu yüzden projede hesabın kendisi kadar, bağımsız bir kaynakla doğrulanması da önemliydi.",
        features: [
          "Doğum haritası hesaplama",
          "Gezegen konumlarının hesaplanması",
          "NASA JPL verileriyle karşılaştırmalı testler",
          "FastAPI tabanlı web uygulaması",
        ],
        status: "Geliştirildi, testlerle doğrulandı",
        visualAlt: "On iki bölümlü bir doğum haritası çemberi ve gezegen konumları tablosunu gösteren temsili arayüz",
      },
      en: {
        name: "Astrology Analysis Engine",
        kind: "Personal project",
        summary: "A web app that calculates birth charts, with results verified against NASA JPL data.",
        description:
          "This web application, built with Python and FastAPI, calculates birth charts. I verified the planetary positions with tests that compare them against NASA JPL data.",
        problem:
          "A birth chart depends on calculating planetary positions correctly, and a small error affects the whole result. That made checking the calculation against an independent source as important as the calculation itself.",
        features: [
          "Birth chart calculation",
          "Planetary position calculation",
          "Tests that compare results with NASA JPL data",
          "Web application built on FastAPI",
        ],
        status: "Built, verified with tests",
        visualAlt: "Illustrative interface with a twelve-part birth chart wheel and a table of planetary positions",
      },
    },
  },
  toolbox: {
    stack: ["Python"],
    service: "cloud",
    category: "software",
    onGithub: true,
    content: {
      tr: {
        name: "IT-ToolBox",
        kind: "Kişisel proje",
        summary: "Sistem bakımı, ağ ve güvenlik testi işlemlerini 51 fonksiyonla tek arayüzde toplayan IT yönetim aracı.",
        description:
          "Çağlayan Adliyesi'ndeki stajımda ihtiyaç duyduğum aracı kendim geliştirdim. IT-ToolBox, sistem bakımı, ağ ve güvenlik testi işlemlerini 51 fonksiyonla tek arayüzde birleştiriyor.",
        problem:
          "Günlük IT desteğinde aynı kontroller farklı pencere ve komutlarla tekrar tekrar yapılır. IT-ToolBox bu işlemleri tek yerden erişilir hâle getiriyor.",
        features: [
          "Tek arayüzde 51 fonksiyon",
          "Sistem bakımı işlemleri",
          "Ağ işlemleri",
          "Güvenlik testi işlemleri",
        ],
        status: "Geliştirildi, GitHub'da",
        visualAlt: "Sistem, ağ ve güvenlik kategorilerinde araç düğmeleri gösteren temsili arayüz",
      },
      en: {
        name: "IT-ToolBox",
        kind: "Personal project",
        summary: "An IT management tool that puts maintenance, network and security testing tasks into one interface with 51 functions.",
        description:
          "I built the tool I needed during my internship at the Çağlayan Courthouse. IT-ToolBox combines system maintenance, network and security testing tasks in a single interface with 51 functions.",
        problem:
          "Daily IT support means running the same checks again and again through different windows and commands. IT-ToolBox makes those tasks available from one place.",
        features: [
          "51 functions in one interface",
          "System maintenance tasks",
          "Network tasks",
          "Security testing tasks",
        ],
        status: "Built, on GitHub",
        visualAlt: "Illustrative interface showing tool buttons grouped into system, network and security",
      },
    },
  },
  network: {
    stack: ["Kali Linux", "Wireshark", "Nmap", "Metasploit"],
    service: "cloud",
    category: "security",
    content: {
      tr: {
        name: "Ağ Güvenliği Analizi",
        kind: "Güvenlik çalışması",
        summary: "Yerel bir ağın taranması, güvenlik açıklarının belirlenmesi ve raporlanması.",
        description:
          "Kali Linux üzerinde Nmap, Wireshark ve Metasploit kullanarak yerel bir ağı taradım ve bulduğum güvenlik açıklarını raporladım.",
        problem:
          "Bir ağda hangi cihazların ve servislerin açık olduğu bilinmeden güvenliği değerlendirilemez. Çalışma, bu görünürlüğü sağlayıp bulguları okunabilir bir rapora dönüştürüyor.",
        features: [
          "Yerel ağ taraması",
          "Ağ trafiğinin incelenmesi",
          "Güvenlik açıklarının belirlenmesi",
          "Bulguların raporlanması",
        ],
        status: "Tamamlandı, raporlandı",
        visualAlt: "Bir yerel ağdaki cihazları ve tarama bulgularını gösteren temsili arayüz",
      },
      en: {
        name: "Network Security Analysis",
        kind: "Security work",
        summary: "Scanning a local network, identifying its vulnerabilities and reporting them.",
        description:
          "I scanned a local network on Kali Linux using Nmap, Wireshark and Metasploit, and reported the vulnerabilities I found.",
        problem:
          "You cannot assess a network without knowing which devices and services are exposed. This work provides that visibility and turns the findings into a readable report.",
        features: [
          "Local network scanning",
          "Network traffic inspection",
          "Identification of vulnerabilities",
          "Reporting of findings",
        ],
        status: "Completed and reported",
        visualAlt: "Illustrative interface showing devices on a local network and scan findings",
      },
    },
  },
  payment: {
    stack: ["PHP", "MySQL", "JavaScript", "HTML"],
    service: "web",
    category: "security",
    content: {
      tr: {
        name: "Güvenli Ödeme Formu Simülasyonu",
        kind: "Üniversite final projesi",
        summary: "XSS ve SQL Injection saldırılarına karşı korumalı, eğitim amaçlı bir ödeme formu.",
        description:
          "PHP, MySQL, JavaScript ve HTML kullanarak XSS ve SQL Injection korumalı bir ödeme formu geliştirdim ve üniversite final projesi olarak sundum. Bir simülasyondur, gerçek ödeme almaz.",
        problem:
          "Form alanları, web uygulamalarında saldırıların en sık denendiği yerlerdendir. Proje, kullanıcıdan gelen verinin işlenmeden önce nasıl güvenli hâle getirileceğini gösteriyor.",
        features: [
          "XSS koruması",
          "SQL Injection koruması",
          "MySQL veritabanı bağlantısı",
          "Gerçek ödeme içermeyen simülasyon",
        ],
        status: "Tamamlandı, final projesi olarak sunuldu",
        visualAlt: "Boş alanlı bir ödeme formu ve engellenen girdi denemelerini gösteren temsili arayüz",
      },
      en: {
        name: "Secure Payment Form Simulation",
        kind: "University final project",
        summary: "An educational payment form protected against XSS and SQL injection attacks.",
        description:
          "I built a payment form protected against XSS and SQL injection with PHP, MySQL, JavaScript and HTML, and presented it as my university final project. It is a simulation and takes no real payments.",
        problem:
          "Form fields are among the most common targets of attacks on web applications. The project shows how user input is made safe before it is processed.",
        features: [
          "XSS protection",
          "SQL injection protection",
          "MySQL database connection",
          "Simulation with no real payments",
        ],
        status: "Completed, presented as final project",
        visualAlt: "Illustrative interface with an empty payment form and a list of blocked input attempts",
      },
    },
  },
};
