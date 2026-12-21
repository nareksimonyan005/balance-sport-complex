import type { ClassCategoryKey, ClassKey, DayKey, TrainerKey } from './schedule';

export type Language = 'hy' | 'ru' | 'en';

export type ServiceId =
  | 'gym'
  | 'pool'
  | 'jacuzziSauna'
  | 'groupClasses'
  | 'personalTraining'
  | 'massageSpa'
  | 'ladyZone';

export type PoolCoachKey = 'milena' | 'alik' | 'selin' | 'gagik';

export type PackageId = 'morning' | 'middle' | 'offPeak';

export type TimeSlotKey = 'morning' | 'middle' | 'offPeak';

export type InterestKey = 'gym' | 'pool' | 'classes';

export interface ServiceTextItem {
  id: ServiceId;
  number: string;
  title: string;
  description: string;
  detailLine?: string;
}

export interface PricingPackageItem {
  id: PackageId;
  name: string;
  slotNote: string;
  priceLabel: string;
  priceUnit: string;
  demoTag: string;
  features: string[];
  cta: string;
}

export interface ComparisonRow {
  id: string;
  label: string;
  morning: string;
  middle: string;
  offPeak: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  statusNote: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  marker: string;
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    ariaLabel: string;
    wordmarkAfterB: string;
    sublabel: string;
  };
  nav: {
    services: string;
    schedule: string;
    pricing: string;
    trainers: string;
    contact: string;
    join: string;
    openMenu: string;
    closeMenu: string;
    mainNavLabel: string;
    languageLabel: string;
  };
  hero: {
    openNow: string;
    closedNow: string;
    badge: string;
    headlinePrefix: string;
    headlineAccent: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    trustRow: string;
    phoneHref: string;
    imageAlt: string;
  };
  stats: {
    ariaLabel: string;
    daysValue: string;
    daysLabel: string;
    classesLabel: string;
    trainersLabel: string;
    followersValue: string;
    followersLabel: string;
  };
  services: {
    heading: string;
    intro: string;
    photoNote: string;
    items: ServiceTextItem[];
    imageAlts: Record<ServiceId, string>;
  };
  schedule: {
    heading: string;
    intro: string;
    tabsLabel: string;
    filterLabel: string;
    filterAll: string;
    timeColumn: string;
    classColumn: string;
    trainerColumn: string;
    emptyDay: string;
    emptyFiltered: string;
    note: string;
    days: Record<DayKey, { short: string; full: string }>;
    categories: Record<ClassCategoryKey, string>;
    classes: Record<ClassKey, string>;
    trainers: Record<TrainerKey, string>;
  };
  pricing: {
    heading: string;
    intro: string;
    annualLabel: string;
    mostPopular: string;
    promo: {
      kicker: string;
      demoTag: string;
      headline: string;
      details: string;
      cta: string;
    };
    packages: PricingPackageItem[];
    comparison: {
      heading: string;
      featureColumn: string;
      rows: ComparisonRow[];
      summaryNote: string;
    };
    disclaimer: string;
    specialOffersLabel: string;
    specialOffers: string[];
  };
  faq: {
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  trainers: {
    heading: string;
    intro: string;
    tabsLabel: string;
    groupHeading: string;
    poolHeading: string;
    groupRole: string;
    poolRole: string;
    poolSpecialty: string;
    poolCoaches: Record<PoolCoachKey, string>;
    teachesLabel: string;
  };
  davtashen: {
    kicker: string;
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    submitLabel: string;
    errorName: string;
    errorPhone: string;
    successTitle: string;
    successBody: string;
    resetLabel: string;
  };
  socialProof: {
    heading: string;
    ratingValue: string;
    ratingScale: string;
    ratingCaption: string;
    starsAriaLabel: string;
    testimonialsLabel: string;
    testimonials: TestimonialItem[];
    instagramLabel: string;
    instagramHeadline: string;
    instagramHandle: string;
    instagramCta: string;
    instagramUrl: string;
  };
  trial: {
    heading: string;
    intro: string;
    benefits: string[];
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    timeSlotLabel: string;
    timeSlots: Record<TimeSlotKey, string>;
    interestLabel: string;
    interests: Record<InterestKey, string>;
    submitLabel: string;
    errorName: string;
    errorPhone: string;
    successTitle: string;
    successBody: string;
    resetLabel: string;
    demoNotice: string;
  };
  contact: {
    heading: string;
    intro: string;
    addressLabel: string;
    addressValue: string;
    phonesLabel: string;
    membershipLabel: string;
    membershipNumber: string;
    membershipHref: string;
    adminLabel: string;
    adminNumber: string;
    adminHref: string;
    hoursLabel: string;
    hoursMonSat: string;
    hoursSun: string;
    mapTitle: string;
    getDirections: string;
    openMapLabel: string;
    directionsUrl: string;
  };
  footer: {
    location: string;
    socialLabel: string;
    instagram: string;
    facebook: string;
    tiktok: string;
    photoNote: string;
    demoNote: string;
    copyright: string;
  };
  mobileBar: {
    ariaLabel: string;
    call: string;
    whatsapp: string;
    map: string;
    callHref: string;
    whatsappHref: string;
  };
}

