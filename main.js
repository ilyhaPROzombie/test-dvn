/* ==========================================================================
   1. CONFIGURATION & TEMPORARY CLIENT DATA
   ========================================================================== */
const SITE_CONFIG = {
  phoneDisplay: "+998 71 000 00 00",
  phoneHref: "tel:+998710000000",
  spaces: ["terrace", "garden", "floors"],
  halls: [
    {
      id: "grand",
      seating: { ru: "до 90 гостей", uz: "90 kishigacha" },
      cocktail: { ru: "до 140 гостей", uz: "140 kishigacha" },
      name: { ru: "Большой зал", uz: "Katta zal" },
      desc: {
        ru: "Высокие потолки, сцена для живого звучания и отдельный вход.",
        uz: "Baland shiftlar, jonli musiqa sahnasi va alohida kirish qismi.",
      },
    },
    {
      id: "garden-pavilion",
      seating: { ru: "до 55 гостей", uz: "55 kishigacha" },
      cocktail: { ru: "до 85 гостей", uz: "85 kishigacha" },
      name: { ru: "Садовый павильон", uz: "Bog‘ pavilyoni" },
      desc: {
        ru: "Панорамное остекление с выходом в тихий зелёный двор.",
        uz: "Sokin yashil hovliga chiqadigan panoramali oynavand zal.",
      },
    },
    {
      id: "veranda",
      seating: { ru: "до 45 гостей", uz: "45 kishigacha" },
      cocktail: { ru: "до 70 гостей", uz: "70 kishigacha" },
      name: { ru: "Панорамная терраса", uz: "Panoramali terrasa" },
      desc: {
        ru: "Светлое пространство для дневных приёмов и летних ужинов.",
        uz: "Kunduzgi qabullar va yozgi kechki ovqatlar uchun yorug‘ makon.",
      },
    },
    {
      id: "second-floor",
      seating: { ru: "до 60 гостей", uz: "60 kishigacha" },
      cocktail: { ru: "до 90 гостей", uz: "90 kishigacha" },
      name: { ru: "Лаунж второго этажа", uz: "Ikkinchi qavat launji" },
      desc: {
        ru: "Приватный этаж с собственным баром и лаунж-посадкой.",
        uz: "O‘z bari va qulay launj o‘rindiqlariga ega yopiq qavat.",
      },
    },
  ],
  vipRooms: [
    {
      id: "vip-wine",
      name: { ru: "Винный кабинет", uz: "Vino kabineti" },
      capacity: { ru: "до 12 гостей", uz: "12 kishigacha" },
      desc: {
        ru: "Камерный зал рядом с винной коллекцией, персональный сомелье и полная звукоизоляция.",
        uz: "Vino kolleksiyasi yonidagi kamtarona zal, shaxsiy somelye va to‘liq shovqin izolyatsiyasi.",
      },
    },
    {
      id: "vip-fireplace",
      name: { ru: "Каминная гостиная", uz: "Kaminli mehmonxona" },
      capacity: { ru: "до 18 гостей", uz: "18 kishigacha" },
      desc: {
        ru: "Тёплый интерьер с отдельной сервисной зоной и экраном для закрытых презентаций.",
        uz: "Alohida xizmat zonasi va yopiq taqdimotlar uchun ekranli iliq interyer.",
      },
    },
    {
      id: "vip-garden",
      name: { ru: "Садовая ложа", uz: "Bog‘ lojasi" },
      capacity: { ru: "до 10 гостей", uz: "10 kishigacha" },
      desc: {
        ru: "Уединённая беседка в глубине сада с отдельным входом и индивидуальным обслуживанием.",
        uz: "Bog‘ ichkarisidagi alohida kirishli va shaxsiy xizmat ko‘rsatiladigan sokin shiypon.",
      },
    },
  ],
};

/* ==========================================================================
   2. BILINGUAL DICTIONARY (RU / UZ)
   ========================================================================== */
