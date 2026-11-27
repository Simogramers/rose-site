/* ==========================================================
   ROSE WEBSITE — CENTRAL CONFIGURATION (EN + TR)
   Edit texts, captions, letter and proposal ONLY in this file.
   Languages: "en" (English) and "tr" (Türkçe)
   ========================================================== */

const SITE_CONFIG = {
  recipientName: "Dicle Sönmez",
  displayName: "Rose",
  nickname: "Kızım, Prensesim",

  /* Language shown first. The visitor can switch with the EN | TR button. */
  defaultLang: "tr",
  languages: ["tr", "en"],

  /* ---------- Images (relative paths) ---------- */
  images: {
    hero: "img/hero/dicle-hero.webp",
    heroAlt: "Portrait of Dicle",
    portrait: "img/details/dicle-detail-01.webp",
    portraitAlt: "Editorial portrait of Dicle",
    detail2: "img/details/dicle-detail-02.webp",
    rose: "img/flowers/red-rose.webp",
    roseAlt: "A red rose",
    ring: "img/proposal/engagement-ring.svg"
  },

  /* ---------- Gallery: 12 photos + 3 videos ----------
     type: "photo" or "video"
     size: "large" | "tall" | "wide" | "square"
     poster: cover image for videos
     caption: leave "" for no caption                      */
  gallery: [
    { type: "photo", src: "img/gallery/dicle-01.webp", size: "large",
      caption: { en: "A little moment of beauty.", tr: "Küçük bir güzellik anı." } },
    { type: "photo", src: "img/gallery/dicle-02.webp", size: "tall",
      caption: { en: "", tr: "" } },
    { type: "photo", src: "img/gallery/dicle-03.webp", size: "square",
      caption: { en: "", tr: "" } },
    { type: "video", src: "img/gallery/video-01.mp4", poster: "img/gallery/video-01.webp", size: "tall",
      caption: { en: "", tr: "" } },
    { type: "photo", src: "img/gallery/dicle-04.webp", size: "wide",
      caption: { en: "A rose in her own world.", tr: "Kendi dünyasında bir gül." } },
    { type: "photo", src: "img/gallery/dicle-05.webp", size: "square",
      caption: { en: "", tr: "" } },
    { type: "photo", src: "img/gallery/dicle-06.webp", size: "tall",
      caption: { en: "", tr: "" } },
    { type: "video", src: "img/gallery/video-02.mp4", poster: "img/gallery/video-02.webp", size: "wide",
      caption: { en: "", tr: "" } },
    { type: "photo", src: "img/gallery/dicle-07.webp", size: "large",
      caption: { en: "Some moments deserve to stay.", tr: "Bazı anlar kalıcı olmayı hak eder." } },
    { type: "photo", src: "img/gallery/dicle-08.webp", size: "square",
      caption: { en: "", tr: "" } },
    { type: "photo", src: "img/gallery/dicle-09.webp", size: "tall",
      caption: { en: "", tr: "" } },
    { type: "photo", src: "img/gallery/dicle-10.webp", size: "wide",
      caption: { en: "", tr: "" } },
    { type: "video", src: "img/gallery/video-03.mp4", poster: "img/gallery/video-03.webp", size: "square",
      caption: { en: "", tr: "" } },
    { type: "photo", src: "img/gallery/dicle-11.webp", size: "tall",
      caption: { en: "", tr: "" } },
    { type: "photo", src: "img/gallery/dicle-12.webp", size: "large",
      caption: { en: "", tr: "" } }
  ],

  /* ---------- Texts ---------- */
  text: {

    en: {
      nav: { home: "Home", gallery: "Gallery", rose: "Rose", letter: "Letter" },
      footer: "Made with care, for Rose.",

      home: {
        title: "DICLE SÖNMEZ",
        subtitle: "Rose — A name that feels like a flower.",
        nicknameLine: "“Kızım, Prensesim.”",
        cta: "Enter Her World",
        introLead: "Some names carry a certain beauty. Some flowers carry a certain meaning. And sometimes, a name becomes more than just a name.",
        introBody: "A rose has always been a quiet symbol of beauty and elegance. Here, the name Rose and the flower share the same spirit: graceful, memorable, and impossible to overlook.",
        portraitText: "Some portraits do not need many words.",
        panels: [
          { title: "Her Smile", text: "Some smiles are remembered long after the moment has passed." },
          { title: "Her Presence", text: "Presence is quiet. It is felt before it is explained." },
          { title: "Her Uniqueness", text: "No two roses are ever the same." },
          { title: "The Meaning of Rose", text: "A name that feels like a flower, and a flower that feels like a name." }
        ],
        closing: "Every rose has a story.",
        closingButton: "Discover More"
      },

      gallery: {
        title: "The Gallery",
        closing: "Beautiful things deserve to be remembered.",
        button: "Continue",
        close: "Close",
        prev: "Previous",
        next: "Next"
      },

      about: {
        title: "The Beauty of Rose",
        lead: "Rose is more than a name here. It is a symbol of beauty, elegance, and something that remains unforgettable.",
        languageTitle: "A Rose Has Its Own Language",
        meanings: [
          { title: "Beauty", text: "The kind that does not need to announce itself." },
          { title: "Passion", text: "A quiet warmth, deep red and unhurried." },
          { title: "Elegance", text: "Grace in the smallest of details." },
          { title: "Devotion", text: "Something steady, meant to last." }
        ],
        closing: "“Kızım, Prensesim.”",
        button: "One Last Thing"
      },

      letter: {
        title: "A Letter for You",
        openButton: "Open Your Letter",
        hint: "Tap the envelope.",
        greeting: "Dear Dicle,",
        paragraphs: [
          "I wanted to make something beautiful for you, and a rose felt like the right place to begin.",
          "Rose is more than a name here. A red rose carries beauty, elegance, and something unforgettable, and that is how I wanted this small gift to feel.",
          "Kızım, Prensesim, I hope these pages bring you a quiet smile. There is nothing you need to say or do in return. This is simply something made with care, appreciation, and warm feelings."
        ],
        closingWord: "With warmth,",
        signature: "Someone who wanted to make something beautiful for you.",
        button: "Continue"
      },

      proposal: {
        question: "Will You Marry Me?",
        subtitle: "Rose, you will always be a beautiful name to me.",
        yes: "Yes, I will ❤️",
        think: "Let me think about it",
        celebrationMessage: "Then let this moment become a beautiful beginning.",
        celebrationSign: "With all my warmth.",
        thinkMessage: "Take all the time you need. A meaningful answer should always be your own.",
        back: "Return to the question"
      }
    },

    tr: {
      nav: { home: "Ana Sayfa", gallery: "Galeri", rose: "Rose", letter: "Mektup" },
      footer: "Rose için özenle yapıldı.",

      home: {
        title: "DICLE SÖNMEZ",
        subtitle: "Rose — Bir çiçek gibi duran bir isim.",
        nicknameLine: "“Kızım, Prensesim.”",
        cta: "Onun Dünyasına Gir",
        introLead: "Bazı isimler kendine has bir güzellik taşır. Bazı çiçekler kendine has bir anlam. Ve bazen bir isim, sadece bir isimden fazlası olur.",
        introBody: "Gül, her zaman güzelliğin ve zarafetin sessiz bir simgesi oldu. Burada Rose ismi ve çiçek aynı ruhu paylaşıyor: zarif, akılda kalan ve göz ardı edilemeyen.",
        portraitText: "Bazı portrelerin çok söze ihtiyacı yoktur.",
        panels: [
          { title: "Gülüşü", text: "Bazı gülüşler, an geçtikten çok sonra bile hatırlanır." },
          { title: "Varlığı", text: "Varlık sessizdir. Açıklanmadan önce hissedilir." },
          { title: "Biricikliği", text: "İki gül asla birbirinin aynısı değildir." },
          { title: "Rose’un Anlamı", text: "Çiçek gibi duran bir isim ve isim gibi duran bir çiçek." }
        ],
        closing: "Her gülün bir hikâyesi vardır.",
        closingButton: "Keşfetmeye Devam Et"
      },

      gallery: {
        title: "Galeri",
        closing: "Güzel şeyler hatırlanmayı hak eder.",
        button: "Devam",
        close: "Kapat",
        prev: "Önceki",
        next: "Sonraki"
      },

      about: {
        title: "Rose’un Güzelliği",
        lead: "Burada Rose, bir isimden fazlası. Güzelliğin, zarafetin ve unutulmayan bir şeyin simgesi.",
        languageTitle: "Bir Gülün Kendi Dili Vardır",
        meanings: [
          { title: "Güzellik", text: "Kendini duyurmaya ihtiyaç duymayan türden." },
          { title: "Tutku", text: "Sessiz bir sıcaklık; derin kırmızı, telaşsız." },
          { title: "Zarafet", text: "En küçük ayrıntıdaki incelik." },
          { title: "Bağlılık", text: "Kalıcı olması için kurulmuş, sağlam bir duygu." }
        ],
        closing: "“Kızım, Prensesim.”",
        button: "Son Bir Şey"
      },

      letter: {
        title: "Senin İçin Bir Mektup",
        openButton: "Mektubunu Aç",
        hint: "Zarfa dokun.",
        greeting: "Sevgili Dicle,",
        paragraphs: [
          "Senin için güzel bir şey yapmak istedim ve bir gül, başlamak için doğru yer gibi geldi.",
          "Burada Rose bir isimden fazlası. Kırmızı bir gül güzelliği, zarafeti ve unutulmayan bir şeyi taşır; bu küçük hediyenin de öyle hissettirmesini istedim.",
          "Kızım, Prensesim, umarım bu sayfalar sana sessiz bir gülümseme getirir. Karşılığında söylemen ya da yapman gereken hiçbir şey yok. Bu, özenle, takdirle ve sıcak duygularla hazırlanmış küçük bir şey."
        ],
        closingWord: "Sıcaklıkla,",
        signature: "Senin için güzel bir şey yapmak isteyen biri.",
        button: "Devam"
      },

      proposal: {
        question: "Benimle Evlenir Misin?",
        subtitle: "Rose, benim için her zaman güzel bir isim olacaksın.",
        yes: "Evet, evlenirim ❤️",
        think: "Biraz düşünmem lazım",
        celebrationMessage: "O zaman bu an güzel bir başlangıca dönüşsün.",
        celebrationSign: "Tüm sıcaklığımla.",
        thinkMessage: "İhtiyacın olan tüm zamanı al. Anlamlı bir cevap her zaman sana ait olmalı.",
        back: "Soruya dön"
      }
    }
  }
};
