/** Узбекские тексты страниц (глобальные настройки админки). */
import { uz } from '../../lib/i18n/uz';
import { groundsUz, sportUz } from './campus';
import { admissionUz } from './directions';

const items = (values: readonly string[]) => values.map((text) => ({ text }));

export const homeUz = {
  aboutShort:
    'Gubkin nomidagi Rossiya neft va gaz universiteti Toshkentdagi filiali huzuridagi litsey: beshta yoʻnalish, kichik guruhlar va oliy oʻquv yurtiga tayyorgarlik.',
  why: {
    heading: 'Nega Gubkin litseyini tanlashadi?',
    paragraphs: items([
      'Bizning litsey shunchaki taʼlim muassasasi emas, imkoniyatlar maydoni.',
      'Bu yerda har bir oʻquvchi sifatli bilim, tajribali pedagoglar yordami va oʻz qobiliyatini koʻrsatish imkoniyatiga ega boʻladi.',
      'Olimpiadalar, ilmiy loyihalar, ijodiy tanlovlar, zamonaviy texnologiyalar va kuchli ilmiy muhit oʻqishni kelajakdagi kasbga yoʻlning bir qismiga aylantiradi.',
      'Litsey Gubkin nomidagi Rossiya neft va gaz universiteti filiali huzurida ishlaydi va Oʻzbekiston, Rossiya hamda Koreya Respublikasidagi 18 ta tashkilot — universitetlar, taʼlim markazlari va sport maktablari bilan hamkorlik qiladi.'
    ]),
    closing: items(['Bizning litseyni tanlasangiz —', 'ishonchli ertangi kunni tanlaysiz.'])
  },
  manifesto: {
    lines: [
      { text: 'Taʼlim — bu ', accent: 'kelajakka chipta,' },
      { text: 'chunki ertangi kun', accent: null },
      { text: 'unga ', accent: 'bugundan tayyorlanganlarniki.' }
    ],
    label: 'Manifest',
    place: 'Toshkent',
    source: 'I.M. Gubkin nomidagi akademik litsey'
  },
  programsIntro: { heading: 'Yoʻnalishlar va', headingAccent: 'dasturlar' },
  teachersIntro: {
    heading: items(['Bilimni', 'shakllantiradigan odamlar.']),
    text: 'Litseyda professorlar, fan nomzodlari, ilmiy maqolalar va oʻquv dasturlari mualliflari ishlaydi. Ular har kuni tushuntiradi, qoʻllab-quvvatlaydi va oʻquvchilarni olimpiadalarga hamda oliy oʻquv yurtiga kirishga tayyorlaydi.'
  },
  partnersIntro: { heading: 'Litsey', headingAccent: 'hamkorlari' },
  socialsIntro: {
    headingLine1: 'Bizni',
    headingLine2: 'ijtimoiy',
    headingAccent: 'tarmoqlarda kuzating',
    text: 'Yangiliklarimizdan xabardor boʻling'
  },
  directorWord: {
    title: 'Kelajakni tanlaganlar uchun tayanch',
    quote:
      'Litsey oʻquvchiga fanlardan bilim bilangina emas, mustaqil fikrlash odatini ham beradi. Biz universitetga aniq maqsad va ishlay olish qobiliyati bilan keladigan bitiruvchilarni tayyorlaymiz — ularning keyingi yoʻlini aynan shu belgilaydi.'
  },
  advantages: [
    {
      title: 'Kichik guruhlar',
      lead: 'Litseyimizning har bir guruhida 26 tadan koʻp oʻquvchi yoʻq.',
      text: 'Bu oʻqituvchilarga har bir oʻquvchiga eʼtibor berish, suhbat qurish va har kimga mos taʼlim muhitini yaratish imkonini beradi.'
    },
    {
      title: 'Pedagoglar jamoasi',
      lead: 'Litseyda tajribali va ishiga berilgan pedagoglar — oʻz kasbining ustalari ishlaydi.',
      text: 'Oʻqituvchilar orasida fan nomzodlari, maqolalar va oʻquv dasturlari mualliflari, milliy va xalqaro sertifikat egalari bor. Ular oʻquvchilarni oʻqishning butun yoʻli davomida — birinchi darslardan oliy oʻquv yurtiga kirishga tayyorgarlikkacha kuzatib boradi.'
    },
    {
      title: 'Yuqori qabul koʻrsatkichi',
      lead: 'Litsey bitiruvchilari Oʻzbekiston, Rossiya va boshqa davlatlarning yetakchi universitetlarida oʻqishni davom ettiradi.',
      text: 'Akademik tayyorgarlik oʻquvchi keyingi taʼlim bosqichiga ishonch bilan oʻtishi uchun tuzilgan. Litsey hamkor universitetlar bilan ishlaydi — bu kelajakdagi mutaxassislikni ongli tanlashga yordam beradi.'
    },
    {
      title: 'Taʼlim — ustuvor vazifa',
      lead: 'Chuqur bilim, kuchli uslubiy baza va zamonaviy taʼlim texnologiyalari.',
      text: 'Asosiy fanlar, laboratoriya va loyiha ishlari, xalqaro loyihalar va olimlar bilan uchrashuvlar mustaqil fikrlashni va ishni natijaga yetkazishni oʻrgatadi.'
    }
  ],
  lifeFrames: [
    { text: 'Kichik guruhlardagi darslar: oʻqituvchi har bir oʻquvchini koʻradi va oldinga yurishiga yordam beradi.' },
    {
      text: 'Biz mustaqil fikrlashni rivojlantiramiz: axborot bilan ishlash, fikrni isbotlash va masalani natijaga yetkazish.'
    },
    { text: 'Olimpiadalar, tanlovlar, loyihalar va tadbirlar — litsey kundalik hayotining bir qismi.' }
  ],
  campusIntro: {
    lead: 'Litseydagi ',
    accent: 'hayot',
    text: 'Klublar, sport, tadbirlar va zamonaviy infratuzilma — oʻquvchi kunining darslardan tashqari qismi shulardan iborat.'
  },
  campusWindows: [
    { title: 'Oʻquvchilar klubi' },
    { title: 'Sport' },
    { title: 'Litsey infratuzilmasi' },
    { title: 'Tadbirlar va faoliyat' }
  ]
};