const TRANSLATIONS = {
  ru: {
    brand: { city: "ТАШКЕНТ" },
    nav: {
      menu: "Меню",
      about: "О ресторане",
      banquets: "Банкеты",
      contacts: "Контакты",
      book: "Забронировать",
    },
    hero: {
      metaLeft: "РЕСТОРАН И САД",
      metaRight: "ЕЖЕДНЕВНО 09:00 — 00:00",
      slogan:
        "Современная гастрономия, винная коллекция и тихий сад в центре города.",
      cta: "Забронировать стол",
      scroll: "Перейти к меню",
    },
    menu: {
      eyebrow: "ГАСТРОНОМИЯ",
      title: "Меню",
      lead: "Восемь авторских разделов — от неспешных завтраков на террасе до вечерних блюд на открытом огне и винной карты.",
      open: "Открыть",
      footnote:
        "* Позиции и цены носят ознакомительный характер и будут обновлены перед запуском.",
    },
    about: {
      eyebrow: "ПРОСТРАНСТВО",
      title: "О ресторане",
      lead: "Архитектура уединения: тенистый сад, всесезонная терраса и два этажа с разным ритмом вечера.",
      more: "Узнать подробнее",
      specAtmosphere: "АТМОСФЕРА",
      specCapacity: "ПОСАДКА",
      specFormat: "ФОРМАТ",
      drawerTitle: "Философия и архитектура",
      drawerLead:
        "Divan задуман как дом для неспешных встреч: натуральный камень, приглушённый тёплый свет, открытая кухня на углях и тихий внутренний сад.",
    },
    spaces: {
      terrace: {
        code: "TERRACE",
        title: "Терраса",
        tabMeta: "до 50 гостей",
        badge: "ВСЕСЕЗОННАЯ ПОСАДКА",
        atmosphere: "Свет и воздух",
        capacity: "до 50 гостей",
        format: "Завтраки и вечерний аперитив",
        short:
          "Панорамная терраса с раздвижным остеклением и мягким естественным светом. Утром здесь подают свежую выпечку и кофе, а вечером — вино и блюда с открытого гриля.",
        full: "Всесезонная панорамная терраса с раздвижным остеклением, мягким инфракрасным обогревом и видом на зелёный двор. Идеальна для завтраков и долгих летних вечеров.",
      },
      garden: {
        code: "GARDEN",
        title: "Сад",
        tabMeta: "до 65 гостей",
        badge: "ТИХИЙ ВНУТРЕННИЙ ДВОР",
        atmosphere: "Зелень и прохлада",
        capacity: "до 65 гостей",
        format: "Семейные ужины и встречи",
        short:
          "Скрытый от городской суеты сад с высокими деревьями, живыми травами и мягким вечерним освещением. Пространство для спокойных разговоров на свежем воздухе.",
        full: "Приватный внутренний двор в тени взрослых чинар и пряных трав. Камерная посадка, акустическая тишина и мягкая вечерняя подсветка дорожек.",
      },
      floors: {
        code: "TWO FLOORS",
        title: "Два этажа",
        tabMeta: "до 135 гостей",
        badge: "2 УРОВНЯ ПОСАДКИ",
        atmosphere: "Архитектурный комфорт",
        capacity: "до 135 гостей",
        format: "Основной зал и лаунж",
        short:
          "Два уровня с разными сценариями вечера: на первом — живая энергия открытой кухни и винного бара, на втором — приглушённый лаунж и приватные VIP-кабинеты.",
        full: "На первом этаже расположен основной зал с открытым грилем, баром и винной комнатой. Второй этаж отведён под спокойный лаунж, вечерние ужины и приватные VIP-кабинеты.",
      },
    },
    banquets: {
      eyebrow: "СОБЫТИЯ И ТОРЖЕСТВА",
      title: "Банкеты",
      lead: "Камерные ужины, деловые приёмы и частные торжества с индивидуальным меню, флористикой и отдельным сервисом.",
      cta: "Отправить заявку",
      seatingLabel: "БАНКЕТ",
      cocktailLabel: "ФУРШЕТ",
      selectHall: "Запросить дату",
      vipEyebrow: "ПРИВАТНОСТЬ",
      vipTitle: "VIP-пространства",
      vipAction: "Забронировать комнату",
    },
    footer: {
      tagline: "Авторская гастрономия, винная карта и садовая терраса.",
      phoneLabel: "ТЕЛЕФОН",
      bookingNote: "Резерв столов и банкетов",
      hoursLabel: "РЕЖИМ РАБОТЫ",
      hoursValue: "Ежедневно, 09:00 — 00:00",
      breakfastNote: "Завтраки с 09:00 до 12:30",
      addressLabel: "АДРЕС",
      addressValue: "Ташкент, ул. Амира Темура, 107Б",
      parkingNote: "Собственная парковка и валет-сервис",
      tgManager: "Telegram-менеджер",
      tgChannel: "Telegram-канал",
      copy: "© 2026 DIVAN. Временные демонстрационные данные.",
      toTop: "Наверх",
    },
    booking: {
      eyebrow: "РЕЗЕРВ СТОЛА",
      title: "Забронировать стол",
      submit: "Подтвердить бронь",
      success:
        "Заявка на бронирование стола принята. Менеджер свяжется с вами в ближайшее время.",
    },
    banquetForm: {
      title: "Заявка на банкет",
      hall: "Зал или VIP-пространство",
      placeholder: "Формат (банкет, фуршет, деловой ужин), пожелания по меню",
      success:
        "Заявка на банкет отправлена. Банкетный менеджер свяжется с вами для уточнения деталей.",
    },
    form: {
      name: "Имя",
      namePlaceholder: "Как к вам обращаться",
      phone: "Телефон",
      date: "Дата",
      time: "Время",
      guests: "Гости",
      zone: "Зона посадки",
      comment: "Пожелания",
      commentPlaceholder: "Повод, предпочтения по столику или аллергии",
    },
    zones: {
      main: "Основной зал",
      lounge: "Второй этаж / Лаунж",
    },
  },
  uz: {
    brand: { city: "TOSHKENT" },
    nav: {
      menu: "Menyu",
      about: "Restoran haqida",
      banquets: "Banketlar",
      contacts: "Aloqa",
      book: "Band qilish",
    },
    hero: {
      metaLeft: "RESTORAN VA BOG‘",
      metaRight: "HAR KUNI 09:00 — 00:00",
      slogan:
        "Zamonaviy gastronomiya, vino kolleksiyasi va shahar markazidagi sokin bog‘.",
      cta: "Stol band qilish",
      scroll: "Menyuga o‘tish",
    },
    menu: {
      eyebrow: "GASTRONOMIYA",
      title: "Menyu",
      lead: "Sakkiz mualliflik bo‘limi — terrasadagi sokin nonushtalardan tortib ochiq olovdagi kechki taomlar va vino xaritasigacha.",
      open: "Ochish",
      footnote:
        "* Taomlar va narxlar tanishish uchun berilgan bo‘lib, ochilish oldidan yangilanadi.",
    },
    about: {
      eyebrow: "MAKON",
      title: "Restoran haqida",
      lead: "Sokinlik me’morchiligi: salqin bog‘, barcha mavsumlarga mos terrasa va turlicha muhitdagi ikki qavat.",
      more: "Batafsil ma’lumot",
      specAtmosphere: "MUHIT",
      specCapacity: "SIG‘IM",
      specFormat: "FORMAT",
      drawerTitle: "Falsafa va me’morchilik",
      drawerLead:
        "Divan shoshilmasdan uchrashish uchun yaratilgan: tabiiy tosh, iliq yorug‘lik, ko‘mirli ochiq oshxona va sokin ichki bog‘.",
    },
    spaces: {
      terrace: {
        code: "TERRACE",
        title: "Terrasa",
        tabMeta: "50 kishigacha",
        badge: "BARCHA MAVSUMLAR UCHUN",
        atmosphere: "Yorug‘lik va havo",
        capacity: "50 kishigacha",
        format: "Nonushta va kechki aperitiv",
        short:
          "Suriladigan oynali va tabiiy yorug‘likka boy panoramali terrasa. Ertalab yangi pishiriqlar va qahva, kechqurun esa vino hamda gril taomlari tortiladi.",
        full: "Suriladigan oynavand tizimli, iliq isitishga ega va yashil hovliga qaragan barcha mavsumlarga mos terrasa. Nonushta va yozgi oqshomlar uchun ideal.",
      },
      garden: {
        code: "GARDEN",
        title: "Bog‘",
        tabMeta: "65 kishigacha",
        badge: "SOKIN ICHKI HOVLI",
        atmosphere: "Yashillik va salqinlik",
        capacity: "65 kishigacha",
        format: "Oilaviy kechki ovqatlar",
        short:
          "Shahar shovqinidan yiroq, baland daraxtlar va mayin kechki chiroqlar bilan bezatilgan bog‘. Ochiq havoda xotirjam suhbatlar uchun makon.",
        full: "Azim chinorlar va xushbo‘y o‘tlar soyasidagi yopiq ichki hovli. Kamtarona o‘rindiqlar, sokin akustika va mayin yoritilgan yo‘laklar.",
      },
      floors: {
        code: "TWO FLOORS",
        title: "Ikki qavat",
        tabMeta: "135 kishigacha",
        badge: "2 QAVATLI ZAL",
        atmosphere: "Me’moriy qulaylik",
        capacity: "135 kishigacha",
        format: "Asosiy zal va launj",
        short:
          "Ikki xil kechki muhit: birinchi qavatda ochiq oshxona va vino bari, ikkinchi qavatda esa sokin launj hamda yopiq VIP-kabinetlar joylashgan.",
        full: "Birinchi qavatda ochiq gril, bar va vino xonasiga ega asosiy zal joylashgan. Ikkinchi qavat sokin launj, kechki ovqatlar va yopiq VIP-xonalar uchun ajratilgan.",
      },
    },
    banquets: {
      eyebrow: "TADBIRLAR VA MAROSIMLAR",
      title: "Banketlar",
      lead: "Individual menyu, floristika va alohida xizmat ko‘rsatish bilan oilaviy tantanalar, ishbilarmonlik uchrashuvlari va yopiq kechalar.",
      cta: "Ariza yuborish",
      seatingLabel: "BANKET",
      cocktailLabel: "FURSHET",
      selectHall: "Sanani so‘rash",
      vipEyebrow: "MAXFIYLIK",
      vipTitle: "VIP-makonlar",
      vipAction: "Xonani band qilish",
    },
    footer: {
      tagline: "Mualliflik gastronomiyasi, vino xaritasi va bog‘ terrasasi.",
      phoneLabel: "TELEFON",
      bookingNote: "Stol va banket band qilish",
      hoursLabel: "ISH VAQTI",
      hoursValue: "Har kuni, 09:00 — 00:00",
      breakfastNote: "Nonushtalar 09:00 dan 12:30 gacha",
      addressLabel: "MANZIL",
      addressValue: "Toshkent, Amir Temur ko‘chasi, 107B",
      parkingNote: "Shaxsiy avtoturargoh va valet-servis",
      tgManager: "Telegram-menejer",
      tgChannel: "Telegram-kanal",
      copy: "© 2026 DIVAN. Vaqtinchalik namoyish ma’lumotlari.",
      toTop: "Yuqoriga",
    },
    booking: {
      eyebrow: "STOL BAND QILISH",
      title: "Stol band qilish",
      submit: "Band qilishni tasdiqlash",
      success:
        "Stol band qilish arizasi qabul qilindi. Menejer tez orada siz bilan bog‘lanadi.",
    },
    banquetForm: {
      title: "Banket uchun ariza",
      hall: "Zal yoki VIP-makon",
      placeholder:
        "Tadbir formati (banket, furshet, ishbilarmonlik uchrashuvi) va istaklar",
      success:
        "Banket arizasi yuborildi. Menejer tafsilotlarni aniqlashtirish uchun bog‘lanadi.",
    },
    form: {
      name: "Ism",
      namePlaceholder: "Ismingiz",
      phone: "Telefon",
      date: "Sana",
      time: "Vaqt",
      guests: "Mehmonlar",
      zone: "Zal tanlovi",
      comment: "Istaklar",
      commentPlaceholder:
        "Tadbir sababi, stol bo‘yicha istaklar yoki allergiya",
    },
    zones: {
      main: "Asosiy zal",
      lounge: "Ikkinchi qavat / Launj",
    },
  },
};

