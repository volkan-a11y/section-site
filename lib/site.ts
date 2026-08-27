export const site = {
  name: "SECTION",
  tagline: "Kurumunuz için uçtan uca dijital çözümler",
  description:
    "SECTION; strateji, tasarım ve yazılım geliştirmeyi tek bir ekipte birleştirerek kurumların dijital dönüşümüne eşlik eder.",
  email: "info@section.com.tr",
  phone: "+90 (212) 000 00 00",
  address: "İstanbul, Türkiye",
  nav: [
    { href: "#hizmetler", label: "Hizmetler" },
    { href: "#hakkimizda", label: "Hakkımızda" },
    { href: "#surec", label: "Sürecimiz" },
    { href: "#iletisim", label: "İletişim" }
  ]
} as const;

export const services = [
  {
    icon: "Layout",
    title: "Kurumsal Web Siteleri",
    description:
      "Markanızı doğru anlatan, hızlı ve erişilebilir kurumsal siteler tasarlar ve geliştiririz."
  },
  {
    icon: "Code",
    title: "Yazılım Geliştirme",
    description:
      "İş süreçlerinize özel web ve mobil uygulamaları modern teknolojilerle hayata geçiririz."
  },
  {
    icon: "PenTool",
    title: "Marka ve Arayüz Tasarımı",
    description:
      "Kullanıcı araştırmasından tasarım sistemine kadar bütüncül bir arayüz deneyimi kurgularız."
  },
  {
    icon: "LineChart",
    title: "Dijital Danışmanlık",
    description:
      "Teknoloji yol haritanızı belirler, doğru yatırımı doğru zamanda yapmanıza yardımcı oluruz."
  },
  {
    icon: "ShieldCheck",
    title: "Bakım ve Destek",
    description:
      "Yayına aldığımız ürünleri izler, güvenlik güncellemelerini ve iyileştirmeleri sürdürürüz."
  },
  {
    icon: "Gauge",
    title: "Performans ve SEO",
    description:
      "Sayfa hızından teknik SEO'ya kadar ölçülebilir iyileştirmelerle görünürlüğünüzü artırırız."
  }
] as const;

export const steps = [
  {
    title: "Keşif",
    description:
      "İhtiyaçlarınızı, hedef kitlenizi ve mevcut altyapınızı birlikte analiz ederiz."
  },
  {
    title: "Tasarım",
    description:
      "Akışları ve arayüzleri prototipe döker, onayınızla birlikte netleştiririz."
  },
  {
    title: "Geliştirme",
    description:
      "Kısa döngülerle geliştirir, her adımda çalışan bir sürümü sizinle paylaşırız."
  },
  {
    title: "Yayın ve Destek",
    description:
      "Ürünü yayına alır, ölçümler ve geri bildirimlerle iyileştirmeye devam ederiz."
  }
] as const;

export const stats = [
  { value: "10+", label: "Yıllık deneyim" },
  { value: "80+", label: "Tamamlanan proje" },
  { value: "30+", label: "Kurumsal müşteri" },
  { value: "%98", label: "Müşteri memnuniyeti" }
] as const;
