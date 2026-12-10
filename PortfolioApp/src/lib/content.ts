import type {
  Award,
  Certificate,
  ClubDocument,
  EventCard,
  GalleryItem,
  Hackathon,
  Locale,
  LocalizedText,
  Project,
  Role
} from "@/types/content";
import { byNewest } from "@/lib/dates";

export const site = {
  name: "Hasan Kaşıkcı",
  domain: "https://hasankasikci.com.tr",
  email: "hasankasikci80@gmail.com",
  github: "https://github.com/hsankc",
  linkedin: "https://www.linkedin.com/in/hasankasikci0",
  instagram: "https://www.instagram.com/hsankc/",
  x: "https://x.com/hsankc0",
  telegram: "https://t.me/Hsankc0",
  instagramVenture: "https://www.instagram.com/ilion7.web/?hl=tr",
  profileImage: "/images/profile/hasan-kasikci.jpg"
};

const t = (tr: string, en: string): LocalizedText => ({ tr, en });

/* ───────────────────────────── Projects ───────────────────────────── */

export const projects: Project[] = [
  {
    title: "NeuralAir",
    slug: "neuralair",
    category: t("Drone ağı, Monad ve Solana", "Drone network, Monad and Solana"),
    date: { start: "2026-04-28", end: "2026-05-11" },
    status: ["live"],
    featuredRank: 1,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Drone görevlerinin ilan edildiği, filonun haritadan izlendiği ve işlerin yapay zekâ ajanlarıyla dağıtıldığı bir otonom drone ağı. İlk sürüm Monad Blitz İzmir'de 2. oldu, ikinci sürümü Solana'ya taşıyıp Colosseum Frontier'a gönderdim.",
      "An autonomous drone network where missions are posted, the fleet is tracked on a map and AI agents dispatch the work. The first version took 2nd place at Monad Blitz İzmir; I moved the second version to Solana and submitted it to Colosseum Frontier."
    ),
    problem: t(
      "Kargo, tarım ilaçlama ve yangın gözetimi gibi drone işlerinde görev verme, ödeme ve filo takibi ayrı sistemlerde yürüyor.",
      "Drone jobs such as cargo, crop spraying and fire watch keep tasking, payment and fleet tracking in separate systems."
    ),
    solution: t(
      "Görev pazarı (kargo, tarım, yangın, trafik), canlı filo haritası, doğal dille görev veren bir dispatcher ve şarj istasyonları için Sky-Charge ekranı. Drone hareketleri demo için simüle ediliyor, cüzdan akışları devnet'te gerçek.",
      "A mission marketplace (cargo, agriculture, fire, traffic), a live fleet map, a natural-language dispatcher and a Sky-Charge screen for charging pods. Drone motion is simulated for the demo; wallet flows are real on devnet."
    ),
    impact: t(
      "Monad Blitz İzmir 2.liği (Nisan 2026). İkinci sürüm SuperTeam x Colosseum Frontier'a gönderildi (Mayıs 2026).",
      "2nd place at Monad Blitz İzmir (April 2026). The second version was submitted to SuperTeam x Colosseum Frontier (May 2026)."
    ),
    repoUrl: "https://github.com/hsankc/NeuralAir",
    liveUrl: "https://neuralair.vercel.app/",
    versions: [
      {
        label: "v1",
        url: "https://neural-air.vercel.app/",
        note: t("Monad Blitz İzmir'de 2. olan ilk sürüm.", "The first version, 2nd place at Monad Blitz İzmir.")
      },
      {
        label: "v2",
        url: "https://neuralair.vercel.app/",
        note: t("Colosseum Frontier için Solana'ya taşınan sürüm.", "The version moved to Solana for Colosseum Frontier.")
      }
    ],
    eventName: t("Monad Blitz İzmir, Colosseum Frontier", "Monad Blitz İzmir, Colosseum Frontier"),
    award: t("Monad Blitz İzmir 2.liği", "2nd place, Monad Blitz İzmir"),
    techStack: ["Next.js", "Solana", "Monad", "MapLibre", "OpenAI API"],
    accent: "blue",
    media: { src: "/images/proof/frontier-hsankc.png", alt: "Colosseum Frontier" }
  },
  {
    title: "Constella",
    slug: "constella",
    category: t("Veri lisanslama, Stellar", "Data licensing, Stellar"),
    date: { start: "2026-06-02", end: "2026-06-03" },
    status: ["team"],
    featuredRank: 2,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Kullanıcının paylaşmayı kabul ettiği alışveriş ilgi sinyallerini, ham veriyi vermeden lisanslanabilir paketlere çeviren bir veri kooperatifi. Lisans, ödeme ve erişim kayıtları Stellar testnet'te. Stellar Hackathon İstanbul'da 2. olduk.",
      "A data cooperative that turns shopping-interest signals users agree to share into licensable capsules without handing over raw data. Licences, payments and access records live on Stellar testnet. We took 2nd place at Stellar Hackathon İstanbul."
    ),
    problem: t(
      "Yapay zekâ ve pazar araştırması yapan şirketler davranış verisi istiyor, ama kullanıcı ham verisinin kime ve hangi şartla gittiğini göremiyor.",
      "AI and market-research buyers want behavioural data, but users can't see who gets their raw data or on what terms."
    ),
    solution: t(
      "Tarayıcı eklentisi sınırlı sinyalleri yerelde topluyor, bunlar puanlanmış paketlere dönüşüyor. Alıcı raporu ancak XLM ödemesi doğrulanınca görüyor. Paket, lisans ve ödeme kayıtları bir Soroban kontratında tutuluyor; ham kişisel veri zincire ve alıcıya hiç gitmiyor.",
      "A browser connector collects bounded signals locally and turns them into scored capsules. A buyer sees a report only after an XLM payment is verified. Capsule, licence and payout records sit in a Soroban contract; raw personal data never goes on-chain or to the buyer."
    ),
    impact: t("Stellar Hackathon İstanbul 2.liği, 2-3 Haziran 2026.", "2nd place at Stellar Hackathon İstanbul, June 2-3, 2026."),
    repoUrl: "https://github.com/hsankc/Constella",
    liveUrl: "https://youtu.be/xbZv584zcuE",
    liveLabel: t("Demo videosu", "Demo video"),
    eventName: t("Stellar Hackathon İstanbul", "Stellar Hackathon İstanbul"),
    award: t("Stellar Hackathon 2.liği", "2nd place, Stellar Hackathon"),
    techStack: ["Stellar", "Soroban", "Freighter", "Poseidon"],
    accent: "amber"
  },
  {
    title: "AERO-GUARD",
    slug: "aero-guard",
    category: t("Havalimanı drone sistemi", "Airport drone system"),
    date: { start: "2026-01", end: "2026-10" },
    status: ["live", "team", "pending"],
    featuredRank: 3,
    role: t("Ekip üyesi (web sitesi ve simülasyon)", "Team member (website and simulation)"),
    summary: t(
      "Bölgesel havalimanları için kendi enerjisini üreten, uçuş tarifesine göre çalışan otonom bir drone kovanı. Pistte yabancı madde (FOD) taraması, kuş uzaklaştırma, çatlak haritası ve acil durum tespiti yapıyor. TSAA Sürdürülebilir Havacılık Hackathonu'nda finale kaldık.",
      "A self-powered autonomous drone hive for regional airports that works around the flight schedule. It scans the runway for foreign object debris (FOD), keeps birds away, maps cracks and spots emergencies. We reached the final of the TSAA Sustainable Aviation Hackathon."
    ),
    solution: t(
      "Sitede 3D sahne, kule onaylı görev simülasyonu, tarifeye göre çalışan görev planlayıcı, 12 acil durum senaryosu ve enerji adası hesabı var. FOD tespiti FOD-A veri setiyle YOLO tabanlı; GNSS karıştırmaya karşı UWB ve görsel konumlama kullanılıyor. Pilot saha Çanakkale Havalimanı.",
      "The site has a 3D scene, a tower-approved mission simulation, a schedule-aware planner, 12 emergency scenarios and an energy island calculator. FOD detection is YOLO-based on the FOD-A dataset; UWB and visual positioning cover GNSS jamming. The pilot site is Çanakkale Airport."
    ),
    impact: t(
      "4 kişilik ÇOMÜ Bilgisayar Mühendisliği ekibiyle finalist olduk. Final raporu Ekim 2026'da teslim edildi, sonuç bekleniyor.",
      "Finalist with a four-person ÇOMÜ Computer Engineering team. The final report went in in October 2026; the result is pending."
    ),
    repoUrl: "https://github.com/hsankc/AeroGuard",
    liveUrl: "https://aeroguard-tsaa.vercel.app/",
    eventName: t(
      "TSAA Innovative Approaches in Technology for Sustainable Aviation Hackathon",
      "TSAA Innovative Approaches in Technology for Sustainable Aviation Hackathon"
    ),
    award: t("Finalist", "Finalist"),
    techStack: ["Next.js", "YOLO", "FOD-A", "UWB"],
    accent: "teal"
  },
  {
    title: "Binary Health",
    slug: "teknofest-health-ai",
    category: t("Sağlıkta yapay zekâ, TEKNOFEST", "AI in healthcare, TEKNOFEST"),
    date: { start: "2026-09-30", end: "2026-10-04" },
    status: ["team"],
    featuredRank: 4,
    role: t("Model geliştirici", "AI model developer"),
    summary: t(
      "TEKNOFEST 2026 Sağlıkta Yapay Zekâ Yarışması'na ÇOMÜ Binary Health takımıyla katıldık ve takımın modelini ben eğittim. Yaklaşık 1.500 takım arasından finale kalan 30 takımdan biri olduk, finalde 16. sırayı aldık.",
      "We entered the TEKNOFEST 2026 AI in Healthcare Competition as team ÇOMÜ Binary Health, and I trained the team's model. We were one of 30 finalists out of about 1,500 teams and finished 16th in the final."
    ),
    impact: t(
      "Final: TEKNOFEST Güneydoğu, 30 Eylül – 4 Ekim 2026, Şanlıurfa. Üniversite ve üzeri kategorisi.",
      "Final: TEKNOFEST Southeast, Sep 30 – Oct 4, 2026, Şanlıurfa. University category."
    ),
    repoUrl: null,
    liveUrl: null,
    eventName: t("TEKNOFEST 2026 Sağlıkta Yapay Zekâ Yarışması", "TEKNOFEST 2026 AI in Healthcare Competition"),
    award: t("Finalist, finalde 16.", "Finalist, 16th in the final"),
    techStack: ["Python", "Machine learning", "Model training"],
    accent: "coral"
  },
  {
    title: "Crossline",
    slug: "crossline",
    category: t("Tahmin oyunu, Solana", "Prediction game, Solana"),
    date: { start: "2026-11-27", end: "2026-12" },
    status: ["live", "pending"],
    featuredRank: 5,
    role: t("Proje sahibi", "Project owner"),
    summary: t(
      "Gerçek trafik kameralarında altın çizgiyi 30 saniye içinde kaç aracın geçeceğini tahmin ettiğiniz canlı bir oyun. Bahisler Solana programının emanet hesabında duruyor, araçları bir görüntü işleme oracle'ı sayıyor ve kazananlara ödeme otomatik gidiyor. Devnet'te test SOL ile çalışıyor.",
      "A live game where you guess how many vehicles will cross a gold line on a real traffic camera in the next 30 seconds. Stakes sit in an escrow owned by a Solana program, a computer-vision oracle counts the cars and winners are paid automatically. It runs on devnet with test SOL."
    ),
    solution: t(
      "18 canlı kamera (ABD'de Louisiana, Endonezya'da Yogyakarta), yaklaşık 80 saniyede bir yeni tur. YOLOX-tiny saniyede 8 karede sayıyor; sayım ve görüntülerin hash'i zincire yazılıyor, tarayıcı da kutuları yeniden sayabiliyor. Tur ücretinin %20'si kamera sahibine gidiyor.",
      "18 live cameras (Louisiana in the US, Yogyakarta in Indonesia), a new round about every 80 seconds. YOLOX-tiny counts at 8 frames a second; the count and a hash of the frames go on-chain, and the browser can recount the boxes. 20% of the round fee goes to the camera host."
    ),
    repoUrl: "https://github.com/hsankc/Cross-line",
    liveUrl: "https://hsankc.github.io/Cross-line/",
    versions: [
      {
        label: "v1",
        url: "https://hsankc.github.io/traffic-bet/",
        note: t(
          "Dev3pack Solana hackathonunda (27-29 Kasım 2026) sıfırdan yazılan ilk sürüm.",
          "The first version, written from scratch at the Dev3pack Solana hackathon (Nov 27-29, 2026)."
        )
      },
      {
        label: "v2",
        url: "https://hsankc.github.io/Cross-line/",
        note: t(
          "Solana Perps hackathonu için: canlı oranlar, paylaşılan bağlantıdan bahis, bütçeli botlar ve açık veri. Sonuç bekleniyor.",
          "For the Solana Perps hackathon: live odds, betting from a shared link, bots with budgets and open data. Result pending."
        )
      }
    ],
    eventName: t("Dev3pack, Solana Perps Hackathon", "Dev3pack, Solana Perps Hackathon"),
    award: null,
    techStack: ["Solana", "Anchor", "YOLOX", "ONNX Runtime", "TypeScript"],
    accent: "cyan"
  },
  {
    title: "comuhavacilik.com.tr",
    slug: "comu-havacilik-site",
    category: t("Kulüp web sitesi", "Club website"),
    date: { start: "2026-03" },
    status: ["live"],
    featuredRank: 6,
    role: t("Tasarım ve geliştirme", "Design and development"),
    summary: t(
      "ÇOMÜ Havacılık Kulübü'nün resmi web sitesi. Tasarımını, geliştirmesini ve yayına alınmasını ben yaptım; kulüp bu iş için bana Onur Belgesi verdi.",
      "The official website of the ÇOMÜ Aviation Club. I designed, built and launched it, and the club gave me a Certificate of Honour for it."
    ),
    solution: t(
      "Etkinlikler, duyurular ve yönetim ekibi tek sitede. Giriş bölümünde 3D sahne var; masaüstü ve mobil için ayrı yerleşimler kullandım.",
      "Events, announcements and the board in one place. The hero has a 3D scene, with separate layouts for desktop and mobile."
    ),
    repoUrl: "https://github.com/hsankc/COMU-Aviation-Club",
    liveUrl: "https://www.comuhavacilik.com.tr/",
    eventName: null,
    award: t("Kulüp Onur Belgesi", "Club Certificate of Honour"),
    techStack: ["React", "Three.js", "Supabase", "Framer Motion"],
    accent: "amber",
    media: { src: "/images/awards/onur-belgesi-comu-havacilik-web.jpg", alt: "ÇOMÜ Havacılık Kulübü Onur Belgesi" }
  },
  {
    title: "RiverAir",
    slug: "riverair",
    category: t("Drone görev ağı, Stellar", "Drone mission network, Stellar"),
    date: { start: "2026-09-19", end: "2026-09-20" },
    status: ["live"],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Türkiye için bir drone görev ağı. Çiftçi ilaçlama, kargo, devriye ya da yangın gözetimi için görev açıyor, operatör uçuyor, ödeme iş bitince yapılıyor. Müşteri banka hesabından lira ile ödüyor, para arada bir Soroban kontratında bekliyor.",
      "A drone mission network for Turkey. A farmer books spraying, cargo, patrol or fire watch, an operator flies it and payment happens when the job is done. The customer pays in lira from a bank account; the money waits in a Soroban contract in between."
    ),
    solution: t(
      "Kontrat parayı ancak görev tamamlanınca bırakıyor. Kurla karşılaştırdığı fiyat beslemesi (Reflector) eskimişse ödemeyi durduruyor ve parayı kilitli tutuyor. Kontratın 13 testi var.",
      "The contract releases the money only when the job is done. If the price feed it settles against (Reflector) is stale, it refuses to pay and keeps the funds locked. The contract has 13 tests."
    ),
    impact: t(
      "Rise In x Stellar Pro Hackathon, Grand Pera Edition, Genesis Track (19-20 Eylül 2026, İstanbul).",
      "Rise In x Stellar Pro Hackathon, Grand Pera Edition, Genesis Track (Sep 19-20, 2026, İstanbul)."
    ),
    repoUrl: "https://github.com/hsankc/RiverAir",
    liveUrl: "https://river-air.vercel.app/",
    eventName: t("Stellar Pro Hackathon", "Stellar Pro Hackathon"),
    award: null,
    techStack: ["Stellar", "Soroban", "Rust", "Reflector"],
    accent: "blue"
  },
  {
    title: "Unpromptable",
    slug: "unpromptable",
    category: t("AI ajanları için ödeme güvenliği, Monad", "Payment guard for AI agents, Monad"),
    date: { start: "2026-09-26" },
    status: ["live"],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Kendi başına ödeme yapan AI ajanları için bir harcama katmanı. Ajan özel anahtar tutmuyor, sadece ödeme önerebiliyor. Öneriyi zincirdeki küçük bir model onaylıyor, bekletiyor ya da reddediyor; üstünde değiştirilemeyen sabit limitler var.",
      "A spending layer for AI agents that pay on their own. The agent never holds a private key; it can only propose a payment. A small on-chain model approves, holds or rejects it, with fixed limits on top that cannot be changed."
    ),
    problem: t(
      "Ödeme yapan bir ajan fatura, web sayfası ya da token açıklaması okuyor. Bunların içine gizlenmiş tek bir cümle ajanı ikna edip cüzdanı boşaltabiliyor.",
      "A paying agent reads invoices, web pages and token descriptions. A single hidden sentence in any of them can talk it into draining the wallet."
    ),
    solution: t(
      "Ajan kasaya yalnızca propose(alıcı, tutar) çağrısı yapabiliyor. Model 8 sinyale bakıyor: tutarın kasaya oranı, alıcının geçmişi, son bir saatteki çıkış, alıcının itibarı, alıcının kontrat olup olmadığı gibi.",
      "The agent can only call propose(recipient, amount) on the vault. The model weighs 8 signals, such as the amount against the balance, the recipient's history, outflow in the last hour, reputation and whether the recipient is a contract."
    ),
    impact: t("Monad Blitz İstanbul @42 için yazıldı (26 Eylül 2026).", "Built for Monad Blitz İstanbul @42 (Sep 26, 2026)."),
    repoUrl: "https://github.com/hsankc/UnPromtable",
    liveUrl: "https://web-sepia-nine-97.vercel.app/",
    eventName: t("Monad Blitz İstanbul @42", "Monad Blitz İstanbul @42"),
    award: null,
    techStack: ["Solidity", "Monad", "On-chain ML"],
    accent: "coral"
  },
  {
    title: "Monad Go",
    slug: "monad-go",
    category: t("Konum tabanlı AR oyunu, Monad", "Location-based AR game, Monad"),
    date: { start: "2026-06" },
    status: ["live"],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Pokémon GO'dan esinlenen bir AR oyunu: dışarı çıkıp GPS ile 'MonAnimal' avlıyorsunuz. Her yakalama denemesi Monad testnet'te 0,01 MON'luk bir işlem.",
      "An AR game inspired by Pokémon GO: you go outside and hunt 'MonAnimals' with GPS. Every catch attempt is a 0.01 MON transaction on Monad testnet."
    ),
    solution: t(
      "MetaMask ile giriş, yakalanan hayvanlar oyuncunun, ekipman alma ve diğer oyuncularla savaş, etkinliklerde QR okutma görevleri.",
      "MetaMask sign-in, caught animals belong to the player, gear to buy, battles with other players and QR quests at events."
    ),
    repoUrl: "https://github.com/hsankc/MonadGO",
    liveUrl: "https://monadgo.vercel.app/",
    eventName: t("Monad Blitz Ankara (Haziran 2026)", "Monad Blitz Ankara (June 2026)"),
    award: null,
    techStack: ["React", "Three.js", "Leaflet", "ethers.js", "Monad"],
    accent: "teal"
  },
  {
    title: "QuakeGrid",
    slug: "quakegrid",
    category: t("Afet koordinasyonu, Monad", "Disaster coordination, Monad"),
    date: { start: "2026-05-16" },
    status: ["live"],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Çanakkale için internet kesilse de çalışan bir deprem komuta ağı. Trafik lambası kabinleri, sokak lambaları, bina sensörleri ve yardım kolileri aynı ağın parçası oluyor.",
      "An earthquake command network for Çanakkale that keeps working when the internet goes down. Traffic-light cabinets, street lamps, building sensors and aid packages become nodes in the same network."
    ),
    solution: t(
      "İnternet varken canlı bir komuta paneli. Kesilince ESP32 tipi saha cihazları sinyalleri yerelde toplayıp sıraya alıyor; bir ağ geçidi bağlandığında hayatta kalma sinyalleri, deprem ölçümleri, bağışlar ve teslimat kayıtları Monad'a yazılıyor.",
      "A live command dashboard while the internet works. When it fails, ESP32-style field devices collect and queue signals locally; once a gateway reconnects, survival signals, quake readings, donations and delivery records are written to Monad."
    ),
    repoUrl: "https://github.com/hsankc/QuakeGrid",
    liveUrl: "https://quake-grid.vercel.app/",
    eventName: t("Monad Blitz Çanakkale", "Monad Blitz Çanakkale"),
    award: null,
    techStack: ["React", "Vite", "viem", "Leaflet", "Monad"],
    accent: "cyan"
  },
  {
    title: "Vita-Sentinel",
    slug: "vita-sentinel",
    category: t("İşlem güvenliği, Monad", "Transaction security, Monad"),
    date: { start: "2026-02-28" },
    status: [],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Cüzdan ile akıllı kontrat arasına giren bir güvenlik katmanı. İşlem imzalanmadan önce hex calldata'yı çözüyor, okunabilir bir özete çeviriyor ve riskli imza taleplerini işaretliyor.",
      "A security layer between the wallet and smart contracts. Before you sign, it decodes the hex calldata into a readable summary and flags risky signature requests."
    ),
    repoUrl: "https://github.com/hsankc/Vita-Sentinel",
    liveUrl: null,
    eventName: t("Monad Blitz İstanbul", "Monad Blitz İstanbul"),
    award: null,
    techStack: ["Next.js", "wagmi", "viem", "OpenAI API"],
    accent: "coral"
  },
  {
    title: "MonadCity",
    slug: "monadcity",
    category: t("Simülasyon oyunu", "Simulation game"),
    date: { start: "2026-02-28" },
    status: [],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "2099'da geçen, Monad ağı fikri üzerine kurulu siberpunk bir şehir simülasyonu. Oyuncu şehrin kaynaklarını yönetip kararlar veriyor, olayları OpenAI GPT anlatıyor.",
      "A cyberpunk city simulation set in 2099 and built around the idea of the Monad network. The player manages the city's resources and makes decisions while OpenAI GPT narrates."
    ),
    repoUrl: "https://github.com/hsankc/MonadCity",
    liveUrl: null,
    eventName: t("Monad Blitz İstanbul", "Monad Blitz İstanbul"),
    award: null,
    techStack: ["React", "OpenAI API", "ethers.js"],
    accent: "blue"
  },
  {
    title: "MONAI",
    slug: "monai",
    category: t("Kullandıkça öde servis, Monad", "Pay-as-you-go services, Monad"),
    date: { start: "2026-01-31" },
    status: [],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Abonelik yerine kullandıkça ödenen bir servis platformu. Kayıt yok: MetaMask ile bağlanıp metin ve görsel üretimi, VPN, geçici SMS gibi servisleri Monad testnet'te mikro ödemeyle kullanıyorsunuz.",
      "A pay-as-you-go service platform instead of subscriptions. No sign-up: connect MetaMask and use text and image generation, VPN or temporary SMS with micro-payments on Monad testnet."
    ),
    repoUrl: "https://github.com/hsankc/MONAI",
    liveUrl: null,
    eventName: t("Monad Blitz Ankara (Ocak 2026)", "Monad Blitz Ankara (January 2026)"),
    award: null,
    techStack: ["Python", "Flask", "MetaMask", "Monad"],
    accent: "cyan"
  },
  {
    title: "Sharefy",
    slug: "sharefy",
    category: t("Destek platformu, Sui", "Support platform, Sui"),
    date: { start: "2025-12-27" },
    status: ["team"],
    featuredRank: null,
    role: t("Ekip üyesi, geliştirici", "Team member, developer"),
    summary: t(
      "Şirketleri, sponsorları ve öğrencileri buluşturan bir destek platformu. Sponsorlar öğrenciler için destek sözleşmesi açıyor, öğrenciler destekleri NFT bilet olarak alıyor.",
      "A support platform that connects companies, sponsors and students. Sponsors open support contracts for students, and students claim the support as NFT tickets."
    ),
    solution: t(
      "Arayüz React (Vite) ve TypeScript ile yazıldı. Kontrat ve NFT akışı hackathon demosu için Python (Flask) ile simüle edildi.",
      "The frontend is React (Vite) and TypeScript. The contract and NFT flow were simulated with Python (Flask) for the hackathon demo."
    ),
    repoUrl: "https://github.com/hsankc/Sharefy",
    liveUrl: null,
    eventName: t("Sui Hackathon", "Sui Hackathon"),
    award: null,
    techStack: ["Sui", "Move", "React", "Flask"],
    accent: "teal"
  },
  {
    title: "AURA.AI",
    slug: "aura-ai",
    category: t("Mikroservis yapay zekâ platformu", "Microservice AI platform"),
    date: { start: "2026-02-05", end: "2026-02-06" },
    status: ["team"],
    featuredRank: null,
    role: t("Ekip üyesi, geliştirici", "Team member, developer"),
    summary: t(
      "Finans, alışkanlık ve sağlık takibini ayrı servislerde toplayan bir yapay zekâ platformu. BTK Akademi'nin 30 saatlik Ankara AI Hackathonu'nda ekip olarak geliştirdik.",
      "An AI platform that splits finance, habit and health tracking into separate services. We built it as a team at BTK Akademi's 30-hour Ankara AI Hackathon."
    ),
    solution: t(
      "Monorepo: React (Vite) arayüz ve her alan için ayrı bir Node.js/Express servisi.",
      "A monorepo with a React (Vite) frontend and a separate Node.js/Express service for each area."
    ),
    repoUrl: "https://github.com/hsankc/AURA.AI",
    liveUrl: null,
    eventName: t("BTK Akademi Ankara AI Hackathon", "BTK Akademi Ankara AI Hackathon"),
    award: null,
    techStack: ["React", "Node.js", "Express", "TypeScript"],
    accent: "coral"
  },
  {
    title: "Tak",
    slug: "tak",
    category: t("Öğrenci organizasyon uygulaması", "Student planner app"),
    date: { start: "2026-02" },
    status: ["live"],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Ders saatlerini, staj ilanlarını, hackathon başvurularını ve hedefleri tek ekrandan takip etmek için yaptığım bir PWA. Bir ilanı 'Başvurdum', 'Onaylandı' ve 'Belgelerim' aşamalarından geçirebiliyorsunuz.",
      "A PWA I built to track classes, internship posts, hackathon applications and goals on one screen. An opening moves through 'Applied', 'Accepted' and 'My documents'."
    ),
    solution: t(
      "Telefona uygulama gibi kuruluyor. Uygulama kapalıyken de bildirim geliyor: dersten 15 dakika önce ve başvuru tarihi yaklaşınca. Veriler Supabase'te.",
      "It installs on the phone like an app and sends notifications even when closed: 15 minutes before a class and when a deadline is close. Data lives in Supabase."
    ),
    repoUrl: "https://github.com/hsankc/TAK",
    liveUrl: "https://tak-one.vercel.app/",
    eventName: null,
    award: null,
    techStack: ["Next.js", "Supabase", "Web Push", "PWA"],
    accent: "teal"
  },
  {
    title: "Call.ai",
    slug: "call-ai",
    category: t("Sesli yapay zekâ asistanı", "Voice AI assistant"),
    date: { start: "2026-02" },
    status: ["live"],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Tek dokunuşla arayıp konuşabildiğiniz bir sesli yapay zekâ asistanı denemesi.",
      "An experiment with a voice AI assistant you can call and talk to with one tap."
    ),
    repoUrl: "https://github.com/hsankc/Call.ai",
    liveUrl: "https://call-ai-nu.vercel.app/",
    eventName: null,
    award: null,
    techStack: ["Next.js", "Voice AI"],
    accent: "blue"
  },
  {
    title: "Cem Doğan Kuaför",
    slug: "hair-designer",
    category: t("Müşteri işi, ilion7.web", "Client work, ilion7.web"),
    date: { start: "2026-03" },
    status: ["live", "client"],
    featuredRank: null,
    role: t("Tasarım ve geliştirme", "Design and development"),
    summary: t(
      "Bir kuaför salonu için yaptığım web sitesi. Ziyaretçi hizmet, uzman, tarih ve saat seçiyor; onaylayınca bilgiler doldurulmuş olarak işletmenin WhatsApp'ına yönleniyor.",
      "A website I made for a hair salon. Visitors pick a service, stylist, date and time; on confirm they land in the salon's WhatsApp with the booking details filled in."
    ),
    repoUrl: "https://github.com/hsankc/Hair_Desinger",
    liveUrl: "https://cemdogan.vercel.app/",
    eventName: null,
    award: null,
    techStack: ["Next.js", "Framer Motion"],
    accent: "amber"
  },
  {
    title: "Truva Haber",
    slug: "news-truva-haber",
    category: t("Yerel haber sitesi", "Local news site"),
    date: { start: "2026-03" },
    status: ["live"],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Çanakkale ve ilçelerinden son dakika, gündem, asayiş ve spor haberlerinin yayınlandığı bir haber sitesi.",
      "A news site for breaking, local, crime and sports news from Çanakkale and its districts."
    ),
    repoUrl: "https://github.com/hsankc/News",
    liveUrl: "https://truvahaber.vercel.app/",
    eventName: null,
    award: null,
    techStack: ["Next.js", "TypeScript"],
    accent: "teal"
  },
  {
    title: "Dental Clinic System",
    slug: "dental-clinic-system",
    category: t("Ders projesi, masaüstü uygulama", "Course project, desktop app"),
    date: { start: "2026" },
    status: ["academic"],
    featuredRank: null,
    role: t("Geliştirici", "Developer"),
    summary: t(
      "Görsel Programlama dersinin final projesi: C# Windows Forms ile yazdığım rol tabanlı bir diş kliniği otomasyonu. Admin, doktor, sekreter ve hasta için ayrı paneller var.",
      "My final project for the Visual Programming course: a role-based dental clinic system in C# Windows Forms, with separate panels for admin, doctor, secretary and patient."
    ),
    solution: t(
      "Hasta dosyası, randevu talebi ve onayı, reçete, röntgen kayıtları, tedavi planları ve sistem logları.",
      "Patient files, appointment requests and approvals, prescriptions, X-ray records, treatment plans and system logs."
    ),
    repoUrl: "https://github.com/hsankc/Dental-Clinic-System",
    liveUrl: null,
    eventName: t("Görsel Programlama dersi", "Visual Programming course"),
    award: null,
    techStack: ["C#", "Windows Forms"],
    accent: "amber"
  }
];

