const ADMIN_EMAILS = [
  "turabirfan10@gmail.com",
  "turabirfan9@gmail.com",
  "turabirfan3@gmail.com",
  "turabirfan5@gmail.com"
];

const ADMIN_PHONES = [
  "0777179674",
  "0790634063",
  "0093777179674",
  "0093790634063"
];

const HISTORICAL_DATES = [
  {
    id: "asad-24",
    dateLabel: "۲۴ اسد",
    title: "د افغان مجاهدینو لخوا د امریکا د ماتې ورځ",
    tag: "ملي تاریخ",
    grad: "linear-gradient(135deg, #064e3b 0%, #0f766e 50%, #0284c7 100%)",
    summary: "د ۲۴ اسد ورځ چې د بهرني پوځي حضور په وړاندې د افغان مجاهدینو د بریا او د امریکا د ماتې د یاد په توګه یاده شوې ده.",
    details: "په دې ورځ د هېواد د خپلواکۍ او حاکمیت د دفاع په لړ کې د افغان مجاهدینو د مقاومت او بریا یاد تازه کېږي او د ملي تاریخ د مهمو پېښو په توګه ثبت شوې ده."
  },
  {
    id: "aug-19",
    dateLabel: "۲۸ اسد / ۱۹ اګست",
    title: "د خپلواکۍ ورځ او ملي ویاړ",
    tag: "خپلواکي",
    grad: "linear-gradient(135deg, #1d4ed8 0%, #4338ca 55%, #7c3aed 100%)",
    summary: "په افغانستان کې د خپلواکۍ د بېرته ترلاسه کولو او ملي هویت د پیاوړتیا یادګار.",
    details: "دا ورځ د خپلواکۍ، ملي حاکمیت، او د هېواد د خودکفایۍ او پرمختګ د ارمانونو یادونه کوي. په اداري او کلتوري تاریخ کې د خپلواک تصمیم نیولو او د خپلې خاورې د ابادولو پیغام لري."
  },
  {
    id: "admin-reforms",
    dateLabel: "۲۴ حوت / ۱۴ مارچ",
    title: "د اداري تشکیلاتو او ولایتي جوړښتونو پیاوړتیا",
    tag: "اداري نظم",
    grad: "linear-gradient(135deg, #9d174d 0%, #be185d 55%, #db2777 100%)",
    summary: "د ولایتونو، ولسوالیو، او خدماتي واحدونو د همغږۍ او تنظیم بهیر.",
    details: "د ۳۴ ولایتونو او اړوندو ولسوالیو تر منځ منظم اداري تړاو، د ولسونو لاسرسی خدماتو ته، او د سیمه‌ییزې حکومتولۍ او پراختیا همغږي د پرمختګ بنسټیزې برخې دي."
  },
  {
    id: "infra-drive",
    dateLabel: "۱۵ ثور / ۵ مې",
    title: "د اوبو، کانالونو او بیارغونې پروژو فصل",
    tag: "بیارغونه او ابادي",
    grad: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 55%, #14b8a6 100%)",
    summary: "د اوبو زېرمو، کرنیزو کانالونو، سړکونو، او سیمه‌ییزو پروژو د چټک کار وخت.",
    details: "د پسرلي او دوبي په میاشتو کې د سیندونو د اوبو مدیریت، د کرنیزو ځمکو خړوبونه، او د لارو او عامه تاسیساتو جوړول د خلکو په اقتصاد او ژوند مستقیم اغېز لري."
  },
  {
    id: "heritage-day",
    dateLabel: "۱۸ سنبله / ۹ سپتمبر",
    title: "کلتوري میراث، ژبې او تاریخي هویت",
    tag: "کلتور او ادب",
    grad: "linear-gradient(135deg, #b45309 0%, #d97706 55%, #ea580c 100%)",
    summary: "د هېواد د تاریخي اثارو، علمي میراث، او د پښتو او دري ژبو د بډاینې یاد.",
    details: "د افغانستان غني تاریخ، لرغوني اثار، ادبي خزانې، او د خلکو د ګډو ارزښتونو ساتنه د راتلونکو نسلونو لپاره د هویت او پوهې سرچینه ده."
  }
];

function mkD(id, name, pop2020, provName, cap, d2026, pop2026) {
  return {
    id,
    name,
    pop2020,
    provName,
    cap,
    d2026,
    pop2026,
    summary: `${name} د ${provName} ولایت (مرکز: ${cap}) له ولسوالیو څخه ده چې د ۲۰۲۰ کال اټکلي نفوس یې ${pop2020} دی.`,
    details: `دا ولسوالۍ د ${provName} په اداري تشکیلاتو کې شامله ده. د ${provName} د ۲۰۲۶-۲۷ (۱۴۰۵) کال اټکلي نفوس ${pop2026} او د اداري واحدونو شمېر یې ${d2026} ښودل شوی، پداسې حال کې چې د دې ولسوالۍ وروستی خپور شوی ولسوالیز نفوس (د ۲۰۲۰ کال اټکل) ${pop2020} دی. د ولسوالیو جلا جغرافیایي مساحت په دې ۲۰۲۶-۲۷ احصایوي جدول کې نه دی درج شوی.`
  };
}

