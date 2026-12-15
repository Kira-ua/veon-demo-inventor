// Каталог офлайн-курсів INVENTOR. Назви та вік/клас — як у клієнта (audit/screens/kursy-mobile-s01…s05.png,
// audit/pages/site-data.md, veon/client.json → company.products_services[0]).
// Позиція на шкалі 1–16: роки — як є; класи — за нормою «1 клас = 6–7 років» (concept.md §8.1). Підпис — точний, як у клієнта.

export type GroupId = "1-6" | "6-10" | "10-16";
export type Interest = "build" | "robots" | "games" | "code" | "science";

export interface Course {
  name: string;
  label: string; // підпис віку/класу як у клієнта
  from: number; // вік на шкалі, роки
  to: number;
  group: GroupId;
  interest: Interest;
}

export const SCALE_MIN = 1;
export const SCALE_MAX = 16;

export interface Group {
  id: GroupId;
  title: string;
  note: string;
  short: string;
  num: string;
  from: number;
  to: number;
  tone: "a" | "b" | "c";
}

export const groups: Group[] = [
  { id: "1-6", title: "1–6 років", num: "1–6", note: "малюки та дошкільнята", short: "дошкільнята", from: 1, to: 6, tone: "a" },
  { id: "6-10", title: "6–10 років", num: "6–10", note: "1–4 клас", short: "1–4 клас", from: 6, to: 10, tone: "b" },
  { id: "10-16", title: "10–16 років", num: "10–16", note: "5–11 клас", short: "5–11 клас", from: 10, to: 16, tone: "c" },
];

export const interests: { id: Interest; title: string }[] = [
  { id: "build", title: "Конструюємо та досліджуємо" },
  { id: "robots", title: "Роботи" },
  { id: "games", title: "Minecraft та ігри" },
  { id: "code", title: "Програмування" },
  { id: "science", title: "Точні науки" },
];

/** клас → роки на шкалі (1 клас = 6–7 років) */
const k = (fromClass: number, toClass: number): [number, number] => [fromClass + 5, Math.min(toClass + 6, SCALE_MAX)];

const c = (name: string, label: string, [from, to]: [number, number], group: GroupId, interest: Interest): Course => ({ name, label, from, to, group, interest });

export const courses: Course[] = [
  // 1–6 років (JUNIOR)
  c("LEGO Старт", "1–2 роки", [1, 2], "1-6", "build"),
  c("Перші відкриття", "2–3 роки", [2, 3], "1-6", "build"),
  c("Майстерня цеглинок", "3–4 роки", [3, 4], "1-6", "build"),
  c("Наука про світ", "4–5 років", [4, 5], "1-6", "build"),
  c("Цікава інженерія", "5–6 років", [5, 6], "1-6", "build"),
  c("STEM-садок", "4–6 років", [4, 6], "1-6", "build"),
  c("Механавтика", "5,5–7 років", [5.5, 7], "1-6", "robots"),
  c("Початкова механіка", "5,5–7 років", [5.5, 7], "1-6", "robots"),
  c("Програмування та англійська мова. 1 рівень", "4–5 років", [4, 5], "1-6", "code"),
  c("Програмування та англійська мова. 2 рівень", "5,5–7 років", [5.5, 7], "1-6", "code"),
  c("Підготовка до школи", "5–7 років", [5, 7], "1-6", "science"),

  // 6–10 років (MIDDLE)
  c("Архітектура. Рівень 1", "3–6 клас", k(3, 6), "6-10", "build"),
  c("Основи робототехніки", "1–2 клас", k(1, 2), "6-10", "robots"),
  c("Основи робототехніки WeDo", "у групі 6–10 років", [6, 10], "6-10", "robots"),
  c("Робототехніка Scratch", "2–3 клас", k(2, 3), "6-10", "robots"),
  c("SMART-робототехніка", "2–3 клас", k(2, 3), "6-10", "robots"),
  c("Програмування зі SPIKE Prime", "3–4 клас", k(3, 4), "6-10", "robots"),
  c("Minecraft майстерня", "1–2 клас", k(1, 2), "6-10", "games"),
  c("Пізнаю світ з Minecraft Education", "2–3 клас", k(2, 3), "6-10", "games"),
  c("Програмування з Minecraft Education", "3–4 клас", k(3, 4), "6-10", "games"),
  c("Створення ігор", "3+ клас", [8, 10], "6-10", "games"),
  c("Кіберспорт та програмування з Minecraft Education", "4–5 клас", k(4, 5), "6-10", "games"),
  c("Програмування Scratch", "1–3 клас", k(1, 3), "6-10", "code"),
  c("Компʼютерна грамотність", "2 клас", k(2, 2), "6-10", "code"),
  c("Computer Science & AI", "2–5 клас", k(2, 5), "6-10", "code"),
  c("Математика", "1–2 клас", k(1, 2), "6-10", "science"),
  c("Science", "4–5 клас", k(4, 5), "6-10", "science"),
  c("Фізика. Легко про складне", "7–8 клас", k(7, 8), "6-10", "science"),

  // 10–16 років (SENIOR)
  c("Робототехніка Mindstorms", "5–11 класи", k(5, 11), "10-16", "robots"),
  c("Експерименти з робототехнікою", "10+ років", [10, 16], "10-16", "robots"),
  c("Робототехніка SPIKE з Python", "4–8 клас", k(4, 8), "10-16", "robots"),
  c("DEVELOPER. Розробка ігор", "6–11 класи", k(6, 11), "10-16", "games"),
  c("GameDev. Adventure", "у групі 10–16 років", [10, 16], "10-16", "games"),
  c("DEVELOPER. Web-програмування", "6–11 класи", k(6, 11), "10-16", "code"),
];

/** частка шкали 0…1 */
export const pos = (age: number): number => (age - SCALE_MIN) / (SCALE_MAX - SCALE_MIN);

/** Розкладає курси по «рядах цеглинок» (жадібне пакування інтервалів) для стіни на шкалі. */
export function packLanes(list: Course[]): { course: Course; lane: number }[] {
  const sorted = [...list].sort((a, b) => a.from - b.from || b.to - a.to);
  const laneEnds: number[] = [];
  const gap = 0.35;
  return sorted.map((course) => {
    let lane = laneEnds.findIndex((end) => end + gap <= course.from);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(course.to);
    } else {
      laneEnds[lane] = course.to;
    }
    return { course, lane };
  });
}