const projectsWithCover = new Set([
  "neuralair", "constella", "aero-guard", "teknofest-health-ai", "crossline", "comu-havacilik-site",
  "riverair", "unpromptable", "monad-go", "quakegrid", "vita-sentinel", "monai", "sharefy", "aura-ai",
  "tak", "call-ai", "hair-designer", "news-truva-haber"
]);
for (const project of projects) {
  if (projectsWithCover.has(project.slug)) project.cover = `/images/projects/${project.slug}.jpg`;
}

export const featuredProjects = projects
  .filter((project) => project.featuredRank)
  .sort((a, b) => Number(a.featuredRank) - Number(b.featuredRank));

/* ───────────────────────── Hackathons & competitions ───────────────────────── */

const istanbul = t("İstanbul", "İstanbul");
const ankara = t("Ankara", "Ankara");

const hackathonList: Hackathon[] = [
  {
    title: "Sui Hackathon",
    kind: "hackathon",
    date: { start: "2025-12-27" },
    location: ankara,
    project: "Sharefy",
    projectSlug: "sharefy",
    summary: t("Sui ve Move ile ekip olarak Sharefy'yi geliştirdik.", "We built Sharefy as a team with Sui and Move."),
    gallery: ["sui-ankara-01"],
    accent: "teal"
  },
  {
    title: "Monad Blitz Ankara",
    kind: "hackathon",
    date: { start: "2026-01-31" },
    location: ankara,
    project: "MONAI",
    projectSlug: "monai",
    summary: t(
      "Kayıt gerektirmeyen, kullandıkça ödenen bir servis platformu yaptım.",
      "I built a pay-as-you-go service platform that needs no sign-up."
    ),
    gallery: ["monad-ankara-01", "monad-ankara-02"],
    galleryPreviewPosition: "top-left",
    accent: "teal"
  },
  {
    title: "BTK Akademi Ankara AI Hackathon",
    kind: "hackathon",
    date: { start: "2026-02-05", end: "2026-02-06" },
    location: ankara,
    project: "AURA.AI",
    projectSlug: "aura-ai",
    summary: t(
      "30 saatlik hackathonda ekip olarak mikroservisli bir yapay zekâ platformu geliştirdik.",
      "Over 30 hours we built a microservice AI platform as a team."
    ),
    gallery: ["btk-ai-02", "btk-ai-01"],
    accent: "coral"
  },
  {
    title: "Monad Blitz İstanbul",
    kind: "hackathon",
    date: { start: "2026-02-28" },
    location: istanbul,
    project: "Vita-Sentinel, MonadCity",
    projectSlug: "vita-sentinel",
    summary: t(
      "İki proje çıkardım: işlemleri imzalamadan önce çözen Vita-Sentinel ve yapay zekânın anlattığı şehir simülasyonu MonadCity.",
      "I shipped two projects: Vita-Sentinel, which decodes transactions before you sign, and MonadCity, a city simulation narrated by AI."
    ),
    gallery: ["monad-istanbul-01", "monad-istanbul-02"],
    galleryPreviewPosition: "bottom-right",
    accent: "coral"
  },
  {
    title: "Monad Blitz İzmir",
    kind: "hackathon",
    date: { start: "2026-04-28" },
    location: t("İzmir", "İzmir"),
    project: "NeuralAir v1",
    projectSlug: "neuralair",
    outcome: t("2.lik", "2nd place"),
    summary: t(
      "NeuralAir'in ilk sürümüyle 2. olduk.",
      "We took 2nd place with the first version of NeuralAir."
    ),
    gallery: ["monad-izmir-01", "monad-izmir-02", "monad-izmir-03"],
    galleryPreviewPosition: "bottom-right",
    accent: "blue"
  },
  {
    title: "SuperTeam x Colosseum Frontier",
    kind: "hackathon",
    date: { start: "2026-05-08", end: "2026-05-11" },
    location: t("Çevrimiçi", "Online"),
    project: "NeuralAir v2",
    projectSlug: "neuralair",
    summary: t(
      "NeuralAir'in ikinci sürümünü Solana'ya taşıyıp gönderdim.",
      "I moved the second version of NeuralAir to Solana and submitted it."
    ),
    gallery: ["frontier-01"],
    accent: "amber"
  },
  {
    title: "Monad Blitz Çanakkale",
    kind: "hackathon",
    date: { start: "2026-05-16" },
    location: t("Çanakkale", "Çanakkale"),
    project: "QuakeGrid",
    projectSlug: "quakegrid",
    summary: t(
      "Çanakkale için internet kesilse de çalışan bir deprem komuta ağı yaptım.",
      "I built an earthquake command network for Çanakkale that works without the internet."
    ),
    gallery: ["monad-canakkale-01"],
    accent: "cyan"
  },
  {
    title: "Stellar Hackathon İstanbul",
    kind: "hackathon",
    date: { start: "2026-06-02", end: "2026-06-03" },
    location: istanbul,
    project: "Constella",
    projectSlug: "constella",
    outcome: t("2.lik", "2nd place"),
    summary: t(
      "Gizliliği koruyan veri lisanslama pazarı Constella ile 2. olduk. Stellar Ambassador rolünü de bu hackathonda aldım.",
      "We took 2nd place with Constella, a privacy-preserving data licensing market. This is also where I became a Stellar Ambassador."
    ),
    gallery: ["stellar-02", "stellar-01"],
    accent: "amber"
  },
  {
    title: "Monad Blitz Ankara",
    kind: "hackathon",
    date: { start: "2026-06" },
    location: ankara,
    project: "Monad Go",
    projectSlug: "monad-go",
    summary: t(
      "Her yakalama denemesinin zincirde bir işlem olduğu konum tabanlı bir AR oyunu yaptım.",
      "I built a location-based AR game where every catch attempt is an on-chain transaction."
    ),
    accent: "teal"
  },
  {
    title: "Stellar Pro Hackathon, Grand Pera Edition",
    kind: "hackathon",
    date: { start: "2026-09-19", end: "2026-09-20" },
    location: istanbul,
    project: "RiverAir",
    projectSlug: "riverair",
    summary: t(
      "Rise In x Stellar hackathonunun Genesis Track'inde, ödemesi lira ile yapılan bir drone görev ağı geliştirdim.",
      "In the Genesis Track of the Rise In x Stellar hackathon I built a drone mission network paid in lira."
    ),
    accent: "amber"
  },
  {
    title: "Monad Blitz İstanbul @42",
    kind: "hackathon",
    date: { start: "2026-09-26" },
    location: istanbul,
    project: "Unpromptable",
    projectSlug: "unpromptable",
    summary: t(
      "AI ajanlarının ikna edilerek para göndermesini engelleyen zincir üstü bir harcama katmanı yaptım.",
      "I built an on-chain spending layer that stops AI agents from being talked into sending money."
    ),
    accent: "coral"
  },
  {
    title: "Dev3pack Solana Hackathon",
    kind: "hackathon",
    date: { start: "2026-11-27", end: "2026-11-29" },
    project: "Crossline v1",
    projectSlug: "crossline",
    summary: t(
      "Trafik kamerasındaki araç sayısı üzerine canlı bir tahmin oyunu yaptım. Kod tamamen hackathon süresinde yazıldı.",
      "I built a live prediction game on vehicle counts from traffic cameras. All the code was written during the hackathon."
    ),
    accent: "blue"
  },
  {
    title: "Solana Perps Hackathon",
    kind: "hackathon",
    date: { start: "2026-12" },
    project: "Crossline v2",
    projectSlug: "crossline",
    outcome: t("Sonuç bekleniyor", "Result pending"),
    summary: t(
      "Crossline'ı canlı oranlar, paylaşılan bağlantıdan bahis ve bütçeli botlarla geliştirdim.",
      "I extended Crossline with live odds, betting from a shared link and bots with budgets."
    ),
    accent: "cyan"
  },
  {
    title: "TEKNOFEST 2026",
    kind: "competition",
    date: { start: "2026-09-30", end: "2026-10-04" },
    location: t("Şanlıurfa", "Şanlıurfa"),
    project: "Binary Health",
    projectSlug: "teknofest-health-ai",
    outcome: t("Finalist, 16.", "Finalist, 16th"),
    summary: t(
      "Yaklaşık 1.500 takım arasından finale kalan 30 takımdan biri olduk, finalde 16. sırayı aldık. Takımın modelini ben eğittim.",
      "We were one of 30 finalists out of about 1,500 teams and finished 16th in the final. I trained the team's model."
    ),
    accent: "coral"
  },
  {
    title: "TSAA Sustainable Aviation Hackathon",
    kind: "competition",
    date: { start: "2026-01", end: "2026-10" },
    project: "AERO-GUARD",
    projectSlug: "aero-guard",
    outcome: t("Finalist", "Finalist"),
    summary: t(
      "Türkiye Sürdürülebilir Havacılık Platformu'nun (İTÜ, Boeing, THY) üniversite yarışması. Bölgesel havalimanları için otonom drone kovanı projemizle finale kaldık, sonuç bekleniyor.",
      "The university competition of the Turkey Sustainable Aviation Platform (İTÜ, Boeing, THY). We reached the final with our autonomous drone hive for regional airports; the result is pending."
    ),
    accent: "teal"
  }
];