/* ==========================================================================
   3. MENU CATEGORIES & SAMPLE DISHES
   ========================================================================== */
const MENU_DATA = [
  {
    id: "breakfast",
    tag: "AM / 09:00",
    tint: "warm",
    title: { ru: "Завтраки", uz: "Nonushtalar" },
    desc: {
      ru: "Тёплая выпечка, яйца пашот и утренние сеты",
      uz: "Issiq pishiriqlar, pashot tuxumlari va tonggi setlar",
    },
    dishes: [
      {
        name: { ru: "Яйца Бенедикт с лососем", uz: "Lososli Benedikt tuxumi" },
        desc: {
          ru: "Домашняя бриошь, слабосолёный лосось, соус голландез с юдзу",
          uz: "Uy briosh noni, kam tuzlangan losos, yudzu gollandez sousi",
        },
        price: "125 000 UZS",
        weight: "260 г",
      },
      {
        name: {
          ru: "Сырники из фермерского творога",
          uz: "Fermer tvorogidan sirniklar",
        },
        desc: {
          ru: "Крем из топлёной сметаны, свежая малина и фисташковая крошка",
          uz: "Qaymoqli krem, yangi malina va pista uvoqlari",
        },
        price: "92 000 UZS",
        weight: "240 г",
      },
      {
        name: {
          ru: "Тёплый круассан с трюфельным скрамблом",
          uz: "Tryufelli skrambl bilan kruassan",
        },
        desc: {
          ru: "Сливочный круассан, выдержанный пармезан, зелёный лук",
          uz: "Sariyog‘li kruassan, parmezan pishlog‘i va ko‘k piyoz",
        },
        price: "108 000 UZS",
        weight: "210 г",
      },
    ],
  },
  {
    id: "lunch",
    tag: "MD / 12:30",
    tint: "olive",
    title: { ru: "Обеды", uz: "Tushliklar" },
    desc: {
      ru: "Супы, тёплые салаты и сбалансированные блюда дня",
      uz: "Sho‘rvalar, iliq salatlar va kunning muvozanatli taomlari",
    },
    dishes: [
      {
        name: {
          ru: "Крем-суп из запечённой тыквы",
          uz: "Pishirilgan qovoqli krem-sho‘rva",
        },
        desc: {
          ru: "Копчёная страчателла, тыквенные семечки и трюфельное масло",
          uz: "Dudlangan strachatella, qovoq urug‘i va tryufel yog‘i",
        },
        price: "78 000 UZS",
        weight: "300 г",
      },
      {
        name: {
          ru: "Тёплый салат с говядиной су-вид",
          uz: "Su-vid mol go‘shtli iliq salat",
        },
        desc: {
          ru: "Микс салатов, печёный перец, горчично-медовая заправка",
          uz: "Salat barglari, pishirilgan bulg‘or qalampiri, xantal-asalli sous",
        },
        price: "138 000 UZS",
        weight: "270 г",
      },
      {
        name: {
          ru: "Куриное филе с пюре из сельдерея",
          uz: "Selderey pyureli tovuq filesi",
        },
        desc: {
          ru: "Соус демиглас, припущенный шпинат и травяное масло",
          uz: "Demiglas sousi, dimlangan ismaloq va ko‘katli yog‘",
        },
        price: "124 000 UZS",
        weight: "290 г",
      },
    ],
  },
  {
    id: "main",
    tag: "PM / FIRE",
    tint: "crimson",
    title: { ru: "Основное", uz: "Asosiy taomlar" },
    desc: {
      ru: "Отрубы на углях, рыба, томлёное мясо и казан",
      uz: "Ko‘mirda pishirilgan go‘sht, baliq va qozon taomlari",
    },
    dishes: [
      {
        name: {
          ru: "Стейк Рибай Прайм на углях",
          uz: "Ko‘mirda pishirilgan Ribay Praym steyki",
        },
        desc: {
          ru: "Перечный соус, запечённый чеснок и веточка розмарина",
          uz: "Murchli sous, pishirilgan sarimsoq va rozmarin",
        },
        price: "385 000 UZS",
        weight: "320 г",
      },
      {
        name: {
          ru: "Томлёная лопатка ягнёнка",
          uz: "Dimlab pishirilgan qo‘zi kurak go‘shti",
        },
        desc: {
          ru: "12 часов томления, картофельный гратен и соус из граната",
          uz: "12 soatlik dimlash, kartoshka grateni va anor sousi",
        },
        price: "245 000 UZS",
        weight: "350 г",
      },
      {
        name: { ru: "Филе дикого сибаса", uz: "Yovvoyi sibas filesi" },
        desc: {
          ru: "Пюре из цветной капусты, спаржа и соус шампань",
          uz: "Gulkaram pyuresi, sparja va shampan sousi",
        },
        price: "268 000 UZS",
        weight: "280 г",
      },
    ],
  },
  {
    id: "kids",
    tag: "JR / PURE",
    tint: "sand",
    title: { ru: "Детское меню", uz: "Bolalar menyusi" },
    desc: {
      ru: "Спокойные вкусы из свежих фермерских продуктов",
      uz: "Yangi fermer mahsulotlaridan tayyorlangan yumshoq ta’mlar",
    },
    dishes: [
      {
        name: {
          ru: "Куриный бульон с домашней лапшой",
          uz: "Uy ugrali tovuq sho‘rvasi",
        },
        desc: {
          ru: "Перепелиное яйцо, нежная куриная грудка, морковь",
          uz: "Bedana tuxumi, yumshoq tovuq go‘shti va sabzi",
        },
        price: "54 000 UZS",
        weight: "250 г",
      },
      {
        name: {
          ru: "Мини-котлеты из индейки с пюре",
          uz: "Pyureli kurka mini-kotletlari",
        },
        desc: {
          ru: "Воздушное картофельное пюре и свежие огурцы",
          uz: "Mayin kartoshka pyuresi va yangi bodring",
        },
        price: "76 000 UZS",
        weight: "220 г",
      },
      {
        name: {
          ru: "Оладьи с ягодами и мёдом",
          uz: "Mevali va asalli quymoqlar",
        },
        desc: {
          ru: "Тёплые домашние оладьи, сезонные ягоды, цветочный мёд",
          uz: "Issiq uy quymoqlari, mavsumiy rezavorlar va asal",
        },
        price: "62 000 UZS",
        weight: "180 г",
      },
    ],
  },
  {
    id: "desserts",
    tag: "PATISSERIE",
    tint: "amber",
    title: { ru: "Десерты", uz: "Desertlar" },
    desc: {
      ru: "Авторская кондитерская, тарты и тёплые десерты",
      uz: "Mualliflik qandolatchiligi, tartlar va issiq desertlar",
    },
    dishes: [
      {
        name: { ru: "Фисташковый тарт с малиной", uz: "Malinali pista tarti" },
        desc: {
          ru: "Песочное сабле, крем из иранской фисташки, свежие ягоды",
          uz: "Qarsildoq sable, Eron pistasi kremi va yangi malina",
        },
        price: "88 000 UZS",
        weight: "140 г",
      },
      {
        name: {
          ru: "Медовик с гречишным мороженым",
          uz: "Grechixa muzqaymoqli medovik",
        },
        desc: {
          ru: "Тонкие медовые коржи, сметанный крем и хрустящие соты",
          uz: "Yupqa asalli qatlamlar, qaymoqli krem va asalari mumi",
        },
        price: "82 000 UZS",
        weight: "160 г",
      },
      {
        name: { ru: "Шоколадный фондан", uz: "Shokoladli fondan" },
        desc: {
          ru: "Тёмный бельгийский шоколад 70% и шарик мадагаскарской ванили",
          uz: "70% Belgiya qora shokoladi va Madagaskar vanil muzqaymog‘i",
        },
        price: "95 000 UZS",
        weight: "150 г",
      },
    ],
  },
  {
    id: "bar",
    tag: "NIGHT / BAR",
    tint: "smoke",
    title: { ru: "Бар", uz: "Bar" },
    desc: {
      ru: "Авторские коктейли, классика и безалкогольные миксы",
      uz: "Mualliflik kokteyllari, klassika va alkogolsiz mikslar",
    },
    dishes: [
      {
        name: { ru: "Divan Negroni", uz: "Divan Negroni" },
        desc: {
          ru: "Сухой джин, красный вермут, биттер, инфьюз из сушёного инжира",
          uz: "Quruq jin, qizil vermut, bitter va quritilgan anjir infyuzi",
        },
        price: "115 000 UZS",
        weight: "120 мл",
      },
      {
        name: { ru: "Smoky Saffron Sour", uz: "Smoky Saffron Sour" },
        desc: {
          ru: "Выдержанный бурбон, шафрановый сироп, лимон, ноты дыма",
          uz: "Burbon, za’faron siropi, limon va tutun ifori",
        },
        price: "125 000 UZS",
        weight: "130 мл",
      },
      {
        name: { ru: "Garden Spritz 0%", uz: "Garden Spritz 0%" },
        desc: {
          ru: "Безалкогольный аперитив, базилик, зелёное яблоко, тоник",
          uz: "Alkogolsiz aperitiv, rayhon, yashil olma va tonik",
        },
        price: "72 000 UZS",
        weight: "220 мл",
      },
    ],
  },
  {
    id: "wine",
    tag: "CELLAR / SOMM",
    tint: "bordeaux",
    title: { ru: "Винная карта", uz: "Vino xaritasi" },
    desc: {
      ru: "Старый и Новый Свет, игристые дома и редкие урожаи",
      uz: "Eski va Yangi Dunyo vinolari, shampanlar va nodir hosillar",
    },
    dishes: [
      {
        name: {
          ru: "Billecart-Salmon Brut Réserve",
          uz: "Billecart-Salmon Brut Réserve",
        },
        desc: {
          ru: "Шампань, Франция · по бокалам и в бутылке",
          uz: "Shampan, Fransiya · bokalda va shishada",
        },
        price: "210 000 UZS",
        weight: "125 мл",
      },
      {
        name: {
          ru: "Chablis Premier Cru, Domaine Laroche",
          uz: "Chablis Premier Cru, Domaine Laroche",
        },
        desc: {
          ru: "Бургундия, Франция · белое сухое, минеральный профиль",
          uz: "Burgundiya, Fransiya · oq quruq, mineral ta’m",
        },
        price: "165 000 UZS",
        weight: "150 мл",
      },
      {
        name: {
          ru: "Tignanello, Marchesi Antinori",
          uz: "Tignanello, Marchesi Antinori",
        },
        desc: {
          ru: "Тоскана, Италия · красное сухое, выдержка в дубе",
          uz: "Toskana, Italiya · qizil quruq, eman bochkada saqlangan",
        },
        price: "280 000 UZS",
        weight: "150 мл",
      },
    ],
  },
  {
    id: "tea",
    tag: "TEA & ROAST",
    tint: "warm",
    title: { ru: "Чай и кофе", uz: "Choy va qahva" },
    desc: {
      ru: "Спешелти-обжарка, листовые чаи и восточные сборы",
      uz: "Speshelti qahva, bargli choylar va sharqona damlamalar",
    },
    dishes: [
      {
        name: {
          ru: "Фильтр-кофе Эфиопия Гуджи",
          uz: "Efiopiya Guji filtr-qahvasi",
        },
        desc: {
          ru: "Ноты жасмина, белого персика и бергамота",
          uz: "Yasmin, oq shaftoli va bergamot iforlari",
        },
        price: "48 000 UZS",
        weight: "220 мл",
      },
      {
        name: {
          ru: "Травяной сбор «Сад Divan»",
          uz: "«Divan Bog‘i» o‘tli choyi",
        },
        desc: {
          ru: "Горный чабрец, сушёный абрикос, мята и лепестки розы",
          uz: "Tog‘ kiyiko‘ti, quritilgan o‘rik, yalpiz va atirgul yaproqlari",
        },
        price: "68 000 UZS",
        weight: "600 мл",
      },
      {
        name: {
          ru: "Тайваньский улун Дун Дин",
          uz: "Tayvan Dun Din ulun choyi",
        },
        desc: {
          ru: "Мягкий карамельно-цветочный вкус, подача в стеклянном чайнике",
          uz: "Mayin karamel-gulli ta’m, shisha choynakda tortiladi",
        },
        price: "76 000 UZS",
        weight: "500 мл",
      },
    ],
  },
];