export const aboutUz = {
  heading: items(['Taʼlim kelajakka', 'asos boʻladigan', 'joy.']),
  paragraphs: items([
    'Gubkin nomidagi Rossiya neft va gaz universiteti Toshkentdagi filiali huzuridagi akademik litsey — bilim formal narsa emas, balki vositaga aylanadigan ilmiy muhitga ega taʼlim muassasasi.',
    'Oʻqish beshta yoʻnalish atrofida qurilgan: iqtisodiyot, texnika, moliya, IT va bioinjeneriya. Oʻquvchi oʻziga haqiqatan qiziq narsani tanlaydi va oʻqituvchilar bilan birga fanga chuqur kiradi — asosiy darslardan tortib olimpiadalar va ilmiy loyihalargacha.',
    'Litseyda taxminan 500 kishi oʻqiydi, darslar kichik guruhlarda oʻtadi, shuning uchun pedagog har bir oʻquvchini koʻradi va uni maqsadiga olib borishda qoʻllab-quvvatlaydi. Litsey universitet huzurida ishlaydi, Rossiya, Oʻzbekiston va Koreya Respublikasi universitetlari bilan hamkorlik qiladi va bitiruvchilarni oliy oʻquv yurtiga kirishga izchil tayyorlaydi.',
    'Biz Toshkentda, Bektemir tumanida joylashganmiz va jiddiy oʻqishni xohlaydiganlarni qabul qilamiz: fanga qiziqishi, oʻsishga intilishi va kelajagi haqida aniq tasavvuri borlarni.'
  ]),
  flightGalleryIntro: {
    heading: 'Litsey kadrlarda',
    text: 'Safarlar, darslar va uchrashuvlar: sahifani varaqlaganingizda kadrlar sizga qarab uchib keladi.'
  },
  stats: {
    studentsLabel: admissionUz.stats.studentsLabel,
    directionsLabel: admissionUz.stats.directionsLabel,
    teachersLabel: admissionUz.stats.teachersLabel,
    groupSizeLabel: admissionUz.stats.groupSizeLabel
  }
};