export const hackathons = [...hackathonList].sort(byNewest);

export const hackathonCount = hackathons.filter((event) => event.kind === "hackathon").length;

/* ───────────────────────────── Awards ───────────────────────────── */

export const awards: Award[] = [
  {
    title: t("iWOAW Pink Paper Plane Challenge 2026", "iWOAW Pink Paper Plane Challenge 2026"),
    result: t("Dünya 1.liği, en büyük sanat eseri", "1st worldwide, largest artwork"),
    date: { start: "2026-03-08" },
    summary: t(
      "Dünya Havacı Kadınlar Haftası'nda ÇOMÜ Havacılık Kulübü olarak 800 pembe kâğıt uçakla yaklaşık 7 x 12,5 metrelik bir uçak figürü yaptık. Proje koordinatörü bendim, 9 kişilik ekiple dünya birincisi olduk.",
      "During Women of Aviation Worldwide Week the ÇOMÜ Aviation Club laid out about 800 pink paper planes as a 7 x 12.5 metre aircraft. I coordinated the project, and our nine-person team placed 1st worldwide."
    ),
    image: "/images/awards/iwoaw-pink-paper-plane-2026.webp",
    imageAlt: t("iWOAW Pink Paper Plane Challenge ödülü", "iWOAW Pink Paper Plane Challenge award"),
    imageStyle: "cutout",
    link: { label: t("ÇOMÜ duyurusu", "ÇOMÜ announcement"), url: "https://www.comu.edu.tr/duyuru-24302.html" }
  },
  {
    title: t("Yılın En İyi Teknoloji Kulübü 2025-2026", "Best Technology Club of the Year 2025-2026"),
    result: t("ÇOMÜ Havacılık Kulübü", "ÇOMÜ Aviation Club"),
    date: { start: "2026" },
    summary: t(
      "Başkanı olduğum ÇOMÜ Havacılık Kulübü, 2025-2026 döneminde ÇOMÜ'de yılın en iyi teknoloji kulübü seçildi.",
      "The ÇOMÜ Aviation Club, which I chaired, was named ÇOMÜ's Best Technology Club of the Year for 2025-2026."
    ),
    image: "/images/awards/comu-best-technology-club-2025-2026.webp",
    imageAlt: t("ÇOMÜ kulüp ödülü kupası", "ÇOMÜ club award trophy"),
    imageStyle: "cutout"
  },
  {
    title: t("Red Bull FormulAZ Kampüs", "Red Bull FormulAZ Campus"),
    result: t("3.lük", "3rd place"),
    date: { start: "2026-05-13" },
    summary: t("13 Mayıs 2026'da ÇOMÜ'de yapılan Red Bull FormulAZ Kampüs yarışmasında 3. oldum.", "I placed 3rd at Red Bull FormulAZ Campus at ÇOMÜ on May 13, 2026."),
    image: "/images/awards/redbull-formulaz-kampus-3rd.webp",
    imageAlt: t("Red Bull FormulAZ Kampüs madalyası", "Red Bull FormulAZ Campus medal"),
    imageStyle: "cutout"
  },
  {
    title: t("ÇOMÜ Havacılık Kulübü Onur Belgesi", "ÇOMÜ Aviation Club Certificate of Honour"),
    result: t("Kulüp web sitesi", "Club website"),
    summary: t(
      "Kulübün web sitesini tasarlayıp geliştirdiğim ve yayına aldığım için verildi.",
      "Given for designing, building and launching the club's website."
    ),
    image: "/images/awards/onur-belgesi-comu-havacilik-web.jpg",
    imageAlt: t("ÇOMÜ Havacılık Kulübü Onur Belgesi", "ÇOMÜ Aviation Club Certificate of Honour"),
    imageStyle: "document"
  }
];

