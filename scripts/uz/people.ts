/**
 * Узбекские тексты о людях: преподаватели и администрация.
 * Имена переписываются с русского на узбекскую латиницу автоматически
 * (translit), остальное — вручную.
 */

const MAP: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
  х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: 'ʼ', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya'
};

/** «Нурмухамедова Мадина» → «Nurmuxamedova Madina». */
export function translit(text: string): string {
  return text
    .split('')
    .map((char) => {
      const lower = char.toLowerCase();
      if (!(lower in MAP)) return char;
      const out = MAP[lower];
      return char === lower ? out : out.charAt(0).toUpperCase() + out.slice(1);
    })
    .join('');
}

const subjects: Record<string, string> = {
  'Математика и физика': 'Matematika va fizika',
  'Английский язык': 'Ingliz tili',
  'Русский язык и литература': 'Rus tili va adabiyoti',
  'Физика': 'Fizika',
  'Физика и астрономия': 'Fizika va astronomiya',
  'История и право': 'Tarix va huquq',
  'Государственный язык': 'Davlat tili',
  'Математика': 'Matematika',
  'Информатика и информационные технологии': 'Informatika va axborot texnologiyalari',
  'Английский и корейский языки': 'Ingliz va koreys tillari'
};

const roles: Record<string, string> = {
  'Профессор, преподаватель': 'Professor, oʻqituvchi',
  'Старший преподаватель': 'Katta oʻqituvchi',
  'Главный преподаватель': 'Bosh oʻqituvchi',
  'Ведущий преподаватель': 'Yetakchi oʻqituvchi'
};

export const teacherSubjectUz = (ru: string) => subjects[ru];
export const teacherRoleUz = (ru: string) => roles[ru];

const MATH_ARTICLES =
  'Akademik litseylarda matematika jarayonini loyihalash va matematikani oʻqitishning zamonaviy usullari haqidagi koʻplab maqola va uslubiy qoʻllanmalar muallifi.';
const AWARD_SECONDARY =
  'Oliy taʼlim, fan va innovatsiyalar vazirligining «Oʻrta maxsus va kasb-hunar taʼlimi aʼlochisi» koʻkrak nishoni bilan taqdirlangan.';
const OLYMPIAD_STUDENTS = 'Oʻquvchilari orasida xalqaro olimpiadalar diplomantlari va gʻoliblari bor.';

/** Биографии — по коду преподавателя (`teacher-01` …) из data/teachers.ts. */
export const teacherBioUz: Record<string, string> = {
  'teacher-01':
    'Fizika-matematika fanlari nomzodi (Ph.D). «Neyronlarning oʻtkazuvchi kanallari orqali ionlarning tez oʻtishiga taʼsir qiluvchi tabiiy omillar» ilmiy maqolasining muallifi, maqola xalqaro SCOPUS jurnalida chop etilgan.',
  'teacher-02': 'Oʻzbekiston Respublikasi Xalq taʼlimi vazirligining «Yilning eng ijodkor oʻqituvchisi» sertifikati egasi.',
  'teacher-03':
    'Ingliz tilini oʻqitishning zamonaviy texnologiyalari samaradorligi haqidagi koʻplab maqolalar muallifi. Milliy CEFR C1 sertifikatiga ega.',
  'teacher-04':
    'Rus tili boʻyicha milliy A+ sertifikati egasi. Rus tili boʻyicha III Xalqaro pedagogik olimpiadaning «Missiya — maʼrifat» nominatsiyasi laureati (I. Kant nomidagi Boltiq federal universiteti).',
  'teacher-05':
    '«Yosh fiziklar» fizika toʻgaragi rahbari. Fizika boʻyicha milliy sertifikat egasi. Oʻquvchilari — shahar va xalqaro olimpiadalar sovrindorlari.',
  'teacher-06':
    'Prezident «Isteʼdod» jamgʻarmasining malaka oshirish sertifikatlari egasi. Akademik litseylar uchun «Fizika va astronomiya» fani oʻquv dasturlarining hammuallifi.',
  'teacher-07': `Taʼlimga oid bir nechta maqolalar muallifi. ${OLYMPIAD_STUDENTS}`,
  'teacher-08':
    'Xalqaro forumlar spikeri, nufuzli xalqaro nashrlarda (AQSH, Buyuk Britaniya, Rossiya, Finlyandiya, Germaniya) maqolalari chop etilgan. Rossiyada menejment, Xitoyda psixologiya boʻyicha malaka oshirgan.',
  'teacher-09':
    '«Soʻz latofati» respublika davlat tanlovi gʻolibi. Ilmiy maqolalari International Journal of Scientific Researchers xalqaro jurnalida chop etilgan.',
  'teacher-11':
    '«Kasb-hunar taʼlimi aʼlochisi» nishoni bilan taqdirlangan. «Mashinasozlik korxonalarida iqtisodiyot, tashkil etish va rejalashtirish kursi boʻyicha masalalar toʻplami» darsligining hammuallifi.',
  'teacher-12':
    'Avstraliyaning Monash universitetida (Kuala-Lumpur, Malayziya) ingliz tilini chet tili sifatida oʻqitish boʻyicha malaka oshirgan. ETS Global TOEFL onlayn konferensiyalarining doimiy qatnashchisi.',
  'teacher-13':
    'Koʻplab maqola va uslubiy qoʻllanmalar muallifi. Interaktiv trenajyorlar, kvestlar va oʻyinlar boʻyicha 10 dan ortiq mualliflik ishi bor.',
  'teacher-15':
    '«Zamonaviy dunyoda axborot xavfsizligi» maqolasi xalqaro PEDAGOGS jurnalida va Eureka Journal of Artificial Intelligence and Data Innovation jurnalida chop etilgan muallif.',
  'teacher-16': 'Ingliz tili — milliy CEFR C1, Aptis C1 sertifikati. Koreys tili — TOPIK, 4-daraja.',
  'teacher-17': AWARD_SECONDARY,
  'teacher-18': 'Milliy CEFR C1, Aptis C1 sertifikati.',
  'teacher-19':
    '«Oʻzbekiston Respublikasi Mustaqilligiga 20 yil» esdalik nishoni va Rossiya Federatsiyasining «Fan, madaniyat va maʼrifatdagi ulkan yutuqlari uchun» ordeni bilan taqdirlangan.',
  'teacher-20':
    'Akademik litseylar uchun «Algebra va geometriya» fani oʻquv dasturlarining hammuallifi. «Oʻzbekiston Respublikasi Mustaqilligiga 30 yil» esdalik nishoni bilan taqdirlangan.',
  'teacher-21':
    'Akademik litsey bitiruvchisi, A+ darajali milliy sertifikat va SAT sertifikati egasi. «Bir paytlar men shu litseyning oʻquvchisi edim. Bugun uning tarixini davom ettirayotganlarga dars beraman».',
  'teacher-22': 'Oʻquvchilari — shahar, viloyat va xalqaro olimpiada hamda tanlovlar gʻoliblari va sovrindorlari.',
  'teacher-23': `Rus tili boʻyicha milliy sertifikat egasi. ${OLYMPIAD_STUDENTS}`,
  'teacher-24': AWARD_SECONDARY,
  'teacher-25':
    'IELTS training xalqaro konferensiyasi diplomi egasi. Aptis for teachers xalqaro darajadagi sertifikatiga ega.',
  'teacher-26':
    'Akademik litsey bitiruvchisi, HANCOM Academy mutaxassisi. Dasturlash tillarini oʻrganganlik haqidagi oʻnlab sertifikatlar egasi. «Litsey bitiruvchisi — bugun yangi avlod ustozi!»',
  'teacher-27':
    'Fizika-matematika fanlari nomzodi (Ph.D). «Biokibernetika» ilmiy-tadqiqot markazi direktorining oʻrinbosari.',
  'teacher-28': MATH_ARTICLES,
  'teacher-30': `Milliy sertifikatga ega. ${MATH_ARTICLES}`,
  'teacher-31': `Akademik litseylarda matematika jarayonini loyihalash haqidagi koʻplab maqola va uslubiy qoʻllanmalar muallifi. ${OLYMPIAD_STUDENTS}`
};

