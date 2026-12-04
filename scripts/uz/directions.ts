/**
 * Узбекские тексты направлений, частых вопросов, поступления и цифр.
 * Слова простые, как говорят в жизни; литературных оборотов нет.
 * Узбекский — на латинице, со знаками ʻ (oʻ, gʻ) и ʼ (maʼlumot).
 */
import { site } from '../../site.config';

const FILIAL = 'Gubkin nomidagi Rossiya neft va gaz universitetining Toshkentdagi filiali';
const NARXOZ = 'Narxoz universiteti';
const FINUNI = 'Rossiya Federatsiyasi Hukumati huzuridagi Moliya universiteti';
const ZHIRINOVSKY = 'V.V. Jirinovskiy nomidagi Jahon sivilizatsiyalari universiteti';
const MIPT = 'Moskva fizika-texnika instituti';
const MIREA = 'RTU MIREA';

export const directionsUz: Record<
  string,
  {
    title: string;
    description: string;
    intro: string;
    study: string[];
    subjects: string[];
    skills: string[];
    activities: string[];
    next: string[];
  }
> = {
  economics: {
    title: 'Iqtisodiyot',
    description: 'Bozor, qarorlar va resurslar qanday ishlashi haqida.',
    intro:
      'Iqtisodiy jarayonlar qanday ishlashini tushunmoqchi boʻlganlar uchun yoʻnalish: bitta odamning qarorlaridan tortib butun tarmoqlar ishigacha. Iqtisodiy mutaxassisliklarga ishonch bilan kirishga tayyorlaydi.',
    study: [
      'Iqtisodiyot nazariyasi asoslarini va qaror qabul qilish mantiqini.',
      'Maʼlumotlar bilan ishlashni: jadval, grafik va koʻrsatkichlarni tushunishni.',
      'Ilmiy yozish va fikrni isbotlashni — xulosalarni tushuntira olishni.',
      'Iqtisodiy hayotni tushunish uchun tarix va huquqni.'
    ],
    subjects: ['Matematika', 'Ingliz tili', 'Tarix va huquq', 'Informatika va axborot texnologiyalari'],
    skills: [
      'Tahlil qilish va tizimli fikrlash',
      'Raqamli maʼlumotlar bilan ishlash',
      'Qarorlarni isbotlash va taqdim etish',
      'Jamoada loyiha ustida ishlash'
    ],
    activities: [
      'Fanlar boʻyicha olimpiada va tanlovlar',
      'Ilmiy va tadqiqot loyihalari, jumladan xalqaro loyihalar',
      '«Oʻzbekneftgaz» AJ Markaziy apparatiga ekskursiya',
      'Olimlar, akademiklar va amaliyotchilar bilan uchrashuvlar'
    ],
    next: [FILIAL, NARXOZ, FINUNI, ZHIRINOVSKY]
  },
  technology: {
    title: 'Texnika',
    description: 'Muhandislik fikrlash va aniq fanlar.',
    intro:
      'Mexanizmlar, jarayonlar va texnologiyalar qanday ishlashi, muhandislik yechimlari amalda qanday paydo boʻlishi qiziq boʻlganlar uchun yoʻnalish.',
    study: [
      'Fizika va matematikaning asosiy qoidalarini.',
      'Muhandislik yondashuvini: masala — model — yechim — tekshiruv.',
      'Amaliy ishlar va laboratoriya tadqiqotlarini.',
      'Dasturlash va kompyuterda modellashtirish asoslarini.'
    ],
    subjects: ['Matematika', 'Fizika va astronomiya', 'Informatika va axborot texnologiyalari', 'Ingliz tili'],
    skills: [
      'Muhandislik va fazoviy fikrlash',
      'Hisob-kitobda aniqlik va modellar bilan ishlash',
      'Amaliy laboratoriya koʻnikmalari',
      'Jamoada loyiha ustida ishlash'
    ],
    activities: [
      '«Yosh fiziklar» toʻgaragi va fizika olimpiadalariga tayyorgarlik',
      'Laboratoriya va amaliy mashgʻulotlar',
      '«Oʻzbekneftgaz» AJning Buxoro neftni qayta ishlash zavodiga ekskursiya',
      'Litsey hamkorlari bilan birgalikdagi tadqiqot loyihalari'
    ],
    next: [FILIAL, MIPT, MIREA, 'Irkutsk milliy tadqiqot texnika universiteti']
  },
  finance: {
    title: 'Moliya',
    description: 'Aniqlik, hisob-kitob va moliyaviy savodxonlik.',
    intro:
      'Moliyaviy vositalar, hisob-kitoblar va qabul qilingan qarorlar uchun javobgarlikni tushunmoqchi boʻlganlar uchun yoʻnalish.',
    study: [
      'Moliyaviy savodxonlik asoslarini va raqamlar bilan ishlashni.',
      'Rejalashtirish, hisoblash va xavfni baholash mantiqini.',
      'Aniqlik madaniyatini: tekshirish, asoslash va natija uchun javobgarlik.',
      'Moliya bilan ishlash uchun kerak boʻladigan iqtisodiyot va huquq asoslarini.'
    ],
    subjects: ['Matematika', 'Ingliz tili', 'Informatika va axborot texnologiyalari', 'Tarix va huquq'],
    skills: [
      'Raqamlar va hisob-kitoblar bilan ishlash',
      'Eʼtiborlilik va aniqlik',
      'Moliyaviy va matematik savodxonlik',
      'Tartibli fikrlash'
    ],
    activities: [
      'Shahar, viloyat va xalqaro darajadagi matematika olimpiadalari',
      'Hisob-kitob va maʼlumotlar tahlili bilan loyiha ishlari',
      'Amaliyotchilar bilan uchrashuvlar va kompaniyalarga ekskursiyalar',
      'Xalqaro taʼlim loyihalari'
    ],
    next: [FINUNI, NARXOZ, ZHIRINOVSKY, FILIAL]
  },
  it: {
    title: 'IT',
    description: 'Algoritmlar, maʼlumotlar va raqamli texnologiyalar.',
    intro:
      'Texnologiyalardan shunchaki foydalanishni emas, balki ularni tushunish va yaratishni xohlaydiganlar uchun yoʻnalish.',
    study: [
      'Algoritmik fikrlash va dasturlash asoslarini.',
      'Maʼlumotlar va raqamli vositalar bilan ishlashni.',
      'Loyiha yondashuvini: gʻoyadan ishlaydigan yechimgacha.',
      'Axborot xavfsizligi va katta hajmdagi maʼlumotlar bilan ishlash asoslarini.'
    ],
    subjects: ['Informatika va axborot texnologiyalari', 'Matematika', 'Ingliz tili', 'Fizika va astronomiya'],
    skills: [
      'Algoritmik fikrlash',
      'Dasturlash va maʼlumotlar bilan ishlash',
      'Loyihalarni ishlab chiqish',
      'Yangi vositalarni oʻzi oʻrganish'
    ],
    activities: [
      'HANCOM Academy oʻquv markazidagi mashgʻulotlar',
      'Dasturlash va maʼlumotlar bilan ishlash loyihalari',
      'Informatika va matematika olimpiadalari',
      'Xalqaro taʼlim loyihalari va safarlar'
    ],
    next: [MIREA, MIPT, 'Toshkentdagi Ajou universiteti', FILIAL]
  },
  bioengineering: {
    title: 'Bioinjeneriya',
    description: 'Tirik tizimlar va ularga muhandislik yondashuvi.',
    intro:
      'Tirik tizimlar qanday tuzilganini va ular haqidagi bilimlar muhandislik hamda texnologiya yechimlari bilan qanday birlashishini bilmoqchi boʻlganlar uchun yoʻnalish.',
    study: [
      'Biologiya va kimyo asoslarini — tirik tizimlarni tushuntirish tili sifatida.',
      'Laboratoriya madaniyatini: kuzatish, oʻlchash, tajriba bayonini yozish.',
      'Tabiiy fanlarning muhandislik va texnologiya masalalari bilan bogʻliqligini.',
      'Ilmiy tadqiqot asoslarini: gipoteza, tajriba, xulosa.'
    ],
    subjects: ['Biologiya', 'Kimyo', 'Matematika', 'Ingliz tili'],
    skills: [
      'Tabiiy-ilmiy fikrlash',
      'Laboratoriyada ozodalik va kuzatishda aniqlik',
      'Tajriba maʼlumotlari bilan ishlash',
      'Masalaga turli fanlar nuqtayi nazaridan qarash'
    ],
    activities: [
      'Laboratoriya ishlari va tajribalar',
      'Ilmiy-tadqiqot loyihalari',
      'Tabiiy fanlar olimpiadalari',
      'Ilmiy va ishlab chiqarish tashkilotlariga ekskursiyalar'
    ],
    next: [
      'N.I. Pirogov nomidagi Rossiya milliy tadqiqot tibbiyot universiteti',
      'D.I. Mendeleyev nomidagi Rossiya kimyo-texnologiya universiteti',
      'Toshkent kimyo-texnologiya instituti',
      FILIAL
    ]
  }
};