/* ───────────────────────────── Roles ───────────────────────────── */

export const roles: Role[] = [
  {
    title: t("Kurucu ve proje lideri", "Founder and project lead"),
    org: t("InterKey", "InterKey"),
    period: t("Devam ediyor", "Ongoing"),
    summary: t(
      "Motosikletler için ESP32 tabanlı akıllı gidon kontrolcüsü geliştiriyoruz. Çanakkale Teknopark ön kuluçka programındayız. Gömülü C, mobil uygulama, BLE/Wi-Fi ve 3D baskı.",
      "We are building an ESP32-based smart handlebar controller for motorcycles in the Çanakkale Teknopark pre-incubation programme. Embedded C, a mobile app, BLE/Wi-Fi and 3D printing."
    ),
    logo: "/images/logos/interkey-logo.png"
  },
  {
    title: t("Kurucu, web geliştirici", "Founder, web developer"),
    org: t("ilion7.web", "ilion7.web"),
    summary: t(
      "Yerel işletmeler için web siteleri ve web uygulamaları yapıyorum. Cem Doğan Kuaför'ün WhatsApp'tan randevu alan sitesi bunlardan biri.",
      "I build websites and web apps for local businesses, such as the Cem Doğan Kuaför site that takes bookings through WhatsApp."
    ),
    logo: "/images/logos/ilion7-logo.png",
    link: { label: "Instagram", url: site.instagramVenture }
  },
  {
    title: t("Stellar Ambassador Türkiye", "Stellar Ambassador Türkiye"),
    org: t("Rise In x Stellar", "Rise In x Stellar"),
    period: t("Haziran 2026'dan beri", "Since June 2026"),
    summary: t(
      "Rise In programında Stellar'ın Türkiye elçisiyim. Bu rolü ilk Stellar hackathonumda aldım.",
      "I represent Stellar in Türkiye through the Rise In programme. I got the role at my first Stellar hackathon."
    ),
    banner: "/images/roles/stellar-ambassador-turkiye.jpg"
  },
  {
    title: t("Başkan", "President"),
    org: t("ÇOMÜ Havacılık Kulübü", "ÇOMÜ Aviation Club"),
    period: t("Ekim 2024 – Temmuz 2026", "Oct 2024 – Jul 2026"),
    summary: t(
      "1.000'den fazla üyesi olan kulübü iki dönem yönettim: etkinlikler, teknik geziler, İHA pilot eğitimleri ve projeler. 2023-2024'te yönetim kurulundaydım.",
      "I led the 1,000+ member club for two terms: events, technical trips, UAV pilot training and projects. Before that I was on the board in 2023-2024."
    )
  },
  {
    title: t("İHA eğitmen asistanı", "UAV instructor assistant"),
    org: t("SoleilSky", "SoleilSky"),
    summary: t(
      "İHA-0 ve İHA-1 eğitimlerinde teorik dersler, uygulamalı uçuşlar ve uçuş güvenliği.",
      "Theory, practical flights and flight safety in UAV-0 and UAV-1 training."
    )
  },
  {
    title: t("Koordinatör", "Coordinator"),
    org: t("ÇOMÜ Simülasyon Merkezi", "ÇOMÜ Simulation Centre"),
    summary: t(
      "Simülasyonla yapılan eğitimlerde kullanılan donanım ve yazılımın kurulumu ve işletilmesi.",
      "Setting up and running the hardware and software used in simulation-based training."
    )
  }
];

