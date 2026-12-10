import type { Locale } from "@/types/content";

export const locales: Locale[] = ["tr", "en"];
export const defaultLocale: Locale = "tr";

export function routeFor(locale: Locale, path = "") {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (locale === "tr") {
    return cleanPath === "/" ? "/" : cleanPath;
  }

  return cleanPath === "/" ? "/en" : `/en${cleanPath}`;
}

export function alternateLocale(locale: Locale) {
  return locale === "tr" ? "en" : "tr";
}

export const dictionary = {
  tr: {
    nav: {
      home: "Ana Sayfa",
      projects: "Projeler",
      hackathons: "Hackathonlar",
      cards: "Kartlar",
      gallery: "Galeri",
      proof: "Sertifikalar",
      contact: "İletişim"
    },
    actions: {
      viewProjects: "Projeler",
      contact: "İletişim",
      viewLive: "Siteye git",
      source: "GitHub",
      details: "Detay",
      backProjects: "Tüm projeler",
      seeAll: "Hepsi",
      downloadCv: "CV indir",
      viewCv: "Sayfada gör",
      switchLanguage: "English",
      theme: "Tema"
    },
    home: {
      title: "Hasan Kaşıkcı",
      subtitle:
        "ÇOMÜ'de Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Motosikletler için akıllı gidon kontrolcüsü geliştirdiğimiz InterKey'in kurucusuyum, ilion7.web ile işletmelere web sitesi yapıyorum. Aralık 2025'ten beri 13 hackathona katıldım, ikisinde 2. oldum. Stellar'ın Türkiye elçisiyim. Ekim 2024 – Temmuz 2026 arasında ÇOMÜ Havacılık Kulübü'nün başkanıydım.",
      profileLine: "Bilgisayar Mühendisliği, 4. sınıf · ÇOMÜ",
      featured: "Öne çıkan projeler",
      awards: "Ödüller",
      hackathons: "Hackathonlar ve yarışmalar",
      roles: "Deneyim",
      club: "ÇOMÜ Havacılık Kulübü",
      clubRole: "Başkan, Ekim 2024 – Temmuz 2026. Öncesinde 2023-2024'te yönetim kurulu üyesi.",
      clubText:
        "Başkanlığım sırasında İHA-1 ticari pilot eğitimleri, TUSAŞ ve hava radar komutanlığı gezileri, söyleşiler ve şenlik standları düzenledik. Kulüp 2025-2026'da ÇOMÜ'nün Yılın En İyi Teknoloji Kulübü seçildi, iWOAW Pink Paper Plane Challenge'da en büyük sanat eseriyle dünya 1.si oldu.",
      clubStats: { members: "üye", docs: "teşekkür belgesi", awards: "ödül", terms: "dönem başkanlık" },
      clubLink: "Teşekkür belgeleri",
      clubSite: "Kulübün sitesi",
      skills: "Kullandığım teknolojiler",
      contactStrip: "Staj, iş birliği ya da proje için e-posta veya LinkedIn'den yazabilirsin."
    },
    pages: {
      projectsTitle: "Projeler",
      projectsLead: "Hackathonlarda, derslerde ve müşteriler için yaptığım işler. En yeniler ve dereceli olanlar üstte.",
      hackathonsTitle: "Hackathonlar ve yarışmalar",
      hackathonsLead: "Aralık 2025'ten beri katıldığım hackathonlar ve yarışmalar, en yeniden eskiye.",
      cardsTitle: "Yaka kartları",
      cardsLead: "Katıldığım etkinliklerden kalan yaka kartları. Büyük görmek için karta tıkla.",
      galleryTitle: "Galeri",
      galleryLead: "Hackathon ve etkinliklerden fotoğraflar.",
      proofTitle: "Sertifikalar",
      proofLead: "Sertifikalarım ve ÇOMÜ Havacılık Kulübü'nden aldığım teşekkür belgeleri.",
      contactTitle: "İletişim",
      contactLead: "Staj, iş birliği ya da proje için yazabilirsin."
    }
  },
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      hackathons: "Hackathons",
      cards: "Badges",
      gallery: "Gallery",
      proof: "Certificates",
      contact: "Contact"
    },
    actions: {
      viewProjects: "Projects",
      contact: "Contact",
      viewLive: "Visit site",
      source: "GitHub",
      details: "Details",
      backProjects: "All projects",
      seeAll: "See all",
      downloadCv: "Download CV",
      viewCv: "View online",
      switchLanguage: "Türkçe",
      theme: "Theme"
    },
    home: {
      title: "Hasan Kaşıkcı",
      subtitle:
        "I'm a fourth-year Computer Engineering student at ÇOMÜ. I founded InterKey, where we are building a smart handlebar controller for motorcycles, and I build websites for businesses through ilion7.web. Since December 2025 I've entered 13 hackathons and placed 2nd in two of them. I'm a Stellar Ambassador for Türkiye, and from October 2024 to July 2026 I was president of the ÇOMÜ Aviation Club.",
      profileLine: "Computer Engineering, 4th year · ÇOMÜ",
      featured: "Featured projects",
      awards: "Awards",
      hackathons: "Hackathons and competitions",
      roles: "Experience",
      club: "ÇOMÜ Aviation Club",
      clubRole: "President, October 2024 – July 2026. Board member in 2023-2024 before that.",
      clubText:
        "While I was president we ran UAV-1 commercial pilot training, visits to TUSAŞ and an air radar command, talks and festival stands. In 2025-2026 the club was named ÇOMÜ's Best Technology Club of the Year and came 1st worldwide in the iWOAW Pink Paper Plane Challenge with the largest artwork.",
      clubStats: { members: "members", docs: "thank-you certificates", awards: "awards", terms: "terms as president" },
      clubLink: "Thank-you certificates",
      clubSite: "Club website",
      skills: "Tools I use",
      contactStrip: "For internships, collaborations or projects, reach me by email or on LinkedIn."
    },
    pages: {
      projectsTitle: "Projects",
      projectsLead: "Work from hackathons, courses and clients. Recent and award-winning projects first.",
      hackathonsTitle: "Hackathons and competitions",
      hackathonsLead: "The hackathons and competitions I've entered since December 2025, newest first.",
      cardsTitle: "Event badges",
      cardsLead: "Badges from the events I've attended. Click a badge to see it larger.",
      galleryTitle: "Gallery",
      galleryLead: "Photos from hackathons and events.",
      proofTitle: "Certificates",
      proofLead: "My certificates and the thank-you certificates from the ÇOMÜ Aviation Club.",
      contactTitle: "Contact",
      contactLead: "Get in touch about an internship, a collaboration or a project."
    }
  }
} as const;
