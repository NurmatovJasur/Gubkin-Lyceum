/** Узбекские тексты страниц «Жизнь в лицее»: клубы, спорт, помещения, территория. */
import { newsUz } from './news';

export const clubsUz: Record<string, { title: string; text: string[] }> = {
  olympiads: {
    title: 'Olimpiadalar',
    text: [
      'Olimpiadalar litsey kundalik hayotining bir qismi. Oʻquvchilar asosiy fanlar — matematika, fizika, informatika, ingliz va rus tillari boʻyicha musobaqalarga tayyorlanadi.',
      'Tayyorgarlikni litsey oʻqituvchilari olib boradi, ularning oʻquvchilari orasida shahar, viloyat va xalqaro olimpiadalar gʻoliblari va sovrindorlari bor. Mashgʻulotlar haqida bilish va yozilish uchun yoshlar bilan ishlash boʻyicha direktor oʻrinbosariga (101-xona) yoki qabul komissiyasi telefoniga murojaat qiling.'
    ]
  },
  science: {
    title: 'Ilmiy loyihalar',
    text: [
      newsUz['news-03'].excerpt,
      'Ilmiy loyihalar tadqiqotchilik yondashuvini oʻrgatadi: savol qoʻyish, maʼlumot yigʻish, gipotezani tekshirish va natijani taqdim etish. Loyihalarda qatnashish haqida yoshlar bilan ishlash boʻyicha direktor oʻrinbosari (101-xona) aytib beradi.'
    ]
  },
  creative: {
    title: 'Ijodiy tanlovlar',
    text: [
      'Ijodiy tanlovlar har bir oʻquvchiga oʻz qobiliyatini koʻrsatish imkonini beradi: tomoshabinlar oldida chiqish qilish, oʻz loyihasini taqdim etish, jamoada ishlash.',
      'Litseychilar aktlar zali sahnasiga chiqadi, mehmonlar bilan uchrashadi va litsey tadbirlarida qatnashadi. Qanday qatnashish mumkinligini yoshlar bilan ishlash boʻyicha direktor oʻrinbosari (101-xona) aytib beradi.'
    ]
  },
  international: {
    title: 'Xalqaro loyihalar',
    text: [newsUz['news-01'].excerpt, newsUz['news-05'].excerpt]
  },
  excursions: {
    title: 'Ekskursiyalar',
    text: [newsUz['news-02'].excerpt, newsUz['news-04'].excerpt]
  },
  meetings: {
    title: 'Mehmonlar bilan uchrashuvlar',
    text: [newsUz['news-06'].excerpt]
  }
};

export const facilitiesUz: Record<string, { title: string; text: string }> = {
  classrooms: {
    title: 'Xonalar',
    text: 'Dars xonalari kichik guruhlar bilan mashgʻulot oʻtkazishga moʻljallangan. Bu yerda litsey yoʻnalishlarining barcha fanlaridan darslar oʻtadi.'
  },
  'computer-rooms': {
    title: 'Kompyuter xonalari',
    text: 'Kompyuter xonalari informatika va axborot texnologiyalari darslarida, loyiha ishlarida va olimpiadalarga tayyorgarlikda ishlatiladi.'
  },
  laboratories: {
    title: 'Laboratoriyalar',
    text: 'Laboratoriyalarda tabiiy fanlar kurslarining amaliy qismi oʻtadi: «Texnika» va «Bioinjeneriya» yoʻnalishlari asoslanadigan kuzatish, oʻlchash va tajribalar.'
  },
  'assembly-hall': {
    title: 'Aktlar zali',
    text: 'Aktlar zalida mehmonlar bilan uchrashuvlar, chiqishlar va litseyning umumiy tadbirlari oʻtadi: bu yerga olimlar, universitet oʻqituvchilari va hamkorlar vakillari keladi.'
  },
  library: {
    title: 'Kutubxona',
    text: 'Litseyning axborot-resurs markazi: darslar, olimpiadalar va loyihalarga tayyorlanish uchun oʻquv adabiyotlari, kitobxonlik zali va elektron resurslar. Markazni Matluba Muhamedaliyevna Xudayberdiyeva boshqaradi.'
  },
  canteen: {
    title: 'Oshxona',
    text: 'Litsey oshxonasi — oʻquvchilar oʻquv kuni davomida tushlik qiladigan va darslar orasida dam oladigan joy.'
  },
  gym: {
    title: 'Sport zali',
    text: 'Sport zali — jismoniy tarbiya va seksiyalar uchun asosiy maydon. Jismoniy tarbiyani yengil atletika boʻyicha sport ustasi Yuriy Yevgenyevich Kirshin olib boradi.'
  },
  'medical-room': {
    title: 'Tibbiyot xonasi',
    text: 'Tibbiyot xonasi oʻquv kuni davomida birinchi yordam koʻrsatadi va oʻquvchilar sogʻligʻiga gʻamxoʻrlik qiladi.'
  },
  'teachers-room': {
    title: 'Oʻqituvchilar xonasi',
    text: 'Oʻqituvchilar xonasi — litsey pedagoglarining ish joyi: bu yerda ular darslarga tayyorlanadi, dasturlarni muhokama qiladi, oʻquvchilar va ota-onalar bilan uchrashadi.'
  }
};