/* ───────────────────────────── Skills ───────────────────────────── */

export const skills = [
  { category: t("Diller", "Languages"), items: ["TypeScript", "JavaScript", "Python", "C#", "C/C++", "SQL", "Solidity", "Move", "Rust"] },
  { category: t("Web", "Web"), items: ["Next.js", "React", "Node.js", "Express", "Flask", "Supabase", "Tailwind CSS"] },
  { category: t("Yapay zekâ", "AI"), items: ["LLM ajanları", "RAG", "YOLO", "Model eğitimi", "Sesli AI"] },
  { category: t("Blockchain", "Blockchain"), items: ["Solana (Anchor)", "Stellar (Soroban)", "Monad", "Sui", "EVM"] },
  { category: t("Donanım ve İHA", "Hardware and UAV"), items: ["ESP32", "Gömülü C", "MAVLink/ROS2", "İHA-0/1 pilot lisansı"] },
  { category: t("Ağ ve sistem", "Networking and systems"), items: ["CCNA", "Linux", "Siber güvenlik"] }
];

export const skillTranslations: Record<string, string> = {
  "LLM ajanları": "LLM agents",
  "Model eğitimi": "Model training",
  "Sesli AI": "Voice AI",
  "Gömülü C": "Embedded C",
  "İHA-0/1 pilot lisansı": "UAV-0/1 pilot licence",
  "Siber güvenlik": "Cybersecurity"
};

/* ───────────────────────────── Gallery ───────────────────────────── */

const gallery = (
  id: string,
  title: LocalizedText,
  event: LocalizedText,
  date: string,
  location: LocalizedText,
  alt: LocalizedText,
  accent: GalleryItem["accent"]
): GalleryItem => ({ id, title, event, date: { start: date }, location, image: `/images/gallery/${id}.jpg`, alt, accent });

const monadAnkara = t("Monad Blitz Ankara", "Monad Blitz Ankara");
const btk = t("BTK Akademi Ankara AI Hackathon", "BTK Akademi Ankara AI Hackathon");
const monadIstanbul = t("Monad Blitz İstanbul", "Monad Blitz İstanbul");
const monadIzmir = t("Monad Blitz İzmir", "Monad Blitz İzmir");
const stellar = t("Stellar Hackathon İstanbul", "Stellar Hackathon İstanbul");

export const galleryItems: GalleryItem[] = [
  gallery("sui-ankara-01", t("Sui Hackathon", "Sui Hackathon"), t("Sui Hackathon", "Sui Hackathon"), "2025-12-27", ankara, t("Sui Hackathon'da ekip fotoğrafı", "Team photo at the Sui Hackathon"), "teal"),
  gallery("monad-ankara-01", monadAnkara, monadAnkara, "2026-01-31", ankara, t("Monad Blitz Ankara", "Monad Blitz Ankara"), "teal"),
  gallery("monad-ankara-02", monadAnkara, monadAnkara, "2026-01-31", ankara, t("Monad Blitz Ankara sahnesi", "Monad Blitz Ankara stage"), "teal"),
  gallery("btk-ai-01", btk, btk, "2026-02-06", ankara, t("BTK Akademi AI Hackathon", "BTK Akademi AI Hackathon"), "coral"),
  gallery("btk-ai-02", btk, btk, "2026-02-06", ankara, t("BTK Akademi AI Hackathon çalışma alanı", "BTK Akademi AI Hackathon workspace"), "coral"),
  gallery("monad-istanbul-01", monadIstanbul, monadIstanbul, "2026-02-28", istanbul, t("Monad Blitz İstanbul", "Monad Blitz İstanbul"), "coral"),
  gallery("monad-istanbul-02", monadIstanbul, monadIstanbul, "2026-02-28", istanbul, t("Monad Blitz İstanbul katılımcıları", "Monad Blitz İstanbul attendees"), "coral"),
  gallery("monad-izmir-01", t("Monad Blitz İzmir 2.liği", "Monad Blitz İzmir, 2nd place"), monadIzmir, "2026-04-28", t("İzmir", "İzmir"), t("Monad Blitz İzmir'de 2.lik", "2nd place at Monad Blitz İzmir"), "blue"),
  gallery("monad-izmir-02", monadIzmir, monadIzmir, "2026-04-28", t("İzmir", "İzmir"), t("Monad Blitz İzmir", "Monad Blitz İzmir"), "blue"),
  gallery("monad-izmir-03", monadIzmir, monadIzmir, "2026-04-28", t("İzmir", "İzmir"), t("Monad Blitz İzmir", "Monad Blitz İzmir"), "blue"),
  gallery("frontier-01", t("Colosseum Frontier", "Colosseum Frontier"), t("SuperTeam x Colosseum Frontier", "SuperTeam x Colosseum Frontier"), "2026-05", t("Çevrimiçi", "Online"), t("Colosseum Frontier katılım kartı", "Colosseum Frontier participant card"), "amber"),
  gallery("monad-canakkale-01", t("Monad Blitz Çanakkale", "Monad Blitz Çanakkale"), t("Monad Blitz Çanakkale", "Monad Blitz Çanakkale"), "2026-05-16", t("Çanakkale", "Çanakkale"), t("Monad Blitz Çanakkale", "Monad Blitz Çanakkale"), "cyan"),
  gallery("stellar-01", stellar, stellar, "2026-06-03", istanbul, t("Stellar Hackathon İstanbul", "Stellar Hackathon İstanbul"), "amber"),
  gallery("stellar-02", t("Stellar Hackathon 2.liği", "Stellar Hackathon, 2nd place"), stellar, "2026-06-03", istanbul, t("Stellar Hackathon'da 2.lik", "2nd place at the Stellar Hackathon"), "amber"),
  gallery("midnight-rooftop-01", t("Midnight Türkiye Launch", "Midnight Türkiye Launch"), t("Midnight Türkiye Launch, Rooftop Event", "Midnight Türkiye Launch, Rooftop Event"), "2026", istanbul, t("Midnight Türkiye Launch etkinlik kartı", "Midnight Türkiye Launch event card"), "blue")
];