/** Администрация: должности, звания и обязанности (ключ — русский текст). */
export const positionUz: Record<string, string> = {
  'Директор академического лицея': 'Akademik litsey direktori',
  'Заместитель директора по учебной работе': 'Oʻquv ishlari boʻyicha direktor oʻrinbosari',
  'Заместитель директора по работе с молодёжью': 'Yoshlar bilan ishlash boʻyicha direktor oʻrinbosari',
  'Главный бухгалтер': 'Bosh buxgalter',
  'Инспектор отдела кадров': 'Kadrlar boʻlimi inspektori',
  'Психолог академического лицея': 'Akademik litsey psixologi',
  'Руководитель физического воспитания': 'Jismoniy tarbiya rahbari',
  'Руководитель информационно-ресурсного центра': 'Axborot-resurs markazi rahbari'
};

export const degreeUz: Record<string, string> = {
  'Кандидат психологических наук (Ph.D)': 'Psixologiya fanlari nomzodi (Ph.D)',
  'Удостоверение №0765, Ассоциация психологов Узбекистана': 'Guvohnoma №0765, Oʻzbekiston psixologlar assotsiatsiyasi',
  'Мастер спорта по лёгкой атлетике': 'Yengil atletika boʻyicha sport ustasi'
};

export const scopeUz: Record<string, string> = {
  'Общее руководство': 'Umumiy rahbarlik',
  'Кадровая политика': 'Kadrlar siyosati',
  'Внешние связи': 'Tashqi aloqalar',
  'Учебный план': 'Oʻquv reja',
  'Расписание занятий': 'Dars jadvali',
  'Успеваемость': 'Oʻzlashtirish',
  'Воспитательная работа': 'Tarbiyaviy ish',
  'Кружки и секции': 'Toʻgarak va seksiyalar',
  'Мероприятия лицея': 'Litsey tadbirlari',
  'Оплата обучения': 'Oʻqish uchun toʻlov',
  'Справки и расчёты': 'Maʼlumotnoma va hisob-kitoblar',
  'Финансовые документы': 'Moliyaviy hujjatlar',
  'Личные дела': 'Shaxsiy ishlar',
  'Приём документов': 'Hujjatlar qabuli',
  'Трудоустройство': 'Ishga joylashtirish',
  'Психологическая поддержка': 'Psixologik yordam',
  'Адаптация учащихся': 'Oʻquvchilarning moslashuvi',
  'Беседы с родителями': 'Ota-onalar bilan suhbat',
  'Физическое воспитание': 'Jismoniy tarbiya',
  'Спортивные секции': 'Sport seksiyalari',
  'Соревнования': 'Musobaqalar',
  'Учебная литература': 'Oʻquv adabiyotlari',
  'Читальный зал': 'Kitobxonlik zali',
  'Электронные ресурсы': 'Elektron resurslar'
};
