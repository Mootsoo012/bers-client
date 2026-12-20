export const categories = [
  {
    name: "Цагаачлал & Хууль, бодлого",
    english: "Law & Policy",
    slug: "law-policy",
    description:
      "Виз, green card, иргэншил, бодлогын өөрчлөлт, ICE-тэй холбоотой мэдээ.",
    descriptionEn:
      "Visas, green cards, citizenship, policy changes, and news involving ICE.",
  },
  {
    name: "Бизнес & Ажил эрхлэлт",
    english: "Entrepreneurship",
    slug: "entrepreneurship",
    description:
      "LLC/EIN, татвар, зээл, ажлын байрны зах зээлтэй холбоотой мэдээлэл.",
    descriptionEn: "LLCs and EINs, taxes, loans, and the job market.",
  },
  {
    name: "Боловсрол",
    english: "Higher Education",
    slug: "education",
    description:
      "Их сургуулийн элсэлт, тэтгэлэг, оюутны виз (F-1/OPT), сургалтын зээл.",
    descriptionEn:
      "College admissions, scholarships, student visas (F-1/OPT), and student loans.",
  },
  {
    name: "Эрүүл мэнд",
    english: "Health",
    slug: "health",
    description:
      "Эрүүл мэндийн даатгал, эмнэлгийн систем, яаралтай тусламж зэрэгтэй холбоотой мэдээлэл.",
    descriptionEn: "Health insurance, the medical system, and emergency care.",
  },
  {
    name: "Нийгэм & Хамт олон",
    english: "Community/Society",
    slug: "community",
    description:
      "Хот тус бүрийн Монголчуудын арга хэмжээтэй холбоотой мэдээлэл.",
    descriptionEn: "Events for Mongolians in cities across the United States.",
  },
  {
    name: "Монгол & Дэлхийн мэдээ",
    english: "Homeland/World News",
    slug: "homeland-world",
    description: "Эх орны онцлох мэдээ мэдээллийг товчхон хүргэнэ.",
    descriptionEn: "A short briefing of news from Mongolia and the world.",
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((item) => item.slug === slug);
}