export function getGalleryItems(ids: string[] = []) {
  const byId = new Map(galleryItems.map((item) => [item.id, item]));
  return ids.map((id) => byId.get(id)).filter((item): item is GalleryItem => Boolean(item));
}

/* ───────────────────────────── Certificates ───────────────────────────── */

export const certificateGroupNames: Record<Certificate["group"], LocalizedText> = {
  events: t("Yarışma ve etkinlik", "Competitions and events"),
  uav: t("İHA ve havacılık", "UAV and aviation"),
  network: t("Ağ ve siber güvenlik", "Networking and security"),
  ai: t("Yapay zekâ", "AI")
};

const cert = (file: string) => `/images/certificates/${file}`;
const uavCourse = { start: "2024-12-26", end: "2024-12-29" };

export const certificates: Certificate[] = [
  {
    title: t("TEKNOFEST 2026 Sağlıkta Yapay Zekâ, finalist sertifikası", "TEKNOFEST 2026 AI in Healthcare, finalist certificate"),
    group: "events",
    date: { start: "2026-09-30", end: "2026-10-04" },
    document: cert("13_TEKNOFEST_2026_Saglikta_YZ_Finalist_Sertifikasi.jpg")
  },
  {
    title: t("TEKNOFEST 2026 Güneydoğu katılım belgesi", "TEKNOFEST 2026 Southeast participation certificate"),
    group: "events",
    date: { start: "2026-09-30", end: "2026-10-04" },
    document: cert("14_TEKNOFEST_2026_Guneydogu_Katilim_Belgesi.jpg")
  },
  {
    title: t("BTK Akademi Ankara AI Hackathon katılım sertifikası", "BTK Akademi Ankara AI Hackathon participation certificate"),
    group: "events",
    date: { start: "2026-02-05", end: "2026-02-06" },
    document: "/images/proof/btk-ai-hackathon.jpg"
  },
  {
    title: t("TEKNOFEST 2024 Teknoloji Yarışmaları katılım belgesi", "TEKNOFEST 2024 Technology Competitions participation certificate"),
    group: "events",
    date: { start: "2024" },
    document: cert("09_TEKNOFEST_2024_Teknoloji_Yarismalari_Katilim_Belgesi.png")
  },
  {
    title: t("UAVET İHA Bakım ve Onarım pilot kursu (Erasmus+)", "UAVET UAV Maintenance and Repair pilot course (Erasmus+)"),
    group: "uav",
    date: { start: "2025-12-25" },
    document: cert("12_UAVET_IHA_Bakim_Onarim_Sertifikasi_2025-12-25.jpg")
  },
  {
    title: t("UAVET proje çalıştayı teşekkür belgesi", "UAVET project workshop certificate of appreciation"),
    group: "uav",
    date: { start: "2026-03-30" },
    document: cert("10_UAVET_Project_Workshop_Certificate_of_Appreciation_Hasan_Kasikci.png")
  },
  {
    title: t("İHA Ticari Pilot sertifikası", "UAV Commercial Pilot certificate"),
    group: "uav",
    date: uavCourse,
    document: cert("06_IHA_Ticari_Pilot_Sertifikasi_Hasan_Kasikci_2024-12-26_29_TC_Blurlu.png")
  },
  {
    title: t("İHA Bakım Onarım sertifikası", "UAV Maintenance certificate"),
    group: "uav",
    date: uavCourse,
    document: cert("05_IHA_Bakim_Onarim_Sertifikasi_Hasan_Kasikci_2024-12-26_29_TC_Blurlu.png")
  },
  {
    title: t("Havadan Görüntüleme Teknikleri sertifikası", "Aerial Imaging Techniques certificate"),
    group: "uav",
    date: uavCourse,
    document: cert("04_Havadan_Goruntuleme_Teknikleri_Sertifikasi_Hasan_Kasikci_2024-12-26_29_TC_Blurlu.png")
  },
  {
    title: t("Radyo ve Haberleşme eğitim sertifikası", "Radio and Communication training certificate"),
    group: "uav",
    date: uavCourse,
    document: cert("07_Radyo_ve_Haberlesme_Egitim_Sertifikasi_Hasan_Kasikci_2024-12-26_29_TC_Blurlu.png")
  },
  {
    title: t("Cisco CyberOps Associate", "Cisco CyberOps Associate"),
    group: "network",
    date: { start: "2026-06-02" },
    document: cert("11_CyberOps_Associate_Hasan_Kasikci_2026-06-02.jpg")
  },
  {
    title: t("Cisco CCNA: Introduction to Networks", "Cisco CCNA: Introduction to Networks"),
    group: "network",
    date: { start: "2026-03-27" },
    document: cert("01_CCNA_Introduction_to_Networks_Hasan_Kasikci_2026-03-27.png")
  },
  {
    title: t("Cisco Linux Unhatched", "Cisco Linux Unhatched"),
    group: "network",
    date: { start: "2026-02-22" },
    document: cert("03_Linux_Unhatched_Hasan_Kasikci_2026-02-22.png")
  },
  {
    title: t("Cisco Introduction to Cybersecurity", "Cisco Introduction to Cybersecurity"),
    group: "network",
    date: { start: "2026-02-02" },
    document: cert("02_Introduction_to_Cybersecurity_Hasan_Kasikci_2026-02-02.png")
  },
  {
    title: t("IEEE Tıpta Yapay Zekâ katılım sertifikası", "IEEE AI in Medicine participation certificate"),
    group: "ai",
    date: { start: "2025" },
    document: cert("08_Tipta_Yapay_Zeka_Katilim_Sertifikasi_Hasan_Kasikci.png")
  }
];

/* ───────────────────────── ÇOMÜ Aviation Club documents ───────────────────────── */

type DocRow = [tr: string, en: string, start: string, end: string | null, thumb: string];

const term2024: DocRow[] = [
  ["ÇOMÜ KentFest stant günleri", "ÇOMÜ KentFest stand days", "2024-10-12", "2024-10-13", "leadership-proof-01.jpg"],
  ["Kulüp tanıtım günleri", "Club promotion days", "2024-10-22", "2024-10-23", "leadership-proof-02.jpg"],
  ["29 Ekim temalı drone uçuşu (Sualtı Topluluğu ile)", "Republic Day drone flight (with the Underwater Club)", "2024-10-29", null, "leadership-proof-03.jpg"],
  ["Kulüp tanışma etkinliği", "Club welcome event", "2024-11-01", null, "leadership-proof-04.jpg"],
  ["Film Gecesi I", "Film Night I", "2024-11-29", null, "leadership-proof-05.jpg"],
  ["Çanakkale Havalimanı gezisi", "Çanakkale Airport visit", "2024-12-06", null, "leadership-proof-06.jpg"],
  ["Coffee Talk I", "Coffee Talk I", "2024-12-10", null, "leadership-proof-07.jpg"],
  ["Bandırma 6. Ana Jet Üssü gezisi", "Bandırma 6th Main Jet Base visit", "2024-12-13", null, "leadership-proof-08.jpg"],
  ["Coffee Talk II", "Coffee Talk II", "2024-12-22", null, "leadership-proof-09.jpg"],
  ["Çanakkale Deniz Hava Üs Komutanlığı gezisi", "Çanakkale Naval Air Base visit", "2024-12-27", null, "leadership-proof-10.jpg"],
  ["İHA-1 Ticari Pilot Lisansı Eğitimi I", "UAV-1 Commercial Pilot Licence Training I", "2024-12-27", "2024-12-29", "leadership-proof-11.jpg"],
  ["Trakya Kariyer Fuarı stant günleri", "Trakya Career Fair stand days", "2025-02-17", "2025-02-18", "leadership-proof-12.jpg"],
  ["Kulüp tanıtım ve stant günleri", "Club promotion and stand days", "2025-02-24", "2025-02-26", "leadership-proof-13.jpg"],
  ["İHA-1 Ticari Pilot Lisansı Eğitimi II", "UAV-1 Commercial Pilot Licence Training II", "2025-02-28", "2025-03-02", "leadership-proof-14.jpg"],
  ["Dünya Havacı Kadınlar Haftası, Film Gecesi II", "Women of Aviation Week, Film Night II", "2025-03-07", null, "leadership-proof-15.jpg"],
  ["Dünya Havacı Kadınlar Haftası, Pembe Kâğıt Uçaklar", "Women of Aviation Week, Pink Paper Planes", "2025-03-07", null, "leadership-proof-16.jpg"],
  ["Havacılıkta kariyer semineri (İbrahim Bodur Anadolu Lisesi)", "Aviation careers seminar (İbrahim Bodur High School)", "2025-03-07", null, "leadership-proof-17.jpg"],
  ["Jandarma Çelik Kanatlar söyleşisi", "Gendarmerie Steel Wings talk", "2025-03-19", null, "leadership-proof-18.jpg"],
  ["SOLOTÜRK söyleşi ve imza günü", "SOLOTÜRK talk and signing", "2025-04-22", null, "leadership-proof-19.jpg"],
  ["23 Nisan çocuk etkinlikleri", "April 23 children's activities", "2025-04-23", null, "leadership-proof-20.jpg"],
  ["Model uçak atölyesi", "Model aircraft workshop", "2025-05-01", "2025-05-02", "2025-05-01_model-ucak-atolyesi.jpg"],
  ["İHA-1 Ticari Pilot Lisansı Eğitimi III", "UAV-1 Commercial Pilot Licence Training III", "2025-05-10", "2025-05-11", "leadership-proof-21.jpg"],
  ["Havacılık temalı seramik atölyesi", "Aviation-themed ceramics workshop", "2025-05-21", null, "leadership-proof-22.jpg"],
  ["ÜNİDES İstikbal Göklerdedir, yamaç paraşütü şenliği", "ÜNİDES paragliding festival", "2025-05-24", null, "leadership-proof-23.jpg"]
];