export const sportUz = {
  title: 'Litseyda sport',
  menuLabel: 'Sport obyektlari',
  lead: 'Sport — litseychi kunining darslardan tashqari qismi. Harakat diqqatni saqlashga yordam beradi, charchoqni oladi va jamoada ishlashni oʻrgatadi.',
  text: 'Litseyda jismoniy tarbiyani yengil atletika boʻyicha sport ustasi olib boradi. Mashgʻulotlar uchun sport zali bor, litseydan tashqarida esa oʻquvchilar Bektemir va Yashnobod tumanlaridagi hamkor sport maktablarida sport bilan tanishadi.',
  facts: ['Sport zali', 'Jismoniy tarbiya rahbari — sport ustasi', 'Hamkor sport maktablari'],
  benefitsTitle: 'Litseychiga sport nega kerak',
  benefits: [
    {
      title: 'Sogʻliq va quvvat',
      text: 'Muntazam mashgʻulotlar oʻquv yukiga chidashga va kamroq charchashga yordam beradi.'
    },
    {
      title: 'Diqqat',
      text: 'Harakatdan keyin darsga va olimpiadalarga tayyorgarlikka diqqatni jamlash osonroq.'
    },
    {
      title: 'Jamoa ruhi',
      text: 'Oʻyin va musobaqalar kelishishni, bir-biriga yordam berishni va birga gʻalaba qozonishni oʻrgatadi.'
    },
    {
      title: 'Xarakter va intizom',
      text: 'Sport maqsad qoʻyishni, unga sabr bilan borishni va muvaffaqiyatsizlikni qabul qilishni oʻrgatadi.'
    }
  ],
  partnersTitle: 'Hamkor sport maktablari',
  partnersText:
    'Litsey Toshkent sport maktablari bilan hamkorlik qiladi — bu turli sport turlarida oʻzini sinab koʻrish va oʻzinikini topish imkoniyati.',
  joinTitle: 'Seksiyaga qanday yozilish mumkin',
  joinText:
    'Seksiyalar va darsdan tashqari ishlar bilan yoshlar bilan ishlash boʻyicha direktor oʻrinbosari shugʻullanadi. U hozir qanday mashgʻulotlar borligini va ularga qanday kirishni aytib beradi.'
};

export const groundsUz = {
  title: 'Litsey hududi',
  paragraphs: [
    'Litsey Toshkentning Bektemir tumanida (Vodnik massivi, 84-uy) joylashgan. Hudud ham oʻquv muhitining bir qismi: bu yerda oʻquvchilar darslar orasida suhbatlashadi, dam oladi va litsey mehmonlarini kutib oladi.',
    'Keling, litsey bilan oʻzingiz tanishing, xonalar va hududni koʻring, qabul komissiyasiga savollar bering.'
  ],
  stats: ['Daraxtlar', 'Gulzorlar', 'Meva daraxtlari', 'Ignabargli daraxtlar'],
  facilitiesGroupTitle: 'Oʻquv xonalari'
};