/* ==========================================================================
   4. MINIMALIST LINE-ART SVG LIBRARY (ZERO EXTERNAL IMAGES)
   ========================================================================== */
const MENU_SVGS = {
  breakfast: `
    <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="66" cy="64" rx="44" ry="26" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <ellipse cx="66" cy="64" rx="28" ry="16" stroke="var(--svg-stroke)" stroke-width="1.2" opacity="0.7"/>
      <ellipse cx="66" cy="61" rx="14" ry="9" stroke="var(--svg-stroke)" stroke-width="1.4"/>
      <circle cx="67" cy="61" r="5" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <path d="M36 74c8-6 20-5 26 2-8 4-18 4-26-2z" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <path d="M122 52h28v15c0 8-6 14-14 14s-14-6-14-14V52z" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <path d="M150 56h5a5 5 0 0 1 0 10h-5" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <ellipse cx="136" cy="84" rx="20" ry="4" stroke="var(--svg-stroke)" stroke-width="1.2" opacity="0.6"/>
      <path d="M131 44c0-5 3-6 3-11M140 44c0-5 3-6 3-11" stroke="var(--svg-accent)" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
  lunch: `
    <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="82" cy="52" rx="42" ry="14" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <ellipse cx="82" cy="52" rx="30" ry="9" stroke="var(--svg-accent)" stroke-width="1.3"/>
      <path d="M40 52c0 24 18 36 42 36s42-12 42-36" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <path d="M68 88h28" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M70 30c0-6 3-7 3-12M82 28c0-6 3-7 3-12M94 30c0-6 3-7 3-12" stroke="var(--svg-accent)" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="144" cy="54" rx="8" ry="11" stroke="var(--svg-stroke)" stroke-width="1.4"/>
      <line x1="142" y1="65" x2="134" y2="92" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  main: `
    <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="60" rx="46" ry="28" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <path d="M62 58c4-12 20-16 36-13 14 3 22 10 18 20-4 11-22 15-38 11-13-3-19-10-16-18z" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <path d="M74 53l10 15M86 50l10 17M98 51l8 14" stroke="var(--svg-stroke)" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
      <path d="M24 34v52M20 34v14a4 4 0 0 0 8 0V34" stroke="var(--svg-stroke)" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M156 34v52M156 34c5 4 6 14 0 24" stroke="var(--svg-stroke)" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
  kids: `
    <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="76" cy="76" rx="40" ry="12" stroke="var(--svg-stroke)" stroke-width="1.4" fill="var(--svg-fill)"/>
      <ellipse cx="76" cy="68" rx="28" ry="8" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <ellipse cx="76" cy="59" rx="26" ry="7.5" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <ellipse cx="76" cy="50" rx="23" ry="6.5" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <circle cx="71" cy="43" r="4" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <circle cx="80" cy="42" r="4.5" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <path d="M128 46h22l-3 36h-16l-3-36z" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <path d="M139 46l6-18h8" stroke="var(--svg-accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  desserts: `
    <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M58 68L116 48v24H58v-4z" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linejoin="round" fill="var(--svg-fill)"/>
      <path d="M58 68l28-28 30 8" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="66" y1="64" x2="116" y2="56" stroke="var(--svg-accent)" stroke-width="1.3"/>
      <circle cx="96" cy="41" r="5" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <path d="M44 74h92" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M90 74v16M70 90h40" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  bar: `
    <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M44 30h46L67 60 44 30z" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linejoin="round" fill="var(--svg-fill)"/>
      <line x1="67" y1="60" x2="67" y2="88" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <line x1="53" y1="88" x2="81" y2="88" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="62" y1="45" x2="84" y2="23" stroke="var(--svg-accent)" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="71" cy="36" r="4" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <rect x="108" y="48" width="32" height="40" rx="3" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <rect x="116" y="62" width="16" height="16" rx="2" stroke="var(--svg-accent)" stroke-width="1.3"/>
      <line x1="108" y1="60" x2="140" y2="60" stroke="var(--svg-stroke)" stroke-width="1.2" opacity="0.6"/>
    </svg>`,
  wine: `
    <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M62 20h10v16l8 12v42H54V48l8-12V20z" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linejoin="round" fill="var(--svg-fill)"/>
      <rect x="57" y="56" width="20" height="18" stroke="var(--svg-accent)" stroke-width="1.3"/>
      <path d="M106 38h28l-2 18c-1 8-6 13-12 13s-11-5-12-13l-2-18z" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <path d="M108 54h24" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <line x1="120" y1="69" x2="120" y2="90" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <line x1="108" y1="90" x2="132" y2="90" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  tea: `
    <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M48 48c0-10 11-16 24-16s24 6 24 16v14c0 12-10 20-24 20s-24-8-24-20V48z" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <path d="M62 32c0-4 4-6 10-6s10 2 10 6" stroke="var(--svg-accent)" stroke-width="1.4"/>
      <path d="M48 50c-10 0-14 6-14 13s6 12 14 12" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <path d="M96 52l16-8" stroke="var(--svg-stroke)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M112 46c6 8 8 18 8 24" stroke="var(--svg-accent)" stroke-width="1.3" stroke-dasharray="3 3" stroke-linecap="round"/>
      <path d="M110 70h26v6c0 7-6 12-13 12s-13-5-13-12v-6z" stroke="var(--svg-stroke)" stroke-width="1.5" fill="var(--svg-fill)"/>
      <line x1="106" y1="90" x2="140" y2="90" stroke="var(--svg-stroke)" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,
};

const SPACE_SVGS = {
  terrace: `
    <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="24" y1="34" x2="336" y2="34" stroke="var(--svg-stroke)" stroke-width="1.4"/>
      <line x1="48" y1="34" x2="48" y2="162" stroke="var(--svg-stroke)" stroke-width="1.3" opacity="0.7"/>
      <line x1="312" y1="34" x2="312" y2="162" stroke="var(--svg-stroke)" stroke-width="1.3" opacity="0.7"/>
      <path d="M90 162V92a90 90 0 0 1 180 0v70" stroke="var(--svg-accent)" stroke-width="1.2" opacity="0.65"/>
      <line x1="142" y1="120" x2="218" y2="120" stroke="var(--svg-stroke)" stroke-width="1.6"/>
      <line x1="180" y1="120" x2="180" y2="162" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <line x1="160" y1="162" x2="200" y2="162" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <path d="M118 112v50M118 136h20v26" stroke="var(--svg-stroke)" stroke-width="1.3"/>
      <path d="M242 112v50M242 136h-20v26" stroke="var(--svg-stroke)" stroke-width="1.3"/>
      <circle cx="180" cy="70" r="14" stroke="var(--svg-accent)" stroke-width="1.3"/>
      <line x1="180" y1="34" x2="180" y2="56" stroke="var(--svg-accent)" stroke-width="1.2"/>
      <line x1="20" y1="162" x2="340" y2="162" stroke="var(--svg-stroke)" stroke-width="1.3" opacity="0.6"/>
    </svg>`,
  garden: `
    <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M116 162V104" stroke="var(--svg-stroke)" stroke-width="1.6"/>
      <path d="M116 122l-24-22M116 112l26-24" stroke="var(--svg-stroke)" stroke-width="1.3"/>
      <circle cx="116" cy="74" r="38" stroke="var(--svg-accent)" stroke-width="1.4" fill="var(--svg-fill)"/>
      <circle cx="82" cy="88" r="22" stroke="var(--svg-stroke)" stroke-width="1.2" opacity="0.7"/>
      <circle cx="152" cy="86" r="24" stroke="var(--svg-stroke)" stroke-width="1.2" opacity="0.7"/>
      <path d="M214 162V124h68v38" stroke="var(--svg-stroke)" stroke-width="1.4"/>
      <line x1="204" y1="124" x2="292" y2="124" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <circle cx="248" cy="108" r="6" stroke="var(--svg-accent)" stroke-width="1.3"/>
      <line x1="248" y1="114" x2="248" y2="124" stroke="var(--svg-accent)" stroke-width="1.3"/>
      <path d="M168 162c12-12 24-12 36 0" stroke="var(--svg-accent)" stroke-width="1.2" opacity="0.7"/>
      <line x1="24" y1="162" x2="336" y2="162" stroke="var(--svg-stroke)" stroke-width="1.3" opacity="0.6"/>
    </svg>`,
  floors: `
    <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="44" y="34" width="272" height="128" stroke="var(--svg-stroke)" stroke-width="1.4"/>
      <line x1="44" y1="98" x2="316" y2="98" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <path d="M84 98V66a22 22 0 0 1 44 0v32" stroke="var(--svg-stroke)" stroke-width="1.3"/>
      <path d="M158 98V66a22 22 0 0 1 44 0v32" stroke="var(--svg-stroke)" stroke-width="1.3"/>
      <path d="M232 98V66a22 22 0 0 1 44 0v32" stroke="var(--svg-stroke)" stroke-width="1.3"/>
      <path d="M78 162v-22h28v-14h28v-14h28V98" stroke="var(--svg-accent)" stroke-width="1.4" stroke-linejoin="round"/>
      <line x1="208" y1="138" x2="274" y2="138" stroke="var(--svg-stroke)" stroke-width="1.4"/>
      <line x1="224" y1="138" x2="224" y2="162" stroke="var(--svg-stroke)" stroke-width="1.3"/>
      <line x1="258" y1="138" x2="258" y2="162" stroke="var(--svg-stroke)" stroke-width="1.3"/>
    </svg>`,
};

/* ==========================================================================
   5. APPLICATION STATE & STORAGE HELPERS
   ========================================================================== */
const state = {
  theme: "dark",
  lang: "ru",
  activeSpace: "terrace",
  activeMenuCat: "breakfast",
  openDrawer: null,
};

function safeStorageGet(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (err) {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    // Ignore storage restriction in private/sandboxed environments
  }
}

function getTranslation(path, lang = state.lang) {
  return (
    path
      .split(".")
      .reduce(
        (acc, part) => (acc ? acc[part] : undefined),
        TRANSLATIONS[lang],
      ) || ""
  );
}

/* ==========================================================================
6. CANVAS ENGINE (HERO LIGHT BEAMS + MOUSE FIREFLY)
   ========================================================================== */
const heroFx = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  dpr: 1,
  rafId: null,
  isVisible: true,
  pointerActive: false,
  lastPointerTime: 0,
  targetX: 0.68,
  targetY: 0.44,
  curX: 0.68,
  curY: 0.44,
  motes: [],
};

function initHeroMotes() {
  heroFx.motes = [];
  for (let i = 0; i < 20; i++) {
    heroFx.motes.push({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00016,
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    });
  }
}

function resizeHeroCanvas() {
  try {
    const canvas = heroFx.canvas;
    const heroEl = document.getElementById("hero");
    if (!canvas || !heroEl) return;

    const rect = heroEl.getBoundingClientRect();
    heroFx.dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroFx.width = Math.max(1, Math.floor(rect.width));
    heroFx.height = Math.max(1, Math.floor(rect.height));

    canvas.width = Math.floor(heroFx.width * heroFx.dpr);
    canvas.height = Math.floor(heroFx.height * heroFx.dpr);
    if (heroFx.ctx) {
      heroFx.ctx.setTransform(heroFx.dpr, 0, 0, heroFx.dpr, 0, 0);
    }
  } catch (err) {
    // Безопасный пропуск
  }
}

function drawHeroFrame(timestamp) {
  try {
    const ctx = heroFx.ctx;
    const w = heroFx.width;
    const h = heroFx.height;
    if (!ctx || !w || !h) return;

    const now = timestamp || performance.now();
    const tSec = now * 0.001;
    const isDark = state.theme === "dark";

    if (!heroFx.pointerActive || now - heroFx.lastPointerTime > 4200) {
      heroFx.targetX = 0.66 + Math.sin(tSec * 0.34) * 0.14;
      heroFx.targetY = 0.46 + Math.cos(tSec * 0.27) * 0.11;
    }

    heroFx.curX += (heroFx.targetX - heroFx.curX) * 0.08;
    heroFx.curY += (heroFx.targetY - heroFx.curY) * 0.08;

    const fx = heroFx.curX * w;
    const fy = heroFx.curY * h;

    // Базовый градиент Canvas в тон активной темы
    const baseGrad = ctx.createLinearGradient(0, 0, w, h);
    if (isDark) {
      baseGrad.addColorStop(0, "#09090B");
      baseGrad.addColorStop(0.55, "#120E0C");
      baseGrad.addColorStop(1, "#15100D");
    } else {
      baseGrad.addColorStop(0, "#F5F1EA");
      baseGrad.addColorStop(0.55, "#EFE8DC");
      baseGrad.addColorStop(1, "#E9E0D0");
    }
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // 1. Мягкие диагональные лучи света
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(-0.46);
    const diagSpan = Math.hypot(w, h);
    const shafts = isDark
      ? [
          { offset: -0.32, width: 0.22, color: "rgba(196, 164, 108, 0.044)" },
          { offset: 0.04, width: 0.26, color: "rgba(218, 184, 128, 0.064)" },
          { offset: 0.34, width: 0.18, color: "rgba(196, 164, 108, 0.048)" },
        ]
      : [
          { offset: -0.3, width: 0.24, color: "rgba(255, 253, 246, 0.46)" },
          { offset: 0.06, width: 0.28, color: "rgba(255, 253, 248, 0.58)" },
          { offset: 0.36, width: 0.2, color: "rgba(182, 148, 96, 0.10)" },
        ];

    for (let i = 0; i < shafts.length; i++) {
      const s = shafts[i];
      const x0 = (s.offset - s.width * 0.5) * diagSpan;
      const x1 = (s.offset + s.width * 0.5) * diagSpan;
      const grad = ctx.createLinearGradient(x0, 0, x1, 0);
      grad.addColorStop(0, "rgba(0, 0, 0, 0)");
      grad.addColorStop(0.5, s.color);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(x0, -diagSpan * 0.6, x1 - x0, diagSpan * 1.2);
    }
    ctx.restore();

    // 2. Тёплый винный отсвет в нижнем левом углу
    const cornerGrad = ctx.createRadialGradient(
      w * 0.14,
      h * 0.84,
      0,
      w * 0.14,
      h * 0.84,
      Math.max(w, h) * 0.55,
    );
    if (isDark) {
      cornerGrad.addColorStop(0, "rgba(158, 27, 36, 0.11)");
      cornerGrad.addColorStop(1, "rgba(158, 27, 36, 0)");
    } else {
      cornerGrad.addColorStop(0, "rgba(158, 27, 36, 0.045)");
      cornerGrad.addColorStop(1, "rgba(158, 27, 36, 0)");
    }
    ctx.fillStyle = cornerGrad;
    ctx.fillRect(0, 0, w, h);

    // 3. Интерактивный «светлячок» за курсором
    const pulse = 0.92 + Math.sin(tSec * 2.4) * 0.08;
    const outerRadius = Math.max(260, Math.min(w, h) * 0.48);
    const wideGlow = ctx.createRadialGradient(fx, fy, 0, fx, fy, outerRadius);
    if (isDark) {
      wideGlow.addColorStop(0, "rgba(226, 185, 116, " + (0.18 * pulse).toFixed(3) + ")");
      wideGlow.addColorStop(0.36, "rgba(196, 164, 108, " + (0.075 * pulse).toFixed(3) + ")");
      wideGlow.addColorStop(1, "rgba(196, 164, 108, 0)");
    } else {
      wideGlow.addColorStop(0, "rgba(208, 158, 74, " + (0.22 * pulse).toFixed(3) + ")");
      wideGlow.addColorStop(0.38, "rgba(182, 136, 62, " + (0.085 * pulse).toFixed(3) + ")");
      wideGlow.addColorStop(1, "rgba(182, 136, 62, 0)");
    }
    ctx.fillStyle = wideGlow;
    ctx.fillRect(0, 0, w, h);

    const coreHalo = ctx.createRadialGradient(fx, fy, 0, fx, fy, 42 * pulse);
    if (isDark) {
      coreHalo.addColorStop(0, "rgba(249, 232, 194, " + (0.42 * pulse).toFixed(3) + ")");
      coreHalo.addColorStop(0.35, "rgba(226, 185, 116, " + (0.18 * pulse).toFixed(3) + ")");
      coreHalo.addColorStop(1, "rgba(226, 185, 116, 0)");
    } else {
      coreHalo.addColorStop(0, "rgba(255, 245, 214, " + (0.65 * pulse).toFixed(3) + ")");
      coreHalo.addColorStop(0.38, "rgba(198, 144, 52, " + (0.24 * pulse).toFixed(3) + ")");
      coreHalo.addColorStop(1, "rgba(198, 144, 52, 0)");
    }
    ctx.fillStyle = coreHalo;
    ctx.beginPath();
    ctx.arc(fx, fy, 42 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isDark
      ? "rgba(252, 241, 216, " + (0.78 * pulse).toFixed(3) + ")"
      : "rgba(186, 130, 40, " + (0.72 * pulse).toFixed(3) + ")";
    ctx.beginPath();
    ctx.arc(fx, fy, 2.1, 0, Math.PI * 2);
    ctx.fill();

    // 4. Пылинки в воздухе, подсвечиваемые рядом со светлячком
    for (let i = 0; i < heroFx.motes.length; i++) {
      const m = heroFx.motes[i];
      m.x += m.vx;
      m.y += m.vy;
      if (m.y < -0.02) {
        m.y = 1.02;
        m.x = Math.random();
      }
      if (m.x < -0.02) m.x = 1.02;
      if (m.x > 1.02) m.x = -0.02;

      const mx = m.x * w;
      const my = m.y * h;
      const dist = Math.hypot(mx - fx, my - fy);
      const proximity = Math.max(0, 1 - dist / (outerRadius * 0.95));
      const twinkle = 0.55 + Math.sin(tSec * 1.8 + m.phase) * 0.45;
      const alpha = (0.06 + proximity * 0.42) * twinkle;

      ctx.fillStyle = isDark
        ? "rgba(236, 206, 152, " + alpha.toFixed(3) + ")"
        : "rgba(164, 122, 54, " + (alpha * 0.9).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(mx, my, m.r * (0.85 + proximity * 0.4), 0, Math.PI * 2);
      ctx.fill();
    }
  } catch (err) {
    // При ошибке остаётся CSS-фон
  }
}

function startHeroLoop() {
  const reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    drawHeroFrame(performance.now());
    return;
  }

  const tick = (ts) => {
    if (heroFx.isVisible) {
      drawHeroFrame(ts);
    }
    heroFx.rafId = window.requestAnimationFrame(tick);
  };

  if (heroFx.rafId) window.cancelAnimationFrame(heroFx.rafId);
  heroFx.rafId = window.requestAnimationFrame(tick);
}

function initHeroCanvas() {
  try {
    const canvas = document.getElementById("hero-canvas");
    const heroEl = document.getElementById("hero");
    if (!canvas || !heroEl) return;

    heroFx.canvas = canvas;
    heroFx.ctx = canvas.getContext("2d");
    initHeroMotes();
    resizeHeroCanvas();

    const updatePointer = (clientX, clientY) => {
      const rect = heroEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      if (clientY >= rect.top - 80 && clientY <= rect.bottom + 80) {
        heroFx.targetX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        heroFx.targetY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
        heroFx.pointerActive = true;
        heroFx.lastPointerTime = performance.now();
      }
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "mouse" || e.pointerType === "pen") {
          updatePointer(e.clientX, e.clientY);
        }
      },
      { passive: true },
    );

    heroEl.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches[0]) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true },
    );

    if ("IntersectionObserver" in window) {
      const visObs = new IntersectionObserver(
        (entries) => {
          if (entries[0]) heroFx.isVisible = entries[0].isIntersecting;
        },
        { threshold: 0.01 },
      );
      visObs.observe(heroEl);
    }

    window.addEventListener("resize", resizeHeroCanvas);

    drawHeroFrame(performance.now());
    startHeroLoop();
  } catch (err) {
    // Безопасный откат на CSS-фон
  }
}

/* ==========================================================================
   7. SECTION RENDERERS
   ========================================================================== */
function renderMenuGrid() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const openLabel = getTranslation("menu.open");

  grid.innerHTML = MENU_DATA.map(
    (cat) => `
    <button type="button" class="menu-card reveal" data-menu-cat="${cat.id}" data-photo-slot="menu-${cat.id}">
      <div class="menu-card-visual" data-tint="${cat.tint}">
        <span class="corner-mark corner-tl" aria-hidden="true"></span>
        <span class="corner-mark corner-br" aria-hidden="true"></span>
        <span class="menu-card-tag">${cat.tag}</span>
        <div class="menu-svg-wrap">${MENU_SVGS[cat.id]}</div>
      </div>
      <div class="menu-card-body">
        <h3 class="menu-card-title">${cat.title[state.lang]}</h3>
        <p class="menu-card-desc">${cat.desc[state.lang]}</p>
        <div class="menu-card-foot">
          <span>${openLabel}</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </button>
  `,
  ).join("");

  grid.querySelectorAll(".menu-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.activeMenuCat = card.dataset.menuCat;
      renderMenuDrawer();
      openDrawer("menu");
    });
  });

  observeReveals(grid);
}

function renderAboutSection() {
  const tabsWrap = document.getElementById("space-tabs");
  if (!tabsWrap) return;

  tabsWrap.innerHTML = SITE_CONFIG.spaces
    .map((key) => {
      const info = TRANSLATIONS[state.lang].spaces[key];
      const isActive = key === state.activeSpace;
      return `
      <button type="button" class="space-tab ${isActive ? "is-active" : ""}" role="tab" aria-selected="${isActive}" data-space="${key}">
        <span class="space-tab-title">${info.title}</span>
        <span class="space-tab-meta">${info.tabMeta}</span>
      </button>
    `;
    })
    .join("");

  tabsWrap.querySelectorAll(".space-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSpace = btn.dataset.space;
      renderAboutSection();
    });
  });

  const activeInfo = TRANSLATIONS[state.lang].spaces[state.activeSpace];
  const stage = document.getElementById("about-stage");
  if (stage) {
    stage.dataset.photoSlot = `about-${state.activeSpace}`;
    const spaceTints = { terrace: "warm", garden: "olive", floors: "amber" };
    const stageVisual = stage.querySelector(".stage-visual");
    if (stageVisual) {
      stageVisual.dataset.tint = spaceTints[state.activeSpace] || "warm";
    }
  }

  document.getElementById("about-space-desc").textContent = activeInfo.short;
  document.getElementById("about-space-code").textContent = activeInfo.code;
  document.getElementById("about-space-title").textContent = activeInfo.title;
  document.getElementById("about-space-badge").textContent = activeInfo.badge;
  document.getElementById("about-spec-atmosphere").textContent =
    activeInfo.atmosphere;
  document.getElementById("about-spec-capacity").textContent =
    activeInfo.capacity;
  document.getElementById("about-spec-format").textContent = activeInfo.format;
  document.getElementById("about-space-svg").innerHTML =
    SPACE_SVGS[state.activeSpace];
}

function renderBanquetsSection() {
  const ledger = document.getElementById("banquet-ledger");
  const vipGrid = document.getElementById("vip-grid");
  const hallSelect = document.getElementById("banquet-hall");
  if (!ledger || !vipGrid) return;

  const t = TRANSLATIONS[state.lang].banquets;

  ledger.innerHTML = SITE_CONFIG.halls
    .map(
      (hall) => `
    <div class="hall-row">
      <div class="hall-main">
        <h3 class="hall-name">${hall.name[state.lang]}</h3>
        <p class="hall-desc">${hall.desc[state.lang]}</p>
      </div>
      <div>
        <span class="hall-metric-label">${t.seatingLabel}</span>
        <span class="hall-metric-val">${hall.seating[state.lang]}</span>
      </div>
      <div>
        <span class="hall-metric-label">${t.cocktailLabel}</span>
        <span class="hall-metric-val">${hall.cocktail[state.lang]}</span>
      </div>
      <div class="hall-action">
        <button type="button" class="btn btn-hairline btn-sm" data-select-hall="${hall.id}">
          ${t.selectHall}
        </button>
      </div>
    </div>
  `,
    )
    .join("");

  vipGrid.innerHTML = SITE_CONFIG.vipRooms
    .map(
      (room) => `
    <article class="vip-card">
      <div>
        <div class="vip-card-top">
          <h4 class="vip-card-name">${room.name[state.lang]}</h4>
          <span class="vip-card-cap">${room.capacity[state.lang]}</span>
        </div>
        <p class="vip-card-desc">${room.desc[state.lang]}</p>
      </div>
      <button type="button" class="vip-card-action" data-select-hall="${room.id}">
        <span>${t.vipAction}</span>
        <span aria-hidden="true">→</span>
      </button>
    </article>
  `,
    )
    .join("");

  if (hallSelect) {
    const options = [...SITE_CONFIG.halls, ...SITE_CONFIG.vipRooms];
    hallSelect.innerHTML = options
      .map(
        (item) => `
      <option value="${item.id}">${item.name[state.lang]}</option>
    `,
      )
      .join("");
  }

  document.querySelectorAll("[data-select-hall]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (hallSelect) hallSelect.value = btn.dataset.selectHall;
      openDrawer("banquet");
    });
  });
}

/* ==========================================================================
   8. MENU DRAWER & INTERACTIVE CATEGORY SLIDER
   ========================================================================== */
function renderMenuDrawer() {
  const cat =
    MENU_DATA.find((item) => item.id === state.activeMenuCat) || MENU_DATA[0];
  const tagEl = document.getElementById("drawer-menu-tag");
  const titleEl = document.getElementById("drawer-menu-title");
  const tabsEl = document.getElementById("drawer-menu-tabs");
  const listEl = document.getElementById("drawer-dish-list");

  if (!cat || !tabsEl || !listEl) return;

  tagEl.textContent = cat.tag;
  titleEl.textContent = cat.title[state.lang];

  tabsEl.innerHTML = MENU_DATA.map((item) => {
    const active = item.id === cat.id;
    return `
      <button type="button" class="cat-pill ${active ? "is-active" : ""}" role="tab" aria-selected="${active}" data-slider-cat="${item.id}">
        ${item.title[state.lang]}
      </button>
    `;
  }).join("");

  listEl.innerHTML = cat.dishes
    .map(
      (dish) => `
    <div class="dish-item">
      <div>
        <h4 class="dish-name">${dish.name[state.lang]}</h4>
        <p class="dish-desc">${dish.desc[state.lang]}</p>
      </div>
      <div class="dish-meta">
        <span class="dish-price">${dish.price}</span>
        <span class="dish-weight">${dish.weight}</span>
      </div>
    </div>
  `,
    )
    .join("");

  centerActiveCategoryTab();
  updateSliderArrows();
}

function centerActiveCategoryTab() {
  const track = document.getElementById("drawer-menu-tabs");
  if (!track) return;
  const activeBtn = track.querySelector(".cat-pill.is-active");
  if (!activeBtn) return;

  const targetLeft =
    activeBtn.offsetLeft - (track.clientWidth - activeBtn.clientWidth) / 2;
  track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
}

function updateSliderArrows() {
  const track = document.getElementById("drawer-menu-tabs");
  const prevBtn = document.getElementById("cat-slider-prev");
  const nextBtn = document.getElementById("cat-slider-next");
  if (!track || !prevBtn || !nextBtn) return;

  const maxScroll = track.scrollWidth - track.clientWidth;
  prevBtn.disabled = track.scrollLeft <= 2;
  nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
}

function initCategorySlider() {
  const track = document.getElementById("drawer-menu-tabs");
  const prevBtn = document.getElementById("cat-slider-prev");
  const nextBtn = document.getElementById("cat-slider-next");
  if (!track || !prevBtn || !nextBtn) return;

  let isDown = false;
  let hasDragged = false;
  let startX = 0;
  let startScrollLeft = 0;

  prevBtn.addEventListener("click", () => {
    track.scrollBy({ left: -220, behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    track.scrollBy({ left: 220, behavior: "smooth" });
  });

  track.addEventListener("scroll", updateSliderArrows, { passive: true });

  track.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        track.scrollLeft += e.deltaY;
      }
    },
    { passive: false },
  );

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    hasDragged = false;
    startX = e.pageX;
    startScrollLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const delta = e.pageX - startX;
    if (Math.abs(delta) > 5) hasDragged = true;
    track.scrollLeft = startScrollLeft - delta;
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
  });

  track.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-pill");
    if (!btn) return;
    if (hasDragged) {
      e.preventDefault();
      hasDragged = false;
      return;
    }
    state.activeMenuCat = btn.dataset.sliderCat;
    renderMenuDrawer();
  });
}

/* ==========================================================================
   9. THEME & LANGUAGE SWITCHING
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  safeStorageSet("divan_theme", state.theme);
  drawHeroFrame(performance.now());
}

function applyLanguage(lang) {
  state.lang = lang === "uz" ? "uz" : "ru";
  document.documentElement.lang = state.lang;
  safeStorageSet("divan_lang", state.lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = getTranslation(el.dataset.i18n);
    if (value) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const value = getTranslation(el.dataset.i18nPlaceholder);
    if (value) el.setAttribute("placeholder", value);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === state.lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  renderMenuGrid();
  renderAboutSection();
  renderBanquetsSection();
  renderMenuDrawer();
}

/* ==========================================================================
   10. DRAWERS, MOBILE MENU, FORMS & TOAST
   ========================================================================== */
function openDrawer(name) {
  closeAllDrawers();
  closeMobileNav();

  const drawer = document.getElementById(`drawer-${name}`);
  const backdrop = document.getElementById("drawer-backdrop");
  if (!drawer || !backdrop) return;

  state.openDrawer = name;
  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");

  if (name === "menu") {
    setTimeout(() => {
      centerActiveCategoryTab();
      updateSliderArrows();
    }, 60);
  }
}

function closeAllDrawers() {
  const backdrop = document.getElementById("drawer-backdrop");
  if (backdrop) {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".drawer.is-open").forEach((drawer) => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  });

  state.openDrawer = null;
  document.body.classList.remove("is-locked");
}

function openMobileNav() {
  const nav = document.getElementById("mobile-nav");
  const burger = document.getElementById("burger-btn");
  if (!nav) return;
  nav.classList.add("is-open");
  nav.setAttribute("aria-hidden", "false");
  if (burger) burger.setAttribute("aria-expanded", "true");
  document.body.classList.add("is-locked");
}

function closeMobileNav() {
  const nav = document.getElementById("mobile-nav");
  const burger = document.getElementById("burger-btn");
  if (!nav) return;
  nav.classList.remove("is-open");
  nav.setAttribute("aria-hidden", "true");
  if (burger) burger.setAttribute("aria-expanded", "false");
  if (!state.openDrawer) document.body.classList.remove("is-locked");
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4200);
}

/* ==========================================================================
   11. SCROLL REVEALS & INITIALIZATION
   ========================================================================== */
let revealObserver = null;

function observeReveals(root = document) {
  if (!("IntersectionObserver" in window)) {
    root
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
  }

  root.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
    revealObserver.observe(el);
  });
}

function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function setDefaultDates() {
  const today = new Date().toISOString().split("T")[0];
  ["booking-date", "banquet-date"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) {
      input.min = today;
      input.value = today;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("js-reveal");

  const savedTheme = safeStorageGet("divan_theme", "dark");
  const savedLang = safeStorageGet("divan_lang", "ru");

  applyTheme(savedTheme);
  applyLanguage(savedLang);
  setDefaultDates();
  initHeaderScroll();
  initCategorySlider();
  initHeroCanvas();
  observeReveals(document);

  // Theme button
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
  }

  // Language buttons (desktop + mobile)
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Mobile navigation
  const burgerBtn = document.getElementById("burger-btn");
  const mobileClose = document.getElementById("mobile-nav-close");
  const mobileNav = document.getElementById("mobile-nav");

  if (burgerBtn) burgerBtn.addEventListener("click", openMobileNav);
  if (mobileClose) mobileClose.addEventListener("click", closeMobileNav);
  if (mobileNav) {
    mobileNav.addEventListener("click", (e) => {
      if (e.target === mobileNav) closeMobileNav();
    });
    mobileNav.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });
  }

  // Drawer open/close triggers
  document.querySelectorAll("[data-open-drawer]").forEach((trigger) => {
    trigger.addEventListener("click", () =>
      openDrawer(trigger.dataset.openDrawer),
    );
  });

  document.querySelectorAll("[data-close-drawer]").forEach((btn) => {
    btn.addEventListener("click", closeAllDrawers);
  });

  const backdrop = document.getElementById("drawer-backdrop");
  if (backdrop) backdrop.addEventListener("click", closeAllDrawers);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDrawers();
      closeMobileNav();
    }
  });

  // Scroll to top
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Form submissions
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      bookingForm.reset();
      setDefaultDates();
      closeAllDrawers();
      showToast(getTranslation("booking.success"));
    });
  }

  const banquetForm = document.getElementById("banquet-form");
  if (banquetForm) {
    banquetForm.addEventListener("submit", (e) => {
      e.preventDefault();
      banquetForm.reset();
      setDefaultDates();
      closeAllDrawers();
      showToast(getTranslation("banquetForm.success"));
    });
  }
});