/** Частые вопросы — в том же порядке, что в data/faq.ts. */
const phone = site.contacts.phone;
const telegram = site.contacts.telegram?.label;
const ways = telegram ? `${phone} raqamiga qoʻngʻiroq qilib yoki Telegram ${telegram} orqali` : `${phone} raqamiga qoʻngʻiroq qilib`;

export const faqUz: { question: string; answer: string }[] = [
  {
    question: 'Akademik litsey nima va u maktabdan nimasi bilan farq qiladi?',
    answer:
      'Akademik litsey — yuqori sinf oʻquvchilari asosiy fanlarni chuqur oʻrganadigan va oliy oʻquv yurtiga kirishga tayyorlanadigan taʼlim muassasasi. Gubkin litseyi Gubkin nomidagi Rossiya neft va gaz universitetining Toshkentdagi filiali huzurida ishlaydi: oʻquvchilar darhol universitet muhitiga tushadi va uning ish tartibiga oʻrganadi.'
  },
  {
    question: 'Litseyga qanday kirsa boʻladi?',
    answer: `Yoʻnalishni tanlang, qabul komissiyasi bilan ${ways} bogʻlaning, hujjatlarni tayyorlang va kirish imtihonlaridan oʻting. Qabul muddatlari va shu yilgi qoidalarni qabul komissiyasi aytadi — qoʻngʻiroq qiling yoki yozing, har bir qadamni tushuntirib berishadi.`
  },
  {
    question: 'Qanday hujjatlar kerak?',
    answer:
      'Odatda shaxsni tasdiqlovchi hujjat, taʼlim toʻgʻrisidagi hujjat, suratlar va tibbiy maʼlumotnoma kerak boʻladi. Roʻyxat yildan yilga oʻzgarishi mumkin, shuning uchun hozirgi roʻyxatni qabul komissiyasidan oldindan soʻrab oling.'
  },
  {
    question: 'Qanday yoʻnalishlar bor?',
    answer:
      'Litseyda beshta yoʻnalish bor: iqtisodiyot, texnika, moliya, IT va bioinjeneriya. Har bir yoʻnalish sahifasida nimalar oʻrganilishi, qanday koʻnikmalar berilishi va keyin qayerga kirish mumkinligi yozilgan. Hammasi «Yoʻnalishlar» boʻlimida.'
  },
  {
    question: 'Oʻqish qancha davom etadi?',
    answer:
      'Litsey — universitetdan oldingi bosqich. Oʻqish muddati va oʻquv yilining tuzilishini davlat taʼlim standartlari belgilaydi, aniq sanalarni esa qabul komissiyasi aytadi.'
  },
  {
    question: 'Kirish imtihoni qanday oʻtadi?',
    answer:
      'Imtihon shakli, fanlar va baholash mezonlari shu yilgi qabul qoidalariga bogʻliq. Nimaga tayyorlanish kerakligini qabul komissiyasi oldindan tushuntiradi — hujjat topshirishdan oldin undan soʻrang.'
  },
  {
    question: 'Guruhda nechta oʻquvchi bor?',
    answer:
      'Har bir guruhda 26 tadan koʻp oʻquvchi boʻlmaydi. Shu sababli oʻqituvchi har bir oʻquvchini koʻradi, darsda suhbat qiladi va yordam kerak boʻlganlarga ham, murakkabroq topshiriqqa tayyor boʻlganlarga ham vaqt ajrata oladi.'
  },
  {
    question: 'Litseyda kimlar dars beradi?',
    answer:
      'Litseyda professorlar, bosh, katta va yetakchi oʻqituvchilar ishlaydi. Ular orasida fan nomzodlari, ilmiy maqolalar va oʻquv dasturlari mualliflari, milliy va xalqaro sertifikat egalari hamda litseyning oʻz bitiruvchilari ham bor. Har biri bilan «Oʻqituvchilar» boʻlimida tanishish mumkin.'
  },
  {
    question: 'Olimpiada, loyiha va safarlar boʻladimi?',
    answer:
      'Ha. Olimpiadalar, ilmiy loyihalar, ijodiy tanlovlar, korxonalarga ekskursiyalar va olimlar bilan uchrashuvlar litsey hayotining oddiy qismi. Litseychilar KUMOH texnik oliy maktabi (Koreya Respublikasi) bilan birgalikdagi lagerda va PLUSSED xalqaro markazi bilan tadqiqotda qatnashgan. Batafsil — «Yangiliklar» boʻlimida.'
  },
  {
    question: 'Yotoqxona bormi?',
    answer:
      'Boshqa shahar va tumanlardan kelgan oʻquvchilarning yashash masalasi alohida hal qilinadi va shu yilgi sharoitga bogʻliq. Iltimos, qabul komissiyasidan aniqlab oling.'
  },
  {
    question: 'Litsey qayerda joylashgan?',
    answer: `${site.contacts.addressFull}. Yoʻl va xarita — «Aloqa» sahifasida.`
  },
  {
    question: 'Litsey bilan qanday bogʻlansa boʻladi?',
    answer: `Telefon: ${phone}. ${telegram ? `Telegram: ${telegram}. ` : ''}Manzil: ${site.contacts.addressFull}.`
  }
];