const term2025: DocRow[] = [
  ["Genç Fest stant günleri", "Genç Fest stand days", "2025-10-11", "2025-10-12", "2025-10-11_genc-fest-stant-gunleri.jpg"],
  ["Kulüp tanıtım günleri", "Club promotion days", "2025-10-14", "2025-10-16", "2025-10-14_kulup-tanitim-gunleri.jpg"],
  ["Coffee Talk I", "Coffee Talk I", "2025-10-17", null, "2025-10-17_coffee-talk-1.jpg"],
  ["İHA-1 Ticari Pilot Lisansı Eğitimi I", "UAV-1 Commercial Pilot Licence Training I", "2025-10-25", "2025-10-26", "2025-10-25_iha-1-ticari-pilot-egitimi-1.jpg"],
  ["Çanakkale Deniz Hava Üs Komutanlığı gezisi", "Çanakkale Naval Air Base visit", "2025-11-21", null, "2025-11-21_canakkale-deniz-hava-us-komutanligi-gezisi.jpg"],
  ["Film Gecesi I", "Film Night I", "2025-11-21", null, "2025-11-21_film-gecesi-1.jpg"],
  ["UAVET İHA bakım ve onarım projesi organizasyonu", "UAVET UAV maintenance project organisation", "2025-11-21", "2025-12-15", "2025-11-21_uavet-iha-bakim-onarim-projesi-organizasyon.jpg"],
  ["Sivil Havacılık Günü, pilotaj eğitimi ve kariyer söyleşisi", "Civil Aviation Day, pilot training and careers talk", "2025-12-03", null, "2025-12-03_sivil-havacilik-gunu-pilotaj-kariyer-soylesisi.jpg"],
  ["Çanakkale Havalimanı gezisi", "Çanakkale Airport visit", "2025-12-19", null, "2025-12-19_canakkale-havalimani-gezisi.jpg"],
  ["İHA-1 Ticari Pilot Lisansı Eğitimi II", "UAV-1 Commercial Pilot Licence Training II", "2025-12-20", "2025-12-21", "2025-12-20_iha-1-ticari-pilot-egitimi-2.jpg"],
  ["İHA-2 Ticari Pilot Lisansı Eğitimi", "UAV-2 Commercial Pilot Licence Training", "2026-01-26", "2026-03-02", "2026-01-26_iha-2-ticari-pilot-egitimi.jpg"],
  ["Havacılık temalı seramik atölyesi", "Aviation-themed ceramics workshop", "2026-03-04", null, "2026-03-04_havacilik-temali-seramik-atolyesi.jpg"],
  ["Dünya Havacı Kadınlar Haftası, Pembe Kâğıt Uçaklar", "Women of Aviation Week, Pink Paper Planes", "2026-03-08", null, "2026-03-08_havaci-kadinlar-haftasi-pembe-kagit-ucaklar.jpg"],
  ["Coffee Talk II", "Coffee Talk II", "2026-03-13", null, "2026-03-13_coffee-talk-2.jpg"],
  ["İHA-1 Ticari Pilot Lisansı Eğitimi III", "UAV-1 Commercial Pilot Licence Training III", "2026-04-18", "2026-04-19", "2026-04-18_iha-1-ticari-pilot-egitimi-3.jpg"],
  ["23 Nisan çocuk şenliği, kâğıt uçak atölyesi", "April 23 children's festival, paper plane workshop", "2026-04-23", null, "2026-04-23_23-nisan-cocuk-senligi-kagit-ucak.jpg"],
  ["Film Gecesi II", "Film Night II", "2026-04-24", null, "2026-04-24_film-gecesi-2.jpg"],
  ["Çanakkale Hava Radar Mevzi Komutanlığı gezisi", "Çanakkale Air Radar Site visit", "2026-04-30", null, "2026-04-30_canakkale-hava-radar-mevzi-komutanligi-gezisi.jpg"],
  ["29. ÇOMÜ Bilim, Kültür ve Spor Şenlikleri stant günleri", "29th ÇOMÜ Science, Culture and Sports Festival stand days", "2026-05-13", "2026-05-15", "2026-05-13_bilim-kultur-spor-senlikleri-stant-gunleri.jpg"],
  ["TUSAŞ XXL teknik gezisi", "TUSAŞ XXL technical visit", "2026-05-17", null, "2026-05-17_tusas-xxl-teknik-gezi.jpg"],
  ["Gençlik ve Spor Bayramı yamaç paraşütü şenliği", "Youth and Sports Day paragliding festival", "2026-05-19", null, "2026-05-19_yamac-parasutu-senligi.jpg"]
];

const toDocs = (rows: DocRow[], term: ClubDocument["term"]): ClubDocument[] =>
  rows.map(([tr, en, start, end, thumb]) => ({
    title: { tr, en },
    date: end ? { start, end } : { start },
    term,
    thumb: `/images/proof/leadership/${thumb}`,
    image: `/images/proof/leadership/full/${thumb}`
  }));

export const clubDocuments: ClubDocument[] = [...toDocs(term2025, "2025-2026"), ...toDocs(term2024, "2024-2025")];

/* ───────────────────────────── Stats ───────────────────────────── */

export const stats = [
  { value: String(projects.length), label: t("Proje", "Projects") },
  { value: String(hackathonCount), label: t("Hackathon", "Hackathons") },
  { value: String(certificates.length), label: t("Sertifika", "Certificates") },
  { value: String(clubDocuments.length), label: t("Kulüp belgesi", "Club documents") }
];

/* ───────────────────────────── Event cards ───────────────────────────── */

const card = (
  file: string,
  title: LocalizedText,
  event: LocalizedText,
  role: LocalizedText,
  year: string,
  accent: EventCard["accent"],
  rotation: number,
  hanger: EventCard["hanger"],
  orientation: EventCard["orientation"] = "portrait"
): EventCard => ({
  title,
  event,
  role,
  year,
  image: `/images/cards/cutouts/${file}`,
  sourceImage: `/images/cards/cutouts/${file}`,
  accent,
  rotation,
  hanger,
  orientation
});

const participant = t("Katılımcı", "Participant");

export const eventCards: EventCard[] = [
  card("event-card-25.webp", t("TEKNOFEST 2026 Güneydoğu", "TEKNOFEST 2026 Southeast"), t("TEKNOFEST 2026 Sağlıkta Yapay Zekâ Yarışması, Şanlıurfa", "TEKNOFEST 2026 AI in Healthcare Competition, Şanlıurfa"), t("Yarışmacı, finalist", "Competitor, finalist"), "2026", "cyan", -1.8, "double"),
  card("event-card-24.webp", t("Dev3pack Solana Hackathon", "Dev3pack Solana Hackathon"), t("Dev3pack Solana Hackathon", "Dev3pack Solana Hackathon"), t("Yarışmacı", "Hacker"), "2026", "blue", 1.4, "single", "landscape"),
  card("event-card-23.webp", t("Monad Blitz İstanbul @42", "Monad Blitz İstanbul @42"), t("Monad Blitz İstanbul @42", "Monad Blitz İstanbul @42"), participant, "2026", "coral", -2.2, "single"),
  card("event-card-22.webp", t("Stellar Pro Hackathon", "Stellar Pro Hackathon"), t("Rise In x Stellar Pro Hackathon, Grand Pera Edition", "Rise In x Stellar Pro Hackathon, Grand Pera Edition"), participant, "2026", "amber", 2, "single"),
  card("event-card-21.webp", t("Monad Blitz Ankara (Haziran)", "Monad Blitz Ankara (June)"), t("Monad Blitz Ankara, Haziran 2026", "Monad Blitz Ankara, June 2026"), participant, "2026", "teal", -1, "double"),
  card("event-card-18.png", t("Stellar Hackathon İstanbul", "Stellar Hackathon İstanbul"), t("Stellar Hackathon İstanbul", "Stellar Hackathon İstanbul"), t("2.lik, yarışmacı", "2nd place, Hacker"), "2026", "amber", -2.4, "single"),
  card("event-card-19.png", t("Istanbul Blockchain Week 2026", "Istanbul Blockchain Week 2026"), t("Istanbul Blockchain Week 2026", "Istanbul Blockchain Week 2026"), t("Topluluk", "Community"), "2026", "coral", 1.7, "double"),
  card("event-card-20.png", t("Midnight Türkiye Launch", "Midnight Türkiye Launch"), t("Midnight Türkiye Launch, Rooftop Event", "Midnight Türkiye Launch, Rooftop Event"), t("Geliştirici", "Developer"), "2026", "blue", -1.1, "single"),
  card("event-card-17.png", t("ÇOMÜ Havacılık Kulübü", "ÇOMÜ Aviation Club"), t("ÇOMÜ Havacılık Kulübü başkanlığı", "ÇOMÜ Aviation Club presidency"), t("Başkan", "President"), "2024-2026", "coral", -1.6, "double"),
  card("event-card-05.png", t("TUSAŞ teknik gezisi", "TUSAŞ technical visit"), t("TUSAŞ XXL teknik gezisi, Ankara", "TUSAŞ XXL technical visit, Ankara"), t("Görevli", "Organiser"), "2026", "amber", -2.5, "double"),
  card("event-card-16.png", t("UAVET proje çalıştayı", "UAVET project workshop"), t("UAVET proje çalıştayı", "UAVET project workshop"), participant, "2026", "blue", -4.8, "single"),
  card("event-card-01-redacted.png", t("18 Mart protokol kartı", "March 18 protocol pass"), t("18 Mart Çanakkale Zaferi'nin 110. yılı etkinlikleri", "110th anniversary of the March 18 Çanakkale Victory"), t("Protokol", "Protocol"), "2025", "blue", 2.2, "double"),
  card("event-card-14.png", t("SOLOTÜRK söyleşisi", "SOLOTÜRK talk"), t("SOLOTÜRK söyleşi ve imza günü", "SOLOTÜRK talk and signing day"), t("Koordinatör", "Coordinator"), "2025", "cyan", 0.3, "single"),
  card("event-card-09.png", t("Jandarma Çelik Kanatlar söyleşisi", "Gendarmerie Steel Wings talk"), t("Jandarma Çelik Kanatlar söyleşisi", "Gendarmerie Steel Wings talk"), t("Koordinatör", "Coordinator"), "2025", "cyan", 3.8, "double"),
  card("event-card-02.png", t("23 Nisan şenlikleri", "April 23 festival"), t("23 Nisan şenlikleri, kulüp standı", "April 23 festival, club stand"), t("Stant görevlisi", "Stand staff"), "", "coral", -1.5, "single"),
  card("event-card-13.png", t("Monad Blitz İzmir", "Monad Blitz İzmir"), t("Monad Blitz İzmir", "Monad Blitz İzmir"), t("2.lik", "2nd place"), "2026", "teal", 1.2, "double"),
  card("event-card-11.png", t("Monad Blitz Çanakkale", "Monad Blitz Çanakkale"), t("Monad Blitz Çanakkale", "Monad Blitz Çanakkale"), participant, "2026", "blue", -4.6, "double"),
  card("event-card-12.png", t("Monad Blitz İstanbul", "Monad Blitz İstanbul"), t("Monad Blitz İstanbul", "Monad Blitz İstanbul"), participant, "2026", "coral", -0.9, "single"),
  card("event-card-03.png", t("Ankara AI Hackathon 2026", "Ankara AI Hackathon 2026"), t("BTK Akademi Ankara AI Hackathon", "BTK Akademi Ankara AI Hackathon"), t("Yarışmacı", "Competitor"), "2026", "teal", 2.8, "single"),
  card("event-card-04.png", t("Ankara AI Hackathon programı", "Ankara AI Hackathon schedule"), t("BTK Akademi Ankara AI Hackathon", "BTK Akademi Ankara AI Hackathon"), participant, "2026", "cyan", -4, "single"),
  card("event-card-10.png", t("Monad Blitz Ankara", "Monad Blitz Ankara"), t("Monad Blitz Ankara, Ocak 2026", "Monad Blitz Ankara, January 2026"), participant, "2026", "amber", 0, "single"),
  card("event-card-15.png", t("Tıpta Yapay Zekâ Kongresi", "AI in Medicine Congress"), t("IEEE Tıpta Yapay Zekâ Kongresi", "IEEE AI in Medicine Congress"), participant, "2025", "amber", 3.9, "double"),
  card("event-card-08.png", t("Google DevFest 2024", "Google DevFest 2024"), t("Google DevFest 2024", "Google DevFest 2024"), participant, "2024", "teal", 2.1, "single"),
  card("event-card-07.png", t("Google DevFest 2023", "Google DevFest 2023"), t("Google DevFest 2023", "Google DevFest 2023"), participant, "2023", "coral", 4.7, "double")
];