export const LANGUAGES: ReadonlyArray<{ code: Language; label: string }> = [
  { code: 'hy', label: 'HY' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export const POOL_COACH_KEYS: readonly PoolCoachKey[] = ['milena', 'alik', 'selin', 'gagik'];

export const i18n: Record<Language, Translations> = {
  hy: {
    meta: {
      title: 'Balance Sport Complex | Մարզասրահ, լողավազան, սպա Երևանում',
      description: 'Balance Sport Complex | Մարզասրահ, լողավազան, սպա Երևանում',
    },
    brand: {
      ariaLabel: 'Balance Sport Complex — գլխավոր էջ',
      wordmarkAfterB: 'alance',
      sublabel: 'sport complex',
    },
    nav: {
      services: 'Ծառայություններ',
      schedule: 'Գրաֆիկ',
      pricing: 'Գներ',
      trainers: 'Մարզիչներ',
      contact: 'Կապ',
      join: 'Միացիր',
      openMenu: 'Բացել մենյուն',
      closeMenu: 'Փակել մենյուն',
      mainNavLabel: 'Հիմնական նավիգացիա',
      languageLabel: 'Ընտրել լեզուն',
    },
    hero: {
      openNow: 'Հիմա բաց է',
      closedNow: 'Հիմա փակ է',
      badge: 'Շուտով երկրորդ մասնաճյուղ Դավթաշենում',
      headlinePrefix: 'Life is better in',
      headlineAccent: 'BALANCE',
      subline: 'Մարզասրահ, լողավազան ու սպա՝ Երևանի սրտում։ Արի մարզվիր, լիցքաթափվիր ու պահիր քո ռիթմը։',
      primaryCta: 'Անվճար փորձնական այց',
      secondaryCta: 'Զանգիր 041 910 911',
      trustRow: '★ 4.3 Yandex · 12K+ Instagram · սկսած 16,000 AMD/ամիս (demo)',
      phoneHref: 'tel:+37441910911',
      imageAlt: 'Balance Sport Complex մարզասրահի մութ ու ժամանակակից ինտերիեր',
    },
    stats: {
      ariaLabel: 'Հիմնական ցուցանիշներ',
      daysValue: '7',
      daysLabel: 'օր շաբաթում',
      classesLabel: 'խմբային դաս շաբաթում',
      trainersLabel: 'մարզիչ',
      followersValue: '12K+',
      followersLabel: 'հետևորդ Instagram-ում',
    },
    services: {
      heading: 'Ծառայություններ',
      intro: 'Ամեն ինչ մեկ տեղում՝ ուժային մարզումներից մինչև լող ու լիարժեք հանգիստ։',
      photoNote: 'Լուսանկարները օրինակելի են (placeholders)',
      items: [
        {
          id: 'gym',
          number: '01',
          title: 'Մարզասրահ',
          description: 'Ժամանակակից ուժային ու կարդիո սարքեր բոլոր մակարդակների համար։',
        },
        {
          id: 'pool',
          number: '02',
          title: 'Լողավազան',
          description: 'Մաքուր, հանգիստ լողավազան՝ ամենօրյա լողի ու վերականգնման համար։',
        },
        {
          id: 'jacuzziSauna',
          number: '03',
          title: 'Ջակուզի և սաունա',
          description: 'Առանձին կանանց և տղամարդկանց սաունաներ և տաք ջակուզի։',
        },
        {
          id: 'groupClasses',
          number: '04',
          title: 'Խմբային պարապմունքներ',
          description: 'Յոգա, պիլատես, ուժային, քիքբոքս, բռնցքամարտ և զումբա։',
          detailLine: 'Pilates · Hatha & Antigravity Yoga · Stretching · Full Body · Total Body · K1 Kickbox · Boxing · Zumba',
        },
        {
          id: 'personalTraining',
          number: '05',
          title: 'Անհատական մարզում և սննդակարգ',
          description: 'Անհատական ծրագիր և սննդի խորհրդատվություն։',
          detailLine: 'Ներառված է տարեկան փաթեթներում',
        },
        {
          id: 'massageSpa',
          number: '06',
          title: 'Մերսում և սպա',
          description: 'Վերականգնող ու թուլացնող մերսումներ։',
        },
        {
          id: 'ladyZone',
          number: '07',
          title: 'Lady Zone',
          description: 'Առանձին տարածք միայն կանանց համար։',
        },
      ],
      imageAlts: {
        gym: 'Մութ ու ժամանակակից մարզասրահ՝ ուժային սարքերով',
        pool: 'Հանգիստ լողավազան՝ մութ քարե դիզայնով',
        jacuzziSauna: 'Փայտե սաունա և տաք քարե ջակուզի',
        groupClasses: 'Լուսավոր խմբային պարապմունքների և յոգայի սրահ',
        personalTraining: 'Անհատական մարզումների գոտի՝ մարզասարքերով',
        massageSpa: 'Հանգիստ մերսման ու սպա սենյակ',
        ladyZone: 'Հարմարավետ Lady Zone կանանց մարզասրահ',
      },
    },
    schedule: {
      heading: 'Խմբային պարապմունքների գրաֆիկ',
      intro: 'Ընտրիր շաբաթվա օրը կամ ֆիլտրիր ըստ ուղղության։',
      tabsLabel: 'Շաբաթվա օրեր',
      filterLabel: 'Ֆիլտրել ըստ տեսակի',
      filterAll: 'Բոլորը',
      timeColumn: 'Ժամ',
      classColumn: 'Պարապմունք',
      trainerColumn: 'Մարզիչ',
      emptyDay: 'Խմբային պարապմունքներ չկան',
      emptyFiltered: 'Այս օրը ընտրված տեսակով դասեր չկան',
      note: 'Գրաֆիկը կարող է փոփոխվել',
      days: {
        mon: { short: 'Երկ', full: 'Երկուշաբթի' },
        tue: { short: 'Երք', full: 'Երեքշաբթի' },
        wed: { short: 'Չոր', full: 'Չորեքշաբթի' },
        thu: { short: 'Հնգ', full: 'Հինգշաբթի' },
        fri: { short: 'Ուրբ', full: 'Ուրբաթ' },
        sat: { short: 'Շաբ', full: 'Շաբաթ' },
        sun: { short: 'Կիր', full: 'Կիրակի' },
      },
      categories: {
        yoga: 'Յոգա',
        pilates: 'Պիլատես',
        strength: 'Ուժային',
        combat: 'Մարտական',
        dance: 'Պար',
        stretching: 'Սթրեթչինգ',
      },
      classes: {
        pilates: 'Pilates',
        hathaYoga: 'Hatha Yoga',
        antigravityYoga: 'Antigravity Yoga',
        stretching: 'Stretching',
        fullBody: 'Full Body',
        totalBody: 'Total Body',
        k1Kickbox: 'K1 Kickbox',
        boxing: 'Boxing',
        zumba: 'Zumba',
      },
      trainers: {
        emilia: 'Էմիլիա',
        armine: 'Արմինե',
        armen: 'Արմեն',
        vard: 'Վարդ',
        karo: 'Կարո',
        mari: 'Մարի',
      },
    },
    pricing: {
      heading: 'Գներ և փաթեթներ',
      intro: 'Տարեկան աբոնեմենտներ՝ ըստ քեզ հարմար ժամերի։',
      annualLabel: 'Տարեկան փաթեթ',
      mostPopular: 'Ամենապահանջվածը',
      promo: {
        kicker: 'Հատուկ առաջարկ',
        demoTag: 'DEMO գին',
        headline: 'Տարեկան փաթեթ՝ 12+1 ամիս, սկսած 180,000 դրամից',
        details: 'Փաթեթների քանակը սահմանափակ է, ընթացիկ առաջարկների համար հարցրու մեր թիմին։',
        cta: 'Ամրագրել փորձնական այց',
      },
      packages: [
        {
          id: 'morning',
          name: 'Առավոտյան',
          slotNote: 'Առավոտյան ժամեր (ճշգրիտ ժամերը՝ ճշտման ենթակա)',
          priceLabel: 'սկսած 16,000 AMD',
          priceUnit: '/ ամիս, demo',
          demoTag: 'DEMO գին',
          features: [
            'Մարզասրահ և կարդիո գոտի',
            'Լողավազան, ջակուզի և սաունա',
            'Խմբային պարապմունքներ',
            'Անհատական մարզում և սննդի խորհրդատվություն',
          ],
          cta: 'Ամրագրել փորձնական այց',
        },
        {
          id: 'middle',
          name: 'Օրվա',
          slotNote: 'Ամբողջ օրը (ճշգրիտ ժամերը՝ ճշտման ենթակա)',
          priceLabel: 'Գինը՝ ըստ հարցման',
          priceUnit: '',
          demoTag: 'DEMO',
          features: [
            'Մարզասրահ և կարդիո գոտի',
            'Լողավազան, ջակուզի և սաունա',
            'Բոլոր խմբային պարապմունքները',
            'Անհատական մարզում և սննդի խորհրդատվություն',
          ],
          cta: 'Ամրագրել փորձնական այց',
        },
        {
          id: 'offPeak',
          name: 'Ոչ պիկ ժամեր',
          slotNote: 'Ընտրված ժամեր (ճշգրիտ ժամերը՝ ճշտման ենթակա)',
          priceLabel: 'Գինը՝ ըստ հարցման',
          priceUnit: '',
          demoTag: 'DEMO',
          features: [
            'Մարզասրահ և կարդիո գոտի',
            'Լողավազան, ջակուզի և սաունա',
            'Խմբային պարապմունքներ',
            'Անհատական մարզում և սննդի խորհրդատվություն',
          ],
          cta: 'Ամրագրել փորձնական այց',
        },
      ],
      comparison: {
        heading: 'Ի՞նչ է ներառված',
        featureColumn: 'Պայման',
        rows: [
          {
            id: 'accessHours',
            label: 'Մուտքի ժամեր',
            morning: '07:00–15:00 (ճշտման ենթակա)',
            middle: 'ամբողջ օրը (ճշտման ենթակա)',
            offPeak: 'ընտրված ժամեր (ճշտման ենթակա)',
          },
          {
            id: 'guestVisits',
            label: 'Հյուրերի այցելություններ',
            morning: 'ճշտման ենթակա',
            middle: 'ճշտման ենթակա',
            offPeak: 'ճշտման ենթակա',
          },
        ],
        summaryNote: 'Բոլոր փաթեթները ներառում են մարզասրահ, լողավազան, սաունա և ջակուզի, խմբային պարապմունքներ, անհատական մարզիչ և սննդի խորհրդատվություն։',
      },
      disclaimer: 'Գները օրինակելի են. վերջնական գները կճշտվեն։',
      specialOffersLabel: 'Հատուկ առաջարկներ',
      specialOffers: [
        'Բժիշկներին՝ մինչև 30% զեղչ',
        'Հատուկ փաթեթ ծննդաբերությունից հետո կանանց համար',
        '30% սոցիալական փաթեթ',
      ],
    },
    faq: {
      heading: 'Հաճախ տրվող հարցեր',
      intro: 'Կարևոր մանրամասներ պայմանագրի ու անդամակցության մասին։',
      items: [
        {
          id: 'contract',
          question: 'Ինչպիսի՞ն են պայմանագրի պայմանները',
          answer: 'Տարեկան և այլ փաթեթների պայմանագրի մանրամասները, վճարման կարգն ու ժամկետները տրամադրվում են ընդունարանում։',
          statusNote: 'Ճշտման ենթակա',
        },
        {
          id: 'freezing',
          question: 'Հնարավո՞ր է սառեցնել աբոնեմենտը',
          answer: 'Սառեցման տևողության և պայմանների մասին ճշգրիտ ինֆորմացիան կհաստատվի մեր թիմի կողմից։',
          statusNote: 'Ճշտման ենթակա',
        },
        {
          id: 'transfer',
          question: 'Կարո՞ղ եմ փոխանցել անդամակցությունը ուրիշին',
          answer: 'Փաթեթը այլ անձի փոխանցելու կանոններն ու պայմանները ենթակա են վերջնական հաստատման։',
          statusNote: 'Ճշտման ենթակա',
        },
        {
          id: 'guest',
          question: 'Հյուրերի այցելություններ նախատեսվա՞ծ են',
          answer: 'Հյուրային այցերի քանակն ու արժեքը՝ ըստ փաթեթի տեսակի, կճշտվեն հիմնական պայմանների հետ միասին։',
          statusNote: 'Ճշտման ենթակա',
        },
        {
          id: 'cancellation',
          question: 'Ինչպե՞ս է գործում չեղարկման կարգը',
          answer: 'Անդամակցության չեղարկման և վերադարձի պայմանները նշվելու են վերջնական պայմանագրում։',
          statusNote: 'Ճշտման ենթակա',
        },
      ],
    },
    trainers: {
      heading: 'Մարզիչներ',
      intro: 'Մեր խմբային և լողավազանի մարզիչները, որոնք կօգնեն քեզ հասնել արդյունքի։',
      tabsLabel: 'Մարզիչների խմբեր',
      groupHeading: 'Խմբային պարապմունքներ',
      poolHeading: 'Լողավազանի մարզիչներ',
      groupRole: 'Խմբային մարզիչ',
      poolRole: 'Լողավազանի մարզիչ',
      poolSpecialty: 'Լող և ջրային պատրաստվածություն',
      poolCoaches: {
        milena: 'Միլենա',
        alik: 'Ալիկ',
        selin: 'Սելին',
        gagik: 'Գագիկ',
      },
      teachesLabel: 'Դասեր',
    },
    davtashen: {
      kicker: 'Երկրորդ մասնաճյուղ',
      heading: 'Դավթաշենի մասնաճյուղը՝ շուտով',
      body: 'Թող քո կոնտակտը սպասման ցուցակում, որ առաջիններից մեկը տեղեկանաս նախավաճառքի փաթեթների ու հատուկ պայմանների մասին։',
      nameLabel: 'Անուն',
      namePlaceholder: 'Օր.՝ Արամ',
      phoneLabel: 'Հեռախոսահամար',
      phonePlaceholder: '041 000 000',
      submitLabel: 'Գրանցվել սպասման ցուցակում',
      errorName: 'Խնդրում ենք գրել քո անունը։',
      errorPhone: 'Խնդրում ենք գրել հայկական հեռախոսահամար (օր.՝ 041 000 000 կամ +374 41 000 000)։',
      successTitle: 'Դու սպասման ցուցակում ես',
      successBody: 'Սա դեմո հայտ է։ Իրական կայքում մեր թիմը կկապվի քեզ հետ՝ նախավաճառքի մանրամասներով։',
      resetLabel: 'Նորից լրացնել',
    },
    socialProof: {
      heading: 'Հյուրերի կարծիքներ և սոցցանցեր',
      ratingValue: '4.3',
      ratingScale: '/ 5',
      ratingCaption: '228 գնահատական Yandex Maps-ում',
      starsAriaLabel: 'Գնահատական՝ 4.3 աստղ 5-ից',
      testimonialsLabel: 'Կարծիքներ',
      testimonials: [
        {
          id: 't1',
          quote: 'Իրական հյուրի կարծիքի տեղապահ տեքստ՝ մարզասրահի, մաքրության և մթնոլորտի մասին։',
          authorLabel: 'Անանուն հյուր',
          marker: 'placeholder',
        },
        {
          id: 't2',
          quote: 'Իրական հյուրի կարծիքի տեղապահ տեքստ՝ լողավազանի, ջակուզիի և սաունայի մասին։',
          authorLabel: 'Անանուն հյուր',
          marker: 'placeholder',
        },
        {
          id: 't3',
          quote: 'Իրական հյուրի կարծիքի տեղապահ տեքստ՝ խմբային պարապմունքների և մարզիչների մասին։',
          authorLabel: 'Անանուն հյուր',
          marker: 'placeholder',
        },
      ],
      instagramLabel: 'Instagram',
      instagramHeadline: '12K+ հետևորդ',
      instagramHandle: '@balancesportcomplex',
      instagramCta: 'Բացել Instagram-ը',
      instagramUrl: 'https://www.instagram.com/balancesportcomplex/',
    },
    trial: {
      heading: 'Անվճար փորձնական այց',
      intro: 'Լրացրու տվյալներդ՝ ընտրելով քեզ հարմար ժամն ու ուղղությունը, որ փորձես մեր համալիրը։',
      benefits: [
        'Անվճար առաջին այց',
        'Ծանոթություն համալիրի հետ',
        'Խորհրդատվություն մարզիչի հետ',
      ],
      nameLabel: 'Անուն',
      namePlaceholder: 'Քո անունը',
      phoneLabel: 'Հեռախոսահամար',
      phonePlaceholder: '041 000 000',
      timeSlotLabel: 'Նախընտրելի ժամ',
      timeSlots: {
        morning: 'Առավոտյան',
        middle: 'Օրվա',
        offPeak: 'Ոչ պիկ ժամեր',
      },
      interestLabel: 'Ինչո՞վ ես հետաքրքրված',
      interests: {
        gym: 'Մարզասրահ',
        pool: 'Լողավազան',
        classes: 'Խմբային պարապմունքներ',
      },
      submitLabel: 'Ուղարկել հայտը',
      errorName: 'Խնդրում ենք գրել քո անունը։',
      errorPhone: 'Խնդրում ենք գրել հայկական հեռախոսահամար (օր.՝ 041 000 000 կամ +374 41 000 000)։',
      successTitle: 'Շնորհակալություն, հայտդ ընդունված է',
      successBody: 'Սա դեմո ձև է՝ տվյալները ոչ մի տեղ չեն ուղարկվում։ Իրական կայքում մենք կզանգենք քեզ՝ այցի ժամը հաստատելու համար։',
      resetLabel: 'Նոր հայտ լրացնել',
      demoNotice: 'Դեմո ձև՝ տվյալները սերվեր չեն ուղարկվում։',
    },
    contact: {
      heading: 'Կապ և հասցե',
      intro: 'Գտիր մեզ Երևանի սրտում կամ զանգիր հարցերի դեպքում։',
      addressLabel: 'Հասցե',
      addressValue: 'Ձորափ 40/2, Երևան (Hotel Dvin-ի հարևանությամբ), Մարշալ Բաղրամյան մետրոյի մոտ',
      phonesLabel: 'Հեռախոսահամարներ',
      membershipLabel: 'Անդամակցություն',
      membershipNumber: '041 910 911',
      membershipHref: 'tel:+37441910911',
      adminLabel: 'Ադմինիստրացիա',
      adminNumber: '041 910 916',
      adminHref: 'tel:+37441910916',
      hoursLabel: 'Աշխատանքային ժամեր',
      hoursMonSat: 'Երկ–Շաբ՝ 07:00–23:00',
      hoursSun: 'Կիր՝ 08:00–22:00',
      mapTitle: 'Balance Sport Complex քարտեզ',
      getDirections: 'Կառուցել երթուղի',
      openMapLabel: 'Բացել քարտեզում',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=40.18197,44.49766',
    },
    footer: {
      location: 'Երևան, Հայաստան',
      socialLabel: 'Սոցիալական ցանցեր',
      instagram: 'Instagram',
      facebook: 'Facebook',
      tiktok: 'TikTok',
      photoNote: 'Լուսանկարները օրինակելի են',
      demoNote: 'Demo version',
      copyright: '© Balance Sport Complex',
    },
    mobileBar: {
      ariaLabel: 'Արագ գործողություններ',
      call: 'Զանգել',
      whatsapp: 'WhatsApp',
      map: 'Քարտեզ',
      callHref: 'tel:+37441910911',
      whatsappHref: 'https://wa.me/37441910911',
    },
  },
  ru: {
    meta: {
      title: 'Balance Sport Complex — Ереван',
      description: 'Тренажёрный зал, бассейн и спа в самом сердце Еревана. Life is better in BALANCE.',
    },
    brand: {
      ariaLabel: 'Balance Sport Complex — главная',
      wordmarkAfterB: 'alance',
      sublabel: 'sport complex',
    },
    nav: {
      services: 'Услуги',
      schedule: 'Расписание',
      pricing: 'Цены',
      trainers: 'Тренеры',
      contact: 'Контакты',
      join: 'Вступить',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      mainNavLabel: 'Основная навигация',
      languageLabel: 'Выбрать язык',
    },
    hero: {
      openNow: 'Сейчас открыто',
      closedNow: 'Сейчас закрыто',
      badge: 'Скоро второй филиал в Давташене',
      headlinePrefix: 'Life is better in',
      headlineAccent: 'BALANCE',
      subline: 'Тренажёрный зал, бассейн и спа в самом сердце Еревана. Тренируйся, восстанавливайся и держи свой ритм.',
      primaryCta: 'Бесплатный пробный визит',
      secondaryCta: 'Позвонить 041 910 911',
      trustRow: '★ 4.3 Yandex · 12K+ Instagram · от 16,000 AMD/мес. (demo)',
      phoneHref: 'tel:+37441910911',
      imageAlt: 'Тёмный современный интерьер тренажёрного зала Balance Sport Complex',
    },
    stats: {
      ariaLabel: 'Ключевые цифры',
      daysValue: '7',
      daysLabel: 'дней в неделю',
      classesLabel: 'занятий в неделю',
      trainersLabel: 'тренеров',
      followersValue: '12K+',
      followersLabel: 'подписчиков в Instagram',
    },
    services: {
      heading: 'Услуги',
      intro: 'Всё в одном комплексе: от силовых тренировок до плавания и полноценного восстановления.',
      photoNote: 'Фотографии являются иллюстративными (placeholders)',
      items: [
        {
          id: 'gym',
          number: '01',
          title: 'Тренажёрный зал',
          description: 'Современное силовое и кардиооборудование для любого уровня.',
        },
        {
          id: 'pool',
          number: '02',
          title: 'Бассейн',
          description: 'Чистый крытый бассейн для регулярного плавания и отдыха.',
        },
        {
          id: 'jacuzziSauna',
          number: '03',
          title: 'Джакузи и сауна',
          description: 'Раздельные сауны для мужчин и женщин и тёплое джакузи.',
        },
        {
          id: 'groupClasses',
          number: '04',
          title: 'Групповые занятия',
          description: 'Йога, пилатес, силовые, кикбоксинг, бокс и зумба.',
          detailLine: 'Pilates · Hatha & Antigravity Yoga · Stretching · Full Body · Total Body · K1 Kickbox · Boxing · Zumba',
        },
        {
          id: 'personalTraining',
          number: '05',
          title: 'Персональные тренировки',
          description: 'Индивидуальный план и питание.',
          detailLine: 'Включено в годовые пакеты',
        },
        {
          id: 'massageSpa',
          number: '06',
          title: 'Массаж и спа',
          description: 'Восстанавливающий и расслабляющий массаж.',
        },
        {
          id: 'ladyZone',
          number: '07',
          title: 'Lady Zone',
          description: 'Отдельная зона только для женщин.',
        },
      ],
      imageAlts: {
        gym: 'Тёмный современный тренажёрный зал со свободными весами',
        pool: 'Спокойный крытый бассейн с отделкой из тёмного камня',
        jacuzziSauna: 'Деревянная сауна и каменное джакузи',
        groupClasses: 'Просторный светлый зал для групповых занятий и йоги',
        personalTraining: 'Зона персональных тренировок в современном зале',
        massageSpa: 'Спокойный массажный и спа-кабинет',
        ladyZone: 'Уютная женская фитнес-зона Lady Zone',
      },
    },
    schedule: {
      heading: 'Расписание занятий',
      intro: 'Выбирай день недели или фильтруй по направлению.',
      tabsLabel: 'Дни недели',
      filterLabel: 'Фильтр по типу',
      filterAll: 'Все',
      timeColumn: 'Время',
      classColumn: 'Занятие',
      trainerColumn: 'Тренер',
      emptyDay: 'Групповых занятий нет',
      emptyFiltered: 'В этот день нет занятий выбранного типа',
      note: 'Расписание может меняться',
      days: {
        mon: { short: 'Пн', full: 'Понедельник' },
        tue: { short: 'Вт', full: 'Вторник' },
        wed: { short: 'Ср', full: 'Среда' },
        thu: { short: 'Чт', full: 'Четверг' },
        fri: { short: 'Пт', full: 'Пятница' },
        sat: { short: 'Сб', full: 'Суббота' },
        sun: { short: 'Вс', full: 'Воскресенье' },
      },
      categories: {
        yoga: 'Йога',
        pilates: 'Пилатес',
        strength: 'Силовые',
        combat: 'Единоборства',
        dance: 'Танцы',
        stretching: 'Стретчинг',
      },
      classes: {
        pilates: 'Pilates',
        hathaYoga: 'Hatha Yoga',
        antigravityYoga: 'Antigravity Yoga',
        stretching: 'Stretching',
        fullBody: 'Full Body',
        totalBody: 'Total Body',
        k1Kickbox: 'K1 Kickbox',
        boxing: 'Boxing',
        zumba: 'Zumba',
      },
      trainers: {
        emilia: 'Эмилия',
        armine: 'Армине',
        armen: 'Армен',
        vard: 'Вард',
        karo: 'Каро',
        mari: 'Мари',
      },
    },
    pricing: {
      heading: 'Цены и пакеты',
      intro: 'Годовые абонементы по удобному для тебя времени посещения.',
      annualLabel: 'Годовой пакет',
      mostPopular: 'Самый популярный',
      promo: {
        kicker: 'Специальное предложение',
        demoTag: 'DEMO цена',
        headline: 'Годовой пакет: 12+1 месяцев, от 180,000 AMD',
        details: 'Количество пакетов ограничено, уточняй актуальные предложения у команды.',
        cta: 'Записаться на пробное посещение',
      },
      packages: [
        {
          id: 'morning',
          name: 'Утренний',
          slotNote: 'Утренние часы (точное время уточняется)',
          priceLabel: 'от 16,000 AMD',
          priceUnit: '/ мес., demo',
          demoTag: 'DEMO цена',
          features: [
            'Тренажёрный зал и кардиозона',
            'Бассейн, джакузи и сауна',
            'Групповые занятия',
            'Персональные тренировки и питание',
          ],
          cta: 'Записаться на пробное посещение',
        },
        {
          id: 'middle',
          name: 'Дневной',
          slotNote: 'Полный день (точное время уточняется)',
          priceLabel: 'Цена по запросу',
          priceUnit: '',
          demoTag: 'DEMO',
          features: [
            'Тренажёрный зал и кардиозона',
            'Бассейн, джакузи и сауна',
            'Все групповые занятия',
            'Персональные тренировки и питание',
          ],
          cta: 'Записаться на пробное посещение',
        },
        {
          id: 'offPeak',
          name: 'Вне пика',
          slotNote: 'Выбранные часы (точное время уточняется)',
          priceLabel: 'Цена по запросу',
          priceUnit: '',
          demoTag: 'DEMO',
          features: [
            'Тренажёрный зал и кардиозона',
            'Бассейн, джакузи и сауна',
            'Групповые занятия',
            'Персональные тренировки и питание',
          ],
          cta: 'Записаться на пробное посещение',
        },
      ],
      comparison: {
        heading: 'Что включено',
        featureColumn: 'Условие',
        rows: [
          {
            id: 'accessHours',
            label: 'Часы доступа',
            morning: '07:00–15:00 (уточняется)',
            middle: 'полный день (уточняется)',
            offPeak: 'выбранные часы (уточняется)',
          },
          {
            id: 'guestVisits',
            label: 'Гостевые визиты',
            morning: 'уточняется',
            middle: 'уточняется',
            offPeak: 'уточняется',
          },
        ],
        summaryNote: 'Все пакеты включают тренажёрный зал, бассейн, сауну и джакузи, групповые занятия, персонального тренера и консультацию по питанию.',
      },
      disclaimer: 'Цены указаны для примера; итоговая стоимость уточняется.',
      specialOffersLabel: 'Специальные предложения',
      specialOffers: [
        'Врачам скидка до 30%',
        'Пакет для женщин после родов',
        'Социальный пакет 30%',
      ],
    },
    faq: {
      heading: 'Частые вопросы',
      intro: 'Основная информация по договору и правилам клуба.',
      items: [
        {
          id: 'contract',
          question: 'Какие условия договора?',
          answer: 'Подробные условия годовых и других пакетов, а также порядок оплаты предоставляются на ресепшене.',
          statusNote: 'Уточняется',
        },
        {
          id: 'freezing',
          question: 'Можно ли заморозить абонемент?',
          answer: 'Точные правила и доступный срок заморозки абонемента будут подтверждены администрацией клуба.',
          statusNote: 'Уточняется',
        },
        {
          id: 'transfer',
          question: 'Можно ли переоформить абонемент на другого человека?',
          answer: 'Условия передачи членства другому лицу подлежат окончательному подтверждению.',
          statusNote: 'Уточняется',
        },
        {
          id: 'guest',
          question: 'Есть ли гостевые визиты?',
          answer: 'Количество и стоимость гостевых посещений в зависимости от пакета будут уточнены дополнительно.',
          statusNote: 'Уточняется',
        },
        {
          id: 'cancellation',
          question: 'Как работает отмена абонемента?',
          answer: 'Правила отмены и возврата средств будут указаны в итоговом договоре.',
          statusNote: 'Уточняется',
        },
      ],
    },
    trainers: {
      heading: 'Тренеры',
      intro: 'Инструкторы групповых программ и тренеры бассейна.',
      tabsLabel: 'Категории тренеров',
      groupHeading: 'Групповые программы',
      poolHeading: 'Тренеры бассейна',
      groupRole: 'Групповые программы',
      poolRole: 'Тренер бассейна',
      poolSpecialty: 'Плавание и водная подготовка',
      poolCoaches: {
        milena: 'Милена',
        alik: 'Алик',
        selin: 'Селин',
        gagik: 'Гагик',
      },
      teachesLabel: 'Направления',
    },
    davtashen: {
      kicker: 'Второй филиал',
      heading: 'Филиал в Давташене — скоро открытие',
      body: 'Оставь контакты в списке ожидания, чтобы первым узнать о предпродаже абонементов и специальных условиях.',
      nameLabel: 'Имя',
      namePlaceholder: 'Например, Арам',
      phoneLabel: 'Телефон',
      phonePlaceholder: '041 000 000',
      submitLabel: 'Встать в лист ожидания',
      errorName: 'Пожалуйста, укажи имя.',
      errorPhone: 'Укажи армянский номер телефона (например, 041 000 000 или +374 41 000 000).',
      successTitle: 'Ты в списке ожидания',
      successBody: 'Это демо-заявка. В рабочей версии команда свяжется с тобой по условиям предпродажи.',
      resetLabel: 'Отправить ещё раз',
    },
    socialProof: {
      heading: 'Отзывы и соцсети',
      ratingValue: '4.3',
      ratingScale: '/ 5',
      ratingCaption: '228 оценок на Яндекс Картах',
      starsAriaLabel: 'Рейтинг 4.3 из 5 звёзд',
      testimonialsLabel: 'Отзывы гостей',
      testimonials: [
        {
          id: 't1',
          quote: 'Место для реального отзыва гостя о тренажёрном зале, чистоте и атмосфере.',
          authorLabel: 'Анонимный гость',
          marker: 'placeholder',
        },
        {
          id: 't2',
          quote: 'Место для реального отзыва гостя о бассейне, джакузи и сауне.',
          authorLabel: 'Анонимный гость',
          marker: 'placeholder',
        },
        {
          id: 't3',
          quote: 'Место для реального отзыва гостя о групповых занятиях и тренерах.',
          authorLabel: 'Анонимный гость',
          marker: 'placeholder',
        },
      ],
      instagramLabel: 'Instagram',
      instagramHeadline: '12K+ подписчиков',
      instagramHandle: '@balancesportcomplex',
      instagramCta: 'Открыть Instagram',
      instagramUrl: 'https://www.instagram.com/balancesportcomplex/',
    },
    trial: {
      heading: 'Бесплатный пробный визит',
      intro: 'Выбери удобное время и направление, чтобы познакомиться с комплексом.',
      benefits: [
        'Бесплатный первый визит',
        'Экскурсия по комплексу',
        'Консультация с тренером',
      ],
      nameLabel: 'Имя',
      namePlaceholder: 'Твоё имя',
      phoneLabel: 'Телефон',
      phonePlaceholder: '041 000 000',
      timeSlotLabel: 'Удобное время',
      timeSlots: {
        morning: 'Утренний',
        middle: 'Дневной',
        offPeak: 'Вне пика',
      },
      interestLabel: 'Что интересует',
      interests: {
        gym: 'Тренажёрный зал',
        pool: 'Бассейн',
        classes: 'Групповые занятия',
      },
      submitLabel: 'Отправить заявку',
      errorName: 'Пожалуйста, укажи имя.',
      errorPhone: 'Укажи армянский номер телефона (например, 041 000 000 или +374 41 000 000).',
      successTitle: 'Спасибо, заявка принята',
      successBody: 'Это демо-форма — данные никуда не отправляются. В рабочей версии мы свяжемся с тобой для подтверждения времени.',
      resetLabel: 'Оставить новую заявку',
      demoNotice: 'Демо-форма — отправка без сервера.',
    },
    contact: {
      heading: 'Контакты',
      intro: 'Мы находимся в центре Еревана — звони или приходи в гости.',
      addressLabel: 'Адрес',
      addressValue: 'Дзорап 40/2, Ереван (рядом с отелем Dvin), метро Маршал Баграмян',
      phonesLabel: 'Телефоны',
      membershipLabel: 'Абонементы',
      membershipNumber: '041 910 911',
      membershipHref: 'tel:+37441910911',
      adminLabel: 'Администрация',
      adminNumber: '041 910 916',
      adminHref: 'tel:+37441910916',
      hoursLabel: 'Часы работы',
      hoursMonSat: 'Пн–Сб: 07:00–23:00',
      hoursSun: 'Вс: 08:00–22:00',
      mapTitle: 'Карта Balance Sport Complex',
      getDirections: 'Проложить маршрут',
      openMapLabel: 'Открыть на карте',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=40.18197,44.49766',
    },
    footer: {
      location: 'Ереван, Армения',
      socialLabel: 'Социальные сети',
      instagram: 'Instagram',
      facebook: 'Facebook',
      tiktok: 'TikTok',
      photoNote: 'Фотографии являются иллюстративными',
      demoNote: 'Demo version',
      copyright: '© Balance Sport Complex',
    },
    mobileBar: {
      ariaLabel: 'Быстрые действия',
      call: 'Позвонить',
      whatsapp: 'WhatsApp',
      map: 'Карта',
      callHref: 'tel:+37441910911',
      whatsappHref: 'https://wa.me/37441910911',
    },
  },
  en: {
    meta: {
      title: 'Balance Sport Complex — Yerevan',
      description: 'Gym, pool, and spa in the heart of Yerevan, Armenia. Life is better in BALANCE.',
    },
    brand: {
      ariaLabel: 'Balance Sport Complex — home',
      wordmarkAfterB: 'alance',
      sublabel: 'sport complex',
    },
    nav: {
      services: 'Services',
      schedule: 'Schedule',
      pricing: 'Pricing',
      trainers: 'Trainers',
      contact: 'Contact',
      join: 'Join',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNavLabel: 'Primary navigation',
      languageLabel: 'Select language',
    },
    hero: {
      openNow: 'Open now',
      closedNow: 'Closed now',
      badge: 'Second branch coming soon in Davtashen',
      headlinePrefix: 'Life is better in',
      headlineAccent: 'BALANCE',
      subline: 'Gym, pool, and spa in the heart of Yerevan. Train hard, recover well, and keep your rhythm.',
      primaryCta: 'Free trial visit',
      secondaryCta: 'Call 041 910 911',
      trustRow: '★ 4.3 Yandex · 12K+ Instagram · from 16,000 AMD/month (demo)',
      phoneHref: 'tel:+37441910911',
      imageAlt: 'Dark modern gym interior inside Balance Sport Complex',
    },
    stats: {
      ariaLabel: 'Key numbers',
      daysValue: '7',
      daysLabel: 'days a week',
      classesLabel: 'classes per week',
      trainersLabel: 'trainers',
      followersValue: '12K+',
      followersLabel: 'followers',
    },
    services: {
      heading: 'Services',
      intro: 'Everything under one roof — from strength training to swimming and proper recovery.',
      photoNote: 'Photos are illustrative placeholders',
      items: [
        {
          id: 'gym',
          number: '01',
          title: 'Gym',
          description: 'Modern strength and cardio equipment for every experience level.',
        },
        {
          id: 'pool',
          number: '02',
          title: 'Swimming pool',
          description: 'Calm indoor pool for lap swimming and post-workout recovery.',
        },
        {
          id: 'jacuzziSauna',
          number: '03',
          title: 'Sauna & jacuzzi',
          description: 'Separate men’s and women’s saunas plus a warm jacuzzi.',
        },
        {
          id: 'groupClasses',
          number: '04',
          title: 'Group classes',
          description: 'Yoga, Pilates, strength, kickbox, boxing, and Zumba.',
          detailLine: 'Pilates · Hatha & Antigravity Yoga · Stretching · Full Body · Total Body · K1 Kickbox · Boxing · Zumba',
        },
        {
          id: 'personalTraining',
          number: '05',
          title: 'Personal training',
          description: 'Coaching and nutrition consulting.',
          detailLine: 'Included in annual packages',
        },
        {
          id: 'massageSpa',
          number: '06',
          title: 'Massage & spa',
          description: 'Restorative and relaxing sessions.',
        },
        {
          id: 'ladyZone',
          number: '07',
          title: 'Lady Zone',
          description: 'Dedicated women-only training space.',
        },
      ],
      imageAlts: {
        gym: 'Dark modern gym with strength racks and free weights',
        pool: 'Calm indoor lap swimming pool with dark stone deck',
        jacuzziSauna: 'Wooden sauna and warm basalt stone jacuzzi',
        groupClasses: 'Bright studio for group classes and aerial yoga',
        personalTraining: 'Personal training coaching area inside the gym',
        massageSpa: 'Quiet massage and spa treatment room',
        ladyZone: 'Dedicated boutique Lady Zone fitness studio',
      },
    },
    schedule: {
      heading: 'Class schedule',
      intro: 'Pick a day or filter by class type.',
      tabsLabel: 'Days of the week',
      filterLabel: 'Filter by class type',
      filterAll: 'All',
      timeColumn: 'Time',
      classColumn: 'Class',
      trainerColumn: 'Trainer',
      emptyDay: 'No group classes',
      emptyFiltered: 'No classes of this type on this day',
      note: 'Schedule may change',
      days: {
        mon: { short: 'Mon', full: 'Monday' },
        tue: { short: 'Tue', full: 'Tuesday' },
        wed: { short: 'Wed', full: 'Wednesday' },
        thu: { short: 'Thu', full: 'Thursday' },
        fri: { short: 'Fri', full: 'Friday' },
        sat: { short: 'Sat', full: 'Saturday' },
        sun: { short: 'Sun', full: 'Sunday' },
      },
      categories: {
        yoga: 'Yoga',
        pilates: 'Pilates',
        strength: 'Strength',
        combat: 'Combat',
        dance: 'Dance',
        stretching: 'Stretching',
      },
      classes: {
        pilates: 'Pilates',
        hathaYoga: 'Hatha Yoga',
        antigravityYoga: 'Antigravity Yoga',
        stretching: 'Stretching',
        fullBody: 'Full Body',
        totalBody: 'Total Body',
        k1Kickbox: 'K1 Kickbox',
        boxing: 'Boxing',
        zumba: 'Zumba',
      },
      trainers: {
        emilia: 'Emilia',
        armine: 'Armine',
        armen: 'Armen',
        vard: 'Vard',
        karo: 'Karo',
        mari: 'Mari',
      },
    },
    pricing: {
      heading: 'Pricing',
      intro: 'Annual membership packages structured around your preferred time slot.',
      annualLabel: 'Annual package',
      mostPopular: 'Most popular',
      promo: {
        kicker: 'Featured offer',
        demoTag: 'DEMO price',
        headline: 'Annual package: 12+1 months, from 180,000 AMD',
        details: 'Limited number of packages, ask the team for current offers.',
        cta: 'Book a free trial visit',
      },
      packages: [
        {
          id: 'morning',
          name: 'Morning',
          slotNote: 'Morning access slot (exact hours to be confirmed)',
          priceLabel: 'from 16,000 AMD',
          priceUnit: '/ month, demo',
          demoTag: 'DEMO price',
          features: [
            'Gym & cardio floor',
            'Pool, jacuzzi & sauna',
            'Group classes',
            'Personal training & nutrition consulting',
          ],
          cta: 'Book a free trial visit',
        },
        {
          id: 'middle',
          name: 'Daytime',
          slotNote: 'Full-day access (exact hours to be confirmed)',
          priceLabel: 'Price on request',
          priceUnit: '',
          demoTag: 'DEMO',
          features: [
            'Gym & cardio floor',
            'Pool, jacuzzi & sauna',
            'All group classes',
            'Personal training & nutrition consulting',
          ],
          cta: 'Book a free trial visit',
        },
        {
          id: 'offPeak',
          name: 'Off-peak',
          slotNote: 'Selected hours (exact hours to be confirmed)',
          priceLabel: 'Price on request',
          priceUnit: '',
          demoTag: 'DEMO',
          features: [
            'Gym & cardio floor',
            'Pool, jacuzzi & sauna',
            'Group classes',
            'Personal training & nutrition consulting',
          ],
          cta: 'Book a free trial visit',
        },
      ],
      comparison: {
        heading: "What's included",
        featureColumn: 'Access',
        rows: [
          {
            id: 'accessHours',
            label: 'Access hours',
            morning: '07:00–15:00 (to be confirmed)',
            middle: 'full day (to be confirmed)',
            offPeak: 'selected hours (to be confirmed)',
          },
          {
            id: 'guestVisits',
            label: 'Guest visits',
            morning: 'to be confirmed',
            middle: 'to be confirmed',
            offPeak: 'to be confirmed',
          },
        ],
        summaryNote: 'All packages include gym, pool, sauna & jacuzzi, group classes, personal trainer and nutrition consulting.',
      },
      disclaimer: 'Prices are illustrative; final prices to be confirmed',
      specialOffersLabel: 'Special offers',
      specialOffers: [
        'Doctors up to 30% off',
        'Package for women after childbirth',
        '30% social package',
      ],
    },
    faq: {
      heading: 'FAQ',
      intro: 'Key membership policies and practical details.',
      items: [
        {
          id: 'contract',
          question: 'Contract terms',
          answer: 'Standard annual contract terms, payment options, and commitment periods are shared at reception.',
          statusNote: 'To be confirmed',
        },
        {
          id: 'freezing',
          question: 'Freezing',
          answer: 'Eligibility rules and maximum freeze duration for annual memberships will be finalized by the club.',
          statusNote: 'To be confirmed',
        },
        {
          id: 'transfer',
          question: 'Transferring a membership',
          answer: 'Terms and any applicable administrative steps for transferring a package to another person are pending confirmation.',
          statusNote: 'To be confirmed',
        },
        {
          id: 'guest',
          question: 'Guest visits',
          answer: 'The number of guest passes and single-visit rates per membership tier will be confirmed with final pricing.',
          statusNote: 'To be confirmed',
        },
        {
          id: 'cancellation',
          question: 'Cancellation',
          answer: 'Cancellation notice periods and refund policies will be detailed in the final membership agreement.',
          statusNote: 'To be confirmed',
        },
      ],
    },
    trainers: {
      heading: 'Trainers',
      intro: 'Meet the group instructors and pool coaches across Balance Sport Complex.',
      tabsLabel: 'Trainer teams',
      groupHeading: 'Group classes',
      poolHeading: 'Pool coaches',
      groupRole: 'Group instructor',
      poolRole: 'Pool coach',
      poolSpecialty: 'Swimming & aquatic coaching',
      poolCoaches: {
        milena: 'Milena',
        alik: 'Alik',
        selin: 'Selin',
        gagik: 'Gagik',
      },
      teachesLabel: 'Teaches',
    },
    davtashen: {
      kicker: 'Second branch',
      heading: 'Davtashen branch, coming soon',
      body: 'Join the waitlist to hear first about presale memberships and early opening offers for our second Yerevan location.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      phoneLabel: 'Phone',
      phonePlaceholder: '041 000 000',
      submitLabel: 'Join waitlist',
      errorName: 'Please enter your name.',
      errorPhone: 'Please enter a valid Armenian phone number (e.g. 041 000 000 or +374 41 000 000).',
      successTitle: 'You are on the waitlist',
      successBody: 'This is a demo form. On the live site, our team will reach out with presale membership details.',
      resetLabel: 'Submit another entry',
    },
    socialProof: {
      heading: 'Reviews & social',
      ratingValue: '4.3',
      ratingScale: '/ 5',
      ratingCaption: '228 ratings on Yandex Maps',
      starsAriaLabel: 'Rated 4.3 out of 5 stars',
      testimonialsLabel: 'Guest testimonials',
      testimonials: [
        {
          id: 't1',
          quote: 'Anonymous guest review text regarding the gym floor, equipment, and atmosphere.',
          authorLabel: 'Anonymous guest',
          marker: 'placeholder',
        },
        {
          id: 't2',
          quote: 'Anonymous guest review text regarding the swimming pool, jacuzzi, and sauna.',
          authorLabel: 'Anonymous guest',
          marker: 'placeholder',
        },
        {
          id: 't3',
          quote: 'Anonymous guest review text regarding group classes and instructors.',
          authorLabel: 'Anonymous guest',
          marker: 'placeholder',
        },
      ],
      instagramLabel: 'Instagram',
      instagramHeadline: '12K+ followers',
      instagramHandle: '@balancesportcomplex',
      instagramCta: 'Visit Instagram',
      instagramUrl: 'https://www.instagram.com/balancesportcomplex/',
    },
    trial: {
      heading: 'Free trial visit',
      intro: 'Leave your details, pick a preferred time slot and focus, and experience the complex.',
      benefits: [
        'Free first visit',
        'Tour of the facility',
        'Consultation with a trainer',
      ],
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      phoneLabel: 'Phone',
      phonePlaceholder: '041 000 000',
      timeSlotLabel: 'Preferred time slot',
      timeSlots: {
        morning: 'Morning',
        middle: 'Daytime',
        offPeak: 'Off-peak',
      },
      interestLabel: 'Interest',
      interests: {
        gym: 'Gym',
        pool: 'Pool',
        classes: 'Classes',
      },
      submitLabel: 'Request trial visit',
      errorName: 'Please enter your name.',
      errorPhone: 'Please enter a valid Armenian phone number (e.g. 041 000 000 or +374 41 000 000).',
      successTitle: 'Request received',
      successBody: 'This is a demo form — no data was sent to a server. On the live site, our team would confirm your visit by phone.',
      resetLabel: 'Submit another request',
      demoNotice: 'Demo form — client-side validation only, no backend.',
    },
    contact: {
      heading: 'Contact',
      intro: 'Visit us in the heart of Yerevan or call our team directly.',
      addressLabel: 'Address',
      addressValue: 'Dzorap 40/2, Yerevan (next to Hotel Dvin), near Marshal Baghramyan metro',
      phonesLabel: 'Phones',
      membershipLabel: 'Membership',
      membershipNumber: '041 910 911',
      membershipHref: 'tel:+37441910911',
      adminLabel: 'Admin',
      adminNumber: '041 910 916',
      adminHref: 'tel:+37441910916',
      hoursLabel: 'Opening hours',
      hoursMonSat: 'Mon–Sat 07:00–23:00',
      hoursSun: 'Sun 08:00–22:00',
      mapTitle: 'Balance Sport Complex map',
      getDirections: 'Get directions',
      openMapLabel: 'Open in Maps',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=40.18197,44.49766',
    },
    footer: {
      location: 'Yerevan, Armenia',
      socialLabel: 'Social links',
      instagram: 'Instagram',
      facebook: 'Facebook',
      tiktok: 'TikTok',
      photoNote: 'Photos are illustrative placeholders',
      demoNote: 'Demo version',
      copyright: '© Balance Sport Complex',
    },
    mobileBar: {
      ariaLabel: 'Quick actions',
      call: 'Call',
      whatsapp: 'WhatsApp',
      map: 'Map',
      callHref: 'tel:+37441910911',
      whatsappHref: 'https://wa.me/37441910911',
    },
  },
};