export const admissionUz = {
  intro: {
    heading: ['Gubkin litseyiga', 'qanday kirish mumkin.'],
    text: 'Qabul — beshta tushunarli qadam. Har birida qabul komissiyasi yordam beradi: qoʻngʻiroq qiling, yozing yoki litseyga oʻzingiz keling.'
  },
  steps: [
    {
      title: 'Yoʻnalishni tanlang',
      lead: 'Iqtisodiyot, texnika, moliya, IT yoki bioinjeneriya.',
      text: 'Litsey yoʻnalishlari bilan tanishing va sizga haqiqatan qiziq boʻlganini tanlang: iqtisodiyot, texnika, moliya, IT yoki bioinjeneriya. Har bir yoʻnalish sahifasida fanlar, koʻnikmalar va oʻqishni davom ettirish mumkin boʻlgan universitetlar yozilgan.'
    },
    {
      title: 'Qabul komissiyasi bilan bogʻlaning',
      lead: `Telefon ${phone}${telegram ? ` yoki Telegram ${telegram}` : ''}.`,
      text: `Litseyga oʻzingiz ham kelishingiz mumkin: ${site.contacts.addressFull}. Sizga shu yilgi qabul muddatlari va qoidalarini aytib berishadi, har qanday savolingizga javob berishadi.`
    },
    {
      title: 'Hujjatlarni tayyorlang',
      lead: 'Shaxsni tasdiqlovchi hujjat, taʼlim toʻgʻrisidagi hujjat, suratlar, tibbiy maʼlumotnoma.',
      text: 'Odatdagi toʻplam shunday. Shu yilgi aniq roʻyxatni qabul komissiyasi aytadi — hammasini bir martada yigʻish uchun oldindan soʻrab olgan yaxshi.'
    },
    {
      title: 'Kirish imtihonlaridan oʻting',
      lead: 'Shakli va fanlari qabul qoidalariga bogʻliq.',
      text: 'Nimaga tayyorlanish kerakligini qabul komissiyasidan oldindan bilib oling va imtihonga xotirjam keling: litsey sizning bilimingiz va oʻqishga qiziqishingizni koʻrmoqchi.'
    },
    {
      title: 'Litseychi boʻling',
      lead: 'Kichik guruhlar, ustoz-oʻqituvchilar, olimpiadalar va loyihalar.',
      text: 'Qabul qilingandan keyin sizni kichik guruhlardagi darslar, oliy oʻquv yurtiga kirishga tayyorgarlik va litseyning serqirra hayoti kutadi — ilmiy loyihalardan tortib olimlar bilan uchrashuvlargacha.'
    }
  ],
  stats: {
    studentsLabel: 'oʻquvchi',
    directionsLabel: 'yoʻnalish',
    teachersLabel: 'oʻqituvchi',
    groupSizeLabel: 'guruhdagi oʻquvchi'
  }
};
