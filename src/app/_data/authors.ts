export type AuthorBook = {
  slug: string;
  title: string;
  subtitle: string;
  cover: string;
  year: string;
  genre: string;
  featured?: boolean;
  description?: string;
  descriptionEn?: string;
  publisher?: string;
  language?: string;
  isbn?: string;
  pages?: string;
  printUrl?: string;
  readerUrl?: string;
  audioUrl?: string;
  sampleUrl?: string;
  reader?: {
    chapterCount: number;
    estimatedReadTime: string;
    format: string;
  };
  audio?: {
    narrator: string;
    duration: string;
    chapters: number;
  };
};

export type AuthorArticle = {
  title: string;
  date: string;
  image?: string;
  href: string;
};

export type AuthorEvent = {
  title: string;
  date: string;
  place: string;
  type: string;
  href?: string;
};

export type AuthorProfile = {
  slug: string;
  name: string;
  domain?: string;
  role: string;
  heroImage: string;
  heroQuote: string;
  bio: string;
  portraitSecondary: string;
  books: AuthorBook[];
  articles: AuthorArticle[];
  events: AuthorEvent[];
};

export const authors: AuthorProfile[] = [
  {
    slug: "figen-yavuz",
    name: "Figen Yavuz",
    domain: "figenyavuz.com",
    role: "Yazar",
    heroImage: "/bir_sifaci_png.png",
    heroQuote: "Bazı yolculuklar insanı kendine götürür.",
    bio: "Yazmak, benim için hayata yeniden bağ kurmanın bir yolu. İnsan hikâyelerini, iyileşmenin sessiz ama derin dönüşümünü ve içimizdeki gücü anlatmayı seviyorum.",
    portraitSecondary: "/bir_sifaci_png.png",
    books: [
      {
        slug: "bir-sifacinin-kanadi",
        title: "Bir Şifacının Kanadı",
        subtitle: "İnsanın Kendine Dönüş Yolculuğu",
        cover: "/bir_sifaci_png.png",
        year: "2026",
        genre: "İçsel Yolculuk",
        featured: true,
        description: "Bazen en derin acılar en güzel kanatları büyütür. Bir insanın kendini yeniden keşfetmesine uzanan bir yolculuk.",
        descriptionEn: "Sometimes the deepest pain grows the most beautiful wings. A journey of rediscovering oneself.",
        publisher: "22 Yayınevi",
        language: "Türkçe",
        printUrl: "https://wa.me/905532419397?text=Bir%20%C5%9Eifac%C4%B1n%C4%B1n%20Kanad%C4%B1%20bas%C4%B1l%C4%B1%20kitab%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
        readerUrl: "/oku/bir-sifacinin-kanadi",
        audioUrl: "/dinle/bir-sifacinin-kanadi",
        sampleUrl: "/oku/bir-sifacinin-kanadi",
        reader: {
          chapterCount: 85,
          estimatedReadTime: "~ 1 sa 16 dk",
          format: "EPUB",
        },
        audio: {
          narrator: "Elif",
          duration: "2:21:17",
          chapters: 85,
        },
      },
    ],
    articles: [],
    events: [],
  },
];

export function getAuthor(slug: string) {
  return authors.find((author) => author.slug === slug);
}