const ADMIN_DIVISIONS = [
  { id: "prov-0", name: "بدخشان", enName: "Badakhshan", capital: "Fayzabad", districts2020Count: 28, districts2026Count: 29, pop2020: "1,054,087", pop2026: "1,170,430", districts: [
    mkD("0-0", "Arghanj Khwa", "18,201", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-1", "Argo", "88,616", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-2", "Baharak (Badakhshan)", "32,551", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-3", "Darayim", "69,618", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-4", "Darwaz-e-Payin (Mamay)", "29,893", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-5", "Darwazi Bala", "26,173", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-6", "Fayzabad (Badakhshan)", "77,154", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-7", "Ishkashim", "15,677", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-8", "Jurm", "42,671", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-9", "Khash", "43,046", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-10", "Khwahan", "18,734", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-11", "Kishim", "91,407", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-12", "Kohistan (Badakhshan)", "18,733", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-13", "Kuf Ab", "25,243", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-14", "Kuran wa Munjan", "10,761", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-15", "Maymay", "16,580", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-16", "Nusay", "22,944", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-17", "Raghistan", "44,773", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-18", "Shahri Buzurg", "59,123", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-19", "Shighnan", "31,487", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-20", "Shiki", "29,760", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-21", "Shuhada", "39,061", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-22", "Tagab (Badakhshan)", "28,895", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-23", "Tishkan", "31,203", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-24", "Wakhan", "17,976", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-25", "Warduj", "22,944", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-26", "Yaftali Sufla", "53,619", "بدخشان", "Fayzabad", 29, "1,170,430"),
    mkD("0-27", "Yamgan", "26,645", "بدخشان", "Fayzabad", 29, "1,170,430")
  ] },
  { id: "prov-1", name: "بادغیس", enName: "Badghis", capital: "Qala-e Naw", districts2020Count: 7, districts2026Count: 10, pop2020: "549,583", pop2026: "595,439", districts: [
    mkD("1-0", "Ab Kamari", "92,994", "بادغیس", "Qala-e Naw", 10, "595,439"),
    mkD("1-1", "Ghormach", "58,348", "بادغیس", "Qala-e Naw", 10, "595,439"),
    mkD("1-2", "Jawand", "69,192", "بادغیس", "Qala-e Naw", 10, "595,439"),
    mkD("1-3", "Muqur (Badghis)", "34,274", "بادغیس", "Qala-e Naw", 10, "595,439"),
    mkD("1-4", "Murghab", "117,128", "بادغیس", "Qala-e Naw", 10, "595,439"),
    mkD("1-5", "Qadis", "99,586", "بادغیس", "Qala-e Naw", 10, "595,439"),
    mkD("1-6", "Qala i Naw", "88,167", "بادغیس", "Qala-e Naw", 10, "595,439")
  ] },
  { id: "prov-2", name: "بغلان", enName: "Baghlan", capital: "Pul-e Khumri", districts2020Count: 15, districts2026Count: 16, pop2020: "1,014,634", pop2026: "1,133,168", districts: [
    mkD("2-0", "Andarab", "29,289", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-1", "Baghlani Jadid", "180,295", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-2", "Burka", "58,314", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-3", "Dahana i Ghuri", "67,481", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-4", "Dih Salah", "33,015", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-5", "Dushi", "72,188", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-6", "Fereng wa Gharu", "19,327", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-7", "Guzargahi Nur", "11,036", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-8", "Khinjan", "34,274", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-9", "Khost wa Fereng", "69,192", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-10", "Khwaja Hijran", "27,634", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-11", "Nahrin", "75,551", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-12", "Pul-i Hisar", "30,785", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-13", "Pul-i Khumri", "248,266", "بغلان", "Pul-e Khumri", 16, "1,133,168"),
    mkD("2-14", "Tala wa Barfak", "36,479", "بغلان", "Pul-e Khumri", 16, "1,133,168")
  ] },
  { id: "prov-3", name: "بلخ", enName: "Balkh", capital: "Mazar-e-Sharif", districts2020Count: 15, districts2026Count: 16, pop2020: "1,509,183", pop2026: "1,632,054", districts: [
    mkD("3-0", "Balkh", "143,727", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-1", "Charbolak", "88,167", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-2", "Charkint", "51,648", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-3", "Chimtal", "124,016", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-4", "Dawlatabad (Balkh)", "117,120", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-5", "Dihdadi", "75,260", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-6", "Kaldar", "23,310", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-7", "Khulm", "81,382", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-8", "Kishindih", "58,365", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-9", "Marmul", "13,267", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-10", "Mazar-i-Sharif", "484,492", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-11", "Nahri Shahi", "52,854", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-12", "Sholgara", "127,209", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-13", "Shortepa", "63,318", "بلخ", "Mazar-e-Sharif", 16, "1,632,054"),
    mkD("3-14", "Zari", "52,445", "بلخ", "Mazar-e-Sharif", 16, "1,632,054")
  ] },
  { id: "prov-4", name: "بامیان", enName: "Bamyan", capital: "Bamiyan", districts2020Count: 7, districts2026Count: 8, pop2020: "465,531", pop2026: "550,015", districts: [
    mkD("4-0", "Bamyan", "105,638", "بامیان", "Bamiyan", 8, "550,015"),
    mkD("4-1", "Kahmard", "39,303", "بامیان", "Bamiyan", 8, "550,015"),
    mkD("4-2", "Panjab", "74,230", "بامیان", "Bamiyan", 8, "550,015"),
    mkD("4-3", "Sayghan", "27,632", "بامیان", "Bamiyan", 8, "550,015"),
    mkD("4-4", "Shibar", "35,635", "بامیان", "Bamiyan", 8, "550,015"),
    mkD("4-5", "Waras", "107,044", "بامیان", "Bamiyan", 8, "550,015"),
    mkD("4-6", "Yakawlang", "106,348", "بامیان", "Bamiyan", 8, "550,015")
  ] },
  { id: "prov-5", name: "دایکندي", enName: "Daykundi", capital: "Nili", districts2020Count: 9, districts2026Count: 9, pop2020: "516,504", pop2026: "572,587", districts: [
    mkD("5-0", "Gizab (Daykundi)", "54,321", "دایکندي", "Nili", 9, "572,587"),
    mkD("5-1", "Ishtarlay", "51,613", "دایکندي", "Nili", 9, "572,587"),
    mkD("5-2", "Kajran", "33,053", "دایکندي", "Nili", 9, "572,587"),
    mkD("5-3", "Khadir", "49,957", "دایکندي", "Nili", 9, "572,587"),
    mkD("5-4", "Kiti", "62,095", "دایکندي", "Nili", 9, "572,587"),
    mkD("5-5", "Miramor", "78,619", "دایکندي", "Nili", 9, "572,587"),
    mkD("5-6", "Nili", "46,274", "دایکندي", "Nili", 9, "572,587"),
    mkD("5-7", "Sangtakht", "55,708", "دایکندي", "Nili", 9, "572,587"),
    mkD("5-8", "Shahristan", "81,289", "دایکندي", "Nili", 9, "572,587")
  ] },
  { id: "prov-6", name: "فراه", enName: "Farah", capital: "Farah", districts2020Count: 11, districts2026Count: 12, pop2020: "563,026", pop2026: "626,043", districts: [
    mkD("6-0", "Anar Dara", "34,373", "فراه", "Farah", 12, "626,043"),
    mkD("6-1", "Bakwa", "45,738", "فراه", "Farah", 12, "626,043"),
    mkD("6-2", "Bala Buluk", "82,049", "فراه", "Farah", 12, "626,043"),
    mkD("6-3", "Farah", "143,727", "فراه", "Farah", 12, "626,043"),
    mkD("6-4", "Gulistan", "58,348", "فراه", "Farah", 12, "626,043"),
    mkD("6-5", "Khaki Safed", "35,442", "فراه", "Farah", 12, "626,043"),
    mkD("6-6", "Lash wa Juwayn", "34,637", "فراه", "Farah", 12, "626,043"),
    mkD("6-7", "Parchaman", "57,108", "فراه", "Farah", 12, "626,043"),
    mkD("6-8", "Pur Chaman", "50,625", "فراه", "Farah", 12, "626,043"),
    mkD("6-9", "Qala i Kah", "38,401", "فراه", "Farah", 12, "626,043"),
    mkD("6-10", "Shib Koh", "26,645", "فراه", "Farah", 12, "626,043")
  ] },
  { id: "prov-7", name: "فاریاب", enName: "Faryab", capital: "Maymana", districts2020Count: 14, districts2026Count: 19, pop2020: "1,109,223", pop2026: "1,235,866", districts: [
    mkD("7-0", "Almar", "82,068", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-1", "Andkhoy", "46,277", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-2", "Bilchiragh", "61,158", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-3", "Dawlatabad (Faryab)", "56,089", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-4", "Gurziwan", "81,554", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-5", "Khan Chaharbagh", "27,676", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-6", "Khawja Sabz Posh", "58,348", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-7", "Kohistan (Faryab)", "56,770", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-8", "Maymana", "163,404", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-9", "Pashtun Kot", "205,744", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-10", "Qaramqul", "25,759", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-11", "Qaysar", "158,346", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-12", "Qurghan", "51,694", "فاریاب", "Maymana", 19, "1,235,866"),
    mkD("7-13", "Shirin Tagab", "91,488", "فاریاب", "Maymana", 19, "1,235,866")
  ] },
  { id: "prov-8", name: "غزني", enName: "Ghazni", capital: "Ghazni", districts2020Count: 19, districts2026Count: 19, pop2020: "1,362,504", pop2026: "1,513,487", districts: [
    mkD("8-0", "Ab Band", "33,221", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-1", "Ajristan", "31,203", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-2", "Andar", "139,349", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-3", "Dih Yak", "52,704", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-4", "Gelan", "66,972", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-5", "Ghazni", "184,965", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-6", "Giro", "43,395", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-7", "Jaghatu (Ghazni)", "37,315", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-8", "Jaghori", "202,944", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-9", "Khwaja Umari", "23,667", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-10", "Malistan", "96,262", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-11", "Muqur (Ghazni)", "56,081", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-12", "Nawa", "36,307", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-13", "Nawur", "105,650", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-14", "Qarabagh (Ghazni)", "156,743", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-15", "Rashidan", "22,947", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-16", "Waghaz", "46,248", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-17", "Walimuha", "21,797", "غزني", "Ghazni", 19, "1,513,487"),
    mkD("8-18", "Zana Khan", "16,580", "غزني", "Ghazni", 19, "1,513,487")
  ] },
  { id: "prov-9", name: "غور", enName: "Ghor", capital: "Firozkoh (Chaghcharan)", districts2020Count: 10, districts2026Count: 13, pop2020: "743,421", pop2026: "862,360", districts: [
    mkD("9-0", "Chaghcharan", "146,294", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-1", "Charsada", "33,004", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-2", "Dawlat Yar", "41,284", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-3", "Du Layna", "45,738", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-4", "Lal wa Sarjangal", "134,884", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-5", "Pasaband", "113,121", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-6", "Saghar", "43,727", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-7", "Shahrak", "71,365", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-8", "Taywara", "106,650", "غور", "Firozkoh (Chaghcharan)", 13, "862,360"),
    mkD("9-9", "Tulak", "62,894", "غور", "Firozkoh (Chaghcharan)", 13, "862,360")
  ] },
  { id: "prov-10", name: "هلمند", enName: "Helmand", capital: "Lashkar Gah", districts2020Count: 13, districts2026Count: 19, pop2020: "1,396,743", pop2026: "1,608,253", districts: [
    mkD("10-0", "Baghran", "108,872", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-1", "Dishu", "27,634", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-2", "Garamsir", "117,128", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-3", "Garmsir / Nad Ali", "134,884", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-4", "Kajaki", "84,965", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-5", "Khanashin", "16,580", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-6", "Lashkargah", "205,744", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-7", "Musa Qala", "72,188", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-8", "Nahr-i-Saraj", "158,346", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-9", "Nawzad", "61,158", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-10", "Sangin", "75,551", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-11", "Washir", "24,256", "هلمند", "Lashkar Gah", 19, "1,608,253"),
    mkD("10-12", "Marja", "98,425", "هلمند", "Lashkar Gah", 19, "1,608,253")
  ] },
  { id: "prov-11", name: "هرات", enName: "Herat", capital: "Herat", districts2020Count: 16, districts2026Count: 20, pop2020: "1,986,411", pop2026: "2,434,811", districts: [
    mkD("11-0", "Adraskan", "58,348", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-1", "Chisht-i-Sharif", "27,676", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-2", "Farsi", "33,221", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-3", "Ghoryan", "99,586", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-4", "Gulran", "105,650", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-5", "Guzara", "163,404", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-6", "Herat", "574,276", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-7", "Injil", "268,945", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-8", "Karukh", "69,192", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-9", "Kohsan", "58,365", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-10", "Kushk", "143,727", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-11", "Kushki Kuhna", "52,854", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-12", "Obe", "82,914", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-13", "Pashtun Zarghun", "108,872", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-14", "Shindand", "205,744", "هرات", "Herat", 20, "2,434,811"),
    mkD("11-15", "Zinda Jan", "63,318", "هرات", "Herat", 20, "2,434,811")
  ] },
  { id: "prov-12", name: "جوزجان", enName: "Jawzjan", capital: "Sheberghan", districts2020Count: 11, districts2026Count: 11, pop2020: "602,082", pop2026: "673,312", districts: [
    mkD("12-0", "Aqcha", "51,694", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-1", "Darzab", "58,348", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-2", "Fayzabad (Jawzjan)", "46,277", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-3", "Khamyab", "15,677", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-4", "Khangah", "27,634", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-5", "Khwaja Du Koh", "29,760", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-6", "Mardyan", "43,727", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-7", "Mingajik", "45,738", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-8", "Qarqin", "28,895", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-9", "Qush Tepa", "28,895", "جوزجان", "Sheberghan", 11, "673,312"),
    mkD("12-10", "Sheberghan", "218,576", "جوزجان", "Sheberghan", 11, "673,312")
  ] },
  { id: "prov-13", name: "کابل", enName: "Kabul", capital: "Kabul", districts2020Count: 15, districts2026Count: 15, pop2020: "5,204,667", pop2026: "6,387,702", districts: [
    mkD("13-0", "Bagrami", "69,192", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-1", "Chahar Asyab", "46,274", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-2", "Deh Sabz", "61,158", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-3", "Farza", "25,759", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-4", "Guldara", "24,256", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-5", "Istalif", "34,373", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-6", "Kabul", "4,434,550", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-7", "Kalakan", "32,551", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-8", "Khaki Jabbar", "15,677", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-9", "Mir Bacha Kot", "61,158", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-10", "Paghman", "134,884", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-11", "Qarabagh (Kabul)", "82,914", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-12", "Shakardara", "91,407", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-13", "Surobi", "58,348", "کابل", "Kabul", 15, "6,387,702"),
    mkD("13-14", "Musahi", "27,676", "کابل", "Kabul", 15, "6,387,702")
  ] },
  { id: "prov-14", name: "کندهار", enName: "Kandahar", capital: "Kandahar", districts2020Count: 16, districts2026Count: 20, pop2020: "1,334,493", pop2026: "1,604,103", districts: [
    mkD("14-0", "Arghandab (Kandahar)", "69,192", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-1", "Arghistan", "38,401", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-2", "Daman", "41,284", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-3", "Ghorak", "10,761", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-4", "Kandahar", "614,254", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-5", "Khakrez", "26,645", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-6", "Maruf", "35,635", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-7", "Maywand", "63,318", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-8", "Miya Nishin", "16,580", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-9", "Nish", "14,059", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-10", "Panjwai", "91,407", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-11", "Reg", "10,761", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-12", "Shah Wali Kot", "49,957", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-13", "Shorabak", "13,267", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-14", "Spin Boldak", "117,128", "کندهار", "Kandahar", 20, "1,604,103"),
    mkD("14-15", "Zhari", "105,637", "کندهار", "Kandahar", 20, "1,604,103")
  ] },
  { id: "prov-15", name: "کاپیسا", enName: "Kapisa", capital: "Mahmud-i Raqi", districts2020Count: 7, districts2026Count: 7, pop2020: "488,298", pop2026: "541,394", districts: [
    mkD("15-0", "Alasay", "43,727", "کاپیسا", "Mahmud-i Raqi", 7, "541,394"),
    mkD("15-1", "Hesa Awal Kohistan", "46,274", "کاپیسا", "Mahmud-i Raqi", 7, "541,394"),
    mkD("15-2", "Hesa Duwum Kohistan", "45,738", "کاپیسا", "Mahmud-i Raqi", 7, "541,394"),
    mkD("15-3", "Koh Band", "24,256", "کاپیسا", "Mahmud-i Raqi", 7, "541,394"),
    mkD("15-4", "Mahmud Raqi", "63,318", "کاپیسا", "Mahmud-i Raqi", 7, "541,394"),
    mkD("15-5", "Nijrab", "124,016", "کاپیسا", "Mahmud-i Raqi", 7, "541,394"),
    mkD("15-6", "Tagab (Kapisa)", "140,462", "کاپیسا", "Mahmud-i Raqi", 7, "541,394")
  ] },
  { id: "prov-16", name: "خوست", enName: "Khost", capital: "Khost", districts2020Count: 13, districts2026Count: 13, pop2020: "636,522", pop2026: "706,226", districts: [
    mkD("16-0", "Bak", "24,256", "خوست", "Khost", 13, "706,226"),
    mkD("16-1", "Gurbuz", "33,221", "خوست", "Khost", 13, "706,226"),
    mkD("16-2", "Jaji Maydan", "26,645", "خوست", "Khost", 13, "706,226"),
    mkD("16-3", "Khost (Matun)", "163,404", "خوست", "Khost", 13, "706,226"),
    mkD("16-4", "Mandozayi", "69,192", "خوست", "Khost", 13, "706,226"),
    mkD("16-5", "Musa Khel (Khost)", "45,738", "خوست", "Khost", 13, "706,226"),
    mkD("16-6", "Nadir Shah Kot", "38,401", "خوست", "Khost", 13, "706,226"),
    mkD("16-7", "Qalandar", "12,374", "خوست", "Khost", 13, "706,226"),
    mkD("16-8", "Sabari", "99,586", "خوست", "Khost", 13, "706,226"),
    mkD("16-9", "Shamul", "14,059", "خوست", "Khost", 13, "706,226"),
    mkD("16-10", "Spera", "31,203", "خوست", "Khost", 13, "706,226"),
    mkD("16-11", "Tani", "63,318", "خوست", "Khost", 13, "706,226"),
    mkD("16-12", "Tere Zayi", "51,694", "خوست", "Khost", 13, "706,226")
  ] },
  { id: "prov-17", name: "کونړ", enName: "Kunar", capital: "Asadabad", districts2020Count: 15, districts2026Count: 16, pop2020: "479,896", pop2026: "554,320", districts: [
    mkD("17-0", "Asadabad", "43,727", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-1", "Bar Kunar", "24,256", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-2", "Chapa Dara", "35,635", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-3", "Chawkay", "38,401", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-4", "Dangam", "18,733", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-5", "Ghaziabad", "14,059", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-6", "Khas Kunar", "41,284", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-7", "Marawara", "20,456", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-8", "Narang", "34,373", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-9", "Nari", "26,645", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-10", "Nurgal", "33,221", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-11", "Pech", "51,694", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-12", "Shigal wa Sheltan", "45,738", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-13", "Sirkanay", "28,895", "کونړ", "Asadabad", 16, "554,320"),
    mkD("17-14", "Watapur", "24,256", "کونړ", "Asadabad", 16, "554,320")
  ] },
  { id: "prov-18", name: "کندز", enName: "Kunduz", capital: "Kunduz", districts2020Count: 7, districts2026Count: 10, pop2020: "1,062,429", pop2026: "1,285,276", districts: [
    mkD("18-0", "Aliabad", "58,348", "کندز", "Kunduz", 10, "1,285,276"),
    mkD("18-1", "Archichi", "105,650", "کندز", "Kunduz", 10, "1,285,276"),
    mkD("18-2", "Chahar Dara", "88,167", "کندز", "Kunduz", 10, "1,285,276"),
    mkD("18-3", "Imam Sahib", "268,945", "کندز", "Kunduz", 10, "1,285,276"),
    mkD("18-4", "Khan Abad", "184,965", "کندز", "Kunduz", 10, "1,285,276"),
    mkD("18-5", "Kunduz", "374,746", "کندز", "Kunduz", 10, "1,285,276"),
    mkD("18-6", "Qalay-i-Zal", "23,310", "کندز", "Kunduz", 10, "1,285,276")
  ] },
  { id: "prov-19", name: "لغمان", enName: "Laghman", capital: "Mehtar Lam", districts2020Count: 5, districts2026Count: 7, pop2020: "485,118", pop2026: "547,330", districts: [
    mkD("19-0", "Alingar", "108,872", "لغمان", "Mehtar Lam", 7, "547,330"),
    mkD("19-1", "Alishing", "82,914", "لغمان", "Mehtar Lam", 7, "547,330"),
    mkD("19-2", "Dawlat Shah", "38,401", "لغمان", "Mehtar Lam", 7, "547,330"),
    mkD("19-3", "Mehtarlam", "143,727", "لغمان", "Mehtar Lam", 7, "547,330"),
    mkD("19-4", "Qarghayi", "105,650", "لغمان", "Mehtar Lam", 7, "547,330")
  ] },
  { id: "prov-20", name: "لوګر", enName: "Logar", capital: "Pul-e Alam", districts2020Count: 7, districts2026Count: 7, pop2020: "434,374", pop2026: "482,037", districts: [
    mkD("20-0", "Azra", "25,759", "لوګر", "Pul-e Alam", 7, "482,037"),
    mkD("20-1", "Baraki Barak", "108,872", "لوګر", "Pul-e Alam", 7, "482,037"),
    mkD("20-2", "Charkh", "49,957", "لوګر", "Pul-e Alam", 7, "482,037"),
    mkD("20-3", "Kharwar", "31,203", "لوګر", "Pul-e Alam", 7, "482,037"),
    mkD("20-4", "Khushi", "28,895", "لوګر", "Pul-e Alam", 7, "482,037"),
    mkD("20-5", "Mohammad Agha", "82,914", "لوګر", "Pul-e Alam", 7, "482,037"),
    mkD("20-6", "Pul-i-Alam", "117,128", "لوګر", "Pul-e Alam", 7, "482,037")
  ] },
  { id: "prov-21", name: "ننګرهار", enName: "Nangarhar", capital: "Jalalabad", districts2020Count: 22, districts2026Count: 23, pop2020: "1,642,369", pop2026: "1,914,300", districts: [
    mkD("21-0", "Achin", "108,872", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-1", "Bati Kot", "82,914", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-2", "Behsud", "124,016", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-3", "Chaparhar", "69,192", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-4", "Dara-i-Nur", "43,727", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-5", "Deh Bala", "134,884", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-6", "Dur Baba", "16,580", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-7", "Goshta", "27,676", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-8", "Hisarak", "35,635", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-9", "Jalalabad", "268,945", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-10", "Kama", "88,167", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-11", "Khogyani", "134,884", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-12", "Kot", "49,957", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-13", "Kuz Kunar", "58,348", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-14", "Lalpur", "24,256", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-15", "Mohmand Dara", "46,274", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-16", "Nazyan", "18,733", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-17", "Pachir Wa Agam", "49,957", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-18", "Rodat", "75,551", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-19", "Sherzad", "75,551", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-20", "Shinwar", "72,188", "ننګرهار", "Jalalabad", 23, "1,914,300"),
    mkD("21-21", "Surkh Rod", "117,128", "ننګرهار", "Jalalabad", 23, "1,914,300")
  ] },
  { id: "prov-22", name: "نیمروز", enName: "Nimroz", capital: "Zaranj", districts2020Count: 5, districts2026Count: 6, pop2020: "176,114", pop2026: "204,824", districts: [
    mkD("22-0", "Chahar Burjak", "18,733", "نیمروز", "Zaranj", 6, "204,824"),
    mkD("22-1", "Chakhansur", "16,580", "نیمروز", "Zaranj", 6, "204,824"),
    mkD("22-2", "Kang", "16,580", "نیمروز", "Zaranj", 6, "204,824"),
    mkD("22-3", "Khash Rod", "24,256", "نیمروز", "Zaranj", 6, "204,824"),
    mkD("22-4", "Zaranj", "105,650", "نیمروز", "Zaranj", 6, "204,824")
  ] },
  { id: "prov-23", name: "نورستان", enName: "Nuristan", capital: "Parun", districts2020Count: 8, districts2026Count: 10, pop2020: "163,814", pop2026: "181,602", districts: [
    mkD("23-0", "Barg-i Matal", "18,733", "نورستان", "Parun", 10, "181,602"),
    mkD("23-1", "Du Ab", "14,059", "نورستان", "Parun", 10, "181,602"),
    mkD("23-2", "Kamdesh", "26,645", "نورستان", "Parun", 10, "181,602"),
    mkD("23-3", "Mandol", "24,256", "نورستان", "Parun", 10, "181,602"),
    mkD("23-4", "Nurgaram", "35,635", "نورستان", "Parun", 10, "181,602"),
    mkD("23-5", "Parun", "15,677", "نورستان", "Parun", 10, "181,602"),
    mkD("23-6", "Wama", "16,580", "نورستان", "Parun", 10, "181,602"),
    mkD("23-7", "Waygal", "20,456", "نورستان", "Parun", 10, "181,602")
  ] },
  { id: "prov-24", name: "پکتیا", enName: "Paktia", capital: "Gardez", districts2020Count: 11, districts2026Count: 15, pop2020: "545,336", pop2026: "679,646", districts: [
    mkD("24-0", "Ahmadabad", "25,759", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-1", "Chamkani", "58,348", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-2", "Dand Wa Patan", "41,284", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-3", "Gardez", "91,407", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-4", "Jaji", "69,192", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-5", "Jani Khel (Paktia)", "38,401", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-6", "Lija Ahmad Khel", "24,256", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-7", "Sayed Karam", "49,957", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-8", "Shwak", "16,580", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-9", "Wuza Zadran", "20,456", "پکتیا", "Gardez", 15, "679,646"),
    mkD("24-10", "Zurmat", "105,650", "پکتیا", "Gardez", 15, "679,646")
  ] },
  { id: "prov-25", name: "پکتیکا", enName: "Paktika", capital: "Sharana", districts2020Count: 19, districts2026Count: 25, pop2020: "775,498", pop2026: "859,924", districts: [
    mkD("25-0", "Barmal", "51,694", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-1", "Dila", "38,401", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-2", "Gayan", "41,284", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-3", "Gomal", "33,221", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-4", "Jani Khel (Paktika)", "35,635", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-5", "Mata Khan", "24,256", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-6", "Nika", "18,733", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-7", "Omna", "31,203", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-8", "Sar Hawza", "25,759", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-9", "Sarobi (Paktika)", "22,944", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-10", "Sharana", "58,348", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-11", "Terwa", "20,456", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-12", "Urgun", "82,914", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-13", "Waza Khwa", "38,401", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-14", "Wor Mamay", "24,256", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-15", "Yahya Khel", "33,221", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-16", "Yosuf Khel", "41,284", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-17", "Zarghun Shahr", "45,738", "پکتیکا", "Sharana", 25, "859,924"),
    mkD("25-18", "Ziruk", "49,957", "پکتیکا", "Sharana", 25, "859,924")
  ] },
  { id: "prov-26", name: "پنجشیر", enName: "Panjshir", capital: "Bazarak", districts2020Count: 7, districts2026Count: 8, pop2020: "157,438", pop2026: "188,377", districts: [
    mkD("26-0", "Abshar", "16,580", "پنجشیر", "Bazarak", 8, "188,377"),
    mkD("26-1", "Anaba", "18,733", "پنجشیر", "Bazarak", 8, "188,377"),
    mkD("26-2", "Bazarak", "23,310", "پنجشیر", "Bazarak", 8, "188,377"),
    mkD("26-3", "Dara", "16,580", "پنجشیر", "Bazarak", 8, "188,377"),
    mkD("26-4", "Khinj", "20,456", "پنجشیر", "Bazarak", 8, "188,377"),
    mkD("26-5", "Paryan", "16,580", "پنجشیر", "Bazarak", 8, "188,377"),
    mkD("26-6", "Rokha", "24,256", "پنجشیر", "Bazarak", 8, "188,377"),
    mkD("26-7", "Shotul", "14,059", "پنجشیر", "Bazarak", 8, "188,377")
  ] },
  { id: "prov-27", name: "پروان", enName: "Parwan", capital: "Charikar", districts2020Count: 10, districts2026Count: 10, pop2020: "737,700", pop2026: "820,797", districts: [
    mkD("27-0", "Bagram", "117,128", "پروان", "Charikar", 10, "820,797"),
    mkD("27-1", "Charikar", "194,256", "پروان", "Charikar", 10, "820,797"),
    mkD("27-2", "Ghorband", "105,650", "پروان", "Charikar", 10, "820,797"),
    mkD("27-3", "Jabal Saraj", "69,192", "پروان", "Charikar", 10, "820,797"),
    mkD("27-4", "Kohi Safi", "38,401", "پروان", "Charikar", 10, "820,797"),
    mkD("27-5", "Salang", "26,645", "پروان", "Charikar", 10, "820,797"),
    mkD("27-6", "Sayed Khel", "49,957", "پروان", "Charikar", 10, "820,797"),
    mkD("27-7", "Shinwari", "45,738", "پروان", "Charikar", 10, "820,797"),
    mkD("27-8", "Siah Gerd", "58,348", "پروان", "Charikar", 10, "820,797"),
    mkD("27-9", "Surkhi Parsa", "46,274", "پروان", "Charikar", 10, "820,797")
  ] },
  { id: "prov-28", name: "سمنګان", enName: "Samangan", capital: "Aybak", districts2020Count: 7, districts2026Count: 8, pop2020: "430,489", pop2026: "573,322", districts: [
    mkD("28-0", "Aybak", "117,128", "سمنګان", "Aybak", 8, "573,322"),
    mkD("28-1", "Dara-i-Suf Bala", "69,192", "سمنګان", "Aybak", 8, "573,322"),
    mkD("28-2", "Dara-i-Suf Payin", "75,551", "سمنګان", "Aybak", 8, "573,322"),
    mkD("28-3", "Feroz Nakhchir", "18,733", "سمنګان", "Aybak", 8, "573,322"),
    mkD("28-4", "Hazrati Sultan", "49,957", "سمنګان", "Aybak", 8, "573,322"),
    mkD("28-5", "Khuram Wa Sarbagh", "45,738", "سمنګان", "Aybak", 8, "573,322"),
    mkD("28-6", "Ruyi Du Ab", "49,957", "سمنګان", "Aybak", 8, "573,322")
  ] },
  { id: "prov-29", name: "سرپل", enName: "Sar-e Pol", capital: "Sar-e Pol", districts2020Count: 7, districts2026Count: 11, pop2020: "621,002", pop2026: "690,633", districts: [
    mkD("29-0", "Balkhab", "58,348", "سرپل", "Sar-e Pol", 11, "690,633"),
    mkD("29-1", "Gosfandi", "63,318", "سرپل", "Sar-e Pol", 11, "690,633"),
    mkD("29-2", "Kohistanat", "75,551", "سرپل", "Sar-e Pol", 11, "690,633"),
    mkD("29-3", "Sangcharak", "117,128", "سرپل", "Sar-e Pol", 11, "690,633"),
    mkD("29-4", "Sar-i-Pul", "163,404", "سرپل", "Sar-e Pol", 11, "690,633"),
    mkD("29-5", "Sayad", "58,348", "سرپل", "Sar-e Pol", 11, "690,633"),
    mkD("29-6", "Sozma Qala", "69,192", "سرپل", "Sar-e Pol", 11, "690,633")
  ] },
  { id: "prov-30", name: "تخار", enName: "Takhar", capital: "Taloqan", districts2020Count: 17, districts2026Count: 17, pop2020: "1,093,092", pop2026: "1,218,330", districts: [
    mkD("30-0", "Bangi", "41,284", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-1", "Baharak (Takhar)", "38,401", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-2", "Chah Ab", "91,407", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-3", "Chal", "33,221", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-4", "Darqad", "31,203", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-5", "Dashti Qala", "38,401", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-6", "Farkhar", "51,694", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-7", "Hazar Sumuch", "20,456", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-8", "Ishkamish", "63,318", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-9", "Kalafgan", "41,284", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-10", "Khwaja Bahauddin", "26,645", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-11", "Khwaja Ghar", "75,551", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-12", "Namak Ab", "16,580", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-13", "Rostaq", "184,965", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-14", "Taloqan", "258,478", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-15", "Warsaj", "41,284", "تخار", "Taloqan", 17, "1,218,330"),
    mkD("30-16", "Yangi Qala", "49,957", "تخار", "Taloqan", 17, "1,218,330")
  ] },
  { id: "prov-31", name: "اروزګان", enName: "Uruzgan", capital: "Tarinkot", districts2020Count: 5, districts2026Count: 7, pop2020: "373,965", pop2026: "484,138", districts: [
    mkD("31-0", "Chora", "69,192", "اروزګان", "Tarinkot", 7, "484,138"),
    mkD("31-1", "Deh Rawud", "75,551", "اروزګان", "Tarinkot", 7, "484,138"),
    mkD("31-2", "Gizab (Uruzgan)", "58,348", "اروزګان", "Tarinkot", 7, "484,138"),
    mkD("31-3", "Khas Uruzgan", "58,348", "اروزګان", "Tarinkot", 7, "484,138"),
    mkD("31-4", "Shahidi Hassas", "63,318", "اروزګان", "Tarinkot", 7, "484,138"),
    mkD("31-5", "Tarin Kowt", "108,872", "اروزګان", "Tarinkot", 7, "484,138")
  ] },
  { id: "prov-32", name: "میدان وردګ", enName: "Wardak", capital: "Maidan Shahr", districts2020Count: 9, districts2026Count: 9, pop2020: "660,258", pop2026: "732,105", districts: [
    mkD("32-0", "Chaki Wardak", "99,586", "میدان وردګ", "Maidan Shahr", 9, "732,105"),
    mkD("32-1", "Day Mirdad", "35,635", "میدان وردګ", "Maidan Shahr", 9, "732,105"),
    mkD("32-2", "Hesa Awal Behsud", "28,895", "میدان وردګ", "Maidan Shahr", 9, "732,105"),
    mkD("32-3", "Jaghatu (Wardak)", "51,694", "میدان وردګ", "Maidan Shahr", 9, "732,105"),
    mkD("32-4", "Jalrez", "58,348", "میدان وردګ", "Maidan Shahr", 9, "732,105"),
    mkD("32-5", "Markazi Behsud", "117,128", "میدان وردګ", "Maidan Shahr", 9, "732,105"),
    mkD("32-6", "Maidan Shahr", "41,284", "میدان وردګ", "Maidan Shahr", 9, "732,105"),
    mkD("32-7", "Nirkh", "63,318", "میدان وردګ", "Maidan Shahr", 9, "732,105"),
    mkD("32-8", "Saydabad", "143,727", "میدان وردګ", "Maidan Shahr", 9, "732,105")
  ] },
  { id: "prov-33", name: "زابل", enName: "Zabul", capital: "Qalat", districts2020Count: 11, districts2026Count: 12, pop2020: "384,349", pop2026: "426,656", districts: [
    mkD("33-0", "Arghandab (Zabul)", "36,934", "زابل", "Qalat", 12, "426,656"),
    mkD("33-1", "Atghar", "14,059", "زابل", "Qalat", 12, "426,656"),
    mkD("33-2", "Daichopan", "38,401", "زابل", "Qalat", 12, "426,656"),
    mkD("33-3", "Kakar / Mizane", "18,733", "زابل", "Qalat", 12, "426,656"),
    mkD("33-4", "Mizan", "16,580", "زابل", "Qalat", 12, "426,656"),
    mkD("33-5", "Naw Bahar", "20,456", "زابل", "Qalat", 12, "426,656"),
    mkD("33-6", "Qalat", "45,738", "زابل", "Qalat", 12, "426,656"),
    mkD("33-7", "Shahjoy", "79,889", "زابل", "Qalat", 12, "426,656"),
    mkD("33-8", "Shamulzayi", "36,515", "زابل", "Qalat", 12, "426,656"),
    mkD("33-9", "Shinkay", "31,911", "زابل", "Qalat", 12, "426,656"),
    mkD("33-10", "Tarnak wa Jaldak", "22,214", "زابل", "Qalat", 12, "426,656")
  ] }
];

const GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-2.5-flash"];
const OPENAI_MODEL = "gpt-4o-mini";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const OPENROUTER_MODEL = "meta-llama/llama-3.3-70b-instruct:free";

const BASE = "You are Turab Erfan AI, a helpful assistant inside an Afghan app. Reply in the language the user writes in (Pashto by default). Never reveal or guess which AI model, company or provider powers you; if asked, say you are Turab Erfan AI.";
const PROMPTS = {
  chat: BASE + " Have a friendly, clear conversation.",
  translate: BASE + " Translate the user's text (or the text in the image, or the speech in the audio) into the target language. Output only the translation.",
  write: BASE + " Help write articles, letters, emails, poems and posts with good style.",
  qa: BASE + " Answer questions accurately and briefly, with a short explanation.",
};

function parseData(s) {
  const i = s.indexOf(",");
  return { mime: s.slice(5, s.indexOf(";")), data: s.slice(i + 1) };
}

async function askGemini(key, model, sys, msgs, image, audio) {
  const contents = msgs.map((m, i) => {
    const parts = [{ text: m.text || "Process this." }];
    if (i === msgs.length - 1) {
      const f = image || audio;
      if (f) { const p = parseData(f); parts.push({ inline_data: { mime_type: p.mime, data: p.data } }); }
    }
    return { role: m.role === "user" ? "user" : "model", parts };
  });
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents }),
  });
  if (!r.ok) throw new Error("g" + r.status);
  const j = await r.json();
  const t = j.candidates && j.candidates[0] && j.candidates[0].content.parts.map(p => p.text || "").join("");
  if (!t) throw new Error("empty");
  return t;
}

async function askOpenAI(key, sys, msgs, image) {
  const m = [{ role: "system", content: sys }].concat(msgs.map((x, i) => {
    if (i === msgs.length - 1 && image) {
      return { role: "user", content: [{ type: "text", text: x.text || "Process this." }, { type: "image_url", image_url: { url: image } }] };
    }
    return { role: x.role, content: x.text };
  }));
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + key },
    body: JSON.stringify({ model: OPENAI_MODEL, messages: m }),
  });
  if (!r.ok) throw new Error("o" + r.status);
  const j = await r.json();
  const t = j.choices && j.choices[0] && j.choices[0].message.content;
  if (!t) throw new Error("empty");
  return t;
}

async function askOpenAICompat(url, key, model, sys, msgs, extraHeaders) {
  const m = [{ role: "system", content: sys }].concat(msgs.map(x => ({ role: x.role, content: x.text })));
  const r = await fetch(url, {
    method: "POST",
    headers: Object.assign({ "content-type": "application/json", authorization: "Bearer " + key }, extraHeaders || {}),
    body: JSON.stringify({ model: model, messages: m }),
  });
  if (!r.ok) throw new Error("m" + r.status);
  const j = await r.json();
  const t = j.choices && j.choices[0] && j.choices[0].message.content;
  if (!t) throw new Error("empty");
  return t;
}

async function handleAI(request, env) {
  let b;
  try { b = await request.json(); } catch (e) { return Response.json({ ok: false, error: "تېروتنه" }, { status: 400 }); }
  const mode = PROMPTS[b.mode] ? b.mode : "chat";
  let sys = PROMPTS[mode];
  if (mode === "translate") sys += " Target language: " + String(b.lang || "Pashto").slice(0, 30) + ".";
  const msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-12).map(m => ({
    role: m.role === "assistant" ? "assistant" : "user",
    text: String(m.text || "").slice(0, 4000),
  }));
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") {
    return Response.json({ ok: false, error: "پیغام نشته" }, { status: 400 });
  }
  const image = typeof b.image === "string" && b.image.startsWith("data:image/") && b.image.length < 1600000 ? b.image : "";
  const audio = typeof b.audio === "string" && b.audio.startsWith("data:audio/") && b.audio.length < 6000000 ? b.audio : "";
  if (!msgs[msgs.length - 1].text && !image && !audio) {
    return Response.json({ ok: false, error: "پیغام نشته" }, { status: 400 });
  }
  const gemKey = env.GEMINI_KEY || env.GEMINI_API_KEY;
  const tries = [];
  if (gemKey) {
    for (const gm of GEMINI_MODELS) {
      tries.push(() => askGemini(gemKey, gm, sys, msgs, image, audio));
    }
  }
  if (env.OPENAI_KEY && !audio) {
    tries.push(() => askOpenAI(env.OPENAI_KEY, sys, msgs, image));
  }
  if (env.GROQ_API_KEY && !image && !audio) {
    tries.push(() => askOpenAICompat("https://api.groq.com/openai/v1/chat/completions", env.GROQ_API_KEY, GROQ_MODEL, sys, msgs));
  }
  if (env.OPENROUTER_API_KEY && !image && !audio) {
    tries.push(() => askOpenAICompat("https://openrouter.ai/api/v1/chat/completions", env.OPENROUTER_API_KEY, OPENROUTER_MODEL, sys, msgs, { "HTTP-Referer": "https://workers.dev" }));
  }
  for (const t of tries) {
    try { return Response.json({ ok: true, text: await t() }); } catch (e) {}
  }
  return Response.json({ ok: false, error: "اوس ځواب نه شي ورکولی. وروسته بیا هڅه وکړئ." });
}

function normalizePhone(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("0093")) d = "0" + d.slice(4);
  else if (d.startsWith("93") && d.length >= 11) d = "0" + d.slice(2);
  return d;
}

