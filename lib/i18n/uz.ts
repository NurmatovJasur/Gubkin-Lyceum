import type { Dictionary } from './ru';

/**
 * Tekst interfeysa (oʻzbek tili, lotin yozuvi).
 *
 * Soʻzlar ataylab oddiy tanlangan: kitobiy va murakkab iboralar oʻrniga
 * har kim tushunadigan kundalik soʻzlar ishlatilgan.
 * Tuzilishi `ru.ts` bilan bir xil boʻlishi shart.
 */
export const uz: Dictionary = {
  site: {
    name: 'I.M. Gubkin nomidagi akademik litsey',
    fullName: 'I.M. Gubkin nomidagi Rossiya neft va gaz universiteti Toshkent filiali huzuridagi akademik litsey',
    nameLines: ['Akademik litsey', 'I.M. Gubkin nomidagi'],
    shortName: 'Gubkin litseyi',
    titleSuffix: 'Gubkin akademik litseyi',
    parentName: 'I.M. Gubkin nomidagi Rossiya davlat neft va gaz (milliy tadqiqot) universiteti',
    parentShort: 'I.M. Gubkin nomidagi Rossiya neft va gaz universiteti',
    tagline: 'I.M. Gubkin nomidagi Rossiya neft va gaz universiteti filiali huzuridagi akademik litsey.',
    street: 'Vodnik massivi, 84-uy',
    locality: 'Toshkent',
    region: 'Bektemir tumani',
    seoTitle: 'Toshkentdagi I.M. Gubkin nomidagi akademik litsey | Qabul',
    seoDescription:
      'Toshkentdagi Gubkin akademik litseyi: iqtisodiyot, texnika, moliya, IT, bioinjeneriya. Guruhda 26 tagacha oʻquvchi, tajribali ustozlar, oliy oʻquv yurtiga tayyorgarlik.',
    keywords: [
      'Gubkin akademik litseyi',
      'Toshkentdagi Gubkin litseyi',
      'Toshkent akademik litsey',
      'Rossiya neft va gaz universiteti huzuridagi litsey',
      'Toshkentdagi Rossiya neft va gaz universiteti',
      'Toshkentda litseyga qabul',
      'akademik litseyga qabul',
      'universitet huzuridagi litsey Toshkent',
      'Bektemir tumani litsey',
      'Gubkin lyceum Tashkent',
      'Gubkin akademik litseyi'
    ],
    alternateNames: [
      'Gubkin litseyi',
      'Gubkin akademik litseyi',
      'Toshkentdagi Rossiya neft va gaz universiteti huzuridagi akademik litsey',
      'Gubkin Academic Lyceum',
      'Gubkin akademik litseyi'
    ],
    ogAlt: 'Toshkentdagi I.M. Gubkin nomidagi Rossiya neft va gaz universiteti filiali huzuridagi akademik litsey',
    directionsCatalog: 'Taʼlim yoʻnalishlari',
    directionName: '«{title}» yoʻnalishi'
  },

  nav: {
    about: 'Litsey haqida',
    'about-overview': 'Litsey haqida',
    administration: 'Maʼmuriyat',
    teachers: 'Oʻqituvchilar',
    directions: 'Yoʻnalishlar',
    admission: 'Qabul',
    news: 'Yangiliklar',
    contacts: 'Aloqa'
  },

  footer: {
    lyceum: 'Litsey',
    admission: 'Qabul',
    contacts: 'Aloqa',
    howToApply: 'Qanday topshiriladi',
    documents: 'Hujjatlar',
    faq: 'Koʻp beriladigan savollar',
    privacy: 'Maxfiylik siyosati',
    navLabel: 'Sayt pastidagi menyu'
  },

  a11y: {
    skip: 'Asosiy qismga oʻtish',
    mainNav: 'Asosiy menyu',
    mobileNav: 'Telefon uchun menyu',
    breadcrumbs: 'Sahifa yoʻli',
    home: 'Bosh sahifa',
    homeLink: '{name} — bosh sahifaga',
    section: 'Sayt boʻlimi',
    openMenu: 'Menyuni ochish',
    closeMenu: 'Menyuni yopish',
    onMap: 'Litsey xaritada: {address}',
    call: 'Qoʻngʻiroq qilish: {phone}',
    language: 'Sayt tili',
    languageCurrent: '{short} — sayt tili: {label}',
    close: 'Yopish',
    previous: 'Oldingi rasm',
    next: 'Keyingi rasm',
    previousSlide: 'Oldingi rasm',
    nextSlide: 'Keyingi rasm',
    openPhoto: 'Rasmni ochish: {alt}',
    photoOf: 'Rasm: {n} / {total}',
    itemOf: '{item} {n} / {total}',
    photoItem: 'Rasm',
    photoNumber: '{n}-rasm',
    photoPage: 'Rasmlar, {n}-sahifa',
    viewer: 'Rasmlarni koʻrish',
    zoom: 'Kattalashtirish',
    slideshowStart: 'Slayd-shouni boshlash',
    slideshowStop: 'Slayd-shouni toʻxtatish',
    thumbnails: 'Kichik rasmlar',
    prevSections: 'Oldingi boʻlimlar',
    nextSections: 'Keyingi boʻlimlar',
    showSections: '{from}–{to}-boʻlimlarni koʻrsatish',
    pages: 'Roʻyxat sahifalari',
    nextPage: 'Keyingi sahifa',
    events: 'Tadbirlar',
    countPending: 'soni aniqlanmoqda'
  },

  common: {
    details: 'Batafsil',
    allNews: 'Barcha yangiliklar',
    call: 'Qoʻngʻiroq qilish',
    writeUs: 'Bizga yozing',
    lyceumPhoto: 'Litsey surati',
    pending: '[ANIQLASHTIRILADI]',
    datePending: '[SANA]',
    months: [
      'yanvar',
      'fevral',
      'mart',
      'aprel',
      'may',
      'iyun',
      'iyul',
      'avgust',
      'sentabr',
      'oktabr',
      'noyabr',
      'dekabr'
    ]
  },

  newsCategories: {
    'Международное сотрудничество': 'Xalqaro hamkorlik',
    Экскурсии: 'Ekskursiyalar',
    Проекты: 'Loyihalar',
    Встречи: 'Uchrashuvlar',
    Олимпиады: 'Olimpiadalar',
    Спорт: 'Sport',
    Объявления: 'Eʼlonlar',
    Другое: 'Boshqa'
  },

  imageCaptions: {
    'Занятие в аудитории': 'Auditoriyadagi dars',
    'Учащиеся и преподаватели лицея': 'Litsey oʻquvchilari va oʻqituvchilari',
    'Занятие в учебном центре HANCOM': 'HANCOM oʻquv markazidagi dars',
    'Вопрос из зала на встрече': 'Uchrashuvda zaldan berilgan savol',
    'Встреча с гостями в актовом зале': 'Aktlar zalida mehmonlar bilan uchrashuv',
    'Делегация лицея в Республике Корея': 'Litsey delegatsiyasi Koreya Respublikasida',
    'Университет Чунг-Ан, Сеул': 'Chung-Ang universiteti, Seul',
    'Международный молодёжный форум в Республике Корея': 'Koreya Respublikasidagi xalqaro yoshlar forumi'
  },

  categories: {
    'Международное сотрудничество': 'Xalqaro hamkorlik',
    'Экскурсии': 'Sayohatlar',
    'Проекты': 'Loyihalar',
    'Встречи': 'Uchrashuvlar',
    'Олимпиады': 'Olimpiadalar',
    'Спорт': 'Sport',
    'Объявления': 'Eʼlonlar',
    'Другое': 'Boshqa'
  },

  crumbs: {
    about: 'Litsey haqida',
    admission: 'Qabul',
    life: 'Litseydagi hayot',
    newsEvents: 'Yangiliklar va tadbirlar'
  },

  menus: {
    lyceum: 'Litsey haqida',
    admission: 'Qabul',
    life: 'Litseydagi hayot',
    newsSection: 'Yangiliklar va tadbirlar',
    about: 'Litsey haqida',
    administration: 'Maʼmuriyat',
    teachers: 'Oʻqituvchilar',
    club: 'Oʻquvchilar klubi',
    sport: 'Sport maydonlari',
    facilities: 'Litsey sharoitlari',
    events: 'Tadbirlar',
    contacts: 'Aloqa',
    howToApply: 'Qanday topshiriladi',
    allDirections: 'Barcha yoʻnalishlar',
    directions: 'Yoʻnalishlar',
    faq: 'Koʻp beriladigan savollar',
    news: 'Yangiliklar'
  },

  ranks: {
    professor: 'Professorlar',
    chief: 'Bosh oʻqituvchilar',
    senior: 'Katta oʻqituvchilar',
    leading: 'Yetakchi oʻqituvchilar'
  },

  adminLevels: {
    director: { title: 'Direktor', caption: 'Litseyni boshqaradi' },
    deputies: { title: 'Direktor oʻrinbosarlari', caption: 'Oʻquv jarayoni va oʻquvchilar bilan ish' },
    services: { title: 'Maʼmuriy xizmatlar', caption: 'Moliya, kadrlar va hujjatlar' },
    specialists: { title: 'Mutaxassislar', caption: 'Oʻquvchilarga va oʻquv ishlariga yordam' }
  },

  aside: {
    questionsLine1: 'Savollaringiz',
    questionsLine2: 'bormi?',
    call: 'Qoʻngʻiroq qilish',
    writeUs: 'Bizga yozing'
  },

  pages: {
    home: {},
    about: {
      title: 'Toshkentdagi litsey haqida',
      description:
        'Toshkentdagi I.M. Gubkin nomidagi Rossiya neft va gaz universiteti filiali huzuridagi akademik litsey: beshta yoʻnalish, tajribali oʻqituvchilar, xalqaro loyihalar va hamkor universitetlar.',
      banner: 'Toshkentdagi Gubkin akademik litseyi',
      crumb: 'Biz haqimizda',
      gallery: 'Litsey suratlari'
    },
    administration: {
      title: 'Litsey maʼmuriyati',
      description:
        'Toshkentdagi Gubkin akademik litseyi rahbariyati: direktor, oʻrinbosarlar, buxgalteriya, kadrlar boʻlimi, psixolog va mutaxassislar. Xonalar va murojaat masalalari.',
      keywords: ['Gubkin litseyi direktori', 'Toshkent litsey maʼmuriyati'],
      banner: 'Litsey rahbariyati',
      crumb: 'Maʼmuriyat'
    },
    admission: {
      title: 'Litseyga qabul',
      description:
        'Toshkentdagi Gubkin akademik litseyiga qanday topshirish mumkin: yoʻnalish tanlash, hujjatlar, kirish sinovlari, koʻp beriladigan savollarga javoblar va qabul komissiyasi bilan aloqa.',
      keywords: ['litseyga qanday topshirish', 'litseyga qabul hujjatlari', 'Toshkent litseyi qabul komissiyasi'],
      banner: 'Akademik litseyga qabul',
      crumb: 'Qanday topshiriladi'
    },
    directions: {
      title: 'Litseyning taʼlim yoʻnalishlari',
      description:
        'Toshkentdagi Gubkin litseyining beshta yoʻnalishi: iqtisodiyot, texnika, moliya, IT va bioinjeneriya. Fanlar, koʻnikmalar, loyihalar va oʻqishni davom ettirish uchun universitetlar.',
      keywords: ['litsey yoʻnalishlari', 'Toshkent litseyida taʼlim yoʻnalishlari'],
      banner: 'Gubkin litseyidagi taʼlim yoʻnalishlari',
      crumb: 'Yoʻnalishlar'
    },
    direction: {
      title: '«{title}» yoʻnalishi',
      description:
        'Gubkin litseyida (Toshkent) «{title}» yoʻnalishi: {description} Fanlar: {subjects}. Kichik guruhlar, oliy oʻquv yurtiga tayyorlov.',
      keywordA: '{title} litsey Toshkent',
      keywordB: '{title} yoʻnalishi akademik litsey',
      banner: 'Gubkin litseyida «{title}» yoʻnalishi',
      intro:
        'Darslarni litseyning tajribali oʻqituvchilari oʻtadi, oliy oʻquv yurtiga tayyorgarlik esa birinchi darsdan boshlanadi. Oʻquv rejasining tafsilotlarini qabul komissiyasi aytib beradi.',
      learnAdmission: 'Qabul haqida bilib olish',
      study: 'Nimalar oʻrganiladi',
      subjects: 'Asosiy fanlar',
      subjectsNote: 'Yoʻnalishning asosiy fanlari. Toʻliq oʻquv rejasi litseyning qabul komissiyasida.',
      skills: 'Oʻquvchilar qanday koʻnikmalar oladi',
      activities: 'Loyihalar, olimpiadalar, tadbirlar',
      activitiesNote:
        'Tadbirlar roʻyxati har oʻquv yili yangilanadi — soʻnggi xabarlarni «Yangiliklar» boʻlimidan koʻring.',
      next: 'Keyin qayerga topshirish mumkin',
      nextNote:
        'Litseyning hamkor universitetlari va I.M. Gubkin nomidagi Rossiya neft va gaz universiteti filiali. Mutaxassislikni bitiruvchining oʻzi tanlaydi.',
      ctaLine1: 'Oʻqishni xohlaysizmi:',
      ctaLine2: '«{title}» yoʻnalishidami?',
      others: 'Boshqa yoʻnalishlar'
    },
    news: {
      title: 'Litsey yangiliklari',
      description:
        'Toshkentdagi Gubkin akademik litseyi yangiliklari: xalqaro loyihalar, korxonalarga sayohatlar, olimlar bilan uchrashuvlar, olimpiadalar va tadbirlar.',
      keywords: ['Gubkin litseyi yangiliklari', 'Toshkent litseyi tadbirlari'],
      banner: 'Litsey yangiliklari va yutuqlari',
      crumb: 'Yangiliklar',
      also: 'Buni ham oʻqing'
    },
    teachers: {
      title: 'Litsey oʻqituvchilari',
      description:
        'Toshkentdagi Gubkin akademik litseyi pedagoglari: professorlar, fan nomzodlari, ilmiy maqolalar va oʻquv dasturlari mualliflari. Fanlar, lavozimlar va yutuqlar.',
      keywords: ['Gubkin litseyi oʻqituvchilari', 'Toshkent akademik litseyi oʻqituvchilari'],
      banner: 'Oʻqituvchilar va ustozlar',
      crumb: 'Oʻqituvchilar'
    },
    teacher: {
      title: '{name} — oʻqituvchi',
      lead: '{name} — {role}, {subject}. Gubkin akademik litseyi, Toshkent.',
      subject: 'Fan',
      portrait: 'Oʻqituvchi portreti',
      position: 'Lavozimi',
      about: 'Oʻqituvchi haqida',
      all: 'Barcha oʻqituvchilar',
      others: 'Boshqa oʻqituvchilar'
    },
    contacts: {
      title: 'Litsey aloqasi va manzili',
      description:
        'Toshkentdagi Gubkin akademik litseyi: {address}. Qabul komissiyasi telefoni {phone}, Telegram va yoʻl xaritasi.',
      keywords: ['Gubkin litseyi manzili', 'litsey qabul komissiyasi telefoni', 'Bektemir tumani litsey'],
      banner: 'Aloqa va qabul komissiyasi',
      crumb: 'Aloqa',
      heading: 'Biz bilan bogʻlaning'
    },
    club: {
      title: 'Oʻquvchilar klubi',
      description:
        'Toshkentdagi Gubkin litseyining klublari va darsdan tashqari hayoti: olimpiadalar, ilmiy loyihalar, ijodiy tanlovlar, xalqaro loyihalar, sayohatlar va mehmonlar bilan uchrashuvlar.',
      banner: 'Oʻquvchilar klubi',
      crumb: 'Oʻquvchilar klubi',
      itemTitle: '{title} — oʻquvchilar klubi',
      itemDescription: 'Gubkin akademik litseyida (Toshkent) {title}. {text}'
    },
    events: {
      title: 'Tadbirlar va faoliyat',
      description:
        'Toshkentdagi Gubkin akademik litseyi tadbirlari: xalqaro lagerlar, korxonalarga sayohatlar, ilmiy loyihalar va olimlar bilan uchrashuvlar.',
      banner: 'Tadbirlar va faoliyat',
      crumb: 'Tadbirlar',
      share: 'Telegramda ulashish'
    },
    facilities: {
      title: 'Litsey sharoitlari',
      description:
        'Toshkentdagi Gubkin litseyining xonalari va hududi: sinf xonalari, kompyuter xonalari, laboratoriyalar, aktlar zali, kutubxona, oshxona va sport zali.',
      banner: 'Litsey sharoitlari',
      crumb: 'Sharoitlar',
      itemTitle: '{title} — litsey sharoitlari',
      itemDescription: 'Toshkentdagi I.M. Gubkin nomidagi akademik litseyda {title}. {text}',
      photosSoon: 'Bu xonaning suratlari tez orada qoʻyiladi.',
      viewPhotos: 'Suratlarni koʻrish'
    },
    sport: {
      title: 'Litseyda sport',
      description:
        'Toshkentdagi Gubkin akademik litseyida sport: sport zali, sport ustasi rahbarligidagi jismoniy tarbiya, hamkor sport maktablari va seksiyalarga yozilish.',
      keywords: ['Toshkent litseyida sport', 'Gubkin litseyi sport seksiyalari'],
      movement: 'Harakat — oʻqishning bir qismi',
      facts: 'Litseyda sport raqamlarda',
      coachTitle: 'Jismoniy tarbiyani kim olib boradi',
      cabinet: ' · {n}-xona',
      clubs: 'Oʻquvchilar klubi',
      gymHint: 'Sport zali qanday ekanini bu sahifada koʻrishingiz mumkin:',
      gymLink: '«Sport zali»'
    },
    privacy: {
      title: 'Maxfiylik siyosati',
      description: 'Toshkentdagi I.M. Gubkin nomidagi akademik litsey saytining maxfiylik siyosati.',
      banner: 'Maxfiylik siyosati',
      crumb: 'Maxfiylik',
      intro:
        'Bu sahifada I.M. Gubkin nomidagi akademik litsey sayti qanday maʼlumotlarni yigʻishi va ulardan qanday foydalanishi tushuntiriladi.',
      contactLead: 'Maʼlumotlar bilan bogʻliq savollar boʻyicha litseyga telefon qiling:',
      contactTail: 'yoki manzilga keling: {address}.',
      sections: [
        {
          title: 'Qanday maʼlumotlarni yigʻamiz',
          text: 'Saytda roʻyxatdan oʻtish, ariza yoki izoh qoldirish shakllari yoʻq va tashrif buyuruvchilardan shaxsiy maʼlumot soʻralmaydi. Litsey bilan telefon orqali, Telegramda yoki shaxsan bogʻlanish mumkin.'
        },
        {
          title: 'Texnik maʼlumotlar',
          text: 'Har qanday sayt kabi, tashrif vaqtida server texnik maʼlumotlarni yozib qoʻyishi mumkin: IP-manzil, brauzer turi, soʻrov sanasi va vaqti. Ular saytning ishlashi va xavfsizligi uchun kerak, tashrif buyuruvchining kimligini aniqlash uchun ishlatilmaydi.'
        },
        {
          title: 'Cookie va brauzer xotirasi',
          text: 'Sayt reklama va tahlil uchun cookie ishlatmaydi. Tanlangan til faqat sizning brauzeringizda, seans davomida eslab qolinadi.'
        },
        {
          title: 'Xarita va tashqi xizmatlar',
          text: 'Yandex xaritasi faqat «Xaritani koʻrsatish» tugmasi bosilgandan keyin yuklanadi. Xarita yuklanganda va Telegram hamda boshqa tashqi saytlarga oʻtganda ushbu xizmatlarning oʻz qoidalari va maxfiylik siyosati amal qiladi.'
        },
        {
          title: 'Litseyga murojaatlar',
          text: 'Agar litseyga telefon orqali, Telegramda yoki shaxsan shaxsiy maʼlumot aytsangiz (masalan, qabul uchun hujjat topshirganda), ular Oʻzbekiston Respublikasining shaxsiy maʼlumotlar toʻgʻrisidagi qonunchiligiga muvofiq qayta ishlanadi va faqat murojaatni koʻrib chiqish hamda qabulni tashkil etish uchun ishlatiladi.'
        },
        {
          title: 'Siyosatdagi oʻzgarishlar',
          text: 'Siyosat yangilanishi mumkin. Eng oxirgi nusxa doim shu sahifada turadi.'
        }
      ]
    },
    notFound: {
      title: 'Sahifa topilmadi',
      crumb: '404 xatosi',
      text: 'Havola eskirgan boʻlishi yoki manzil xato yozilgan boʻlishi mumkin.',
      home: 'Bosh sahifaga',
      directions: 'Yoʻnalishlar'
    }
  },

  sections: {
    hero: {
      line1: 'I.M.',
      accent: 'Gubkin',
      srPlace: ' nomidagi, Toshkent',
      lead: 'I.M. Gubkin nomidagi Rossiya davlat neft va gaz (milliy tadqiqot) universiteti Toshkent filiali huzurida',
      apply: 'Litseyga topshirish'
    },
    about: {
      heading: 'Litsey haqida:',
      accent: 'I.M. Gubkin nomidagi',
      more: 'Litsey haqida batafsil',
      photos: 'Litsey suratlari'
    },
    newsFeed: { heading: 'Litsey', accent: 'yangiliklari', all: 'Barcha yangiliklar' },
    faq: {
      lines: ['Koʻp beriladigan', 'savollar'],
      lead: 'Javobni topa olmadingizmi? Litseyga qoʻngʻiroq qiling — qabul komissiyasi savollaringizga javob beradi.'
    },
    admissionSteps: {
      note: 'Qabul muddatlari, hujjatlar roʻyxati va kirish sinovlari shakli har oʻquv yili uchun aniqlashtiriladi. Eng yangi maʼlumotni qabul komissiyasi beradi:'
    },
    contacts: {
      heading: 'Aloqa',
      lines: ['Rossiya neft va gaz universiteti', 'I.M. Gubkin nomidagi filiali', 'huzuridagi akademik litsey'],
      text: 'Litsey Toshkentning Bektemir tumanida, Vodnik massivida joylashgan. Qabul boʻyicha qabul komissiyasiga qoʻngʻiroq qiling, Telegramda yozing yoki oʻzingiz keling — sizni koʻrganimizdan doim xursandmiz.',
      address: 'Manzil',
      phone: 'Telefon',
      call: 'Qoʻngʻiroq qilish',
      openMap: 'Xaritani ochish'
    },
    map: { title: 'Xarita: I.M. Gubkin nomidagi akademik litsey joylashuvi', show: 'Xaritani koʻrsatish' },
    advantages: 'Litseyning afzalliklari',
    manifesto: 'Litsey manifesti',
    parallax: 'Litsey hayoti suratlarda',
    statistics: 'Litsey raqamlarda',
    gallery: {
      all: 'Barcha suratlarni koʻrish',
      allShort: 'Barcha suratlar',
      scroll: 'Sahifani aylantiring — suratlar sizga qarab uchib keladi'
    },
    help: {
      call: 'Qoʻngʻiroq qilish',
      ask: 'Savol berish',
      contacts: 'Litsey aloqasi',
      open: 'Yordam va aloqa',
      close: 'Yordam menyusini yopish'
    },
    events: {
      upcoming: 'Yaqinlashayotgan',
      previous: 'Oʻtgan',
      upcomingEmpty: 'Yaqin tadbirlar eʼloni litseyning Telegram-kanalida va shu sahifada chiqadi.',
      previousEmpty: 'Bu yerda oʻtib boʻlgan tadbirlar paydo boʻladi.'
    }
  }
};