export const admissionPageUz = {
  intro: { heading: items(admissionUz.intro.heading), text: admissionUz.intro.text },
  steps: admissionUz.steps,
  directionsPageIntro: {
    lead: 'Gubkin litseyida beshta yoʻnalish bor: iqtisodiyot, texnika, moliya, IT va bioinjeneriya. Har biri asosiy fanlar, amaliyot va oliy oʻquv yurtiga kirishga tayyorgarlikni birlashtiradi.',
    text: 'Sizga haqiqatan qiziq yoʻnalishni tanlang: har bir yoʻnalishning oʻz sahifasi bor — fanlar, koʻnikmalar, loyihalar va oʻqishni davom ettirish mumkin boʻlgan universitetlar bilan.'
  }
};

export const campusPagesUz = {
  sport: {
    title: sportUz.title,
    menuLabel: sportUz.menuLabel,
    lead: sportUz.lead,
    text: sportUz.text,
    facts: { items: sportUz.facts.map((label) => ({ label })) },
    benefitsTitle: sportUz.benefitsTitle,
    benefits: sportUz.benefits,
    partnersTitle: sportUz.partnersTitle,
    partnersText: sportUz.partnersText,
    joinTitle: sportUz.joinTitle,
    joinText: sportUz.joinText
  },
  grounds: {
    title: groundsUz.title,
    paragraphs: items(groundsUz.paragraphs),
    stats: groundsUz.stats.map((label) => ({ label }))
  },
  facilitiesGroupTitle: groundsUz.facilitiesGroupTitle
};

export const siteSettingsUz = {
  contacts: {
    addressFull: 'Toshkent, Bektemir tumani, Vodnik massivi, 84-uy',
    addressLines: items(['Bektemir tumani,', 'Vodnik massivi, 84-uy']),
    city: 'Toshkent, Oʻzbekiston'
  },
  seo: { title: uz.site.seoTitle, description: uz.site.seoDescription }
};

export const partnersUz: Record<string, string> = {
  'Московский физико-технический институт': 'Moskva fizika-texnika instituti',
  'Иркутский национальный исследовательский технический университет': 'Irkutsk milliy tadqiqot texnika universiteti',
  'РНИМУ имени Н. И. Пирогова': 'N. I. Pirogov nomidagi RNIMU',
  'Университет Нархоз': 'Narxoz universiteti',
  'Ташкентский химико-технологический институт': 'Toshkent kimyo-texnologiya instituti',
  'Спортивная школа № 2 Бектемирского района': 'Bektemir tumani 2-sonli sport maktabi',
  'Спортивная школа № 1 Бектемирского района': 'Bektemir tumani 1-sonli sport maktabi',
  'Центр образования Республики Корея в Ташкенте': 'Koreya Respublikasining Toshkentdagi Taʼlim markazi',
  'Финансовый университет при Правительстве Российской Федерации': 'Rossiya Federatsiyasi Hukumati huzuridagi Moliya universiteti',
  'Университет мировых цивилизаций имени В. В. Жириновского': 'V. V. Jirinovskiy nomidagi Jahon sivilizatsiyalari universiteti',
  'РТУ МИРЭА': 'RTU MIREA',
  'САФУ имени М. В. Ломоносова': 'M. V. Lomonosov nomidagi SAFU',
  'Спортивная школа № 1 Яшнабадского района': 'Yashnobod tumani 1-sonli sport maktabi',
  'РХТУ имени Д. И. Менделеева': 'D. I. Mendeleyev nomidagi RXTU',
  'Университет Аджу в Ташкенте': 'Toshkentdagi Ajou universiteti'
};