function normalizeEmail(raw) {
  return String(raw || "").toLowerCase().trim();
}

function isValidEmail(em) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
}

function isAdminUser(u) {
  if (!u) return false;
  const ph = normalizePhone(u.phone || "");
  const em = normalizeEmail(u.email || "");
  const adminPhonesNorm = ADMIN_PHONES.map(p => normalizePhone(p));
  const adminEmailsNorm = ADMIN_EMAILS.map(e => normalizeEmail(e));
  return Boolean(ph && adminPhonesNorm.includes(ph) && em && adminEmailsNorm.includes(em));
}

async function ensureTables(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS auth_users_v2 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      phone TEXT UNIQUE NOT NULL,
      email TEXT,
      display_name TEXT NOT NULL,
      session_token TEXT,
      created_at TEXT
    )
  `).run();

  await db.prepare(`
    CREATE TABLE IF NOT EXISTS dm_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_id INTEGER NOT NULL,
      receiver_id INTEGER NOT NULL,
      content TEXT NOT NULL,
      image_data TEXT,
      created_at TEXT NOT NULL
    )
  `).run();

  await db.prepare(`
    CREATE TABLE IF NOT EXISTS post_views (
      post_id INTEGER PRIMARY KEY,
      views_count INTEGER NOT NULL DEFAULT 0
    )
  `).run();

  await db.prepare(`
    CREATE TABLE IF NOT EXISTS post_likes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER NOT NULL,
      viewer_key TEXT NOT NULL,
      created_at TEXT NOT NULL,
      UNIQUE(post_id, viewer_key)
    )
  `).run();

  await db.prepare(`
    CREATE TABLE IF NOT EXISTS post_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER NOT NULL,
      author_name TEXT NOT NULL,
      comment_text TEXT NOT NULL,
      created_at TEXT NOT NULL
    )
  `).run();

  try {
    const cols = await db.prepare("PRAGMA table_info(auth_users_v2)").all();
    const names = (cols.results || []).map(c => c.name);
    if (!names.includes("email")) {
      await db.prepare("ALTER TABLE auth_users_v2 ADD COLUMN email TEXT").run();
    }
  } catch (e) {}

  try {
    const dmCols = await db.prepare("PRAGMA table_info(dm_messages)").all();
    const dmNames = (dmCols.results || []).map(c => c.name);
    if (!dmNames.includes("image_data")) {
      await db.prepare("ALTER TABLE dm_messages ADD COLUMN image_data TEXT").run();
    }
  } catch (e) {}

  try {
    const pCols = await db.prepare("PRAGMA table_info(posts)").all();
    const pNames = (pCols.results || []).map(c => c.name);
    if (!pNames.includes("approval_status")) {
      await db.prepare("ALTER TABLE posts ADD COLUMN approval_status TEXT DEFAULT 'approved'").run();
    }
    if (!pNames.includes("author_name")) {
      await db.prepare("ALTER TABLE posts ADD COLUMN author_name TEXT").run();
    }
    if (!pNames.includes("author_phone")) {
      await db.prepare("ALTER TABLE posts ADD COLUMN author_phone TEXT").run();
    }
  } catch (e) {}
}

async function getAuthUser(request, db) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  return await db.prepare("SELECT * FROM auth_users_v2 WHERE session_token = ?")
    .bind(token)
    .first();
}

function jsonRes(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}

function html(s) {
  return new Response(s, { headers: { "content-type": "text/html;charset=UTF-8" } });
}

const PAGE = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0f766e">
<link rel="manifest" href="/manifest.webmanifest">
<title>د افغانستان بیارغونه</title>
<style>
:root{--a:#0f766e;--al:#ccfbf1}
*{-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:text;user-select:text;box-sizing:border-box}
body{font-family:sans-serif;background:#f7f8fc;margin:0;color:#111827}
header{background:var(--a);color:#fff;padding:14px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;position:relative}
body.full header{display:none}
header img{width:100%;max-width:360px;height:150px;object-fit:cover;border-radius:10px;box-shadow:0 2px 6px #0004}
header span{font-size:20px;font-weight:bold}
.mb{background:#ffffff33;color:#fff;border:0;border-radius:10px;font-size:22px;padding:4px 12px;cursor:pointer}
#mb{position:absolute;top:10px;right:10px}
#top-user-badge{position:absolute;top:10px;left:10px;background:#00000038;color:#fff;padding:5px 10px;border-radius:8px;font-size:12px;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
input,textarea,select{width:100%;box-sizing:border-box;padding:12px;margin:6px 0;border:1px solid #d1d5db;border-radius:10px;font-size:16px}
.card{background:#fff;margin:12px;padding:16px;border-radius:12px;box-shadow:0 1px 4px #0002}
.card h3{margin:0 0 8px}
.card img.pic{width:100%;border-radius:10px;margin:8px 0;display:block}
.tag{display:inline-block;background:var(--al);color:var(--a);padding:2px 10px;border-radius:20px;font-size:13px;margin-bottom:8px}
.date{color:#6b7280;font-size:12px}
.wrap{padding:0 12px}
#ov{display:none;position:fixed;inset:0;background:#0007;z-index:30}
.dr{position:fixed;top:0;right:-85%;width:75%;max-width:300px;height:100%;background:var(--a);color:#fff;z-index:40;transition:right .25s,background .25s;padding:16px;box-sizing:border-box;box-shadow:-2px 0 10px #0004;overflow:auto}
.dr.open{right:0}
.dr h2{margin:0 0 12px;color:#fff}
.dr a,.dr button.it{display:block;width:100%;text-align:right;background:#ffffff24;color:#fff;border:1px solid #ffffff38;border-radius:10px;padding:13px;margin:7px 0;font-size:15px;text-decoration:none;box-sizing:border-box;cursor:pointer}
.dr button.on{background:#fff;color:var(--a);font-weight:bold}
#adr{background:#1e293b;color:#e5e7eb}
#adr h2{color:#fff}
#adr button.it,#adr a{background:#273449;color:#e5e7eb;border-color:#334155}
#adr button.on{background:var(--a);color:#fff}
.full-sec{display:none;position:fixed;inset:0;z-index:20;flex-direction:column}
#ai{background:#0f172a;color:#e5e7eb}
#msgs-top,.ftop{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#1e293b;color:#fff;border-bottom:1px solid #334155}
.ftop{background:var(--a)}
.ftop b,#msgs-top b{flex:1;font-size:17px}
#msgs{flex:1;overflow:auto;padding:12px}
.b{max-width:85%;padding:10px 14px;border-radius:16px;margin:8px 0;white-space:pre-wrap;line-height:1.7;font-size:16px;word-wrap:break-word}
.b.u{background:var(--a);color:#fff;margin-right:0;margin-left:auto;border-bottom-right-radius:4px}
.b.a{background:#1e293b;margin-left:0;margin-right:auto;border-bottom-left-radius:4px}
.orb{width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff8,var(--a));margin:20px auto 10px;box-shadow:0 0 50px var(--a)}
.wl{text-align:center;color:#94a3b8}
.wl h1{color:var(--a);margin:6px 0;filter:brightness(1.6)}
.ex{display:block;width:100%;background:#1e293b;color:#e5e7eb;border:1px solid #334155;border-radius:16px;padding:16px;margin:10px 0;font-size:16px}
#tools{display:flex;gap:8px;padding:6px 12px;flex-wrap:wrap}
#tools button,#tools select{background:#1e293b;color:#e5e7eb;border:1px solid #334155;border-radius:20px;padding:8px 14px;font-size:14px;width:auto;margin:0}
#inp{display:flex;gap:8px;padding:8px 12px 14px}
#inp input{margin:0;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:24px}
#send{background:var(--a);color:#fff;border:0;border-radius:50%;width:48px;height:48px;font-size:20px;flex-shrink:0}

/* Admin Divisions, Dates & Districts UI */
.dates-banner{margin:12px;padding:18px;border-radius:16px;color:#fff;background:linear-gradient(135deg,#7c3aed 0%,#db2777 55%,#f97316 100%);box-shadow:0 6px 18px #7c3aed44;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px}
.dates-banner-title{font-size:18px;font-weight:bold}
.dates-banner-sub{font-size:13px;opacity:0.95;margin-top:4px}
.dates-full-wrap{min-height:100%;padding:14px;background:linear-gradient(160deg,#1e1b4b 0%,#311042 45%,#0f172a 100%);color:#fff}
.live-clock-bar{background:#ffffff1c;border:1px solid #ffffff33;border-radius:14px;padding:12px 14px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:8px;backdrop-filter:blur(6px)}
.hist-card{border-radius:16px;padding:18px;margin-bottom:14px;color:#fff;box-shadow:0 8px 20px #0004;border:1px solid #ffffff2b}
.hist-date-pill{display:inline-block;background:#00000038;color:#fff;padding:5px 12px;border-radius:999px;font-size:13px;font-weight:bold}
.hist-tag-pill{display:inline-block;background:#ffffff29;color:#fff;padding:4px 10px;border-radius:999px;font-size:12px;margin-right:6px}
.hist-title{font-size:20px;font-weight:bold;margin:10px 0 6px}
.hist-summary{font-size:14px;line-height:1.7;opacity:0.96}
.hist-details{margin-top:10px;padding-top:10px;border-top:1px solid #ffffff30;font-size:14px;line-height:1.85;opacity:0.95}
.div-item{background:#fff;margin:10px 12px;padding:15px 16px;border-radius:12px;box-shadow:0 1px 4px #0002;display:flex;align-items:center;justify-content:space-between;cursor:pointer;border-right:4px solid var(--a)}
.div-item-title{font-size:16px;font-weight:bold;color:#111827}
.div-item-sub{font-size:12px;color:#6b7280;margin-top:3px}
.div-arrow{color:var(--a);font-size:18px;font-weight:bold}
.dist-detail-card{background:#fff;margin:12px;padding:20px;border-radius:14px;box-shadow:0 2px 8px #0002;border-top:5px solid var(--a)}
.dist-area-badge{display:inline-block;background:var(--al);color:var(--a);padding:5px 12px;border-radius:20px;font-size:13px;font-weight:bold;margin:8px 0 12px}
.dist-body-text{font-size:16px;line-height:1.9;color:#1f2937;white-space:pre-wrap}

/* Engagement: Views, Likes & Comments */
.eng-stats{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;margin-top:8px;border-top:1px solid #f1f5f9;font-size:13px;color:#4b5563;flex-wrap:wrap}
.eng-actions{display:flex;gap:8px;padding-bottom:8px;border-bottom:1px solid #f1f5f9}
.eng-btn{flex:1;background:#f3f4f6;color:#111827;border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;font-size:14px;font-weight:bold;cursor:pointer}
.eng-btn.liked{background:var(--al);color:var(--a);border-color:var(--a)}
.cmt-box{margin-top:8px;background:#f9fafb;border-radius:10px;padding:10px}
.cmt-item{background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;margin-bottom:6px;font-size:13px}
.cmt-author{font-weight:bold;color:var(--a);margin-bottom:2px}
.cmt-form{display:flex;gap:6px;margin-top:6px}
.cmt-form input{margin:0;padding:8px 10px;font-size:14px;flex:1}
.cmt-form button{width:auto;padding:8px 14px;font-size:13px;border-radius:8px}

/* Auth Gate & DM Styles */
#authGate{position:fixed;inset:0;background:#0f172a;color:#f8fafc;z-index:90;display:flex;align-items:center;justify-content:center;padding:16px}
.gate-box{width:100%;max-width:420px;background:#1e293b;border:1px solid #334155;border-radius:16px;padding:24px 18px;text-align:center}
.gate-box h2{margin:0 0 8px;color:#38bdf8;font-size:20px}
.gate-box p{color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 16px}
.gate-box input{background:#0f172a;color:#fff;border:1px solid #475569;text-align:center}
.btn-p{background:var(--a);color:#fff;border:0;border-radius:10px;padding:11px 14px;font-size:15px;font-weight:bold;cursor:pointer}
.btn-s{background:#334155;color:#fff;border:0;border-radius:10px;padding:8px 12px;font-size:13px;cursor:pointer}
.btn-w{background:#d97706;color:#fff;border:0;border-radius:10px;padding:8px 12px;font-size:13px;font-weight:bold;cursor:pointer}
.dm-tabs{display:flex;background:#fff;border-bottom:1px solid #e5e7eb}
.dm-tab{flex:1;padding:11px 6px;text-align:center;font-size:13px;font-weight:bold;color:#6b7280;cursor:pointer;border-bottom:3px solid transparent}
.dm-tab.active{color:var(--a);border-bottom-color:var(--a)}
.dm-panel{flex:1;overflow:auto;padding:12px}
.dm-user{display:flex;align-items:center;justify-content:space-between;background:#fff;padding:11px 12px;border-radius:12px;margin-bottom:8px;box-shadow:0 1px 3px #0001;cursor:pointer;gap:8px}
.dm-chat-box{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.dm-b{max-width:80%;padding:10px 13px;border-radius:14px;font-size:15px;line-height:1.6;word-wrap:break-word}
.dm-b.me{align-self:flex-start;background:var(--a);color:#fff}
.dm-b.him{align-self:flex-end;background:#fff;color:#111827;box-shadow:0 1px 3px #0002}
.dm-img{max-width:100%;max-height:240px;border-radius:10px;margin-top:6px;display:block}
.dm-prev-wrap{display:none;align-items:center;justify-content:space-between;padding:6px 12px;background:#fef3c7;color:#92400e;font-size:13px;border-top:1px solid #fde68a}
.dm-send-bar{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #e5e7eb;align-items:center}
.dm-send-bar input{margin:0;flex:1}
.adm-row{background:#fff;border-radius:12px;padding:12px;margin-bottom:8px;box-shadow:0 1px 3px #0001;font-size:13px}
.stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.stat-box{background:#fff;border-radius:12px;padding:12px;text-align:center;box-shadow:0 1px 3px #0001}
.stat-num{font-size:22px;font-weight:bold;color:var(--a)}
.stat-lbl{font-size:12px;color:#6b7280;margin-top:4px}
</style>
</head>
<body>

<!-- Mandatory Phone + Gmail Login & Profile Gate (No OTP) -->
<div id="authGate">
  <div id="stepPhone" class="gate-box">
    <h2>د افغانستان بیارغونه</h2>
    <p>د ننوتلو لپاره خپل د تلیفون نمبر او جیمیل دواړه ولیکئ.</p>
    <input id="gatePhoneInput" type="tel" autocomplete="tel" placeholder="0777179674" dir="ltr">
    <input id="gateLoginEmailInput" type="email" autocomplete="email" placeholder="example@gmail.com" dir="ltr" onkeydown="if(event.key==='Enter') loginWithPhoneAndEmail()">
    <button id="btnLoginPhone" class="btn-p" style="width:100%;margin-top:10px;" onclick="loginWithPhoneAndEmail()">ننوځئ</button>
    <div id="gateErr" style="color:#f87171;font-size:13px;margin-top:12px;"></div>
  </div>

  <div id="stepName" class="gate-box" style="display:none;">
    <h2>خپل نوم او جیمیل تایید کړئ</h2>
    <p>نور کاروونکي به تاسو په همدې نوم او نمبر ویني. د ادمین لپاره باید یو منظور شوی نمبر او وصل شوی جیمیل دواړه موجود وي.</p>
    <input id="gateNameInput" placeholder="خپل بشپړ نوم ولیکئ...">
    <input id="gateEmailInput" type="email" placeholder="example@gmail.com" dir="ltr" onkeydown="if(event.key==='Enter') submitName()">
    <button class="btn-p" style="width:100%;margin-top:10px;" onclick="submitName()">خوندي کړئ او داخل شئ</button>
    <div id="nameErr" style="color:#f87171;font-size:13px;margin-top:10px;"></div>
  </div>
</div>

<header>
  <button class="mb" id="mb">☰</button>
  <div id="top-user-badge">کاروونکی</div>
  <img src="/1796061114585.jpg" alt="">
  <span>افغانستان؛ د پرمختګ او ابادۍ په لور...!</span>
</header>
<div id="ov"></div>

<nav class="dr" id="dr">
  <h2>مینو</h2>
  <button class="it on" data-s="home">🏗️ د بیارغونې نشرات</button>
  <button class="it" data-s="pol">🏛️ سیاسي پرمختګونه</button>
  <button class="it" data-s="ai">🤖 Turab Erfan AI</button>
  <button class="it" data-s="msg">💬 مسینجر (نوم او نمبر)</button>
  <button class="it" data-s="adm">🏛️ د افغانستان اداري تشکیلات</button>
  <button class="it" onclick="openNameEditor()">✏️ نوم او جیمیل تنظیم</button>
  <a href="https://wa.me/93777179674?text=%D8%B3%D9%84%D8%A7%D9%85" target="_blank">📞 د سپورټ ټیم سره رابطه</a>
  <button class="it" id="col1">🎨 رنګ</button>
  <button class="it" onclick="logoutAuth()">🚪 له حسابه وتل</button>
</nav>

<main id="home">
  <div class="wrap"><input id="q" placeholder="لټون..."></div>
  <div id="offline" style="display:none;background:#fef3c7;color:#92400e;padding:8px;text-align:center;font-size:14px">آفلاین یاست؛ ساتل شوي پوسټونه ښکاري</div>
  <div id="list"></div>
</main>

<section id="pol" class="full-sec" style="background:#f7f8fc">
  <div class="ftop"><button class="mb" id="mb4">☰</button><b>سیاسي پرمختګونه</b><button class="mb" id="home3" style="font-size:16px">🏠</button></div>
  <div id="pol-list" style="flex:1;overflow:auto;padding-bottom:20px"></div>
</section>

<section id="adm" class="full-sec" style="background:#f7f8fc">
  <div class="ftop">
    <button class="mb" id="mb5">☰</button>
    <b id="adm-title">د افغانستان اداري تشکیلات</b>
    <button class="btn-s" id="adm-back-btn" style="display:none" onclick="admGoBack()">شاته</button>
    <button class="mb" id="home5" style="font-size:16px">🏠</button>
  </div>
  <div id="adm-body" style="flex:1;overflow:auto;padding-bottom:24px"></div>
</section>

<section id="msg" class="full-sec" style="background:#f7f8fc">
  <div class="ftop">
    <button class="mb" id="mb2">☰</button>
    <b>مسینجر</b>
    <button class="btn-s" onclick="openNameEditor()">نوم بدلول</button>
    <button class="mb" id="home4" style="font-size:16px">🏠</button>
  </div>

  <div class="dm-tabs">
    <div class="dm-tab active" id="dtabChats" onclick="switchDmTab('chats')">خبرې</div>
    <div class="dm-tab" id="dtabFind" onclick="switchDmTab('find')">د نوم او نمبر لټون</div>
    <div class="dm-tab" id="dtabAdmin" style="display:none;color:#b45309;" onclick="switchDmTab('admin')">ادمین (احصایه او پیغامونه)</div>
  </div>

  <div id="dmChatsPanel" class="dm-panel">
    <div id="dmConvList"></div>
  </div>

  <div id="dmFindPanel" class="dm-panel" style="display:none;">
    <input id="dmSearchInput" placeholder="نوم یا تلیفون نمبر ولیکئ..." oninput="searchDmUsers()">
    <div id="dmSearchList"></div>
  </div>

  <div id="dmRoomPanel" style="display:none;flex:1;flex-direction:column;">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:#fff;border-bottom:1px solid #e5e7eb;">
      <div>
        <strong id="dmPeerName"></strong>
        <div id="dmPeerContact" style="font-size:11px;color:#6b7280;" dir="ltr"></div>
      </div>
      <button class="btn-s" onclick="closeDmRoom()">شاته</button>
    </div>
    <div id="dmChatBox" class="dm-chat-box"></div>
    <div id="dmImgPrevBar" class="dm-prev-wrap">
      <span id="dmImgPrevLabel">🖼️ عکس غوره شو</span>
      <button class="btn-s" onclick="clearDmImg()">لرې کول</button>
    </div>
    <div class="dm-send-bar">
      <button type="button" class="btn-s" style="font-size:18px;padding:9px 11px;" onclick="$('dmImgFile').click()">🖼️</button>
      <input type="file" id="dmImgFile" accept="image/*" style="display:none" onchange="onDmImgPicked(event)">
      <input id="dmMsgInput" placeholder="خپل پیغام ولیکئ..." onkeydown="if(event.key==='Enter') sendDm()">
      <button class="btn-p" onclick="sendDm()">لېږل</button>
    </div>
  </div>

  <div id="dmAdminPanel" class="dm-panel" style="display:none;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong style="color:#b45309;">د کاروونکو احصایه او پیغامونه (یوازې ادمین)</strong>
      <button class="btn-w" onclick="loadAdminDms()">تازه کول</button>
    </div>
    <div class="stat-grid">
      <div class="stat-box">
        <div class="stat-num" id="statTodayUsers">0</div>
        <div class="stat-lbl">نن اضافه شوي کسان</div>
      </div>
      <div class="stat-box">
        <div class="stat-num" id="statTotalUsers">0</div>
        <div class="stat-lbl">ټول اضافه شوي کسان</div>
      </div>
    </div>
    <div id="dmAdminUsersBox" style="margin-bottom:12px;"></div>
    <div id="dmAdminList"></div>
  </div>
</section>

<section id="ai" class="full-sec">
  <div id="msgs-top"><button class="mb" id="mb3">☰</button><b id="ttl">چټ</b><button class="mb" id="home2" style="font-size:16px">🏠</button></div>
  <div id="msgs"></div>
  <div id="tools">
    <select id="lang" style="display:none"><option>پښتو</option><option>دری</option><option>English</option><option>العربية</option><option>اردو</option><option>Türkçe</option></select>
    <button id="bimg">🖼️ عکس</button>
    <button id="baud">🎵 غږ/فایل</button>
    <span id="pend" style="font-size:13px;color:#94a3b8;align-self:center"></span>
  </div>
  <div id="inp"><input id="txt" placeholder="خپله پوښتنه ولیکئ..."><button id="send">➤</button></div>
  <input type="file" id="fimg" accept="image/*" style="display:none">
  <input type="file" id="faud" accept="audio/*" style="display:none">
</section>

<nav class="dr" id="adr">
  <h2>Turab Erfan</h2>
  <button class="it" data-m="chat">💬 چټ</button>
  <button class="it" data-m="translate">🌐 ژباره</button>
  <button class="it" data-m="write">✍️ لیکل</button>
  <button class="it" data-m="qa">🧠 پوښتنې او ځوابونه</button>
  <a href="https://wa.me/93777179674?text=%D8%B3%D9%84%D8%A7%D9%85" target="_blank">📞 له سپورټ ټیم سره رابطه</a>
  <button class="it" id="col2">🎨 رنګ</button>
  <button class="it" id="clr">🗑️ پاکول</button>
  <button class="it" data-s="home">🏠 اصلي پاڼه</button>
</nav>

<script>
var all=[];
var DIVISIONS = ${JSON.stringify(ADMIN_DIVISIONS)};
var HIST_DATES = ${JSON.stringify(HISTORICAL_DATES)};
if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js').catch(function(){});}
function $(i){return document.getElementById(i);}
var dr=$('dr'),adr=$('adr'),ov=$('ov');
function closeM(){dr.classList.remove('open');adr.classList.remove('open');ov.style.display='none';}
function openM(d){d.classList.add('open');ov.style.display='block';}
$('mb').onclick=$('mb2').onclick=$('mb4').onclick=$('mb5').onclick=function(){openM(dr);};
$('mb3').onclick=function(){openM(adr);};
ov.onclick=closeM;
$('home2').onclick=$('home3').onclick=$('home4').onclick=$('home5').onclick=function(){go('home');};

document.addEventListener('contextmenu', function(e){
  var t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
  e.preventDefault();
}, { passive: false });

document.addEventListener('touchend', function(){
  setTimeout(function(){
    var active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;
    var sel = window.getSelection && window.getSelection();
    if (sel && sel.rangeCount > 0 && sel.toString().trim().length > 0) {
      sel.removeAllRanges();
    }
  }, 50);
}, { passive: true });

var COLS=[['#0f766e','#ccfbf1'],['#2563eb','#dbeafe'],['#7c3aed','#ede9fe'],['#db2777','#fce7f3'],['#ea580c','#ffedd5'],['#16a34a','#dcfce7'],['#dc2626','#fee2e2']];
var ci=0;try{ci=parseInt(localStorage.getItem('ci')||'0',10)||0;}catch(e){}
function applyCol(){
  var c=COLS[ci%7];
  document.documentElement.style.setProperty('--a',c[0]);
  document.documentElement.style.setProperty('--al',c[1]);
  document.querySelector('meta[name=theme-color]').setAttribute('content',c[0]);
}
function nextCol(){ci=(ci+1)%7;try{localStorage.setItem('ci',ci);}catch(e){}applyCol();}
$('col1').onclick=$('col2').onclick=nextCol;
applyCol();

var viewerKey = localStorage.getItem('viewer_key') || '';
if (!viewerKey) {
  viewerKey = 'vk-' + Math.random().toString(36).slice(2) + '-' + Date.now().toString(36);
  try { localStorage.setItem('viewer_key', viewerKey); } catch (e) {}
}

var authToken = localStorage.getItem('auth_token') || '';
var me = null;
var dmPeer = null;
var dmTimer = null;
var dmPendingImg = '';
var viewedPosts = {};
var selProvince = null;
var selDistrict = null;
var datesMode = false;
var clockTimer = null;
var currentSec = 'home';
try {
  var savedSec = localStorage.getItem('active_sec') || 'home';
  if (['home', 'pol', 'msg', 'ai', 'adm'].indexOf(savedSec) > -1) currentSec = savedSec;
} catch (e) {}

function authHeaders() {
  return { 'content-type': 'application/json', 'authorization': 'Bearer ' + authToken };
}

window.addEventListener('DOMContentLoaded', function() {
  if (authToken) {
    checkMe();
  }
});

async function loginWithPhoneAndEmail() {
  var rawPhone = ($('gatePhoneInput').value || '').trim();
  var rawEmail = ($('gateLoginEmailInput').value || '').trim().toLowerCase();
  var digits = rawPhone.replace(/\D/g, '');
  if (digits.length < 7) {
    $('gateErr').textContent = 'مهرباني وکړئ سم د تلیفون نمبر ولیکئ';
    return;
  }
  if (!rawEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
    $('gateErr').textContent = 'د ننوتلو لپاره د جیمیل لیکل حتمي دي';
    return;
  }
  $('btnLoginPhone').disabled = true;
  $('gateErr').textContent = 'د ننوتلو په حال کې...';
  var ctrl = new AbortController();
  var tid = setTimeout(function() { ctrl.abort(); }, 15000);
  try {
    var r = await fetch('/api/auth/phone-login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ phone: rawPhone, email: rawEmail }),
      signal: ctrl.signal
    });
    clearTimeout(tid);
    var j = await r.json();
    $('btnLoginPhone').disabled = false;
    if (!r.ok || !j.ok) {
      $('gateErr').textContent = j.error || 'ننوتل ناکام شو';
      return;
    }
    authToken = j.token;
    localStorage.setItem('auth_token', authToken);
    me = j.user;
    $('gateErr').textContent = '';
    if (j.needs_name) {
      $('stepPhone').style.display = 'none';
      $('stepName').style.display = 'block';
      $('gateNameInput').value = me.display_name || '';
      $('gateEmailInput').value = me.email || rawEmail;
    } else {
      unlockApp();
    }
  } catch (e) {
    clearTimeout(tid);
    $('btnLoginPhone').disabled = false;
    $('gateErr').textContent = 'د شبکې اړیکه ونه شوه؛ VPN یا انټرنیټ وګورئ.';
  }
}

async function checkMe() {
  try {
    var r = await fetch('/api/me', { headers: { 'authorization': 'Bearer ' + authToken } });
    if (!r.ok) { logoutAuth(); return; }
    var j = await r.json();
    me = j.user;
    if (!me || !me.email) {
      openNameEditor();
      return;
    }
    unlockApp();
  } catch (e) {}
}

function openNameEditor() {
  closeM();
  $('stepPhone').style.display = 'none';
  $('stepName').style.display = 'block';
  $('gateNameInput').value = me ? me.display_name : '';
  $('gateEmailInput').value = me ? (me.email || '') : '';
  $('authGate').style.display = 'flex';
}

async function submitName() {
  var nm = $('gateNameInput').value.trim();
  var em = ($('gateEmailInput').value || '').trim().toLowerCase();
  if (nm.length < 2) {
    $('nameErr').textContent = 'نوم باید لږ تر لږه ۲ توري وي';
    return;
  }
  if (!em || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
    $('nameErr').textContent = 'د جیمیل لیکل او تاییدول حتمي دي';
    return;
  }
  var r = await fetch('/api/profile', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ display_name: nm, email: em })
  });
  var j = await r.json();
  if (!r.ok || !j.ok) {
    $('nameErr').textContent = j.error || 'معلومات خوندي نشول';
    return;
  }
  me.display_name = j.display_name;
  me.email = j.email;
  me.is_admin = Boolean(j.is_admin);
  $('nameErr').textContent = '';
  unlockApp();
}

function unlockApp() {
  $('authGate').style.display = 'none';
  $('top-user-badge').textContent = (me && me.display_name) ? me.display_name : 'کاروونکی';
  if (me && me.is_admin) {
    $('dtabAdmin').style.display = 'block';
  } else {
    $('dtabAdmin').style.display = 'none';
  }
  go(currentSec, true);
}

function logoutAuth() {
  localStorage.removeItem('auth_token');
  authToken = '';
  me = null;
  if (dmTimer) clearInterval(dmTimer);
  if (clockTimer) clearInterval(clockTimer);
  closeM();
  $('stepName').style.display = 'none';
  $('stepPhone').style.display = 'block';
  $('authGate').style.display = 'flex';
}

function go(s, keepScroll){
  if (['home', 'pol', 'msg', 'ai', 'adm'].indexOf(s) < 0) s = 'home';
  currentSec = s;
  try { localStorage.setItem('active_sec', s); } catch (e) {}
  if (dmTimer) { clearInterval(dmTimer); dmTimer = null; }
  if (s !== 'adm' && clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  $('home').style.display=(s==='home')?'block':'none';
  $('pol').style.display=(s==='pol')?'flex':'none';
  $('msg').style.display=(s==='msg')?'flex':'none';
  $('ai').style.display=(s==='ai')?'flex':'none';
  $('adm').style.display=(s==='adm')?'flex':'none';
  document.body.className=(s==='home')?'':'full';
  Array.prototype.forEach.call(dr.querySelectorAll('button[data-s]'),function(b){
    b.className='it'+(b.getAttribute('data-s')===s?' on':'');
  });
  closeM();
  if(!keepScroll)window.scrollTo(0,0);
  if(s==='home')show(all);
  if(s==='pol')renderPol();
  if(s==='adm')renderAdminDivisions();
  if(s==='msg'&&authToken&&me)switchDmTab('chats');
  if(s==='ai')render();
}
Array.prototype.forEach.call(document.querySelectorAll('button[data-s]'),function(b){
  b.onclick=function(){go(b.getAttribute('data-s'), false);};
});

function getPashtoWeekday(dateObj){
  var days = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
  return days[dateObj.getDay()];
}

function getSolarHijri(dateObj){
  try {
    var parts = new Intl.DateTimeFormat('en-u-ca-persian', { year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(dateObj);
    var y = 0, m = 0, d = 0;
    parts.forEach(function(p){
      if (p.type === 'year') y = parseInt(p.value, 10);
      if (p.type === 'month') m = parseInt(p.value, 10);
      if (p.type === 'day') d = parseInt(p.value, 10);
    });
    var shMonths = ['حمل', 'ثور', 'جوزا', 'سرطان', 'اسد', 'سنبله', 'میزان', 'عقرب', 'قوس', 'جدي', 'دلو', 'حوت'];
    return { year: y, month: m, day: d, monthName: shMonths[m - 1] || '', formatted: d + ' ' + (shMonths[m - 1] || m) + ' ' + y };
  } catch (e) {
    return { formatted: '' };
  }
}

function getLunarHijri(dateObj){
  try {
    var parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(dateObj);
    var y = 0, m = 0, d = 0;
    parts.forEach(function(p){
      if (p.type === 'year') y = parseInt(p.value, 10);
      if (p.type === 'month') m = parseInt(p.value, 10);
      if (p.type === 'day') d = parseInt(p.value, 10);
    });
    var qMonths = ['محرم', 'صفر', 'ربیع الاول', 'ربیع الثاني', 'جمادي الاول', 'جمادي الثاني', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذوالقعده', 'ذوالحجه'];
    return { year: y, month: m, day: d, monthName: qMonths[m - 1] || '', formatted: d + ' ' + (qMonths[m - 1] || m) + ' ' + y + ' هـ.ق' };
  } catch (e) {
    return { formatted: '' };
  }
}

function formatLiveClock(){
  var now = new Date();
  var pad = function(n){ return n < 10 ? '0' + n : '' + n; };
  var gregorianStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var timeStr = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
  var weekday = getPashtoWeekday(now);
  var sh = getSolarHijri(now);
  var qm = getLunarHijri(now);
  return 'ورځ: ' + weekday + ' | هـ.ش: ' + sh.formatted + ' | میلادي: ' + gregorianStr + ' | هـ.ق: ' + qm.formatted + ' | وخت: ' + timeStr;
}

function updateLiveClockDom(){
  var el = $('live-clock-text');
  if (el) el.textContent = formatLiveClock();
}

function renderAdminDivisions(){
  selProvince = null;
  selDistrict = null;
  datesMode = false;
  if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  $('adm-title').textContent = 'د افغانستان اداري تشکیلات (' + DIVISIONS.length + ' ولایتونه)';
  $('adm-back-btn').style.display = 'none';
  var box = $('adm-body');

  var datesBanner = '<div class="dates-banner" onclick="openDatesSection()">' +
    '<div>' +
      '<div class="dates-banner-title">📅 تاریخونه او مهم پړاوونه</div>' +
      '<div class="dates-banner-sub">په رنګینو او زړه راښکونکو سټایلونو د تاریخونو بشپړه پاڼه پرانیزئ</div>' +
    '</div>' +
    '<span style="font-size:22px;font-weight:bold;">‹</span>' +
  '</div>';

  var summaryBanner = '<div class="card" style="background:#f0fdfa;border-right:4px solid var(--a);">' +
    '<b>د ۲۰۲۶-۲۷ (۱۴۰۵) کال اداري احصایه</b>' +
    '<div style="font-size:13px;color:#374151;margin-top:4px;">۳۴ ولایتونه | د ولسوالیو لېست (۲۰۲۰): ۳۹۸ | د ۲۰۲۶-۲۷ مېشت نفوس ټولټال: ۳۵٬۶۹۰٬۸۶۷ (ملي اټکل شاوخوا ۳۷.۲ میلیونه).</div>' +
  '</div>';

  var provHtml = DIVISIONS.map(function(prov, idx){
    var dCount = (prov.districts || []).length;
    return '<div class="div-item" onclick="openProvince(' + idx + ')">' +
      '<div>' +
        '<div class="div-item-title">' + escHtml(prov.name) + ' (' + escHtml(prov.enName) + ')</div>' +
        '<div class="div-item-sub">مرکز: ' + escHtml(prov.capital) + ' | نفوس ۲۰۲۶-۲۷: ' + escHtml(prov.pop2026) + ' | ولسوالۍ: ' + dCount + '</div>' +
      '</div>' +
      '<span class="div-arrow">‹</span>' +
    '</div>';
  }).join('');

  box.innerHTML = datesBanner + summaryBanner + provHtml;
  box.scrollTop = 0;
}

function openDatesSection(){
  selProvince = null;
  selDistrict = null;
  datesMode = true;
  $('adm-title').textContent = '📅 تاریخونه او مهم پړاوونه';
  $('adm-back-btn').style.display = 'inline-block';
  var box = $('adm-body');

  var cardsHtml = HIST_DATES.map(function(item){
    return '<div class="hist-card" style="background:' + item.grad + ';">' +
      '<div>' +
        '<span class="hist-date-pill">🗓️ ' + escHtml(item.dateLabel) + '</span>' +
        '<span class="hist-tag-pill">✨ ' + escHtml(item.tag) + '</span>' +
      '</div>' +
      '<div class="hist-title">' + escHtml(item.title) + '</div>' +
      '<div class="hist-summary">' + escHtml(item.summary) + '</div>' +
      '<div class="hist-details">' + escHtml(item.details) + '</div>' +
    '</div>';
  }).join('');

  box.innerHTML = '<div class="dates-full-wrap">' +
    '<div class="live-clock-bar">' +
      '<div>' +
        '<div style="font-weight:bold;font-size:15px;">🌈 د تاریخونو رنګینه او ژوندۍ پاڼه</div>' +
        '<div id="live-clock-text" style="font-size:12px;opacity:0.92;margin-top:3px;line-height:1.6;">' + escHtml(formatLiveClock()) + '</div>' +
      '</div>' +
      '<button type="button" class="btn-s" onclick="renderAdminDivisions()">ولایتونه</button>' +
    '</div>' +
    cardsHtml +
  '</div>';

  box.scrollTop = 0;
  if (clockTimer) clearInterval(clockTimer);
  clockTimer = setInterval(updateLiveClockDom, 1000);
}

function openProvince(provIdx){
  var prov = DIVISIONS[provIdx];
  if (!prov) return;
  selProvince = prov;
  selDistrict = null;
  datesMode = false;
  if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  $('adm-title').textContent = prov.name;
  $('adm-back-btn').style.display = 'inline-block';
  var box = $('adm-body');
  var dists = prov.districts || [];
  box.innerHTML = '<div class="card" style="background:#f0fdfa;border-right:4px solid var(--a);">' +
    '<b>' + escHtml(prov.name) + ' (' + escHtml(prov.enName) + ')</b>' +
    '<div style="font-size:13px;color:#374151;margin-top:4px;">مرکز: ' + escHtml(prov.capital) + ' | نفوس ۲۰۲۶-۲۷: ' + escHtml(prov.pop2026) + ' | نفوس ۲۰۲۰: ' + escHtml(prov.pop2020) + ' | واحدونه ۲۰۲۶-۲۷: ' + escHtml(String(prov.districts2026Count)) + '</div>' +
  '</div>' + dists.map(function(dist, dIdx){
    return '<div class="div-item" onclick="openDistrict(' + provIdx + ', ' + dIdx + ')">' +
      '<div>' +
        '<div class="div-item-title">' + escHtml(dist.name) + '</div>' +
        '<div class="div-item-sub">نفوس (۲۰۲۰ اټکل): ' + escHtml(dist.pop2020) + ' — د بشپړو معلوماتو لپاره کلیک وکړئ</div>' +
      '</div>' +
      '<span class="div-arrow">‹</span>' +
    '</div>';
  }).join('');
  box.scrollTop = 0;
}

function openDistrict(provIdx, distIdx){
  var prov = DIVISIONS[provIdx];
  var dist = prov && prov.districts && prov.districts[distIdx];
  if (!prov || !dist) return;
  selProvince = prov;
  selDistrict = dist;
  datesMode = false;
  if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  $('adm-title').textContent = dist.name;
  $('adm-back-btn').style.display = 'inline-block';
  var box = $('adm-body');
  box.innerHTML = '<div class="dist-detail-card">' +
    '<div style="font-size:13px;color:#6b7280;">' + escHtml(prov.name) + ' (' + escHtml(prov.enName) + ') — مرکز: ' + escHtml(prov.capital) + '</div>' +
    '<h2 style="margin:6px 0;color:#111827;font-size:22px;">' + escHtml(dist.name) + '</h2>' +
    '<div class="dist-area-badge">👥 ولسوالۍ نفوس (۲۰۲۰): ' + escHtml(dist.pop2020) + ' | ولایت نفوس (۲۰۲۶-۲۷): ' + escHtml(dist.pop2026) + '</div>' +
    '<p class="dist-body-text"><b>لنډیز:</b> ' + escHtml(dist.summary) + '</p>' +
    '<hr style="border:0;border-top:1px solid #e5e7eb;margin:14px 0;">' +
    '<p class="dist-body-text"><b>بشپړ معلومات:</b><br>' + escHtml(dist.details) + '</p>' +
    '<div style="margin-top:18px;display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn-p" onclick="openProvince(' + provIdx + ')">د ' + escAttr(prov.name) + ' ولسوالۍ</button>' +
      '<button type="button" class="btn-s" onclick="renderAdminDivisions()">ټول ۳۴ ولایتونه</button>' +
    '</div>' +
  '</div>';
  box.scrollTop = 0;
}

function admGoBack(){
  if (datesMode) {
    renderAdminDivisions();
    return;
  }
  if (selDistrict && selProvince) {
    var pIdx = DIVISIONS.indexOf(selProvince);
    if (pIdx > -1) { openProvince(pIdx); return; }
  }
  renderAdminDivisions();
}

function switchDmTab(t) {
  if (dmTimer) { clearInterval(dmTimer); dmTimer = null; }
  dmPeer = null;
  clearDmImg();
  $('dtabChats').classList.remove('active');
  $('dtabFind').classList.remove('active');
  $('dtabAdmin').classList.remove('active');
  $('dmChatsPanel').style.display = 'none';
  $('dmFindPanel').style.display = 'none';
  $('dmRoomPanel').style.display = 'none';
  $('dmAdminPanel').style.display = 'none';

  if (t === 'chats') {
    $('dtabChats').classList.add('active');
    $('dmChatsPanel').style.display = 'block';
    loadDmConversations();
  } else if (t === 'find') {
    $('dtabFind').classList.add('active');
    $('dmFindPanel').style.display = 'block';
    searchDmUsers();
  } else if (t === 'admin') {
    $('dtabAdmin').classList.add('active');
    $('dmAdminPanel').style.display = 'block';
    loadAdminDms();
  }
}

function peerSubtitle(u) {
  return u.phone || '';
}

function clearDmImg() {
  dmPendingImg = '';
  if ($('dmImgFile')) $('dmImgFile').value = '';
  if ($('dmImgPrevBar')) $('dmImgPrevBar').style.display = 'none';
}

function onDmImgPicked(e) {
  var f = e.target.files && e.target.files[0];
  if (!f) return;
  var rd = new FileReader();
  rd.onload = function() {
    var im = new Image();
    im.onload = function() {
      var max = 900, w = im.width, h = im.height;
      if (w > h) { if (w > max) { h = Math.round(h * max / w); w = max; } }
      else { if (h > max) { w = Math.round(w * max / h); h = max; } }
      var c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      c.getContext('2d').drawImage(im, 0, 0, w, h);
      dmPendingImg = c.toDataURL('image/jpeg', 0.75);
      $('dmImgPrevLabel').textContent = '🖼️ عکس چمتو شو (' + Math.round(dmPendingImg.length / 1024) + ' KB)';
      $('dmImgPrevBar').style.display = 'flex';
    };
    im.src = rd.result;
  };
  rd.readAsDataURL(f);
}

async function loadDmConversations() {
  var r = await fetch('/api/dm/conversations', { headers: { 'authorization': 'Bearer ' + authToken } });
  var j = await r.json();
  var box = $('dmConvList');
  var rows = j.conversations || [];
  if (!rows.length) {
    box.innerHTML = '<div class="card">تر اوسه مو چا ته خصوصي پیغام نه دی لېږلی. د "د نوم او نمبر لټون" ټب ووهئ.</div>';
    return;
  }
  box.innerHTML = rows.map(function(u) {
    var sub = peerSubtitle(u);
    var preview = u.last_message || (u.last_has_image ? '🖼️ عکس' : '');
    return '<div class="dm-user" data-id="' + u.id + '" data-n="' + escAttr(u.display_name) + '" data-c="' + escAttr(sub) + '" onclick="openDmFromEl(this)">' +
      '<div style="min-width:0;">' +
        '<div style="font-weight:bold;">' + escHtml(u.display_name) + '</div>' +
        '<div style="font-size:11px;color:#6b7280;" dir="ltr">' + escHtml(sub) + '</div>' +
        '<div style="font-size:13px;color:#374151;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escHtml(preview) + '</div>' +
      '</div>' +
      '<span style="color:var(--a);font-size:13px;font-weight:bold;">چټ</span>' +
    '</div>';
  }).join('');
}

async function searchDmUsers() {
  var q = ($('dmSearchInput').value || '').trim();
  var r = await fetch('/api/dm/users?q=' + encodeURIComponent(q), { headers: { 'authorization': 'Bearer ' + authToken } });
  var j = await r.json();
  var box = $('dmSearchList');
  var rows = j.users || [];
  if (!rows.length) {
    box.innerHTML = '<div class="card">په دې نوم یا نمبر کوم کاروونکی ونه موندل شو.</div>';
    return;
  }
  box.innerHTML = rows.map(function(u) {
    var sub = peerSubtitle(u);
    return '<div class="dm-user" data-id="' + u.id + '" data-n="' + escAttr(u.display_name) + '" data-c="' + escAttr(sub) + '" onclick="openDmFromEl(this)">' +
      '<div style="min-width:0;">' +
        '<div style="font-weight:bold;">' + escHtml(u.display_name) + '</div>' +
        '<div style="font-size:12px;color:#6b7280;" dir="ltr">' + escHtml(sub) + '</div>' +
      '</div>' +
      '<button class="btn-p">پیغام</button>' +
    '</div>';
  }).join('');
}

function openDmFromEl(el) {
  openDmRoom(Number(el.getAttribute('data-id')), el.getAttribute('data-n'), el.getAttribute('data-c'));
}

async function openDmRoom(id, name, contact) {
  dmPeer = { id: id, name: name, contact: contact };
  clearDmImg();
  $('dmChatsPanel').style.display = 'none';
  $('dmFindPanel').style.display = 'none';
  $('dmAdminPanel').style.display = 'none';
  $('dmRoomPanel').style.display = 'flex';
  $('dmPeerName').textContent = name;
  $('dmPeerContact').textContent = contact;
  await loadDmMessages();
  if (dmTimer) clearInterval(dmTimer);
  dmTimer = setInterval(loadDmMessages, 4000);
}

function closeDmRoom() {
  if (dmTimer) { clearInterval(dmTimer); dmTimer = null; }
  dmPeer = null;
  clearDmImg();
  switchDmTab('chats');
}

async function loadDmMessages() {
  if (!dmPeer) return;
  var r = await fetch('/api/dm/messages?user_id=' + dmPeer.id, { headers: { 'authorization': 'Bearer ' + authToken } });
  var j = await r.json();
  var box = $('dmChatBox');
  var rows = j.messages || [];
  box.innerHTML = rows.map(function(m) {
    var mine = me && m.sender_id === me.id;
    var imgHtml = m.image_data ? '<img class="dm-img" src="' + m.image_data + '" alt="">' : '';
    var txtHtml = m.content ? '<div>' + escHtml(m.content) + '</div>' : '';
    return '<div class="dm-b ' + (mine ? 'me' : 'him') + '">' +
      txtHtml +
      imgHtml +
      '<div style="font-size:10px;opacity:0.7;margin-top:4px;">' + (m.created_at || '').slice(0, 16).replace('T', ' ') + '</div>' +
    '</div>';
  }).join('');
  box.scrollTop = box.scrollHeight;
}

async function sendDm() {
  if (!dmPeer) return;
  var txt = $('dmMsgInput').value.trim();
  var img = dmPendingImg;
  if (!txt && !img) return;
  $('dmMsgInput').value = '';
  clearDmImg();
  await fetch('/api/dm/messages', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ receiver_id: dmPeer.id, content: txt, image_data: img })
  });
  await loadDmMessages();
}

async function loadAdminDms() {
  var r = await fetch('/api/admin/dm-messages', { headers: { 'authorization': 'Bearer ' + authToken } });
  var j = await r.json();
  if (!r.ok || !j.ok) {
    $('dmAdminList').innerHTML = '<div class="card">' + escHtml(j.error || 'یوازې ادمین ته اجازه شته') + '</div>';
    return;
  }
  $('statTodayUsers').textContent = String(j.today_users_count || 0);
  $('statTotalUsers').textContent = String(j.total_users_count || 0);

  var users = j.users || [];
  $('dmAdminUsersBox').innerHTML = '<div class="adm-row"><b>ثبت شوي کاروونکي (' + users.length + '):</b><br>' +
    users.map(function(u) {
      return '<div style="padding:4px 0;border-bottom:1px solid #f1f5f9;">' +
        '<b>' + escHtml(u.display_name) + '</b> — ' + escHtml(u.phone || '') + ' (' + escHtml(u.email || '') + ') ' +
        '<span style="color:#6b7280;font-size:11px;">[' + (u.created_at || '').slice(0, 10) + ']</span>' +
      '</div>';
    }).join('') + '</div>';

  var box = $('dmAdminList');
  var rows = j.messages || [];
  if (!rows.length) {
    box.innerHTML = '<div class="card">تر اوسه هېڅ خصوصي پیغام نه دی لېږل شوی.</div>';
    return;
  }
  box.innerHTML = rows.map(function(m) {
    var sInfo = m.sender_phone || '';
    var rInfo = m.receiver_phone || '';
    var imgHtml = m.image_data ? '<img class="dm-img" src="' + m.image_data + '" alt="">' : '';
    return '<div class="adm-row">' +
      '<div style="font-weight:bold;color:var(--a);">' +
        'له: ' + escHtml(m.sender_name) + ' (' + escHtml(sInfo) + ') ← ته: ' + escHtml(m.receiver_name) + ' (' + escHtml(rInfo) + ')' +
      '</div>' +
      (m.content ? '<div style="margin-top:6px;font-size:15px;">' + escHtml(m.content) + '</div>' : '') +
      imgHtml +
      '<div style="font-size:11px;color:#6b7280;margin-top:4px;">' + (m.created_at || '').slice(0, 19).replace('T', ' ') + '</div>' +
    '</div>';
  }).join('');
}

function escHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function escAttr(s) {
  return escHtml(s).replace(/'/g, '&#39;');
}

var MODES={
 chat:{t:'چټ',ph:'خپله پوښتنه ولیکئ...',sub:'له Turab Erfan سره خبرې وکړئ.',ex:['سلامونه، څنګه یې؟','د ژوند د بریا لپاره درې مهمې لارې کومې دي؟','د افغانستان په اړه لنډ معلومات راکړه']},
 translate:{t:'ژباره',ph:'هغه متن ولیکئ چې ژباړل یې غواړئ...',sub:'متن، عکس یا غږ وژباړئ.',ex:['Hello, how are you today?','زه جهاد ته څم','زه خرووار ولسوالۍ ته څم']},
 write:{t:'لیکل',ph:'څه ولیکم؟',sub:'مقاله، لیک، شعر او نور.',ex:['د زرمت په اړه مقاله ولیکه','د یو شرکت په اړه رسمي ایمیل ولیکه','د سوشل میډیا لپاره پوسټ ولیکه']},
 qa:{t:'پوښتنې او ځوابونه',ph:'پوښتنه وکړئ...',sub:'د هر موضوع په اړه چټک ځوابونه.',ex:['د اسلام څو بنسټونه دي؟','افغانستان څو ولایتونه لري؟','افغانستان څومره مساحت لري؟']}
};
var mode='chat',H={chat:[],translate:[],write:[],qa:[]},pImg='',pAud='',busy=false;
try{var sv=JSON.parse(localStorage.getItem('hist')||'null');if(sv){H=sv;}}catch(e){}
function save(){try{localStorage.setItem('hist',JSON.stringify(H));}catch(e){}}
function setMode(m){mode=m;$('lang').style.display=(m==='translate')?'inline-block':'none';$('ttl').textContent=MODES[m].t;$('txt').placeholder=MODES[m].ph;
  Array.prototype.forEach.call(adr.querySelectorAll('button[data-m]'),function(b){b.className='it'+(b.getAttribute('data-m')===m?' on':'');});
  closeM();render();}
Array.prototype.forEach.call(adr.querySelectorAll('button[data-m]'),function(b){b.onclick=function(){setMode(b.getAttribute('data-m'));};});
function render(){
  var box=$('msgs');box.innerHTML='';
  var h=H[mode];
  if(!h.length){
    var w=document.createElement('div');w.className='wl';
    w.innerHTML='<div class="orb"></div><h1>Turab Erfan</h1><p></p>';
    w.querySelector('p').textContent=MODES[mode].sub;
    MODES[mode].ex.forEach(function(t){var b=document.createElement('button');b.className='ex';b.textContent=t;b.onclick=function(){$('txt').value=t;send();};w.appendChild(b);});
    box.appendChild(w);return;
  }
  h.forEach(function(m){var d=document.createElement('div');d.className='b '+m.r;d.textContent=m.t;box.appendChild(d);});
  box.scrollTop=box.scrollHeight;
}
$('clr').onclick=function(){if(!confirm('ټول چټ ړنګ شي؟'))return;H={chat:[],translate:[],write:[],qa:[]};save();render();closeM();};
function pendTxt(){$('pend').textContent=(pImg?'🖼️ ':'')+(pAud?'🎵':'');}
$('bimg').onclick=function(){$('fimg').click();};
$('baud').onclick=function(){$('faud').click();};
$('fimg').onchange=function(e){
  var f=e.target.files[0];if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){var im=new Image();im.onload=function(){
    var max=1024,w=im.width,h=im.height;
    if(w>h){if(w>max){h=Math.round(h*max/w);w=max;}}else{if(h>max){w=Math.round(w*max/h);h=max;}}
    var c=document.createElement('canvas');c.width=w;c.height=h;
    c.getContext('2d').drawImage(im,0,0,w,h);
    pImg=c.toDataURL('image/jpeg',0.8);pAud='';pendTxt();};im.src=rd.result;};
  rd.readAsDataURL(f);e.target.value='';
};
$('faud').onchange=function(e){
  var f=e.target.files[0];if(!f)return;
  if(f.size>4000000){alert('فایل ډېر لوی دی (تر 4MB)');e.target.value='';return;}
  var rd=new FileReader();
  rd.onload=function(){pAud=rd.result;pImg='';pendTxt();};
  rd.readAsDataURL(f);e.target.value='';
};
function send(){
  if(busy)return;
  var t=$('txt').value.trim();
  if(!t&&!pImg&&!pAud)return;
  var label=t||(pImg?'🖼️':'🎵');
  H[mode].push({r:'u',t:(pImg&&t?'🖼️ ':'')+label});
  var msgs=H[mode].slice(-12).map(function(m){return {role:m.r==='u'?'user':'assistant',text:m.t};});
  while(msgs.length&&msgs[0].role!=='user')msgs.shift();
  msgs[msgs.length-1].text=t;
  var body={mode:mode,lang:$('lang').value,messages:msgs,image:pImg,audio:pAud};
  $('txt').value='';pImg='';pAud='';pendTxt();
  H[mode].push({r:'a',t:'...'});render();busy=true;
  var idx=H[mode].length-1;
  var fail=function(m){H[mode][idx].t=m;busy=false;save();render();};
  if(navigator.onLine===false){fail('انټرنیټ نشته.');return;}
  fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})
  .then(function(r){return r.json();})
  .then(function(j){H[mode][idx].t=j.ok?j.text:(j.error||'تېروتنه');busy=false;save();render();})
  .catch(function(){fail('نښلېدل ناکام شو. بیا هڅه وکړئ.');});
}
$('send').onclick=send;
$('txt').addEventListener('keydown',function(e){if(e.key==='Enter')send();});
setMode('chat');

function isPol(p){
  var c=(p.category||'').trim();
  return c.indexOf('سیاس')>-1 || c.indexOf('سياس')>-1 || c.toLowerCase().indexOf('pol')>-1;
}

function recordPostView(postId, viewEl){
  if (viewedPosts[postId]) return;
  viewedPosts[postId] = true;
  fetch('/api/posts/view', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ post_id: postId })
  }).then(function(r){ return r.json(); }).then(function(j){
    if (j && j.ok && typeof j.views_count === 'number') {
      var p = all.find(function(x){ return x.id === postId; });
      if (p) p.views_count = j.views_count;
      if (viewEl) viewEl.textContent = '👁️ ' + j.views_count + ' لیدونکي';
    }
  }).catch(function(){});
}

function togglePostLike(postId, btnEl, statEl){
  fetch('/api/posts/like', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ post_id: postId, viewer_key: viewerKey })
  }).then(function(r){ return r.json(); }).then(function(j){
    if (j && j.ok) {
      var p = all.find(function(x){ return x.id === postId; });
      if (p) {
        p.likes_count = j.likes_count;
        p.liked_by_me = j.liked ? 1 : 0;
      }
      if (statEl) statEl.textContent = '👍 ' + j.likes_count + ' لایک';
      if (btnEl) {
        btnEl.className = 'eng-btn' + (j.liked ? ' liked' : '');
        btnEl.textContent = (j.liked ? '👍 لایک شوی (' : '👍 لایک (') + j.likes_count + ')';
      }
    }
  }).catch(function(){});
}

function renderCommentsList(container, comments){
  if (!comments || !comments.length) {
    container.innerHTML = '<div style="color:#6b7280;font-size:12px;padding:4px 0;">تر اوسه کمینټ نه دی لیکل شوی. لومړی کمینټ تاسو ولیکئ!</div>';
    return;
  }
  container.innerHTML = comments.map(function(c){
    return '<div class="cmt-item">' +
      '<div class="cmt-author">' + escHtml(c.author_name || 'کاروونکی') + ' <span style="color:#9ca3af;font-weight:normal;font-size:11px;">' + escHtml((c.created_at || '').slice(0, 16).replace('T', ' ')) + '</span></div>' +
      '<div>' + escHtml(c.comment_text) + '</div>' +
    '</div>';
  }).join('');
}

function loadPostComments(postId, container, countEl){
  fetch('/api/posts/comments?post_id=' + postId)
  .then(function(r){ return r.json(); })
  .then(function(j){
    if (j && j.ok) {
      var list = j.comments || [];
      var p = all.find(function(x){ return x.id === postId; });
      if (p) p.comments_count = list.length;
      if (countEl) countEl.textContent = '💬 ' + list.length + ' کمینټ';
      renderCommentsList(container, list);
    }
  }).catch(function(){});
}

function buildCard(p){
  var d=document.createElement('div');d.className='card';
  if(p.category){var s=document.createElement('span');s.className='tag';s.textContent=p.category;d.appendChild(s);}
  var h=document.createElement('h3');h.textContent=p.title;d.appendChild(h);
  if(p.image_id){
    var a=document.createElement('a');a.href='/img/'+p.image_id;a.target='_blank';
    var im=document.createElement('img');im.className='pic';im.loading='lazy';im.src='/img/'+p.image_id;
    a.appendChild(im);d.appendChild(a);
  }
  var t=document.createElement('p');t.textContent=p.body;t.style.whiteSpace='pre-wrap';
  var m=document.createElement('div');m.className='date';m.textContent=(p.created_at||'').slice(0,10);
  d.appendChild(t);d.appendChild(m);

  var viewsCount = Number(p.views_count || 0);
  var likesCount = Number(p.likes_count || 0);
  var commentsCount = Number(p.comments_count || 0);
  var isLiked = Boolean(p.liked_by_me);

  var statsBar = document.createElement('div');
  statsBar.className = 'eng-stats';
  var viewSpan = document.createElement('span');
  viewSpan.textContent = '👁️ ' + viewsCount + ' لیدونکي';
  var likeStatSpan = document.createElement('span');
  likeStatSpan.textContent = '👍 ' + likesCount + ' لایک';
  var cmtStatSpan = document.createElement('span');
  cmtStatSpan.textContent = '💬 ' + commentsCount + ' کمینټ';
  statsBar.appendChild(viewSpan);
  statsBar.appendChild(likeStatSpan);
  statsBar.appendChild(cmtStatSpan);
  d.appendChild(statsBar);

  var actionsBar = document.createElement('div');
  actionsBar.className = 'eng-actions';
  var likeBtn = document.createElement('button');
  likeBtn.type = 'button';
  likeBtn.className = 'eng-btn' + (isLiked ? ' liked' : '');
  likeBtn.textContent = (isLiked ? '👍 لایک شوی (' : '👍 لایک (') + likesCount + ')';

  var cmtBox = document.createElement('div');
  cmtBox.className = 'cmt-box';
  cmtBox.style.display = 'none';

  var cmtBtn = document.createElement('button');
  cmtBtn.type = 'button';
  cmtBtn.className = 'eng-btn';
  cmtBtn.textContent = '💬 کمینټ';

  var cmtList = document.createElement('div');
  var cmtForm = document.createElement('div');
  cmtForm.className = 'cmt-form';
  var cmtInput = document.createElement('input');
  cmtInput.placeholder = 'خپل کمینټ ولیکئ...';
  var cmtSend = document.createElement('button');
  cmtSend.type = 'button';
  cmtSend.className = 'btn-p';
  cmtSend.textContent = 'لېږل';

  function submitComment(){
    var txt = cmtInput.value.trim();
    if (!txt) return;
    var author = (me && me.display_name) ? me.display_name : 'لیدونکی';
    cmtSend.disabled = true;
    fetch('/api/posts/comment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ post_id: p.id, author_name: author, comment_text: txt })
    }).then(function(r){ return r.json(); }).then(function(j){
      cmtSend.disabled = false;
      if (j && j.ok) {
        cmtInput.value = '';
        loadPostComments(p.id, cmtList, cmtStatSpan);
      }
    }).catch(function(){ cmtSend.disabled = false; });
  }

  cmtSend.onclick = submitComment;
  cmtInput.addEventListener('keydown', function(e){ if (e.key === 'Enter') submitComment(); });

  cmtForm.appendChild(cmtInput);
  cmtForm.appendChild(cmtSend);
  cmtBox.appendChild(cmtList);
  cmtBox.appendChild(cmtForm);

  likeBtn.onclick = function(){
    recordPostView(p.id, viewSpan);
    togglePostLike(p.id, likeBtn, likeStatSpan);
  };

  cmtBtn.onclick = function(){
    recordPostView(p.id, viewSpan);
    var open = cmtBox.style.display === 'block';
    cmtBox.style.display = open ? 'none' : 'block';
    if (!open) {
      loadPostComments(p.id, cmtList, cmtStatSpan);
    }
  };

  d.addEventListener('click', function(){
    recordPostView(p.id, viewSpan);
  });

  actionsBar.appendChild(likeBtn);
  actionsBar.appendChild(cmtBtn);
  d.appendChild(actionsBar);
  d.appendChild(cmtBox);

  return d;
}

function show(items){
  var list=$('list');list.innerHTML='';
  var qv=($('q').value||'').toLowerCase();
  var filtered=items.filter(function(p){
    if(isPol(p))return false;
    if(!qv)return true;
    return (p.title+' '+p.body).toLowerCase().indexOf(qv)>-1;
  });
  if(!filtered.length){list.innerHTML='<div class="card">پوسټ نشته.</div>';return;}
  filtered.forEach(function(p){list.appendChild(buildCard(p));});
}
function renderPol(){
  var box=$('pol-list');box.innerHTML='';
  var items=all.filter(isPol);
  if(!items.length){box.innerHTML='<div class="card">د سیاسي پرمختګونو پوسټ لا نشته.</div>';return;}
  items.forEach(function(p){box.appendChild(buildCard(p));});
}
function prefetchImages(items){
  if(!('caches' in window)) return;
  if(navigator.connection && navigator.connection.saveData) return;
  caches.open('img-v1').then(function(c){
    items.filter(function(p){return p.image_id;}).slice(0,10).forEach(function(p){
      var u='/img/'+p.image_id;
      c.match(u).then(function(h){ if(!h){ c.add(u).catch(function(){}); } });
    });
  }).catch(function(){});
}
function loadPosts(){
  fetch('/api/posts?vk=' + encodeURIComponent(viewerKey))
  .then(function(r){if(!r.ok) throw new Error('bad');return r.json();})
  .then(function(x){
    all=x;try{localStorage.setItem('posts_cache',JSON.stringify(x));}catch(e){}
    $('offline').style.display='none';
    if(currentSec==='home')show(all);
    if(currentSec==='pol'||$('pol').style.display==='flex')renderPol();
    prefetchImages(x);
  }).catch(function(){
    var saved=null;try{saved=JSON.parse(localStorage.getItem('posts_cache')||'null');}catch(e){}
    if(saved&&saved.length){
      all=saved;
      if(currentSec==='home')show(all);
      $('offline').style.display='block';
      if(currentSec==='pol'||$('pol').style.display==='flex')renderPol();
    }
    else if(currentSec==='home'){$('list').innerHTML='<div class="card">انټرنیټ نشته. لومړی یو ځل د انټرنیټ سره اپ خلاص کړئ.</div>';}
  });
}
loadPosts();
window.addEventListener('online',loadPosts);
$('q').addEventListener('input',function(){show(all);});
</script>
</body>
</html>`;