export function text(value: LocalizedText, locale: Locale) {
  return value[locale];
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/* ───────────────────────────── CV ───────────────────────────── */

export const cv = {
  pdf: { tr: "/documents/hasan-kasikci-cv.pdf", en: "/documents/hasan-kasikci-cv-en.pdf" },
  headline: t("Bilgisayar Mühendisliği öğrencisi, ÇOMÜ (4. sınıf)", "Computer Engineering student, ÇOMÜ (4th year)"),
  location: t("Çanakkale, Türkiye", "Çanakkale, Türkiye"),
  summary: t(
    "ÇOMÜ'de Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Yapay zekâ ajanları, akıllı kontratlar ve ESP32 tabanlı donanım üzerinde çalışıyorum; bir fikri hackathon süresinde çalışan bir demoya çevirebiliyorum. 1.000'den fazla üyesi olan ÇOMÜ Havacılık Kulübü'nü iki dönem yönettim.",
    "I'm a fourth-year Computer Engineering student at ÇOMÜ. I work on AI agents, smart contracts and ESP32-based hardware, and I can turn an idea into a working demo within a hackathon. I led the ÇOMÜ Aviation Club, which has over 1,000 members, for two terms."
  ),
  achievements: [
    t(
      "iWOAW Pink Paper Plane Challenge 2026: dünya 1.liği, en büyük sanat eseri (proje koordinatörü, ÇOMÜ Havacılık Kulübü)",
      "iWOAW Pink Paper Plane Challenge 2026: 1st worldwide, largest artwork (project coordinator, ÇOMÜ Aviation Club)"
    ),
    t(
      "TEKNOFEST 2026 Sağlıkta Yapay Zekâ: yaklaşık 1.500 takım arasından finalist, finalde 16. (ÇOMÜ Binary Health)",
      "TEKNOFEST 2026 AI in Healthcare: finalist out of about 1,500 teams, 16th in the final (ÇOMÜ Binary Health)"
    ),
    t(
      "TSAA Sürdürülebilir Havacılık Hackathonu 2026 (İTÜ, Boeing, THY): finalist (AERO-GUARD)",
      "TSAA Sustainable Aviation Hackathon 2026 (İTÜ, Boeing, THY): finalist (AERO-GUARD)"
    ),
    t(
      "Stellar Hackathon İstanbul 2026 (Constella) ve Monad Blitz İzmir 2026 (NeuralAir): 2.lik",
      "Stellar Hackathon İstanbul 2026 (Constella) and Monad Blitz İzmir 2026 (NeuralAir): 2nd place"
    ),
    t("Red Bull FormulAZ Kampüs 2026: 3.lük", "Red Bull FormulAZ Campus 2026: 3rd place"),
    t(
      "ÇOMÜ Yılın En İyi Teknoloji Kulübü 2025-2026 (başkanı olduğum ÇOMÜ Havacılık Kulübü)",
      "ÇOMÜ Best Technology Club of the Year 2025-2026 (the ÇOMÜ Aviation Club, under my presidency)"
    )
  ],
  extraExperience: [
    {
      title: t("Yapay zekâ model geliştirici", "AI model developer"),
      org: t("ÇOMÜ Binary Health, TEKNOFEST 2026", "ÇOMÜ Binary Health, TEKNOFEST 2026"),
      period: t("2026", "2026"),
      summary: t(
        "TEKNOFEST 2026 Sağlıkta Yapay Zekâ Yarışması için takımın modelini eğittim. Takım finale kaldı ve 16. oldu.",
        "Trained the team's model for the TEKNOFEST 2026 AI in Healthcare Competition. The team reached the final and finished 16th."
      )
    },
    {
      title: t("Hackathon projeleri", "Hackathon projects"),
      org: t("Sui, Monad, Stellar, Solana", "Sui, Monad, Stellar, Solana"),
      period: t("Aralık 2025'ten beri", "Since December 2025"),
      summary: t(
        "13 hackathona katıldım ve Sui, Monad, Stellar ve Solana üzerinde akıllı kontrat projeleri geliştirdim. İkisinde 2. oldum.",
        "Took part in 13 hackathons and built smart-contract projects on Sui, Monad, Stellar and Solana. Placed 2nd twice."
      )
    }
  ],
  education: {
    school: t("Çanakkale Onsekiz Mart Üniversitesi", "Çanakkale Onsekiz Mart University"),
    degree: t("Bilgisayar Mühendisliği", "Computer Engineering"),
    period: t("2023 – 2027 (beklenen)", "2023 – 2027 (expected)")
  },
  courses: [
    t("SHGM onaylı İHA-0/İHA-1 pilot lisansı", "DGCA-certified UAV-0/UAV-1 pilot licence"),
    t("Cisco CCNA: Introduction to Networks, CyberOps Associate", "Cisco CCNA: Introduction to Networks, CyberOps Associate"),
    t("Cisco Introduction to Cybersecurity, Linux Unhatched", "Cisco Introduction to Cybersecurity, Linux Unhatched"),
    t("UAVET İHA Bakım ve Onarım pilot kursu (Erasmus+)", "UAVET UAV Maintenance and Repair pilot course (Erasmus+)"),
    t("Akbank Siber Güvenlik (tamamlandı)", "Akbank Cyber Security (completed)"),
    t("Udemy: Veri Bilimi ve Makine Öğrenmesi, SQL Server ve Python (devam ediyor)", "Udemy: Data Science and Machine Learning, SQL Server and Python (in progress)"),
    t("Aspire Leaders Program (devam ediyor)", "Aspire Leaders Program (in progress)")
  ],
  languages: t("İngilizce: orta seviye (B1). Ana dilim Türkçe.", "Turkish (native), English (intermediate, B1)"),
  projects: [
    { slug: "neuralair", note: t("Monad Blitz İzmir 2.liği; Colosseum Frontier", "2nd place at Monad Blitz İzmir; Colosseum Frontier") },
    { slug: "constella", note: t("Stellar Hackathon İstanbul 2.liği", "2nd place at Stellar Hackathon İstanbul") },
    { slug: "aero-guard", note: t("TSAA Sürdürülebilir Havacılık Hackathonu finalisti", "Finalist, TSAA Sustainable Aviation Hackathon") },
    { slug: "teknofest-health-ai", note: t("TEKNOFEST 2026 finalisti, finalde 16.", "TEKNOFEST 2026 finalist, 16th in the final") },
    { slug: "crossline", note: t("Dev3pack Solana Hackathon ve Solana Perps Hackathon", "Dev3pack Solana Hackathon and Solana Perps Hackathon") },
    { slug: "riverair", note: t("Stellar Pro Hackathon", "Stellar Pro Hackathon") },
    { slug: "unpromptable", note: t("Monad Blitz İstanbul @42", "Monad Blitz İstanbul @42") },
    { slug: "comu-havacilik-site", note: t("ÇOMÜ Havacılık Kulübü onur belgesi", "Certificate of honour from the ÇOMÜ Aviation Club") },
    { slug: "aura-ai", note: t("BTK Akademi Ankara AI Hackathon", "BTK Akademi Ankara AI Hackathon") },
    { slug: "tak" }
  ] as { slug: string; note?: LocalizedText }[]
};
