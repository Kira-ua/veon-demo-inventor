// Контакти INVENTOR — тільки з veon/client.json: company.contacts.phones, company.contacts.messengers,
// company.locations_phones, company.contacts.addresses[0], socials (status confirmed).

export interface Phone {
  display: string;
  tel: string; // E.164 без пробілів
}

export interface School {
  address: string;
  phones: Phone[];
  note?: string;
}

export interface City {
  id: string;
  name: string;
  /** назва міста в місцевому відмінку: «у Києві» */
  inName: string;
  schools: School[];
  extra?: { label: string; href: string };
}

const p = (display: string): Phone => {
  const digits = display.replace(/\D/g, "");
  const national = digits.startsWith("380") ? digits.slice(3) : digits.replace(/^0/, "");
  return { display, tel: `+380${national}` };
};

export const MAIN_PHONE: Phone = { display: "+38 (044) 490 90 80", tel: "+380444909080" };
export const MAIN_PHONE_SHORT = "044 490 90 80";
export const BOT = { name: "Telegram-бот «Online-Допомога»", href: "https://t.me/inventor_help_bot" };
export const CHANNEL = { name: "Telegram-канал", href: "https://t.me/stem_inventor_kyiv" };

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/stem_inventor_kyiv" },
  { name: "TikTok", href: "https://www.tiktok.com/@stem_inventor_kyiv" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCwYXUHUNyjOcmlm2EQjmuCw" },
  { name: "Facebook", href: "https://www.facebook.com/KyivInventor" },
];

const kyivAddresses = [
  "вул. Старонаводницька, 4в",
  "вул. Олександри Екстер, 3",
  "вул. Б. Гмирі, 6",
  "вул. Микільсько-Слобідська, 1А",
  "Дніпровська набережна, 25А",
  "просп. В. Івасюка, 10а к. 8",
  "просп. В. Івасюка, 21/38",
  "вул. Златоустівська, 55",
  "вул. Олександрівська, 1 (м. Нивки)",
  "вул. Василя Липківського, 33а",
];

// Порядок: Київ, область, далі за абеткою (ux/demo-home.md §7). Запоріжжя та Чернівці не показуємо (адрес немає).
export const cities: City[] = [
  {
    id: "kyiv",
    name: "Київ",
    inName: "у Києві",
    schools: kyivAddresses.map((address) =>
      address.includes("Микільсько-Слобідська")
        ? { address, phones: [p("(073) 418 74 97")] }
        : { address, phones: [] },
    ),
  },
  { id: "brovary", name: "Бровари", inName: "у Броварах", schools: [{ address: "Київська, 245", phones: [p("(095) 567 50 50"), p("(098) 567 50 50"), p("(073) 567 50 50")] }] },
  { id: "bucha", name: "Буча", inName: "у Бучі", schools: [{ address: "Кожедуба, 3", phones: [p("(068) 232 30 30"), p("(093) 232 30 30"), p("(050) 232 30 30")] }] },
  { id: "vyshhorod", name: "Вишгород", inName: "у Вишгороді", schools: [{ address: "просп. Шевченка, 6б", phones: [p("(095) 575 30 30"), p("(098) 575 30 30"), p("(073) 575 30 30")] }] },
  { id: "vyshneve", name: "Вишневе", inName: "у Вишневому", schools: [{ address: "Святошинська, 27Б/70", phones: [p("(067) 473 50 50")] }] },
  { id: "borshchahivka", name: "Софіївська Борщагівка", inName: "у Софіївській Борщагівці", schools: [{ address: "Сонячна, 5", phones: [p("(050) 130 35 35"), p("(068) 130 35 35")] }] },
  {
    id: "vinnytsia", name: "Вінниця", inName: "у Вінниці",
    schools: [
      { address: "І. Бойка, 30", phones: [p("(068) 553 00 48"), p("(063) 306 46 41")] },
      { address: "Замостянська, 20А", phones: [p("(067) 435 57 55"), p("(063) 239 27 28")] },
    ],
  },
  {
    id: "dnipro", name: "Дніпро", inName: "у Дніпрі",
    schools: [
      { address: "просп. Яворницького, 67А", phones: [p("(067) 360 36 06")] },
      { address: "просп. Героїв, 30д", phones: [] },
    ],
  },
  {
    id: "if", name: "Івано-Франківськ", inName: "в Івано-Франківську",
    schools: [{ address: "Василіянок, 1", phones: [p("(099) 944 30 64"), p("(068) 944 38 74")] }],
    extra: { label: "Instagram школи в Івано-Франківську", href: "https://www.instagram.com/stem_inventor_if/" },
  },
  { id: "lutsk", name: "Луцьк", inName: "у Луцьку", schools: [{ address: "Клима Савури, 21А", phones: [p("(098) 538 30 58"), p("(066) 538 30 58"), p("(099) 036 42 59")] }] },
  {
    id: "lviv", name: "Львів", inName: "у Львові",
    schools: [
      { address: "просп. Чорновола, 67г", phones: [p("(067) 673 06 03"), p("(097) 827 52 16")] },
      { address: "просп. Червоної Калини, 62а", phones: [p("(093) 638 64 11"), p("(067) 675 53 05")] },
      { address: "Кульпарківська, 93", phones: [p("(068) 614 56 71")] },
    ],
  },
  { id: "odesa", name: "Одеса", inName: "в Одесі", schools: [{ address: "Невського, 82", phones: [p("(067) 352 48 48")] }] },
  { id: "rivne", name: "Рівне", inName: "у Рівному", schools: [{ address: "Буковинська, 6в", phones: [p("(098) 234 04 04"), p("(050) 234 04 04")] }] },
  {
    id: "kharkiv", name: "Харків", inName: "у Харкові",
    schools: [
      { address: "просп. Аерокосмічний, 43", phones: [p("(067) 623 90 90")] },
      { address: "Валентинівська, 23Є", phones: [p("(067) 371 90 90")] },
      { address: "просп. Науки, 45/3", phones: [p("(067) 448 29 29")] },
    ],
  },
];

/** Номер, який стоїть на головній кнопці міста. */
export function cityPrimaryPhone(city: City): Phone {
  if (city.id === "kyiv") return MAIN_PHONE;
  return city.schools.find((s) => s.phones.length)?.phones[0] ?? MAIN_PHONE;
}

/** Телефони філій для футера (company.contacts.phones). */
export const footerPhones: { city: string; phones: Phone[] }[] = [
  { city: "Бровари", phones: [p("(095) 567 50 50"), p("(098) 567 50 50"), p("(073) 567 50 50")] },
  { city: "Буча", phones: [p("(068) 232 30 30"), p("(093) 232 30 30"), p("(050) 232 30 30")] },
  { city: "Вишгород", phones: [p("(095) 575 30 30"), p("(098) 575 30 30"), p("(073) 575 30 30")] },
  { city: "Вишневе", phones: [p("(067) 473 50 50")] },
];

export const schoolCount = (city: City) => city.schools.length;

/** «1 адреса», «3 адреси», «10 адрес» */
export function addressesWord(n: number): string {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} адреса`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} адреси`;
  return `${n} адрес`;
}
