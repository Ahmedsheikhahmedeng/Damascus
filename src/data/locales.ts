export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sam-monografi.tr';

export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export type Locale = 'tr' | 'en' | 'ar';

export const LOCALES: readonly Locale[] = ['tr', 'en', 'ar'] as const;

export function localeFromPath(pathname: string): Locale {
  if (pathname === '/en' || pathname.startsWith('/en/')) return 'en';
  if (pathname === '/ar' || pathname.startsWith('/ar/')) return 'ar';
  return 'tr';
}

export function localePrefix(locale: Locale): string {
  return locale === 'tr' ? '' : `/${locale}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const clean = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
  const normalized = clean.endsWith('/') ? clean : `${clean}/`;
  if (target === 'tr') return normalized;
  return normalized === '/' ? `/${target}/` : `/${target}${normalized}`;
}

export type PlateChapter = {
  slug: string;
  gate: string;
  title: string;
  location: string;
  era: string;
  discipline: string;
  elevation: string;
  summary: string;
  metaDescription: string;
  cover: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  detailPlate: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
    ratioTitle: string;
    ratioNotes: string[];
  };
  body: { heading: string; text: string }[];
  details: { label: string; value: string }[];
  placeholder?: boolean;
};

export type AnatomyStage = {
  code: string;
  name: string;
  subtitle: string;
  description: string;
  ratio: string;
  material: string;
};

export type LocaleBundle = {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  brand: string;
  subtitle: string;
  role: string;
  description: string;
  email: string;
  url: string;
  coordinates: string;
  altitude: string;
  altitudeLabel: string;
  studioName: string;
  sunPrefix: string;
  nav: {
    ariaLabel: string;
    mobileAriaLabel: string;
    atlas: string;
    about: string;
    home: string;
    aboutFull: string;
    contact: string;
    menu: string;
    close: string;
    langSwitcherLabel: string;
  };
  hero: {
    stampCode: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    mediaAria: string;
    mediaAlt: string;
    captionLeft: string;
    cursorLabel: string;
  };
  statement: {
    label: string;
    headline: string;
    text: string;
  };
  anatomy: {
    eyebrow: string;
    title: string;
    planHeadLeft: string;
    planHeadRight: string;
    planFootLeft: string;
    planFootRight: string;
    planAriaLabel: string;
    svgLabels: [string, string, string];
    materialPrefix: string;
    stages: AnatomyStage[];
  };
  atlas: {
    title: string;
    sub: string;
  };
  craft: {
    mediaAria: string;
    mediaAlt: string;
    captionLeft: string;
    cursorLabel: string;
    title: string;
    lead: string;
    cta: string;
    facts: { value: string; label: string }[];
  };
  plate: {
    platePrefix: string;
    specLocation: string;
    specEra: string;
    specDiscipline: string;
    techRecord: string;
    nextAria: string;
    nextLabel: string;
  };
  about: {
    titleMeta: string;
    descriptionMeta: string;
    eyebrow: string;
    title: string;
    lead: string;
    imageAlt: string;
    captionLeft: string;
    captionRight: string;
    blocks: { heading: string; text: string }[];
    ctaEmail: string;
    ctaHome: string;
  };
  footer: {
    gatesHeading: string;
    gatesList: string[];
    platesHeading: string;
    monographHeading: string;
    colophonLink: string;
    note: string;
  };
  chapters: PlateChapter[];
};

const tr: LocaleBundle = {
  locale: 'tr',
  dir: 'ltr',
  brand: 'ŞAM',
  subtitle: 'Taş, Avlu ve Yedi Kapı',
  role: 'Şam mimari ve zanaat monografisi',
  description:
    'Şam’ın ablak taş işçiliğini, bahra havuzlu iç avlularını, eyvan gölgelerini ve sedef zanaatını inceleyen mimari monografi.',
  email: 'iletisim@sam-monografi.tr',
  url: SITE_URL,
  coordinates: '33°30′39″K 36°18′24″D',
  altitude: '692 m',
  altitudeLabel: 'RAKIM 692 m',
  studioName: 'Şam Mimarlık Arşivi',
  sunPrefix: 'GÜNEŞ',
  nav: {
    ariaLabel: 'Ana gezinme',
    mobileAriaLabel: 'Mobil gezinme',
    atlas: 'Yapı Atlası',
    about: 'Monografi',
    home: 'Ana Sayfa',
    aboutFull: 'Monografi ve Kolofon',
    contact: 'İletişim',
    menu: 'Menü',
    close: 'Kapat',
    langSwitcherLabel: 'Dil seçimi',
  },
  hero: {
    stampCode: 'MONOGRAFİ 01',
    lead: 'Hauran bazaltı ve kireçtaşıyla örülen Şam avlularının ışık, su ve gölge düzenini inceleyen dijital mimari monografi.',
    ctaPrimary: 'Yapı Atlasını İncele',
    ctaSecondary: 'Monografi Notları',
    mediaAria: 'Yapı Atlasını Aç: Ablak Avlu ve Su Aynası',
    mediaAlt: 'Sabah ışığında Eski Şam kireçtaşı kemerli revak dizisi ve koyu taş avlu zemini',
    captionLeft: 'ESKİ ŞAM / REVAK VE AVLU',
    cursorLabel: 'Levha 01',
  },
  statement: {
    label: 'İÇE DÖNÜK MİMARİ',
    headline: 'Dış sokağa sağır taş duvarlar dönen Şam evi, gökyüzünü ve sesi yalnızca merkezdeki avluya toplar.',
    text: 'Siyah volkanik bazalt ile açık renkli kireçtaşının nöbetleşe örülmesiyle kurulan ablak cepheler, öğle güneşinin sertliğini kırar. Avlunun tam ortasındaki su havuzu ise sıcak havayı gölgeli eyvanlara taşır.',
  },
  anatomy: {
    eyebrow: 'BAZALT KATMANI / PLAN OKUMASI',
    title: 'Avlunun Anatomisi',
    planHeadLeft: 'KESİT PLANI / 1:100',
    planHeadRight: 'KUZEY / GÜNEY',
    planFootLeft: 'ABLAK: BAZALT / KİREÇTAŞI',
    planFootRight: 'MİKROKLİMA',
    planAriaLabel: 'Şam avlu evi mimari plan şeması: Dehliz giriş koridoru, merkezde sekizgen Bahra su havuzu ve güneyde kuzeye bakan Eyvan',
    svgLabels: ['01 DEHLİZ', '02 BAHRA', '03 EYVAN'],
    materialPrefix: 'MALZEME:',
    stages: [
      {
        code: '01',
        name: 'Dehliz',
        subtitle: 'Kırık eksenli taş eşik',
        description:
          'Sokağın sıcağından ve gürültüsünden koparan kısa, gölgeli geçiş koridoru. İçeriyi doğrudan göstermeyen kırık eksen, avlunun mahremiyetini ilk adımda kurar.',
        ratio: 'Eksen 90°',
        material: 'Hauran bazaltı ve kireç harcı',
      },
      {
        code: '02',
        name: 'Bahra',
        subtitle: 'Avlunun su aynası',
        description:
          'Sekizgen mermer havuz, gökyüzünü avlunun zeminine taşır. Turunç ağacının gölgesiyle birleşen su yüzeyi, öğle sıcağını buharlaşma serinliğine çevirir.',
        ratio: 'Sekizgen 1:1',
        material: 'Damascene mermeri ve Barada suyu',
      },
      {
        code: '03',
        name: 'Eyvan',
        subtitle: 'Kuzeye açılan yüksek tonoz',
        description:
          'Avlunun güney kenarında yükselip kuzey rüzgarını karşılayan üç yanı kapalı kemerli sofa. Mukarnas taş oymalar ışığı kırarak serin bir gölge odası yaratır.',
        ratio: 'Yükseklik 6.8 m',
        material: 'Ablak taş örgü ve ceviz kafes',
      },
    ],
  },
  atlas: {
    title: 'Yedi Kapı ve Yapı Atlası',
    sub: 'Tarihi sur hattından iç avlu zanaatına uzanan dört temel levha.',
  },
  craft: {
    mediaAria: 'Malzeme levhasını aç: Sedef Kakma ve Kesme Taş',
    mediaAlt: 'Oyma kireçtaşı sütun kaidesi yanında siyah bazalt ve açık mermer geometrik kakmalı Şam avlu zemini',
    captionLeft: 'ZEMİN KAKMASI / BAZALT VE MERMER',
    cursorLabel: 'Levha 03',
    title: 'Kentsel Ölçekten Zanaat Detayına',
    lead: 'Şam’ın yapı geleneği tek bir eksende okunur: sur kapılarının ağır taş kütlesinden ceviz içine gömülen milimetrik sedef yıldızlara kadar aynı oran duygusu sürer.',
    cta: 'Sedef Levhasını Aç',
    facts: [
      { value: '692 m', label: 'Kasyun eteği ortalama rakım' },
      { value: '7', label: 'Eski sur hattındaki tarihi kapı' },
      { value: '2 taş', label: 'Ablak örgü: bazalt ve kireçtaşı' },
      { value: '360°', label: 'Dışa kapalı, avluya dönük plan' },
    ],
  },
  plate: {
    platePrefix: 'LEVHA',
    specLocation: 'KONUM',
    specEra: 'DÖNEM',
    specDiscipline: 'BAŞLIK',
    techRecord: 'TEKNİK KAYIT',
    nextAria: 'Sonraki levha',
    nextLabel: 'SONRAKİ LEVHA',
  },
  about: {
    titleMeta: 'Monografi ve Kolofon',
    descriptionMeta:
      'Şam mimari ve zanaat monografisinin tarihsel kapsamı, ablak taş sözlüğü, saha kayıt yöntemi ve iletişim bilgileri.',
    eyebrow: 'MONOGRAFİ / YÖNTEM VE KOLOFON',
    title: 'Taşı, suyu ve gölgeyi tek bir yapı sözlüğü içinde okumak.',
    lead: 'Bu yayın, Eski Şam surları içindeki konut ve avlu tipolojisini ablak almaşık örgü, bahra havuzu, kuzey eyvanı ve sedef kakma zanaatı ekseninde belgeler.',
    imageAlt: 'Kara bazalt ve kireçtaşı ablak cepheden sokağa uzanan oymalı ceviz şahnişin kafes pencere',
    captionLeft: 'CEPHEDEKİ KAFES / ŞAHNİŞİN',
    captionRight: '33°30′39″K',
    blocks: [
      {
        heading: 'Tarihsel Kapsam',
        text: 'Roma dönemi ızgara sokak dokusu üzerine Emevi, Eyyubi, Memlük ve Osmanlı dönemlerinde katmanlaşan Şam kent merkezi, avlu merkezli iklim mimarisinin kesintisiz laboratuvarıdır.',
      },
      {
        heading: 'Taş ve Su Sözlüğü',
        text: 'Ablak, Hauran ovasının gözenekli siyah bazaltı ile yerel açık renkli kireçtaşının nöbetleşe örülmesini; dehliz sokağı avlu mahremiyetinden ayıran kırık eşiği; bahra ise Barada nehrinden beslenen mermer su aynasını tanımlar.',
      },
      {
        heading: 'Saha Kaydı ve Yayın',
        text: 'Monografide yer alan dört inceleme levhası, cephe ritmi, plan şeması ve malzeme detaylarını aynı ölçek altında toplar. Editoryal kayıt ve yazışmalar Şam Mimarlık Arşivi üzerinden yürütülür.',
      },
    ],
    ctaEmail: 'E-posta Gönder',
    ctaHome: 'Ana Sayfaya Dön',
  },
  footer: {
    gatesHeading: 'Yedi Tarihi Kapı',
    gatesList: [
      'Bâb Şarkî',
      'Bâb Tûmâ',
      'Bâb es-Selâm',
      'Bâb el-Ferâdîs',
      'Bâb el-Câbiye',
      'Bâb es-Sagîr',
      'Bâb Kîsân',
    ],
    platesHeading: 'Levhalar',
    monographHeading: 'Monografi',
    colophonLink: 'Yöntem ve Kolofon',
    note: 'Dizgi: Archivo, Instrument Sans ve IBM Plex Mono. Eski Şam mimari mirası ve taş işçiliği üzerine bağımsız araştırma.',
  },
  chapters: [
    {
      slug: 'ablak-ve-bahra',
      gate: 'Bâb el-Berîd Hattı',
      title: 'Ablak Avlu ve Su Aynası',
      location: 'Eski Şam, Merkez Avlu',
      era: '18. yüzyıl tipolojisi',
      discipline: 'Avlu Düzeni',
      elevation: 'Rakım 692 m',
      summary:
        'Kara Hauran bazaltı ile soluk kireçtaşının nöbetleşe dizildiği avlu cepheleri, merkezdeki sekizgen bahra havuzu etrafında serin bir mikroklima kurar.',
      metaDescription:
        'Eski Şam evlerinde kara bazalt ve açık kireçtaşı ablak örgü ile sekizgen bahra su havuzunun mikroklima düzeni.',
      cover: {
        src: '/images/courtyard-ablak.jpg',
        alt: 'Kara bazalt ve açık kireçtaşı ablak kemerlerle çevrili Şam avlusu, ortasında sekizgen mermer bahra havuzu ve turunç ağacı',
        width: 1376,
        height: 768,
      },
      detailPlate: {
        src: '/images/mashrabiya-kafes.jpg',
        alt: 'Kara bazalt ve kireçtaşı ablak cepheden sokağa ve avluya bakan oymalı ceviz şahnişin kafes pencere',
        width: 1264,
        height: 848,
        caption: 'Üst kat cephesi: ablak taş sıralarından çıkan oymalı ceviz kafes (şahnişin) ışığı süzerek odaya alır.',
        ratioTitle: 'Ölçü ve Oran Notu',
        ratioNotes: [
          'Sıra yüksekliği: 28 cm Hauran bazaltı / 32 cm kireçtaşı',
          'Havuz kotu: avlu döşemesinden 42 cm yükseltilmiş sekizgen mermer kenar',
          'Su beslemesi: Barada kollarından yerçekimiyle serbest akış',
        ],
      },
      body: [
        {
          heading: 'Bağlam',
          text: 'Dış sokaklara neredeyse penceresiz bir sağır duvar sunan geleneksel Şam evi, tüm mimari zenginliğini içeride saklar. Sokak gürültüsü kalın taş duvarın dışında kalırken ışık yalnızca tepeden avluya iner.',
        },
        {
          heading: 'Taşın İki Rengi',
          text: 'Güneydeki Hauran bölgesinden gelen gözenekli siyah bazalt ile yöresel açık sarımtırak kireçtaşı sıra sıra örülür. Ablak adı verilen bu teknik, yalnızca görsel ritim değil, yapısal yük dağılımı ve ısıl denge sağlar.',
        },
        {
          heading: 'Su ve Turunç',
          text: 'Avlunun ortasındaki alçak mermer havuz, Barada nehrinin kollara ayrılan eski su kanallarıyla beslenir. Yanındaki turunç ağacı öğle güneşini süzerek avlu taşlarına net geometrik gölgeler düşürür.',
        },
        {
          heading: 'Ölçü ve Kalıcılık',
          text: 'Zemindeki bazalt ve mermer döşeme, yağış ve yıkama suyunu havuz çevresindeki süzgeç taşlarına yönlendirecek hafif bir eğimle döşenir. Her katman ısıyı ve suyu aynı düzende dengeler.',
        },
      ],
      details: [
        { label: 'Yapısal teknik', value: 'Ablak almaşık taş örgü' },
        { label: 'Odak elemanı', value: 'Sekizgen mermer bahra' },
        { label: 'Yönelim', value: 'İçe dönük avlu ekseni' },
        { label: 'Üst kat çıkması', value: 'Ceviz kafesli şahnişin' },
      ],
      placeholder: true,
    },
    {
      slug: 'eyvan-tonozu',
      gate: 'Kuzey Bakışlı Eksen',
      title: 'Eyvan ve Mukarnas Gölge',
      location: 'El-Azm ve Eski Konaklar',
      era: '1749 geleneği',
      discipline: 'Kemer ve Tonoz',
      elevation: 'Açıklık 5.4 m',
      summary:
        'Üç yanı taş duvarla çevrili yüksek kemerli eyvan, mukarnas nişleri ve kafesli ahşap pencereleriyle yaz sıcağında doğal hava akımı üretir.',
      metaDescription:
        'Şam konaklarında kuzeye açılan sivri kemerli eyvan, mukarnas taş oymalar ve doğal gölgeli oturma mekanı incelemesi.',
      cover: {
        src: '/images/eyvan-vault.jpg',
        alt: 'Mukarnas oymalı kireçtaşı kemeri, siyah beyaz ablak duvarları ve derininde güneş ışığının düştüğü avlu havuzunu çerçeveleyen eyvan',
        width: 896,
        height: 1200,
      },
      detailPlate: {
        src: '/images/emeviler-revak.jpg',
        alt: 'Sabah ışığında Eski Şam kireçtaşı kemerli revak dizisi ve koyu taş avlu zemini',
        width: 1264,
        height: 848,
        caption: 'Revak ritmi: arka arkaya dizilen taş kemerler doğrudan güneş açısını yumuşatır.',
        ratioTitle: 'Kemer ve Tonoz Kesiti',
        ratioNotes: [
          'İç açıklık: 5.4 m taş kemer, 6.8 m mukarnas taç yüksekliği',
          'Yönelim: avlunun güney kanadından doğrudan kuzeye bakış',
          'Eşik farkı: avlu zemininden tek basamak (18 cm) yüksek seki',
        ],
      },
      body: [
        {
          heading: 'Bağlam',
          text: 'Sıcak mevsimde evin ana oturma alanı olan eyvan, daima avlunun güney kanadına yerleştirilerek sırtını öğle güneşine döner ve kuzeyden gelen serin esintiyi içine çeker.',
        },
        {
          heading: 'Işığın Kırılması',
          text: 'Yüksek sivri kemerin içindeki mukarnas taş dizileri tek bir sert parlamayı onlarca yumuşak yarı gölgeye böler. Alt kotta yer alan kafesli ahşap kepenkler içeriye süzülen rüzgarı ayarlar.',
        },
        {
          heading: 'Mekansal Sonuç',
          text: 'Mermer döşeli zemin ile yüksek tonoz arasındaki sıcaklık farkı, mekanik hiçbir araç olmadan sürekli bir dikey hava dolaşımı kurar.',
        },
        {
          heading: 'Eşik Kotu',
          text: 'Avlu döşemesinden bir basamak yükseltilen eyvan platformu, su serinliğinin doğrudan ayak seviyesinden geçmesine izin verirken taş kemer gölgesini kesintisiz korur.',
        },
      ],
      details: [
        { label: 'Örtü sistemi', value: 'Sivri taş kemer ve mukarnas' },
        { label: 'Zemin', value: 'Geometrik mermer ve bazalt kakma' },
        { label: 'İklim işlevi', value: 'Doğal serinletici rüzgar odası' },
        { label: 'Kemer yüksekliği', value: 'Yaklaşık 6.8 m iç tonoz' },
      ],
      placeholder: true,
    },
    {
      slug: 'sedef-ve-bazalt',
      gate: 'Zanaat Atölyeleri',
      title: 'Sedef Kakma ve Kesme Taş',
      location: 'El-Kaymeriyye Çevresi',
      era: 'Süregelen zanaat',
      discipline: 'Malzeme Detayı',
      elevation: 'Ölçek 1:1',
      summary:
        'Ceviz ağacı içine el ile yerleştirilen sedef yıldız geometrisi, aynı kentin gözenekli siyah bazalt blokuyla yan yana tek bir malzeme sözlüğü kurar.',
      metaDescription:
        'Şam zanaatında ceviz üzerine el işçiliği sedef geometrik kakma ile gözenekli Hauran bazaltı arasındaki malzeme dengesi.',
      cover: {
        src: '/images/sedef-craft.jpg',
        alt: 'Açık kireçtaşı tezgah üzerinde gözenekli siyah bazalt taş blok ile yan yana duran ceviz ve sedef geometrik kakma pano',
        width: 896,
        height: 1200,
      },
      detailPlate: {
        src: '/images/mermer-doseme.jpg',
        alt: 'Geometrik yıldız motifli bazalt ve mermer taş avlu döşemesi detayı',
        width: 1264,
        height: 848,
        caption: 'Aynı on iki köşeli yıldız geometrisi ahşap panodan taş döşemeye ölçek değiştirerek taşınır.',
        ratioTitle: 'Malzeme İşleme Detayı',
        ratioNotes: [
          'Yıldız bölünmesi: 12 ve 16 köşeli geçme poligon kurgusu',
          'Ahşap gövde: fırınlanmış Şam cevizi ve limon ağacı çıta',
          'Taş eşlikçisi: gözenekli Hauran volkanik bazalt bloku',
        ],
      },
      body: [
        {
          heading: 'Bağlam',
          text: 'Şam iç mekanlarında taşın ağır kütlesi, ahşap ve sedef işçiliğinin ince yüzey geometrisiyle dengelenir. Kaba gözenekli bazalt ne kadar matsa, ince kesilmiş sedef o kadar ışığı yakalar.',
        },
        {
          heading: 'Yıldız Geometrisi',
          text: 'On iki ve on altı köşeli poligonlar, tutkal yerine geçme çıtalar ve ince şerit kakmalarla bir araya getirilir. Her sedef parçası doğal kıvrımına göre eğelenerek ahşap yuvaya gömülür.',
        },
        {
          heading: 'Malzeme Diyaloğu',
          text: 'Kaba taş blok ile parlak sedef levha arasındaki karşıtlık, kentin bütün mimarisini özetler: dışarıda dayanıklı volkanik taş, içeride sabırlı yüzey zanaatı.',
        },
        {
          heading: 'Işıkla Okuma',
          text: 'Avlu pencerelerinden yan açıyla düşen gün ışığı, ahşap çıta damarlarını mat bırakırken sedef yüzeylerden tek tek yansıyarak duvar panolarına saatlik bir hareket katar.',
        },
      ],
      details: [
        { label: 'Ahşap', value: 'Kurutulmuş ceviz ve limon ağacı' },
        { label: 'Kakma', value: 'Doğal sedef ve kemik şeritler' },
        { label: 'Eşlikçi taş', value: 'Gözenekli Hauran bazaltı' },
        { label: 'Motif sistemi', value: 'On iki köşeli yıldız geçme' },
      ],
      placeholder: true,
    },
    {
      slug: 'bab-tuma-gecidi',
      gate: 'Bâb Tûmâ',
      title: 'Surlar ve Akşam Kemeri',
      location: 'Kuzeydoğu Sur Hattı',
      era: 'Roma temel, Eyyubi kemer',
      discipline: 'Kentsel Geçit',
      elevation: 'Sur Hattı 33.51°K',
      summary:
        'Gün batımında koyu taş kemerlerin altında yakılan tek bir pirinç fener, taş döşeli dar sokağın iki yakasındaki ablak dokuyu görünür kılar.',
      metaDescription:
        'Eski Şam surlarının Bâb Tûmâ kuzeydoğu geçidinde siyah beyaz kemer taşları, gölgeli sokak kesiti ve akşam feneri.',
      cover: {
        src: '/images/bab-tuma-gate.jpg',
        alt: 'Alacakaranlıkta siyah bazalt ve kireçtaşı taş kemerin altındaki tonozlu geçit ve ortasında asılı yanan pirinç fener',
        width: 1264,
        height: 848,
      },
      detailPlate: {
        src: '/images/emeviler-revak.jpg',
        alt: 'Sabah ışığında Eski Şam kireçtaşı kemerli revak dizisi ve koyu taş avlu zemini',
        width: 1264,
        height: 848,
        caption: 'Kapıdan iç aksa ilerledikçe dar sokaklar geniş kireçtaşı revaklara ve açık avlulara açılır.',
        ratioTitle: 'Kentsel Geçit Kesiti',
        ratioNotes: [
          'Kemer örgü: almaşık siyah bazalt ve kireçtaşı kilit taşları',
          'Sokak genişliği: gölgeli yaya geçişi için dar 2.8 m kesit',
          'Zemin: yağmur oluklu el yontması bazalt parke döşeme',
        ],
      },
      body: [
        {
          heading: 'Bağlam',
          text: 'Eski Şam’ı çevreleyen surların yedi tarihi kapısı, kentin dış dünyayla kurduğu eşikleri tanımlar. Kapıdan içeri adım atıldığında sokak genişliği daralır ve gölge oranı birden yükselir.',
        },
        {
          heading: 'Taş Kemer ve Fener',
          text: 'Alternatif siyah ve beyaz taş kilit taşlarından örülen kemer, geçidin üzerindeki üst kat odalarını taşır. Akşam saatlerinde kemerin altında sarkan pirinç fener zemindeki bazalt parke taşlarını sıcak bir sarıya boyar.',
        },
        {
          heading: 'Kentsel Akış',
          text: 'Dar geçitler rüzgar tünelleri gibi çalışarak güneş çekildikten sonra kentin içindeki birikmiş ısıyı sur dışına atar.',
        },
        {
          heading: 'Katmanlı Süreklilik',
          text: 'Roma temelli sur hattının üzerine Eyyubi ve Osmanlı dönemlerinde eklenen kemerler, aynı bazalt ve kireçtaşı ocağından çıkarılan bloklarla yüzyıllar boyunca onarılmıştır.',
        },
      ],
      details: [
        { label: 'Kapı adı', value: 'Bâb Tûmâ kuzeydoğu hattı' },
        { label: 'Aydınlatma', value: 'Delikli pirinç asma fener' },
        { label: 'Döşeme', value: 'El yontması siyah bazalt parke' },
        { label: 'Geçit tipi', value: 'Üstü odalı tonozlu kemer' },
      ],
      placeholder: true,
    },
  ],
};

const en: LocaleBundle = {
  locale: 'en',
  dir: 'ltr',
  brand: 'DAMASCUS',
  subtitle: 'Stone, Courtyard and Seven Gates',
  role: 'Damascus architectural and craft monograph',
  description:
    'An architectural monograph examining Damascus ablaq masonry, octagonal bahra water courts, northern eyvan vaults, and mother-of-pearl inlay.',
  email: 'iletisim@sam-monografi.tr',
  url: `${SITE_URL}/en/`,
  coordinates: '33°30′39″N 36°18′24″E',
  altitude: '692 m',
  altitudeLabel: 'ALT 692 m',
  studioName: 'Damascus Architectural Archive',
  sunPrefix: 'SUN',
  nav: {
    ariaLabel: 'Primary navigation',
    mobileAriaLabel: 'Mobile navigation',
    atlas: 'Atlas',
    about: 'Monograph',
    home: 'Home',
    aboutFull: 'Monograph & Colophon',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    langSwitcherLabel: 'Language',
  },
  hero: {
    stampCode: 'MONOGRAPH 01',
    lead: 'A digital architectural monograph studying the choreography of light, water, and ablaq stone across traditional Damascus courtyard houses.',
    ctaPrimary: 'Explore Architectural Atlas',
    ctaSecondary: 'Monograph Notes',
    mediaAria: 'Open Plate 01: Ablaq Courtyard and Water Basin',
    mediaAlt: 'Early morning sunlight across the limestone arched colonnade and dark stone paving of Old Damascus',
    captionLeft: 'OLD DAMASCUS / ARCADE & COURT',
    cursorLabel: 'Plate 01',
  },
  statement: {
    label: 'INWARD ARCHITECTURE',
    headline: 'Turning blank stone walls to the street, the Damascus house gathers sky, light, and stillness into its central courtyard.',
    text: 'Alternating courses of porous black Hauran basalt and pale local limestone temper midday glare. At the heart of the court, an octagonal marble fountain cools warm air before drawing it into shaded reception alcoves.',
  },
  anatomy: {
    eyebrow: 'BASALT STRATUM / PLAN STUDY',
    title: 'Courtyard Anatomy',
    planHeadLeft: 'SECTION PLAN / 1:100',
    planHeadRight: 'NORTH / SOUTH',
    planFootLeft: 'ABLAQ: BASALT / LIMESTONE',
    planFootRight: 'MICROCLIMATE',
    planAriaLabel: 'Architectural plan diagram of a Damascus courtyard house showing the broken-axis Dehliz entry, octagonal Bahra pool, and north-facing Eyvan',
    svgLabels: ['01 DEHLIZ', '02 BAHRA', '03 EYVAN'],
    materialPrefix: 'MATERIAL:',
    stages: [
      {
        code: '01',
        name: 'Dehliz',
        subtitle: 'Broken-axis stone threshold',
        description:
          'A narrow, cool stone entry corridor turning ninety degrees before opening onto the house. It filters street heat and noise while shielding the courtyard from direct view.',
        ratio: 'Axis 90°',
        material: 'Hauran basalt and lime mortar',
      },
      {
        code: '02',
        name: 'Bahra',
        subtitle: 'Mirror of sky and water',
        description:
          'An octagonal marble basin bringing reflection and gentle evaporative cooling to the flagstones, shaded by bitter orange branches through midday.',
        ratio: 'Octagon 1:1',
        material: 'Damascene marble and Barada water',
      },
      {
        code: '03',
        name: 'Eyvan',
        subtitle: 'High vaulted summer alcove',
        description:
          'Raised along the south edge to face north breezes, this three-walled stone vault fractures harsh sunlight through carved limestone muqarnas.',
        ratio: 'Height 6.8 m',
        material: 'Ablak masonry and walnut lattice',
      },
    ],
  },
  atlas: {
    title: 'Seven Gates & Plate Atlas',
    sub: 'Four architectural plates spanning historic city gates to 1:1 surface craft.',
  },
  craft: {
    mediaAria: 'Open material plate: Sedef Inlay and Dressed Stone',
    mediaAlt: 'Polychrome Damascus marble and black basalt geometric courtyard floor inlay beside a carved limestone column base',
    captionLeft: 'PAVING INLAY / BASALT & MARBLE',
    cursorLabel: 'Plate 03',
    title: 'From City Wall to Joinery',
    lead: 'Damascus building craft follows one unified scale: the structural rhythm of striped gate voussoirs carries down into twelve-pointed mother-of-pearl stars inlaid by hand.',
    cta: 'Open Sedef Plate',
    facts: [
      { value: '692 m', label: 'Average elevation at Mount Qasyoun' },
      { value: '7', label: 'Historic gates along the Old City wall' },
      { value: '2 stones', label: 'Ablaq masonry: basalt and limestone' },
      { value: '360°', label: 'Inward-facing courtyard orientation' },
    ],
  },
  plate: {
    platePrefix: 'PLATE',
    specLocation: 'LOCATION',
    specEra: 'PERIOD',
    specDiscipline: 'DISCIPLINE',
    techRecord: 'TECHNICAL RECORD',
    nextAria: 'Next plate',
    nextLabel: 'NEXT PLATE',
  },
  about: {
    titleMeta: 'Monograph & Colophon',
    descriptionMeta:
      'Scope, historical stratification, ablaq and courtyard glossary, and documentation notes for the Damascus architectural monograph.',
    eyebrow: 'MONOGRAPH / METHOD & COLOPHON',
    title: 'Reading stone, water, and shadow within one structural vocabulary.',
    lead: 'This publication documents residential and courtyard architecture inside Old Damascus through ablaq stone courses, bahra pools, northern eyvans, and walnut sedef craft.',
    imageAlt: 'Upper-story carved walnut mashrabiya bay window projecting from an alternating basalt and limestone ablaq facade',
    captionLeft: 'UPPER FACADE / MASHRABIYA',
    captionRight: '33°30′39″N',
    blocks: [
      {
        heading: 'Historical Stratification',
        text: 'Layered from Roman street grids through Umayyad, Ayyubid, Mamluk, and Ottoman periods, Old Damascus offers an unbroken record of passive courtyard climate engineering.',
      },
      {
        heading: 'Stone & Water Glossary',
        text: 'Ablaq refers to alternating courses of porous black Hauran basalt and pale limestone; dehliz denotes the broken-axis threshold corridor; bahra names the central marble fountain fed by the Barada river.',
      },
      {
        heading: 'Field Record',
        text: 'Each plate pairs elevation proportions with material assembly notes under a unified coordinate index maintained by the Damascus Architectural Archive.',
      },
    ],
    ctaEmail: 'Send Email',
    ctaHome: 'Return to Home',
  },
  footer: {
    gatesHeading: 'Seven Historic Gates',
    gatesList: [
      'Bab Sharqi',
      'Bab Tuma',
      'Bab al-Salam',
      'Bab al-Faradis',
      'Bab al-Jabiya',
      'Bab al-Saghir',
      'Bab Kisan',
    ],
    platesHeading: 'Plates',
    monographHeading: 'Monograph',
    colophonLink: 'Method & Colophon',
    note: 'Set in Archivo, Instrument Sans, and IBM Plex Mono. Independent study of Old Damascus stone masonry and courtyard typology.',
  },
  chapters: [
    {
      slug: 'ablak-ve-bahra',
      gate: 'Bab al-Barid Axis',
      title: 'Ablaq Court & Water Basin',
      location: 'Old Damascus, Central Court',
      era: '18th-century typology',
      discipline: 'Courtyard Layout',
      elevation: 'Alt 692 m',
      summary:
        'Courtyard elevations built of alternating dark Hauran basalt and pale limestone frame an octagonal bahra pool that anchors the house microclimate.',
      metaDescription:
        'Study of alternating black basalt and pale limestone ablaq facades surrounding an octagonal marble bahra basin in Old Damascus.',
      cover: {
        src: '/images/courtyard-ablak.jpg',
        alt: 'Quiet Damascus courtyard surrounded by black basalt and pale limestone ablaq arches around an octagonal marble bahra fountain and bitter orange tree',
        width: 1376,
        height: 768,
      },
      detailPlate: {
        src: '/images/mashrabiya-kafes.jpg',
        alt: 'Carved walnut mashrabiya latticework bay projecting from an ablaq stone wall',
        width: 1264,
        height: 848,
        caption: 'Upper elevation: carved walnut mashrabiya lattice filters direct sunlight before it enters private rooms.',
        ratioTitle: 'Measured Proportions',
        ratioNotes: [
          'Course height: 28 cm Hauran basalt / 32 cm pale limestone',
          'Basin rim: octagonal marble curb raised 42 cm above court paving',
          'Water supply: gravity-fed distribution from Barada river channels',
        ],
      },
      body: [
        {
          heading: 'Context',
          text: 'Presenting nearly windowless stone walls to the street, the traditional Damascus house conceals its entire architectural life within. Thick masonry blocks urban heat and noise while overhead sky lights the interior.',
        },
        {
          heading: 'Two Stones',
          text: 'Porous volcanic basalt from the southern Hauran plateau alternates in horizontal courses with pale yellow-cream limestone. Beyond crisp visual rhythm, ablaq balances thermal inertia and load distribution.',
        },
        {
          heading: 'Water & Bitter Orange',
          text: 'At the center, a shallow marble basin fed by channels of the Barada river cools dry midday air alongside the steady shadow of a bitter orange tree.',
        },
        {
          heading: 'Slope & Permanence',
          text: 'Polychrome basalt and marble flagstones pitch subtly toward stone drains beside the fountain, aligning rainwater, wash water, and thermal mass within a single floor plane.',
        },
      ],
      details: [
        { label: 'Masonry system', value: 'Ablaq alternating stone courses' },
        { label: 'Centerpiece', value: 'Octagonal marble bahra basin' },
        { label: 'Orientation', value: 'Inward courtyard axis' },
        { label: 'Upper projection', value: 'Carved walnut mashrabiya' },
      ],
      placeholder: true,
    },
    {
      slug: 'eyvan-tonozu',
      gate: 'North-Facing Axis',
      title: 'Eyvan Vault & Muqarnas Shade',
      location: 'Al-Azm & Historic Mansions',
      era: '1749 tradition',
      discipline: 'Arch & Vault',
      elevation: 'Span 5.4 m',
      summary:
        'Open toward the courtyard from the south edge, the tall pointed eyvan uses carved limestone muqarnas and timber screens to circulate summer air.',
      metaDescription:
        'Pointed stone arch, limestone muqarnas vaulting, and passive north-facing airflow inside the Damascus eyvan reception alcove.',
      cover: {
        src: '/images/eyvan-vault.jpg',
        alt: 'Tall Old Damascus eyvan alcove with carved limestone muqarnas vaulting, striped ablaq walls, and a courtyard fountain beyond',
        width: 896,
        height: 1200,
      },
      detailPlate: {
        src: '/images/emeviler-revak.jpg',
        alt: 'Double-tiered limestone courtyard colonnade and arched stone arcade in crisp morning light',
        width: 1264,
        height: 848,
        caption: 'Arcade cadence: deep limestone bays step down harsh morning glare into rhythmic shadow.',
        ratioTitle: 'Arch & Vault Section',
        ratioNotes: [
          'Clear span: 5.4 m pointed stone arch, 6.8 m muqarnas crown height',
          'Orientation: placed on the south wall facing cool northern airflow',
          'Threshold step: raised 18 cm above the main courtyard paving',
        ],
      },
      body: [
        {
          heading: 'Context',
          text: 'Serving as the primary living room during warm months, the eyvan sits deliberately along the southern flank of the courtyard with its back to midday sun, welcoming cool northern air.',
        },
        {
          heading: 'Refracting Daylight',
          text: 'Tiered muqarnas stone cells nested beneath the pointed arch break glare into dozens of calm half-tones while lower timber lattice shutters regulate breeze.',
        },
        {
          heading: 'Thermal Convection',
          text: 'Temperature contrast between cool marble floors and the high stone crown creates steady vertical convection without mechanical intervention.',
        },
        {
          heading: 'Raised Threshold',
          text: 'Raised one stone step above the court flags, the eyvan platform catches ground-level coolness coming off the pool while preserving continuous shade.',
        },
      ],
      details: [
        { label: 'Vaulting', value: 'Pointed arch and limestone muqarnas' },
        { label: 'Paving', value: 'Geometric marble and basalt inlay' },
        { label: 'Climate role', value: 'Passive shaded wind room' },
        { label: 'Crown height', value: 'Approx. 6.8 m interior vault' },
      ],
      placeholder: true,
    },
    {
      slug: 'sedef-ve-bazalt',
      gate: 'Craft Workshops',
      title: 'Mother-of-Pearl & Dressed Basalt',
      location: 'Al-Qaymariyya Quarter',
      era: 'Living craft',
      discipline: 'Material Study',
      elevation: 'Scale 1:1',
      summary:
        'Iridescent mother-of-pearl stars fitted into walnut panels share one geometric language with porous black basalt blocks cut at the city edge.',
      metaDescription:
        'Material dialogue between hand-fitted walnut mother-of-pearl inlay and porous volcanic Hauran basalt in Damascus craft.',
      cover: {
        src: '/images/sedef-craft.jpg',
        alt: 'Handcrafted Damascene walnut and mother-of-pearl geometric inlay panel resting beside a porous black basalt stone block',
        width: 896,
        height: 1200,
      },
      detailPlate: {
        src: '/images/mermer-doseme.jpg',
        alt: 'Polychrome geometric marble and basalt star courtyard floor mosaic',
        width: 1264,
        height: 848,
        caption: 'The same twelve-pointed star geometry translates directly from walnut wall panels to stone courtyard paving.',
        ratioTitle: 'Material Craft Specifications',
        ratioNotes: [
          'Star division: 12- and 16-pointed interlocking polygon joinery',
          'Timber matrix: seasoned Damascus walnut and lemonwood splines',
          'Companion stone: dressed porous Hauran volcanic basalt',
        ],
      },
      body: [
        {
          heading: 'Context',
          text: 'Inside Damascus interiors, heavy stone walls meet finely worked timber and shell surfaces. As matte volcanic basalt anchors weight, hand-beveled mother-of-pearl catches oblique courtyard daylight.',
        },
        {
          heading: 'Star Geometry',
          text: 'Twelve- and sixteen-pointed stars lock together through dry wood splines and fine inlay strips, each shell facet filed individually to match its mortise.',
        },
        {
          heading: 'Material Dialogue',
          text: 'Setting rough basalt ashlar beside pearlescent joinery summarizes the city itself: enduring volcanic stone outside, patient geometric detail within.',
        },
        {
          heading: 'Reading Light',
          text: 'As sun tracks across high courtyard windows, matte walnut ribs stay quiet while individual shell polygons shimmer hour by hour.',
        },
      ],
      details: [
        { label: 'Timber', value: 'Seasoned walnut and lemonwood' },
        { label: 'Inlay', value: 'Natural mother-of-pearl and bone' },
        { label: 'Stone pair', value: 'Porous Hauran basalt' },
        { label: 'Pattern system', value: 'Twelve-pointed star interlocking' },
      ],
      placeholder: true,
    },
    {
      slug: 'bab-tuma-gecidi',
      gate: 'Bab Tuma',
      title: 'City Walls & Dusk Arch',
      location: 'Northeast Wall Line',
      era: 'Roman footing, Ayyubid arch',
      discipline: 'Urban Threshold',
      elevation: 'Wall 33.51°N',
      summary:
        'At dusk, a single hanging brass lantern reveals alternating black and pale limestone voussoirs arching above narrow basalt-paved alleys.',
      metaDescription:
        'Bab Tuma northeastern gate passage in Old Damascus featuring alternating ablaq voussoirs, vaulted alleyways, and dusk lighting.',
      cover: {
        src: '/images/bab-tuma-gate.jpg',
        alt: 'Ancient Old Damascus stone archway with alternating basalt and pale limestone voussoirs lit by a warm hanging brass lantern at dusk',
        width: 1264,
        height: 848,
      },
      detailPlate: {
        src: '/images/emeviler-revak.jpg',
        alt: 'Limestone arched courtyard arcade in Old Damascus under crisp early morning sunlight',
        width: 1264,
        height: 848,
        caption: 'Moving inward from city gates, shaded passages open onto broad limestone arcades and open skies.',
        ratioTitle: 'Urban Passage Section',
        ratioNotes: [
          'Arch construction: alternating basalt and limestone voussoirs',
          'Street profile: narrow 2.8 m shaded pedestrian section',
          'Paving: hand-dressed black basalt cobbles sloped for drainage',
        ],
      },
      body: [
        {
          heading: 'Context',
          text: 'Seven historic gates piercing the ancient perimeter define Damascus thresholds between desert road and dense residential quarters. Stepping past the gate narrows the street and deepens shade.',
        },
        {
          heading: 'Voussoirs & Lantern',
          text: 'Alternating dark and pale stone voussoirs carry upper residential rooms spanning overhead. At twilight, a single perforated brass lantern warms the dark basalt cobbles.',
        },
        {
          heading: 'Urban Airflow',
          text: 'Shaded passages act as evening wind conduits, flushing accumulated daytime heat outward once desert night air cools.',
        },
        {
          heading: 'Continuous Repair',
          text: 'Built atop Roman wall footings, Ayyubid and Ottoman arches have been maintained for centuries using blocks quarried from the same Hauran and limestone beds.',
        },
      ],
      details: [
        { label: 'Gate name', value: 'Bab Tuma northeast line' },
        { label: 'Lighting', value: 'Perforated hanging brass lantern' },
        { label: 'Paving', value: 'Hand-dressed black basalt cobbles' },
        { label: 'Typology', value: 'Bridged vaulted street arch (sabat)' },
      ],
      placeholder: true,
    },
  ],
};

const ar: LocaleBundle = {
  locale: 'ar',
  dir: 'rtl',
  brand: 'دمشق',
  subtitle: 'الحجر والفناء والأبواب السبعة',
  role: 'دراسة معمارية وحرفية لمدينة دمشق القديمة',
  description:
    'دراسة معمارية توثق فن الأبلق الدمشقي في البازلت والحجر الجيري، والبحرة المثمنة، والإيوان الشمالي، وحرفة تطعيم الصدف.',
  email: 'iletisim@sam-monografi.tr',
  url: `${SITE_URL}/ar/`,
  coordinates: '33°30′39″ شمالاً 36°18′24″ شرقاً',
  altitude: '692 م',
  altitudeLabel: 'الارتفاع 692 م',
  studioName: 'أرشيف عمارة دمشق',
  sunPrefix: 'الشمس',
  nav: {
    ariaLabel: 'التنقل الرئيسي',
    mobileAriaLabel: 'قائمة الجوال',
    atlas: 'أطلس العمارة',
    about: 'الدراسة',
    home: 'الرئيسية',
    aboutFull: 'المنهج والتوثيق',
    contact: 'تواصل',
    menu: 'القائمة',
    close: 'إغلاق',
    langSwitcherLabel: 'اختيار اللغة',
  },
  hero: {
    stampCode: 'دراسة 01',
    lead: 'دراسة معمارية رقمية تتبع هندسة الضوء والماء وظلال الحجر الأبلق في بيوت الفناء الدمشقية التقليدية.',
    ctaPrimary: 'استكشف أطلس العمارة',
    ctaSecondary: 'ملاحظات الدراسة',
    mediaAria: 'افتح اللوحة 01: الفناء الأبلق والبحرة',
    mediaAlt: 'أشعة الصباح الباكر على الأروقة الحجرية الكلسية والأرضية البازلتية في دمشق القديمة',
    captionLeft: 'دمشق القديمة / الرواق والفناء',
    cursorLabel: 'لوحة 01',
  },
  statement: {
    label: 'العمارة المتوجهة للداخل',
    headline: 'يدير البيت الدمشقي جدراناً صماء نحو الزقاق، ليجمع السماء والضوء والسكينة داخل الفناء المركزي.',
    text: 'تُكسر حدة شمس الظهيرة عبر مداميك الأبلق المتناوبة بين البازلت البركاني الأسود والحجر الجيري الفاتح، بينما تبرد البحرة المثمنة في الوسط تيارات الهواء المتجهة نحو الإيوان الظليل.',
  },
  anatomy: {
    eyebrow: 'طبقة البازلت / قراءة المخطط',
    title: 'تشريح الفناء',
    planHeadLeft: 'مخطط مقطعي / 1:100',
    planHeadRight: 'شمال / جنوب',
    planFootLeft: 'الأبلق: بازلت وحجر جيري',
    planFootRight: 'توازن مناخي',
    planAriaLabel: 'مخطط معماري للبيت الدمشقي يوضح الدهليز المنكسر والبحرة المثمنة والإيوان المتجه شمالاً',
    svgLabels: ['01 الدهليز', '02 البحرة', '03 الإيوان'],
    materialPrefix: 'المادة:',
    stages: [
      {
        code: '01',
        name: 'الدهليز',
        subtitle: 'عتبة حجرية منكسرة المحور',
        description:
          'ممر حجري ظليل ينعطف بزاوية قائمة قبل الانفتاح على الداخل، فيفصل حر الزقاق وضجيجه ويصون خصوصية الفناء منذ الخطوة الأولى.',
        ratio: 'المحور 90°',
        material: 'بازلت حوران وملاط الجير',
      },
      {
        code: '02',
        name: 'البحرة',
        subtitle: 'مرآة الماء والسماء',
        description:
          'حوض رخامي مثمن الأضلاع يعكس ضوء السماء على البلاط الحجري، ويلطف حرارة الصيف بالتبخر تحت ظل شجرة النارنج.',
        ratio: 'مثمن 1:1',
        material: 'رخام دمشقي ومياه بردى',
      },
      {
        code: '03',
        name: 'الإيوان',
        subtitle: 'قاعة صيفية مقببة نحو الشمال',
        description:
          'فضاء مفتوح على الفناء من الجهة الجنوبية ليواجه النسيم الشمالي، مع عقود ومقرنصات حجرية تكسر وهج الضوء إلى ظلال هادئة.',
        ratio: 'الارتفاع 6.8 م',
        material: 'مداميك الأبلق ومشربيات الجوز',
      },
    ],
  },
  atlas: {
    title: 'الأبواب السبعة وأطلس العمارة',
    sub: 'أربع لوحات معمارية تمتد من أسوار المدينة التاريخية حتى تفاصيل الحرف اليدوية.',
  },
  craft: {
    mediaAria: 'افتح لوحة المواد: تطعيم الصدف والحجر المنحوت',
    mediaAlt: 'أرضية فناء دمشقي مرصعة بالرخام الملون والبازلت الأسود بجانب قاعدة عمود حجري منحوت',
    captionLeft: 'ترصيع الأرضية / البازلت والرخام',
    cursorLabel: 'لوحة 03',
    title: 'من السور الحجري إلى دقة التعشيق',
    lead: 'يسري إيقاع واحد في عمارة دمشق كلها: من تناوب الحجارة في عقود الأبواب القديمة إلى نجوم الصدف ذات الاثني عشر رأساً في خشب الجوز.',
    cta: 'افتح لوحة الصدف',
    facts: [
      { value: '692 م', label: 'متوسط الارتفاع عند سفح قاسيون' },
      { value: '7', label: 'أبواب تاريخية على امتداد السور القديم' },
      { value: 'حجران', label: 'عمارة الأبلق: البازلت والحجر الكلسي' },
      { value: '360°', label: 'تخطيط منغلق للخارج ومفتوح للفناء' },
    ],
  },
  plate: {
    platePrefix: 'لوحة',
    specLocation: 'الموقع',
    specEra: 'الحقبة',
    specDiscipline: 'المحور',
    techRecord: 'السجل التقني',
    nextAria: 'اللوحة التالية',
    nextLabel: 'اللوحة التالية',
  },
  about: {
    titleMeta: 'الدراسة والتوثيق',
    descriptionMeta:
      'الإطار التاريخي والمنهجي لدراسة عمارة دمشق القديمة ومعجم الأبلق والبحرة والإيوان وتفاصيل التواصل.',
    eyebrow: 'الدراسة / المنهج والتوثيق',
    title: 'قراءة الحجر والماء والظل ضمن معجم معماري واحد.',
    lead: 'توثق هذه الدراسة الرقمية أنماط البيوت والأفنية داخل سور دمشق القديم عبر مداميك الأبلق والبحرة الرخامية والإيوان الشمالي وحرفة الصدف.',
    imageAlt: 'مشرّبية خشبية منحوتة من خشب الجوز تبرز من واجهة حجرية مبنية بمداميك البازلت والحجر الكلسي الأبلق',
    captionLeft: 'واجهة الطابق العلوي / المشربية',
    captionRight: '33°30′39″ شمالاً',
    blocks: [
      {
        heading: 'التراكم التاريخي',
        text: 'تتشكل نواة دمشق القديمة فوق الشبكة الرومانية متداخلة مع الطبقات الأموية والأيوبية والمملوكية والعثمانية، لتقدم مختبراً مستمراً للعمارة المناخية المستدامة.',
      },
      {
        heading: 'معجم الحجر والماء',
        text: 'يشير الأبلق إلى تناوب البازلت الحوراني الأسود والحجر الجيري الفاتح؛ والدهليز إلى المدخل المنكسر الحامي للخصوصية؛ والبحرة إلى الحوض المائي المغذى من فروع نهر بردى.',
      },
      {
        heading: 'التوثيق الميداني',
        text: 'تجمع اللوحات الأربع بين نسب الواجهات والمخططات الهندسية ودراسة المواد ضمن فهرس إحداثي موحد يشرف عليه أرشيف عمارة دمشق.',
      },
    ],
    ctaEmail: 'إرسال بريد إلكتروني',
    ctaHome: 'العودة إلى الرئيسية',
  },
  footer: {
    gatesHeading: 'الأبواب السبعة التاريخية',
    gatesList: [
      'باب شرقي',
      'باب توما',
      'باب السلام',
      'باب الفراديس',
      'باب الجابية',
      'باب الصغير',
      'باب كيسان',
    ],
    platesHeading: 'اللوحات',
    monographHeading: 'الدراسة',
    colophonLink: 'المنهج والتوثيق',
    note: 'صف الحروف بخطوط Archivo وInstrument Sans وIBM Plex Sans Arabic. بحث معماري مستقل في تراث الحجر الدمشقي.',
  },
  chapters: [
    {
      slug: 'ablak-ve-bahra',
      gate: 'محور باب البريد',
      title: 'الفناء الأبلق ومرآة الماء',
      location: 'دمشق القديمة، الفناء الأوسط',
      era: 'طراز القرن الثامن عشر',
      discipline: 'تخطيط الفناء',
      elevation: 'الارتفاع 692 م',
      summary:
        'واجهات الفناء المبنية بتناوب البازلت الحوراني الداكن والحجر الكلسي الفاتح تحيط ببحرة رخامية مثمنة تنظم المناخ الداخلي.',
      metaDescription:
        'دراسة مداميك الأبلق المتناوبة بين البازلت والحجر الكلسي حول البحرة الرخامية المثمنة في بيوت دمشق القديمة.',
      cover: {
        src: '/images/courtyard-ablak.jpg',
        alt: 'فناء دمشقي هادئ محاط بأقواس الأبلق من البازلت الأسود والحجر الكلسي الفاتح حول بحرة رخامية مثمنة وشجرة نارنج',
        width: 1376,
        height: 768,
      },
      detailPlate: {
        src: '/images/mashrabiya-kafes.jpg',
        alt: 'مشربية منحوتة من خشب الجوز تبرز من واجهة أبلق حجرية في دمشق القديمة',
        width: 1264,
        height: 848,
        caption: 'الواجهة العلوية: مشربية الجوز المنحوتة تفلتر وهج الشمس قبل دخوله إلى الحجرات.',
        ratioTitle: 'النسب والمقاسات',
        ratioNotes: [
          'ارتفاع المدماك: 28 سم بازلت حوراني / 32 سم حجر كلسي',
          'حافة البحرة: حوض رخامي مثمن يرتفع 42 سم عن بلاط الفناء',
          'التغذية المائية: جريان انسيابي طبيعي من قنوات نهر بردى',
        ],
      },
      body: [
        {
          heading: 'السياق',
          text: 'يخفي البيت الدمشقي غناه المعماري خلف واجهات صماء شبه خالية من النوافذ نحو الزقاق، حيث تصد الجدران السميكة الضجيج والحر وتستقبل الضوء من أعلى الفناء.',
        },
        {
          heading: 'تناوب الحجرين',
          text: 'يُصف البازلت البركاني القادم من سهل حوران بالتناوب مع الحجر الكلسي الفاتح، فيمنح تقنية الأبلق توازناً إنشائياً وحرارياً يتجاوز الزخرف البصري.',
        },
        {
          heading: 'الماء وشجرة النارنج',
          text: 'تتوسط الفناء بحرة رخامية متصلة بمجاري بردى القديمة، وتلتقي برودتها مع ظل شجرة النارنج لتلطيف هواء الظهيرة الجاف.',
        },
        {
          heading: 'الميل والاستدامة',
          text: 'يميل رصف البلاط الحجري بدقة نحو مصارف المياه المحيطة بالحوض، ليوحد حركة المطر والماء والكتلة الحرارية في مستوى واحد.',
        },
      ],
      details: [
        { label: 'التقنية الإنشائية', value: 'بناء الأبلق المتناوب' },
        { label: 'العنصر المحوري', value: 'بحرة رخامية مثمنة' },
        { label: 'التوجيه', value: 'محور فناء متجه للداخل' },
        { label: 'البروز العلوي', value: 'مشربية خشب الجوز المنحوت' },
      ],
      placeholder: true,
    },
    {
      slug: 'eyvan-tonozu',
      gate: 'المحور المتجه شمالاً',
      title: 'الإيوان وظلال المقرنصات',
      location: 'قصر العظم والبيوت التاريخية',
      era: 'تقليد 1749',
      discipline: 'العقود والأقبية',
      elevation: 'الباع 5.4 م',
      summary:
        'يرتفع الإيوان المفتوح على الفناء من الضلع الجنوبي ليلتقط نسيم الشمال ويكسر الشمس عبر عقود المقرنصات الحجرية.',
      metaDescription:
        'تحليل العقد الحجري المدبب والمقرنصات الكلسية وتدوير الهواء الطبيعي داخل الإيوان الدمشقي.',
      cover: {
        src: '/images/eyvan-vault.jpg',
        alt: 'إيوان دمشقي مرتفع بتجويف المقرنصات الكلسية وجدران الأبلق المخططة يطل على الفناء والبحرة',
        width: 896,
        height: 1200,
      },
      detailPlate: {
        src: '/images/emeviler-revak.jpg',
        alt: 'رواق حجري كلسي ذو طابقين في دمشق القديمة تحت ضوء الصباح',
        width: 1264,
        height: 848,
        caption: 'إيقاع الرواق: تتابع الأقواس العميقة يلين حدة شمس الصباح إلى ظلال متدرجة.',
        ratioTitle: 'مقطع العقد والقبو',
        ratioNotes: [
          'اتساع الفتحة: عقد حجري 5.4 م وارتفاع تاج المقرنصات 6.8 م',
          'التوجيه: في الضلع الجنوبي مواجهاً لهواء الشمال البارد',
          'عتبة الإيوان: يرتفع درجة حجرية (18 سم) عن أرضية الفناء',
        ],
      },
      body: [
        {
          heading: 'السياق',
          text: 'بصفته فضاء الجلوس الرئيسي في الصيف، يتموضع الإيوان في الجانب الجنوبي من الفناء مستدبراً شمس الظهيرة ومستقبلاً هواء الشمال اللطيف.',
        },
        {
          heading: 'تكسير الضوء',
          text: 'تجزئ خلايا المقرنصات المنحوتة تحت القوس المدبب وهج الضوء المباشر إلى عشرات التدرجات الظلية الهادئة مع ستائر الخشب المشبكة.',
        },
        {
          heading: 'الحمل الحراري',
          text: 'يولد التباين الحراري بين برودة الرخام الأرضي وارتفاع القبو الحجري دورة هواء عمودية مستمرة دون أي تدخل آلي.',
        },
        {
          heading: 'منسوب العتبة',
          text: 'تسمح الدرجة الحجرية المرتفعة بانسياب نسمة الماء الباردة نحو أرضية الإيوان مع بقاء الظل الحجري متواصلاً طوال اليوم.',
        },
      ],
      details: [
        { label: 'نظام التسقيف', value: 'قوس مدبب ومقرنصات حجرية' },
        { label: 'الأرضية', value: 'ترصيع هندسي بالرخام والبازلت' },
        { label: 'الوظيفة المناخية', value: 'غرفة تهوية وظل طبيعية' },
        { label: 'ارتفاع القبو', value: 'نحو 6.8 أمتار' },
      ],
      placeholder: true,
    },
    {
      slug: 'sedef-ve-bazalt',
      gate: 'ورش الحرف التقليدية',
      title: 'تطعيم الصدف والبازلت المنحوت',
      location: 'حي القيمرية وما حوله',
      era: 'حرفة متواصلة',
      discipline: 'دراسة المواد',
      elevation: 'مقياس 1:1',
      summary:
        'تتجاور النجوم الصدفية المعشقة في خشب الجوز مع كتل البازلت الحوراني الأسود ضمن لغة هندسية ومادية واحدة.',
      metaDescription:
        'الحوار المادي بين لوحات الجوز المطعم بالصدف يدوياً وكتل البازلت الحوراني المسامي في الحرف الدمشقية.',
      cover: {
        src: '/images/sedef-craft.jpg',
        alt: 'لوحة دمشقية من خشب الجوز المطعم بالصدف الهندسي بجانب كتلة بازلت أسود مسامية على سطح حجر كلسي',
        width: 896,
        height: 1200,
      },
      detailPlate: {
        src: '/images/mermer-doseme.jpg',
        alt: 'تفاصيل أرضية فناء مرصعة بالبازلت والرخام بنجوم هندسية',
        width: 1264,
        height: 848,
        caption: 'تنتقل هندسة النجمة ذات الاثني عشر رأساً نفسها من ألواح الجوز إلى رصف الأفنية الحجري.',
        ratioTitle: 'تفاصيل الصنعة والمواد',
        ratioNotes: [
          'التقسيم النجمي: مضلعات متعشقة من 12 و16 رأساً',
          'الجسم الخشبي: جوز دمشقي مجفف وشرائط خشب الليمون',
          'الحجر المرافق: بازلت حوران البركاني المسامي',
        ],
      },
      body: [
        {
          heading: 'السياق',
          text: 'في الفضاء الدمشقي الداخلي يتوازن ثقل الحجر الخارجي مع رهافة الخشب والصدف؛ وبقدر ما يمتص البازلت الضوء يلتقط الصدف المصقول إشعاع الفناء.',
        },
        {
          heading: 'هندسة النجمة',
          text: 'تتجمع المضلعات النجمية بالتعشيق الجاف وشرائح التطعيم الدقيقة حيث يُبرد كل جزء صدفي وفق انحنائه الطبيعي ليستقر في موضعه.',
        },
        {
          heading: 'حوار المواد',
          text: 'يلخص تجاور البازلت الخشن والصدف اللماع جوهر المدينة بأكملها: صلابة بركانية في الخارج وصبر هندسي دقيق في الداخل.',
        },
        {
          heading: 'قراءة الضوء',
          text: 'مع حركة الشمس المائلة من نوافذ الفناء، تبقى عروق الجوز هادئة بينما تعكس شرائح الصدف بريقاً متبدلاً ساعة بعد ساعة.',
        },
      ],
      details: [
        { label: 'الخشب', value: 'جوز دمشقي وخشب ليمون مجفف' },
        { label: 'التطعيم', value: 'صدف طبيعي وشرائح عظمية' },
        { label: 'الحجر المقابل', value: 'بازلت حوران المسامي' },
        { label: 'النظام الزخرفي', value: 'تعشيق النجمة الاثني عشرية' },
      ],
      placeholder: true,
    },
    {
      slug: 'bab-tuma-gecidi',
      gate: 'باب توما',
      title: 'الأسوار وقوس الغسق',
      location: 'خط السور الشمالي الشرقي',
      era: 'أساس روماني وعقد أيوبي',
      discipline: 'معبر حضري',
      elevation: 'خط السور 33.51°',
      summary:
        'عند الغسق يكشف فانوس نحاسي وحيد عن تناوب الحجارة السوداء والبيضاء فوق أزقة البازلت الضيقة عند بوابات السور.',
      metaDescription:
        'معبر باب توما في سور دمشق القديمة بمداميكه الحجرية المتناوبة والأزقة المسقوفة وإضاءة الغسق.',
      cover: {
        src: '/images/bab-tuma-gate.jpg',
        alt: 'بوابة حجرية قديمة في دمشق القديمة بأحجار بازلتية وكلسية متناوبة يضيئها فانوس نحاسي عند الغسق',
        width: 1264,
        height: 848,
      },
      detailPlate: {
        src: '/images/emeviler-revak.jpg',
        alt: 'رواق حجري كلسي مقوس في دمشق القديمة تحت أشعة الصباح',
        width: 1264,
        height: 848,
        caption: 'مع التوغل من البوابات نحو المحاور الداخلية تنفتح الأزقة الضيقة على أروقة كلسية واسعة.',
        ratioTitle: 'مقطع المعبر الحضري',
        ratioNotes: [
          'بناء العقد: حجار عقد متناوبة من البازلت الأسود والكلسي',
          'عرض الزقاق: مقطع ضيق بعرض 2.8 م لحفظ الظل المستمر',
          'الرصف: حجارة بازلتية منحوتة يدوياً بميول تصريف الأمطار',
        ],
      },
      body: [
        {
          heading: 'السياق',
          text: 'ترسم الأبواب السبعة التاريخية المحيطة بدمشق القديمة عتبات المدينة بين الطرق الصحراوية والأحياء السكنية، حيث يضيق الشارع ويزداد الظل بمجرد العبور.',
        },
        {
          heading: 'العقد والفانوس',
          text: 'تحمل حجار القوس المتناوبة غرفاً علوية تعبر فوق الشارع، وعند المساء ينشر الفانوس النحاسي المعلق دفئاً خافتاً فوق رصف البازلت.',
        },
        {
          heading: 'حركة الهواء الحضرية',
          text: 'تعمل الممرات الضيقة كقنوات تهوية مسائية تطرد الحرارة المختزنة نهاراً نحو خارج السور بمجرد هبوط هواء الليل.',
        },
        {
          heading: 'الاستمرارية المعمارية',
          text: 'شيدت العقود الأيوبية والعثمانية فوق الأساسات الرومانية بالحجارة نفسها المستخرجة من مقالع حوران والكلس الدمشقي عبر القرون.',
        },
      ],
      details: [
        { label: 'اسم الباب', value: 'باب توما: الخط الشمالي الشرقي' },
        { label: 'الإضاءة', value: 'فانوس نحاسي معلق ومخرم' },
        { label: 'الرصف', value: 'بلاط بازلتي أسود منحوت يدوياً' },
        { label: 'النمط', value: 'عقد مقبى تعلوه حجرة ساباط' },
      ],
      placeholder: true,
    },
  ],
};

export const bundles: Record<Locale, LocaleBundle> = { tr, en, ar };

// Keep legacy exports working if referenced directly
export const site = {
  name: tr.brand,
  subtitle: tr.subtitle,
  role: tr.role,
  url: tr.url,
  description: tr.description,
  email: tr.email,
  coordinates: tr.coordinates,
  altitude: tr.altitude,
  studioName: tr.studioName,
  placeholder: true,
  socials: [
    { label: 'Monografi', href: '/hakkinda/' },
    { label: 'E-posta', href: `mailto:${tr.email}` },
  ],
  gatesList: tr.footer.gatesList,
  glPalette: ['#121210', '#4A4842', '#EDECE8'] as [string, string, string],
};

export const chapters = tr.chapters;
export const anatomyStages = tr.anatomy.stages;
export const facts = tr.craft.facts;