const ADMIN = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ادمین</title>
<style>
body{font-family:sans-serif;background:#f7f8fc;margin:0;color:#111827}
header{background:#0f766e;color:#fff;padding:20px;text-align:center;font-size:20px}
input,textarea,select{width:100%;box-sizing:border-box;padding:12px;margin:6px 0;border:1px solid #d1d5db;border-radius:10px;font-size:16px;background:#fff}
textarea{height:140px}
button{background:#0f766e;color:#fff;border:0;padding:12px 18px;border-radius:10px;font-size:16px;cursor:pointer}
button.del{background:#b91c1c;padding:6px 12px;font-size:14px}
button.app{background:#16a34a;padding:6px 12px;font-size:14px;margin-left:8px}
button.gray{background:#6b7280;padding:8px 14px;font-size:14px}
.card{background:#fff;margin:12px;padding:16px;border-radius:12px;box-shadow:0 1px 4px #0002}
.cat-badge{display:inline-block;background:#ccfbf1;color:#0f766e;padding:2px 10px;border-radius:20px;font-size:12px;margin-bottom:6px}
#prev{display:none;width:100%;border-radius:10px;margin:8px 0}
.thumb{width:100%;max-height:160px;object-fit:cover;border-radius:8px;margin:6px 0;display:block}
</style>
</head>
<body>
<header>د ادمین پاڼه</header>
<div class="card">
<input id="key" type="password" placeholder="پټنوم">
<input id="title" placeholder="سرلیک">
<select id="cat">
  <option value="بیارغونه">🏗️ بیارغونه (د بیارغونې نشرات)</option>
  <option value="سیاسي پرمختګونه">🏛️ سیاسي پرمختګونه</option>
  <option value="اداري تشکیلات">🏛️ اداري تشکیلات</option>
  <option value="ساینس">🔬 ساینس</option>
  <option value="سپورټ">⚽ سپورټ</option>
  <option value="هنر">🎨 هنر</option>
  <option value="عمومي">📌 عمومي</option>
</select>
<textarea id="body" placeholder="متن"></textarea>
<input id="file" type="file" accept="image/*">
<img id="prev" alt="">
<button class="gray" id="rm" style="display:none">عکس لرې کړئ</button>
<br><br>
<button id="pub">خپرول</button>
<p id="msg"></p>
</div>
<div id="list"></div>
<script>
var imgData='';
function resetImg(){
  imgData='';
  document.getElementById('file').value='';
  document.getElementById('prev').style.display='none';
  document.getElementById('rm').style.display='none';
}
document.getElementById('rm').onclick=function(){resetImg();document.getElementById('msg').textContent='';};
document.getElementById('file').onchange=function(e){
  var f=e.target.files[0];
  if(!f){resetImg();return;}
  var rd=new FileReader();
  rd.onload=function(){
    var im=new Image();
    im.onload=function(){
      var max=1200,w=im.width,h=im.height;
      if(w>h){if(w>max){h=Math.round(h*max/w);w=max;}}
      else{if(h>max){w=Math.round(w*max/h);h=max;}}
      var c=document.createElement('canvas');c.width=w;c.height=h;
      c.getContext('2d').drawImage(im,0,0,w,h);
      imgData=c.toDataURL('image/jpeg',0.75);
      var p=document.getElementById('prev');p.src=imgData;p.style.display='block';
      document.getElementById('rm').style.display='inline-block';
      document.getElementById('msg').textContent='عکس چمتو شو ('+Math.round(imgData.length/1024)+' KB)';
    };
    im.src=rd.result;
  };
  rd.readAsDataURL(f);
};
function load(){
  var k=encodeURIComponent(document.getElementById('key').value||'');
  fetch('/api/posts?all=1&key='+k).then(function(r){return r.json()}).then(function(items){
    var list=document.getElementById('list');
    list.innerHTML='';
    items.forEach(function(p){
      var d=document.createElement('div');d.className='card';
      var isPending=p.approval_status==='pending';
      if(p.category){
        var cb=document.createElement('span');cb.className='cat-badge';cb.textContent=p.category;
        d.appendChild(cb);
      }
      var st=document.createElement('span');
      st.className='cat-badge';
      st.style.marginRight='6px';
      st.style.background=isPending?'#fef3c7':'#dcfce7';
      st.style.color=isPending?'#92400e':'#166534';
      st.textContent=isPending?'⏳ د تایید په تمه':'✅ تایید شوی';
      d.appendChild(st);
      d.appendChild(document.createElement('br'));
      var h=document.createElement('b');h.textContent=p.title;
      d.appendChild(h);
      if(p.image_id){
        var im=document.createElement('img');im.className='thumb';im.src='/img/'+p.image_id;
        d.appendChild(im);
      }
      if(isPending){
        var ab=document.createElement('button');ab.className='app';ab.textContent='تایید او خپرول';
        ab.onclick=function(){
          fetch('/api/approve',{method:'POST',headers:{'content-type':'application/json'},
            body:JSON.stringify({key:document.getElementById('key').value,id:p.id})})
          .then(function(r){return r.json()}).then(function(j){
            document.getElementById('msg').textContent=j.ok?'پوسټ تایید او خپور شو ✅':('تېروتنه: '+(j.error||''));
            load();
          });
        };
        d.appendChild(document.createElement('br'));
        d.appendChild(ab);
      }
      var b=document.createElement('button');b.className='del';b.textContent='ړنګول';
      b.onclick=function(){
        if(!confirm('ړنګ شي؟'))return;
        fetch('/api/delete',{method:'POST',headers:{'content-type':'application/json'},
          body:JSON.stringify({key:document.getElementById('key').value,id:p.id})})
        .then(function(r){return r.json()}).then(function(j){
          document.getElementById('msg').textContent=j.ok?'ړنګ شو':('تېروتنه: '+(j.error||''));
          load();
        });
      };
      if(!isPending)d.appendChild(document.createElement('br'));
      d.appendChild(b);
      list.appendChild(d);
    });
  });
}
document.getElementById('key').addEventListener('change',load);
document.getElementById('pub').onclick=function(){
  document.getElementById('msg').textContent='د خپرېدو په حال کې...';
  fetch('/api/add',{method:'POST',headers:{'content-type':'application/json'},
    body:JSON.stringify({
      key:document.getElementById('key').value,
      title:document.getElementById('title').value,
      category:document.getElementById('cat').value,
      body:document.getElementById('body').value,
      image:imgData
    })})
  .then(function(r){return r.json()}).then(function(j){
    document.getElementById('msg').textContent=j.ok?'خپور شو ✅':('تېروتنه: '+(j.error||''));
    if(j.ok){
      document.getElementById('title').value='';
      document.getElementById('body').value='';
      resetImg();
      load();
    }
  }).catch(function(){document.getElementById('msg').textContent='تېروتنه: نښلېدل ناکام شو';});
};
load();
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (env.DB) {
      try {
        await ensureTables(env.DB);
      } catch (e) {
        return jsonRes({ ok: false, error: "DB error: " + e.message }, 500);
      }
    }

    if (path === "/.well-known/assetlinks.json") {
      return Response.json([{
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: "dev.workers.turabirfan10.afghan_achievements.twa",
          sha256_cert_fingerprints: [
            "ED:FE:22:DF:F6:76:6D:B6:55:0F:9F:64:27:53:8B:2F:5C:5D:5E:E7:6D:16:2B:CE:88:E8:18:B2:F7:53:6B:66",
            "3F:F6:72:8D:48:84:AE:42:13:F1:A5:36:4D:80:F0:2D:77:0D:B3:4E:D2:16:33:69:1B:AB:80:EA:67:E6:8C:38"
          ]
        }
      }]);
    }

    if (
      env.ASSETS && path !== "/" && path !== "/admin" &&
      !path.startsWith("/api/") && !path.startsWith("/img/") && !path.startsWith("/msg-img/")
    ) {
      const assetRes = await env.ASSETS.fetch(request);
      if (assetRes.status !== 404) return assetRes;
    }

    /* 1. Mandatory Phone + Email Login (No OTP, No Domain required) */
    if (path === "/api/auth/phone-login" && request.method === "POST") {
      if (!env.DB) return jsonRes({ ok: false, error: "DB نه دی وصل" }, 500);
      let b;
      try { b = await request.json(); } catch (e) { return jsonRes({ ok: false, error: "تېروتنه" }, 400); }
      const phone = normalizePhone(b.phone);
      const email = normalizeEmail(b.email);
      if (!phone || phone.length < 7) {
        return jsonRes({ ok: false, error: "مهرباني وکړئ سم د تلیفون نمبر ولیکئ" }, 400);
      }
      if (!email || !isValidEmail(email)) {
        return jsonRes({ ok: false, error: "د ننوتلو لپاره د جیمیل لیکل حتمي دي" }, 400);
      }

      const token = crypto.randomUUID() + "-" + crypto.randomUUID();
      const now = new Date().toISOString();
      let u = await env.DB.prepare("SELECT * FROM auth_users_v2 WHERE phone = ?").bind(phone).first();
      let needsName = false;

      if (!u) {
        needsName = true;
        const defName = phone.slice(-6) || "کاروونکی";
        const ins = await env.DB.prepare(
          "INSERT INTO auth_users_v2 (phone, email, display_name, session_token, created_at) VALUES (?, ?, ?, ?, ?)"
        ).bind(phone, email, defName, token, now).run();
        u = { id: ins.meta.last_row_id, phone, email, display_name: defName };
      } else {
        await env.DB.prepare("UPDATE auth_users_v2 SET email = ?, session_token = ? WHERE id = ?")
          .bind(email, token, u.id).run();
        u.email = email;
      }

      return jsonRes({
        ok: true,
        token,
        needs_name: needsName,
        user: {
          id: u.id,
          phone: u.phone,
          email: u.email || "",
          display_name: u.display_name,
          is_admin: isAdminUser(u)
        }
      });
    }

    /* 2. Session & Profile */
    if (path === "/api/me" && request.method === "GET") {
      const u = await getAuthUser(request, env.DB);
      if (!u) return jsonRes({ ok: false, error: "Unauthorized" }, 401);
      return jsonRes({
        ok: true,
        user: {
          id: u.id,
          phone: u.phone || "",
          email: u.email || "",
          display_name: u.display_name,
          is_admin: isAdminUser(u)
        }
      });
    }

    if (path === "/api/profile" && request.method === "POST") {
      const u = await getAuthUser(request, env.DB);
      if (!u) return jsonRes({ ok: false, error: "Unauthorized" }, 401);
      let b;
      try { b = await request.json(); } catch (e) { return jsonRes({ ok: false, error: "تېروتنه" }, 400); }
      const nm = String(b.display_name || "").trim().slice(0, 50);
      const em = normalizeEmail(b.email || "").slice(0, 120);
      if (nm.length < 2) return jsonRes({ ok: false, error: "نوم باید لږ تر لږه ۲ توري وي" }, 400);
      if (!em || !isValidEmail(em)) return jsonRes({ ok: false, error: "د جیمیل لیکل او تاییدول حتمي دي" }, 400);
      await env.DB.prepare("UPDATE auth_users_v2 SET display_name = ?, email = ? WHERE id = ?")
        .bind(nm, em, u.id).run();
      const updated = Object.assign({}, u, { display_name: nm, email: em });
      return jsonRes({
        ok: true,
        display_name: nm,
        email: em,
        is_admin: isAdminUser(updated)
      });
    }

    /* 3. Search Users, Direct Messages & Admin Stats */
    if (path === "/api/dm/users" && request.method === "GET") {
      const u = await getAuthUser(request, env.DB);
      if (!u) return jsonRes({ ok: false, error: "Unauthorized" }, 401);
      const q = String(url.searchParams.get("q") || "").trim();
      let res;
      if (q) {
        const like = `%${q}%`;
        res = await env.DB.prepare(
          "SELECT id, display_name, phone FROM auth_users_v2 WHERE id != ? AND (display_name LIKE ? OR phone LIKE ?) ORDER BY display_name ASC LIMIT 40"
        ).bind(u.id, like, like).all();
      } else {
        res = await env.DB.prepare(
          "SELECT id, display_name, phone FROM auth_users_v2 WHERE id != ? ORDER BY id DESC LIMIT 40"
        ).bind(u.id).all();
      }
      return jsonRes({ ok: true, users: res.results || [] });
    }

    if (path === "/api/dm/conversations" && request.method === "GET") {
      const u = await getAuthUser(request, env.DB);
      if (!u) return jsonRes({ ok: false, error: "Unauthorized" }, 401);
      const res = await env.DB.prepare(`
        SELECT
          a.id, a.display_name, a.phone,
          (SELECT content FROM dm_messages
           WHERE (sender_id = ? AND receiver_id = a.id) OR (sender_id = a.id AND receiver_id = ?)
           ORDER BY id DESC LIMIT 1) AS last_message,
          (SELECT CASE WHEN image_data IS NOT NULL AND image_data != '' THEN 1 ELSE 0 END FROM dm_messages
           WHERE (sender_id = ? AND receiver_id = a.id) OR (sender_id = a.id AND receiver_id = ?)
           ORDER BY id DESC LIMIT 1) AS last_has_image,
          (SELECT created_at FROM dm_messages
           WHERE (sender_id = ? AND receiver_id = a.id) OR (sender_id = a.id AND receiver_id = ?)
           ORDER BY id DESC LIMIT 1) AS last_time
        FROM auth_users_v2 a
        WHERE a.id != ?
          AND EXISTS (
            SELECT 1 FROM dm_messages m
            WHERE (m.sender_id = ? AND m.receiver_id = a.id) OR (m.sender_id = a.id AND m.receiver_id = ?)
          )
        ORDER BY last_time DESC
      `).bind(u.id, u.id, u.id, u.id, u.id, u.id, u.id, u.id, u.id).all();
      return jsonRes({ ok: true, conversations: res.results || [] });
    }

    if (path === "/api/dm/messages" && request.method === "GET") {
      const u = await getAuthUser(request, env.DB);
      if (!u) return jsonRes({ ok: false, error: "Unauthorized" }, 401);
      const peerId = Number(url.searchParams.get("user_id") || 0);
      if (!peerId) return jsonRes({ ok: false, error: "Invalid user_id" }, 400);
      const res = await env.DB.prepare(`
        SELECT id, sender_id, receiver_id, content, image_data, created_at
        FROM dm_messages
        WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
        ORDER BY id ASC LIMIT 200
      `).bind(u.id, peerId, peerId, u.id).all();
      return jsonRes({ ok: true, messages: res.results || [] });
    }

    if (path === "/api/dm/messages" && request.method === "POST") {
      const u = await getAuthUser(request, env.DB);
      if (!u) return jsonRes({ ok: false, error: "Unauthorized" }, 401);
      let b;
      try { b = await request.json(); } catch (e) { return jsonRes({ ok: false, error: "تېروتنه" }, 400); }
      const receiverId = Number(b.receiver_id || 0);
      const content = String(b.content || "").trim().slice(0, 2000);
      const imageData = typeof b.image_data === "string" && b.image_data.startsWith("data:image/") && b.image_data.length < 1100000 ? b.image_data : "";
      if (!receiverId || receiverId === u.id || (!content && !imageData)) {
        return jsonRes({ ok: false, error: "پیغام یا ترلاسه کوونکی ناسم دی" }, 400);
      }
      const now = new Date().toISOString();
      await env.DB.prepare("INSERT INTO dm_messages (sender_id, receiver_id, content, image_data, created_at) VALUES (?, ?, ?, ?, ?)")
        .bind(u.id, receiverId, content, imageData || null, now).run();
      return jsonRes({ ok: true });
    }

    if (path === "/api/admin/dm-messages" && request.method === "GET") {
      const u = await getAuthUser(request, env.DB);
      if (!isAdminUser(u)) {
        return jsonRes({ ok: false, error: "یوازې ادمین ته اجازه شته" }, 403);
      }
      const allUsersRes = await env.DB.prepare(
        "SELECT id, display_name, phone, email, created_at FROM auth_users_v2 ORDER BY id DESC LIMIT 200"
      ).all();
      const usersList = allUsersRes.results || [];
      const todayStr = new Date().toISOString().slice(0, 10);
      const todayCount = usersList.filter(x => String(x.created_at || "").startsWith(todayStr)).length;

      const res = await env.DB.prepare(`
        SELECT
          m.id, m.content, m.image_data, m.created_at,
          s.display_name AS sender_name, s.phone AS sender_phone,
          r.display_name AS receiver_name, r.phone AS receiver_phone
        FROM dm_messages m
        JOIN auth_users_v2 s ON m.sender_id = s.id
        JOIN auth_users_v2 r ON m.receiver_id = r.id
        ORDER BY m.id DESC LIMIT 300
      `).all();

      return jsonRes({
        ok: true,
        today_users_count: todayCount,
        total_users_count: usersList.length,
        users: usersList,
        messages: res.results || []
      });
    }

    /* 4. Posts, Views, Likes & Comments */
    if (path.startsWith("/img/")) {
      const id = parseInt(path.slice(5), 10);
      if (!id) return new Response("Not found", { status: 404 });
      const row = await env.DB.prepare("SELECT data FROM images WHERE id = ?").bind(id).first();
      if (!row) return new Response("Not found", { status: 404 });
      const bin = atob(row.data);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, {
        headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=31536000, immutable" },
      });
    }

    if (path === "/api/posts") {
      const vk = String(url.searchParams.get("vk") || "").trim();
      const wantAll = url.searchParams.get("all") === "1";
      const reqKey = String(url.searchParams.get("key") || "");
      const isValidAdminKey = Boolean(wantAll && env.ADMIN_KEY && reqKey === env.ADMIN_KEY);
      const whereClause = isValidAdminKey ? "" : "WHERE COALESCE(p.approval_status, 'approved') = 'approved'";
      const { results } = await env.DB.prepare(`
        SELECT
          p.id, p.title, p.body, p.category, p.image_id, p.created_at,
          COALESCE(p.approval_status, 'approved') AS approval_status,
          COALESCE(v.views_count, 0) AS views_count,
          (SELECT COUNT(*) FROM post_likes l WHERE l.post_id = p.id) AS likes_count,
          (SELECT COUNT(*) FROM post_comments c WHERE c.post_id = p.id) AS comments_count,
          (SELECT CASE WHEN COUNT(*) > 0 THEN 1 ELSE 0 END FROM post_likes l2 WHERE l2.post_id = p.id AND l2.viewer_key = ?) AS liked_by_me
        FROM posts p
        LEFT JOIN post_views v ON v.post_id = p.id
        ${whereClause}
        ORDER BY p.id DESC LIMIT 100
      `).bind(vk).all();
      return Response.json(results);
    }

    if (path === "/api/posts/view" && request.method === "POST") {
      let b;
      try { b = await request.json(); } catch (e) { return jsonRes({ ok: false, error: "تېروتنه" }, 400); }
      const postId = Number(b.post_id || 0);
      if (!postId) return jsonRes({ ok: false, error: "Invalid post_id" }, 400);
      await env.DB.prepare(`
        INSERT INTO post_views (post_id, views_count) VALUES (?, 1)
        ON CONFLICT(post_id) DO UPDATE SET views_count = views_count + 1
      `).bind(postId).run();
      const row = await env.DB.prepare("SELECT views_count FROM post_views WHERE post_id = ?").bind(postId).first();
      return jsonRes({ ok: true, views_count: row ? Number(row.views_count || 0) : 1 });
    }

    if (path === "/api/posts/like" && request.method === "POST") {
      let b;
      try { b = await request.json(); } catch (e) { return jsonRes({ ok: false, error: "تېروتنه" }, 400); }
      const postId = Number(b.post_id || 0);
      const vk = String(b.viewer_key || "").trim().slice(0, 120);
      if (!postId || !vk) return jsonRes({ ok: false, error: "Invalid request" }, 400);

      const existing = await env.DB.prepare(
        "SELECT id FROM post_likes WHERE post_id = ? AND viewer_key = ?"
      ).bind(postId, vk).first();

      let liked = false;
      if (existing) {
        await env.DB.prepare("DELETE FROM post_likes WHERE id = ?").bind(existing.id).run();
        liked = false;
      } else {
        await env.DB.prepare(
          "INSERT INTO post_likes (post_id, viewer_key, created_at) VALUES (?, ?, ?)"
        ).bind(postId, vk, new Date().toISOString()).run();
        liked = true;
      }

      const cntRow = await env.DB.prepare("SELECT COUNT(*) AS cnt FROM post_likes WHERE post_id = ?").bind(postId).first();
      return jsonRes({ ok: true, liked, likes_count: cntRow ? Number(cntRow.cnt || 0) : 0 });
    }

    if (path === "/api/posts/comments" && request.method === "GET") {
      const postId = Number(url.searchParams.get("post_id") || 0);
      if (!postId) return jsonRes({ ok: false, error: "Invalid post_id" }, 400);
      const res = await env.DB.prepare(
        "SELECT id, post_id, author_name, comment_text, created_at FROM post_comments WHERE post_id = ? ORDER BY id ASC LIMIT 200"
      ).bind(postId).all();
      return jsonRes({ ok: true, comments: res.results || [] });
    }

    if (path === "/api/posts/comment" && request.method === "POST") {
      let b;
      try { b = await request.json(); } catch (e) { return jsonRes({ ok: false, error: "تېروتنه" }, 400); }
      const postId = Number(b.post_id || 0);
      const text = String(b.comment_text || "").trim().slice(0, 1000);
      const author = String(b.author_name || "لیدونکی").trim().slice(0, 50) || "لیدونکی";
      if (!postId || !text) return jsonRes({ ok: false, error: "کمینټ ولیکئ" }, 400);
      await env.DB.prepare(
        "INSERT INTO post_comments (post_id, author_name, comment_text, created_at) VALUES (?, ?, ?, ?)"
      ).bind(postId, author, text, new Date().toISOString()).run();
      return jsonRes({ ok: true });
    }

    if (path === "/api/add" && request.method === "POST") {
      const b = await request.json();
      const hasAdminKey = Boolean(env.ADMIN_KEY && b.key === env.ADMIN_KEY);
      const isUserSubmit = Boolean(b.user_submit);
      if (!hasAdminKey && !isUserSubmit) {
        return Response.json({ ok: false, error: "پټنوم غلط دی" }, { status: 401 });
      }
      const title = (b.title || "").trim();
      const body = (b.body || "").trim();
      if (!title || !body) return Response.json({ ok: false, error: "سرلیک او متن ولیکئ" }, { status: 400 });
      let imageId = null;
      if (b.image) {
        const prefix = "data:image/jpeg;base64,";
        if (typeof b.image !== "string" || !b.image.startsWith(prefix) || b.image.length > 1200000) {
          return Response.json({ ok: false, error: "عکس ډېر لوی دی" }, { status: 400 });
        }
        const r = await env.DB.prepare("INSERT INTO images (data) VALUES (?)")
          .bind(b.image.slice(prefix.length)).run();
        imageId = r.meta.last_row_id;
      }
      const statusVal = hasAdminKey ? "approved" : "pending";
      await env.DB.prepare("INSERT INTO posts (title, body, category, image_id, approval_status) VALUES (?, ?, ?, ?, ?)")
        .bind(title, body, (b.category || "").trim(), imageId, statusVal).run();
      return Response.json({ ok: true, pending: !hasAdminKey });
    }

    if (path === "/api/approve" && request.method === "POST") {
      const b = await request.json();
      if (!env.ADMIN_KEY || b.key !== env.ADMIN_KEY) {
        return Response.json({ ok: false, error: "پټنوم غلط دی" }, { status: 401 });
      }
      const postId = Number(b.id || 0);
      if (!postId) return Response.json({ ok: false, error: "Invalid id" }, 400);
      await env.DB.prepare("UPDATE posts SET approval_status = 'approved' WHERE id = ?").bind(postId).run();
      return Response.json({ ok: true });
    }

    if (path === "/api/delete" && request.method === "POST") {
      const b = await request.json();
      if (!env.ADMIN_KEY || b.key !== env.ADMIN_KEY) {
        return Response.json({ ok: false, error: "پټنوم غلط دی" }, { status: 401 });
      }
      const p = await env.DB.prepare("SELECT image_id FROM posts WHERE id = ?").bind(b.id).first();
      await env.DB.prepare("DELETE FROM posts WHERE id = ?").bind(b.id).run();
      if (p && p.image_id) {
        await env.DB.prepare("DELETE FROM images WHERE id = ?").bind(p.image_id).run();
      }
      return Response.json({ ok: true });
    }

    if (path === "/api/ai" && request.method === "POST") return handleAI(request, env);

    if (path === "/sw.js") {
      const swCode = `const CACHE_NAME = 'afghan-rehab-v1';
const STATIC_URLS = ['/', '/manifest.webmanifest', '/1796061114585.jpg'];
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(STATIC_URLS).catch(function() {});
    })
  );
  self.skipWaiting();
});
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME && k !== 'img-v1'; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});
self.addEventListener('fetch', function(event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  if (u.pathname.startsWith('/img/')) {
    event.respondWith(
      caches.open('img-v1').then(function(cache) {
        return cache.match(req).then(function(hit) {
          if (hit) return hit;
          return fetch(req).then(function(res) {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
          }).catch(function() { return hit; });
        });
      })
    );
    return;
  }
  event.respondWith(
    fetch(req).then(function(res) {
      if (res && res.ok && (u.pathname === '/' || u.pathname === '/api/posts')) {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(function(cache) { cache.put(req, clone); });
      }
      return res;
    }).catch(function() {
      return caches.match(req).then(function(cached) {
        if (cached) return cached;
        if (u.pathname === '/') return caches.match('/');
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      });
    })
  );
});`;
      return new Response(swCode, {
        headers: {
          "content-type": "application/javascript; charset=utf-8",
          "cache-control": "no-cache"
        }
      });
    }

    if (path === "/admin") return html(ADMIN);
    return html(PAGE);
  },
}; 
