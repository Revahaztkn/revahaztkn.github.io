import type { Localized } from "@/lib/i18n";
import type { ProjectKey, ServiceKey } from "@/lib/routes";

export type ServiceContent = {
  name: string;
  summary: string;
  title: string;
  description: string;
  items: { name: string; text: string }[];
  problems: string[];
  benefits: string[];
  approach: { name: string; text: string }[];
  /** What this service rests on in the CV. Never claims experience that is not there. */
  background: string;
};

export type Service = { projects: ProjectKey[]; content: Localized<ServiceContent> };

export const services: Record<ServiceKey, Service> = {
  ai: {
    projects: ["beauty", "novatech", "research"],
    content: {
      tr: {
        name: "Yapay Zekâ Çözümleri",
        summary: "Müşteri sorularını yanıtlayan chatbot'lar ve tekrarlayan işleri devralan otomasyonlar.",
        title: "Müşteriye yanıt veren, işi kendisi yürüten sistemler",
        description:
          "Yapay zekâ çözümleri, işletmenizin her gün tekrarladığı yazışma, kayıt ve raporlama işlerini yazılıma devreder. Sistem, kullandığınız kanallara bağlanır; soruyu anlar, yanıtlar, gereken kaydı açar ve karar gerektiren durumu size iletir.",
        items: [
          { name: "Chatbot geliştirme", text: "WhatsApp, Telegram veya web sitenizde soruları yanıtlayan, randevu ve talep alan asistanlar." },
          { name: "Süreç otomasyonu", text: "Araçlar arasında elle taşınan bilgiyi n8n, Make, Zapier veya Python ile otomatik akışa dönüştürme." },
          { name: "Yapay zekâ entegrasyonu", text: "OpenAI ve Claude API'lerini mevcut yazılımınıza, formlarınıza veya panelinize bağlama." },
          { name: "Otomatik raporlama", text: "Verinizi toplayıp özetleyen ve belirlediğiniz saatte size ulaştıran raporlar." },
        ],
        problems: [
          "Aynı sorular her gün tek tek elle yanıtlanıyor.",
          "Mesai dışında gelen mesajlar ertesi güne kalıyor.",
          "Randevu ve talepler farklı yerlerde tutulduğu için gözden kaçıyor.",
          "Rapor hazırlamak, raporu okumaktan uzun sürüyor.",
        ],
        benefits: [
          "Müşteri, günün her saatinde ilk yanıtını alır.",
          "Ekip, tekrarlayan yazışma yerine ilgi isteyen işlere zaman ayırır.",
          "Talepler tek yerde, izlenebilir biçimde toplanır.",
          "Karar vermek için gereken bilgi hazır gelir.",
        ],
        approach: [
          { name: "Konuşmaları inceleme", text: "Size en sık gelen soruları ve bunların bugün nasıl yanıtlandığını çıkarırım." },
          { name: "Sınırları belirleme", text: "Asistanın neyi yanıtlayacağını, neyi size aktaracağını birlikte yazarız." },
          { name: "Kurma ve deneme", text: "Akışı gerçek soru örnekleriyle denerim, yanlış yanıtları yayından önce düzeltirim." },
          { name: "İzleme", text: "Yayından sonra konuşmaları takip eder, eksik kalan yanıtları tamamlarım." },
        ],
        background:
          "LG Electronics'te günde ortalama 120 müşteriye hizmet veren WhatsApp chatbot sistemini yönettim. Bir güzellik merkezinde kullanılan yönetim panelini ve WhatsApp asistanını geliştirdim.",
      },
      en: {
        name: "AI Solutions",
        summary: "Chatbots that answer your customers and automations that take over repetitive work.",
        title: "Systems that answer customers and carry the work through",
        description:
          "AI solutions hand the messaging, record keeping and reporting your business repeats every day over to software. The system connects to the channels you already use, understands the question, answers it, creates the right record and passes on anything that needs your judgement.",
        items: [
          { name: "AI chatbot development", text: "Assistants that answer questions and take bookings or requests on WhatsApp, Telegram or your website." },
          { name: "Process automation", text: "Turning information you copy between tools by hand into automatic flows with n8n, Make, Zapier or Python." },
          { name: "AI integration", text: "Connecting the OpenAI and Claude APIs to your existing software, forms or admin panel." },
          { name: "Automated reporting", text: "Reports that gather and summarise your data, then reach you at the time you choose." },
        ],
        problems: [
          "The same questions are answered by hand, one by one, every day.",
          "Messages that arrive after hours wait until the next day.",
          "Bookings and requests live in different places and get missed.",
          "Preparing a report takes longer than reading it.",
        ],
        benefits: [
          "Customers get a first answer at any hour.",
          "Your team spends its time on work that needs attention, not on repeat messages.",
          "Requests are collected in one place and can be tracked.",
          "The information you need for a decision is ready when you are.",
        ],
        approach: [
          { name: "Review conversations", text: "I map the questions you get most often and how they are answered today." },
          { name: "Set the limits", text: "Together we write down what the assistant answers and what it hands over to you." },
          { name: "Build and test", text: "I test the flow with realistic questions and fix wrong answers before launch." },
          { name: "Monitor", text: "After launch I follow the conversations and fill in the answers that were missing." },
        ],
        background:
          "At LG Electronics I managed a WhatsApp chatbot system serving an average of 120 customers a day. I also built the WhatsApp assistant and admin panel used at a beauty center.",
      },
    },
  },
  seo: {
    projects: ["research"],
    content: {
      tr: {
        name: "SEO ve Sosyal Medya",
        summary: "Aramada bulunmanızı, sosyal medyada düzenli ve tutarlı görünmenizi sağlayan çalışmalar.",
        title: "Arandığınızda bulunun, bakıldığında güven verin",
        description:
          "SEO, sitenizin müşterilerin yazdığı aramalara doğru yanıtı vermesini sağlar. Sosyal medya ise işletmenizi tanıyan kişinin sizi hatırlamasını ve size ulaşmasını kolaylaştırır. İkisini aynı mesaj ve aynı hedefle birlikte yürütürüm.",
        items: [
          { name: "SEO optimizasyonu", text: "Teknik kontrol, sayfa başlıkları, içerik yapısı ve site hızı üzerinde iyileştirme." },
          { name: "Sosyal medya stratejisi", text: "Kime, hangi konuyla ve hangi sıklıkta sesleneceğinizi belirleyen plan." },
          { name: "İçerik pazarlaması", text: "Müşterilerinizin gerçekten sorduğu sorulara yanıt veren yazı ve gönderiler." },
          { name: "Sosyal medya yönetimi", text: "Hesapların düzenli paylaşım, takip ve müşteri kazanımı odağıyla yürütülmesi." },
        ],
        problems: [
          "İşletmenizin adı dışında yapılan aramalarda görünmüyorsunuz.",
          "Sosyal medya hesapları düzensiz veya uzun süredir sessiz.",
          "Paylaşım yapılıyor ama iletişime geçen olmuyor.",
          "Site, profil ve paylaşımlar birbirinden farklı şeyler söylüyor.",
        ],
        benefits: [
          "Hizmetinizi arayan kişi sizi bulabilir.",
          "Hesaplarınız güncel ve ilgilenilen bir işletme izlenimi verir.",
          "İçerikler, satış görüşmesinde tekrar anlattığınız soruları önceden yanıtlar.",
          "Hangi içeriğin talep getirdiğini görür, plana göre ilerlersiniz.",
        ],
        approach: [
          { name: "Mevcut durum", text: "Sitenizi, hesaplarınızı ve müşterilerinizin kullandığı aramaları incelerim." },
          { name: "Öncelik sırası", text: "En çok etki edecek düzeltmeleri öne alan sade bir plan hazırlarım." },
          { name: "Uygulama", text: "Teknik düzeltmeleri yapar, içerikleri onayınızla yayımlarım." },
          { name: "Ölçüm", text: "Sonuçları düzenli paylaşır, işe yaramayanı bırakıp yarayanı büyütürüm." },
        ],
        background:
          "Freelance çalışmalarımda işletmelerin sosyal medya hesaplarını ve içerik üretimini müşteri kazanımı odağıyla yönetiyorum. SEO, web tasarımla birlikte kullandığım beceriler arasında.",
      },
      en: {
        name: "SEO & Social Media",
        summary: "Work that helps people find you in search and see a consistent, active presence on social media.",
        title: "Be found when people search, be trusted when they look",
        description:
          "SEO makes sure your site gives the right answer to what customers type into search. Social media helps people who know your business remember it and get in touch. I run both with the same message and the same goal.",
        items: [
          { name: "SEO optimization", text: "Technical checks and improvements to page titles, content structure and site speed." },
          { name: "Social media strategy", text: "A plan for who you talk to, about what, and how often." },
          { name: "Content marketing", text: "Articles and posts that answer the questions your customers actually ask." },
          { name: "Social media management", text: "Running your accounts with regular posting, follow-up and a focus on winning customers." },
        ],
        problems: [
          "You do not appear in searches unless someone types your business name.",
          "Your social accounts are irregular or have been quiet for a long time.",
          "You post, but nobody gets in touch.",
          "Your site, profiles and posts all say different things.",
        ],
        benefits: [
          "People looking for your service can find you.",
          "Your accounts show an active business that pays attention.",
          "Content answers the questions you keep repeating in sales conversations.",
          "You see which content brings enquiries and plan accordingly.",
        ],
        approach: [
          { name: "Current state", text: "I review your site, your accounts and the searches your customers use." },
          { name: "Priorities", text: "I prepare a simple plan that puts the most effective fixes first." },
          { name: "Execution", text: "I make the technical fixes and publish content with your approval." },
          { name: "Measurement", text: "I share results regularly, drop what does not work and grow what does." },
        ],
        background:
          "In my freelance work I manage social media accounts and content production for businesses with a focus on customer acquisition. SEO is part of the skill set I use alongside web design.",
      },
    },
  },
  web: {
    projects: ["beauty", "astrology", "payment"],
    content: {
      tr: {
        name: "Web ve Mobil Geliştirme",
        summary: "Kurumsal siteler, e-ticaret ve panel gibi işinize bağlanan, her ekranda düzgün çalışan yazılımlar.",
        title: "Telefonda da masaüstünde de işini yapan web siteleri",
        description:
          "Web siteniz çoğu müşterinin sizinle ilk karşılaştığı yerdir. Hızlı açılan, telefonda rahat okunan ve ziyaretçiyi iletişime yönlendiren siteler geliştiririm. Gerektiğinde siteyi randevu, ödeme veya stok gibi sistemlere bağlarım.",
        items: [
          { name: "Kurumsal web siteleri", text: "Hizmetlerinizi açıkça anlatan, kolay güncellenen ve aramaya uygun siteler." },
          { name: "Responsive web tasarım", text: "Telefon, tablet ve masaüstünde ayrı ayrı düşünülmüş yerleşimler." },
          { name: "E-ticaret çözümleri", text: "Ürün, sepet ve sipariş adımlarının sade ve güvenli biçimde kurulması." },
          { name: "API entegrasyonları", text: "Sitenizin veya uygulamanızın kullandığınız diğer yazılımlarla konuşması." },
        ],
        problems: [
          "Mevcut site telefonda zor okunuyor veya yavaş açılıyor.",
          "Ziyaretçi ne yaptığınızı anlıyor ama nasıl ulaşacağını bulamıyor.",
          "Küçük bir metin değişikliği bile günlerce bekliyor.",
          "Siteden gelen bilgiler başka sisteme elle giriliyor.",
        ],
        benefits: [
          "Ziyaretçi, aradığı bilgiye ve iletişim yoluna birkaç saniyede ulaşır.",
          "Site, reklam ve arama trafiğini karşılamaya hazır olur.",
          "Kod düzenli olduğu için sonradan ekleme yapmak kolaydır.",
          "Form, randevu ve sipariş bilgileri doğru yere kendiliğinden gider.",
        ],
        approach: [
          { name: "Hedef", text: "Ziyaretçinin sitede hangi adımı atmasını istediğinizi netleştiririz." },
          { name: "Taslak", text: "İçerik ve sayfa yapısını tasarımdan önce onayınıza sunarım." },
          { name: "Geliştirme", text: "Siteyi parça parça kurar, ilerlemeyi çalışan bağlantı üzerinden gösteririm." },
          { name: "Yayın", text: "Mobil, hız ve form kontrollerini yapıp siteyi yayına alırım." },
        ],
        background:
          "Freelance olarak mobil uyumlu kurumsal web siteleri tasarlayıp yayına alıyorum. Next.js, TypeScript, Python, FastAPI ve PHP ile web uygulamaları geliştirdim.",
      },
      en: {
        name: "Web & Mobile Development",
        summary: "Corporate sites, e-commerce and admin panels that connect to your business and work on every screen.",
        title: "Websites that do their job on phones and desktops alike",
        description:
          "Your website is where most customers first meet you. I build sites that load quickly, read comfortably on a phone and guide visitors towards getting in touch. When needed, I connect them to systems such as bookings, payments or stock.",
        items: [
          { name: "Corporate websites", text: "Sites that explain your services clearly, are easy to update and are ready for search." },
          { name: "Responsive web design", text: "Layouts considered separately for phone, tablet and desktop." },
          { name: "E-commerce solutions", text: "Product, cart and order steps set up to be simple and secure." },
          { name: "API integrations", text: "Getting your site or app to talk to the other software you use." },
        ],
        problems: [
          "The current site is hard to read on a phone or slow to open.",
          "Visitors understand what you do but cannot find how to reach you.",
          "Even a small text change waits for days.",
          "Information from the site is typed into another system by hand.",
        ],
        benefits: [
          "Visitors reach the information and contact option they need within seconds.",
          "The site is ready to receive traffic from ads and search.",
          "Well organised code makes later additions easy.",
          "Form, booking and order details go to the right place on their own.",
        ],
        approach: [
          { name: "Goal", text: "We agree on the step you want visitors to take on the site." },
          { name: "Outline", text: "You approve the content and page structure before the design starts." },
          { name: "Development", text: "I build the site in parts and show progress on a working link." },
          { name: "Launch", text: "I check mobile, speed and forms, then take the site live." },
        ],
        background:
          "As a freelancer I design and launch mobile-friendly corporate websites. I have built web applications with Next.js, TypeScript, Python, FastAPI and PHP.",
      },
    },
  },
  marketing: {
    projects: ["research"],
    content: {
      tr: {
        name: "Dijital Pazarlama",
        summary: "Google ve Meta reklamlarını, e-postayı ve başvuru toplamayı tek hedefe bağlayan kampanyalar.",
        title: "Bütçenin nereye gittiğini bildiğiniz kampanyalar",
        description:
          "Dijital pazarlama, hizmetinize ihtiyacı olan kişiye doğru anda ulaşmaktır. Google Ads ile arayan kişiyi, Meta Ads ile ilgilenebilecek kişiyi hedefler; tıklamadan sonraki sayfa, form ve mesaj adımlarını da kampanyanın parçası olarak kurarım.",
        items: [
          { name: "Google Ads", text: "Hizmetinizi arayan kişilere, doğru bölge ve kelimelerle ulaşan reklamlar." },
          { name: "Meta Ads", text: "Instagram ve Facebook'ta hedef kitlenize uygun görsel ve mesajlarla kampanyalar." },
          { name: "E-posta pazarlaması", text: "İzin vermiş müşterilerinize zamanında giden, sade ve amaca yönelik e-postalar." },
          { name: "Potansiyel müşteri kazanımı", text: "Reklamdan forma ve ilk görüşmeye uzanan başvuru akışının kurulması." },
          { name: "Kampanya optimizasyonu", text: "ROAS, CPA ve A/B testi verisiyle bütçenin iyi çalışan reklamlara kaydırılması." },
        ],
        problems: [
          "Reklama para harcanıyor ama hangi müşterinin oradan geldiği bilinmiyor.",
          "Tıklama var, başvuru yok.",
          "Reklam açılmış, sonra uzun süre kontrol edilmemiş.",
          "Gelen başvurulara geç dönülüyor.",
        ],
        benefits: [
          "Her kampanyanın ne getirdiğini rakamla görürsünüz.",
          "Bütçe, talep getiren reklama yönelir.",
          "Reklam, sayfa ve form aynı mesajı verir.",
          "Başvurular hemen size iletilir.",
        ],
        approach: [
          { name: "Hedef ve bütçe", text: "Neyin başvuru sayılacağını ve ne kadar harcanacağını baştan yazarız." },
          { name: "Ölçüm kurulumu", text: "Reklam açılmadan önce Meta Pixel ve dönüşüm takibini kurarım." },
          { name: "Yayın", text: "Farklı mesaj ve görselleri küçük bütçeyle dener, sonuçları karşılaştırırım." },
          { name: "İyileştirme", text: "Veriye göre bütçeyi kaydırır, yaptığım değişikliği size raporlarım." },
        ],
        background:
          "Freelance çalışmalarımda işletmeler için Meta Ads ve Google Ads kampanyaları yönetiyorum. Meta Pixel, ROAS, CPA ve A/B testi kullandığım araç ve ölçümler arasında.",
      },
      en: {
        name: "Digital Marketing",
        summary: "Campaigns that tie Google and Meta ads, email and lead capture to a single goal.",
        title: "Campaigns where you know where the budget goes",
        description:
          "Digital marketing means reaching someone who needs your service at the right moment. Google Ads reaches people who are searching, Meta Ads reaches people likely to be interested. I treat the page, form and message after the click as part of the campaign too.",
        items: [
          { name: "Google Ads", text: "Ads that reach people searching for your service, in the right area and with the right keywords." },
          { name: "Meta Ads", text: "Instagram and Facebook campaigns with visuals and messages that suit your audience." },
          { name: "Email marketing", text: "Simple, purposeful emails sent on time to customers who have opted in." },
          { name: "Lead generation", text: "Setting up the path from ad to form to first conversation." },
          { name: "Campaign optimization", text: "Moving budget to the ads that work, based on ROAS, CPA and A/B test data." },
        ],
        problems: [
          "Money goes into ads but nobody knows which customers came from them.",
          "There are clicks but no enquiries.",
          "Ads were launched and then left unchecked for a long time.",
          "Enquiries get a late reply.",
        ],
        benefits: [
          "You see in numbers what each campaign brings.",
          "Budget moves towards ads that generate enquiries.",
          "Ad, page and form carry the same message.",
          "Enquiries reach you straight away.",
        ],
        approach: [
          { name: "Goal and budget", text: "We write down what counts as a lead and how much will be spent." },
          { name: "Tracking setup", text: "I set up Meta Pixel and conversion tracking before any ad goes live." },
          { name: "Launch", text: "I test different messages and visuals on a small budget and compare results." },
          { name: "Improvement", text: "I shift budget based on data and report every change to you." },
        ],
        background:
          "In my freelance work I manage Meta Ads and Google Ads campaigns for businesses. Meta Pixel, ROAS, CPA and A/B testing are among the tools and measures I use.",
      },
    },
  },
  data: {
    projects: ["beauty", "research"],
    content: {
      tr: {
        name: "Veri Analitiği ve İş Zekâsı",
        summary: "Dağınık kayıtları tek ekranda okunur hâle getiren paneller ve kendiliğinden hazırlanan raporlar.",
        title: "Tablolarda kaybolan bilgiyi tek ekranda görün",
        description:
          "Çoğu işletmenin verisi vardır, ancak farklı dosya ve programlara dağılmıştır. Bu hizmet, veriyi tek yerde toplar, takip etmeniz gereken göstergeleri belirler ve bunları karar verebileceğiniz sade ekranlara dönüştürür.",
        items: [
          { name: "Veri görselleştirme", text: "Sayıları ilk bakışta anlaşılan grafik ve tablolara dönüştürme." },
          { name: "İş zekâsı", text: "Satış, müşteri ve operasyon verisini birlikte okuyup ilişkileri görme." },
          { name: "KPI panelleri", text: "İşinizin gidişatını gösteren az sayıda, doğru göstergeyi izleyen ekranlar." },
          { name: "Raporlama otomasyonu", text: "Elle hazırlanan raporların zamanında ve aynı biçimde kendiliğinden oluşması." },
        ],
        problems: [
          "Aynı soruya iki farklı dosyadan iki farklı yanıt çıkıyor.",
          "Aylık rapor için her seferinde kopyala yapıştır yapılıyor.",
          "Çok sayıda rakam var ama hangisinin önemli olduğu belli değil.",
          "Sorunlar ancak ay sonunda fark ediliyor.",
        ],
        benefits: [
          "Herkes aynı güncel rakama bakar.",
          "Rapor hazırlama süresi başka işlere kalır.",
          "Değişimi erken fark eder, zamanında karar verirsiniz.",
          "Toplantılar rakamı bulmaya değil, ne yapılacağına ayrılır.",
        ],
        approach: [
          { name: "Sorular", text: "Panele değil, yanıtlamak istediğiniz sorulara bakarak başlarız." },
          { name: "Veri kaynakları", text: "Verinin nerede olduğunu, eksiklerini ve tutarsızlıklarını çıkarırım." },
          { name: "Panel", text: "Önce en önemli birkaç göstergeyle çalışan bir ekran hazırlarım." },
          { name: "Otomasyon", text: "Güncellemeyi ve rapor gönderimini zamanlanmış hâle getiririm." },
        ],
        background:
          "Randevu, müşteri ve ödeme takibi yapan bir yönetim paneli ile her sabah otomatik rapor gönderen bir Python sistemi geliştirdim. Python, SQL ve MySQL kullandığım araçlar arasında.",
      },
      en: {
        name: "Data Analytics & BI",
        summary: "Dashboards that make scattered records readable and reports that prepare themselves.",
        title: "See what gets lost in spreadsheets on one screen",
        description:
          "Most businesses have data, but it is spread across files and programs. This service brings it together, defines the indicators you need to follow and turns them into simple screens you can decide from.",
        items: [
          { name: "Data visualization", text: "Turning numbers into charts and tables that make sense at first glance." },
          { name: "Business intelligence", text: "Reading sales, customer and operations data together to see how they relate." },
          { name: "KPI dashboards", text: "Screens that track the few indicators that show how your business is doing." },
          { name: "Reporting automation", text: "Manual reports produced on their own, on time and in the same format." },
        ],
        problems: [
          "Two files give two different answers to the same question.",
          "The monthly report means copy and paste every single time.",
          "There are plenty of numbers but it is unclear which ones matter.",
          "Problems are only noticed at the end of the month.",
        ],
        benefits: [
          "Everyone looks at the same up-to-date figure.",
          "Time spent preparing reports is freed for other work.",
          "You notice changes early and decide in time.",
          "Meetings are about what to do, not about finding the number.",
        ],
        approach: [
          { name: "Questions", text: "We start with the questions you want answered, not with the dashboard." },
          { name: "Data sources", text: "I map where the data lives, what is missing and what does not match." },
          { name: "Dashboard", text: "I first build a working screen with the few most important indicators." },
          { name: "Automation", text: "I schedule the updates and the report delivery." },
        ],
        background:
          "I built an admin panel that tracks appointments, customers and payments, and a Python system that sends an automatic report every morning. Python, SQL and MySQL are among the tools I use.",
      },
    },
  },
  cloud: {
    projects: ["remote", "research"],
    content: {
      tr: {
        name: "Bulut ve DevOps",
        summary: "Uygulamanızın güvenle yayında kalması için sunucu, dağıtım ve izleme altyapısı.",
        title: "Yayına almak kadar yayında tutmak da planlansın",
        description:
          "Bulut ve DevOps hizmeti, yazılımınızın nerede çalışacağını, nasıl güncelleneceğini ve sorun çıktığında nasıl haber alacağınızı belirler. Amaç, güncellemeleri korkulacak bir iş olmaktan çıkarıp tekrarlanabilir bir adıma dönüştürmektir.",
        items: [
          { name: "Bulut altyapısı", text: "İhtiyacınıza uygun büyüklükte sunucu, alan adı, sertifika ve erişim düzeni." },
          { name: "AWS / Azure", text: "Projenin gereğine göre AWS veya Azure üzerinde altyapı planlama ve kurulum." },
          { name: "Docker", text: "Uygulamanın her ortamda aynı şekilde çalışması için paketlenmesi." },
          { name: "CI/CD", text: "Kod değişikliğinin test edilip kontrollü adımlarla yayına alınması." },
          { name: "İzleme", text: "Kesinti, hata ve kaynak kullanımını takip eden uyarılar." },
        ],
        problems: [
          "Güncelleme sırasında site veya uygulama kapanıyor.",
          "Bir bilgisayarda çalışan yazılım sunucuda çalışmıyor.",
          "Kesintiyi önce müşteriler fark ediyor.",
          "Sunucuya kimin eriştiği ve neyin kurulu olduğu bilinmiyor.",
        ],
        benefits: [
          "Güncellemeler küçük, kontrollü ve geri alınabilir olur.",
          "Kaynaklar ihtiyaca göre seçilir, gereksiz maliyet görünür hâle gelir.",
          "Sorun çıktığında haberi sistemden alırsınız.",
          "Kurulum belgeli olduğu için tek kişiye bağlı kalmazsınız.",
        ],
        approach: [
          { name: "Envanter", text: "Çalışan sistemleri, erişimleri ve riskleri listelerim." },
          { name: "Plan", text: "İhtiyaca yetecek en sade altyapıyı seçer, geçiş adımlarını yazarım." },
          { name: "Kurulum", text: "Ortamı kurar, geçişi önce deneme ortamında yaparım." },
          { name: "Takip", text: "İzleme ve yedek düzenini kurar, belgeleriyle teslim ederim." },
        ],
        background:
          "Uzak Masaüstü projesinde PostgreSQL kullanan sunucuyu Docker ile VPS'te yayına aldım; araştırma otomasyonumu Linux sunucuda zamanlanmış görevlerle çalıştırıyorum. AWS ve Azure kapsamını projeye göre birlikte netleştiririz.",
      },
      en: {
        name: "Cloud & DevOps",
        summary: "Server, deployment and monitoring setup that keeps your application safely online.",
        title: "Plan for staying online, not only for going live",
        description:
          "Cloud and DevOps work decides where your software runs, how it is updated and how you hear about problems. The aim is to turn updates from something to worry about into a repeatable step.",
        items: [
          { name: "Cloud infrastructure", text: "Servers, domains, certificates and access sized to what you need." },
          { name: "AWS / Azure", text: "Planning and setting up infrastructure on AWS or Azure when the project calls for it." },
          { name: "Docker", text: "Packaging the application so it runs the same way in every environment." },
          { name: "CI/CD", text: "Testing code changes and releasing them in controlled steps." },
          { name: "Monitoring", text: "Alerts that track outages, errors and resource usage." },
        ],
        problems: [
          "The site or app goes down during updates.",
          "Software that works on one computer fails on the server.",
          "Customers notice an outage before you do.",
          "Nobody is sure who can access the server or what is installed on it.",
        ],
        benefits: [
          "Updates become small, controlled and reversible.",
          "Resources match your needs and unnecessary cost becomes visible.",
          "When something breaks, the system tells you.",
          "The setup is documented, so you do not depend on one person.",
        ],
        approach: [
          { name: "Inventory", text: "I list the running systems, access rights and risks." },
          { name: "Plan", text: "I choose the simplest infrastructure that is enough and write the migration steps." },
          { name: "Setup", text: "I build the environment and rehearse the move in a test environment first." },
          { name: "Follow-up", text: "I set up monitoring and backups and hand everything over with documentation." },
        ],
        background:
          "In the Remote Desktop project I deployed a PostgreSQL-backed server to a VPS with Docker, and my research automation runs on a Linux server with scheduled jobs. We define the AWS and Azure scope together for each project.",
      },
    },
  },
};
