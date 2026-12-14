
// ЗАДАЧА 1. Карточка фильма

type Genre = "драма" | "комедия" | "фантастика";

interface Person {
  name: string;
  country: string;
}

interface Movie {
  readonly id: number;
  title: string;
  year: number;
  genres: Genre[];
  director?: Person;
}

function describeMovie(movie: Movie): string {
  const directorName = movie.director?.name ?? "неизвестен";

  return `${movie.title} (${movie.year}), режиссёр: ${directorName}`;
}

const dune: Movie = {
  id: 1,
  title: "Дюна",
  year: 2021,
  genres: ["фантастика", "драма"],
  director: {
    name: "Дени Вильнёв",
    country: "Канада"
  }
};

const chronicle: Movie = {
  id: 2,
  title: "Хроника",
  year: 1960,
  genres: []
};

console.log(describeMovie(dune));
console.log(describeMovie(chronicle));

// Проверки TypeScript:
// dune.id = 10; // Ошибка: id имеет readonly
// dune.genres.push("мюзикл"); // Ошибка: жанр не входит в Genre
// const invalidDirector: Person = { name: "Игорь" };
// Ошибка: отсутствует обязательное свойство country


// ЗАДАЧА 3. Почему так?

interface Badge {
  text: string;
  color?: string;
}

function renderBadge(badge: Badge): string {
  return `[${badge.text}] ${badge.color ?? "серый"}`;
}

// 1. TypeScript выдаст ошибку.
// В Badge есть color, но нет colour.
// renderBadge({ text: "NEW", colour: "red" });

// 2. Ошибки нет, потому что объект сначала сохранён в переменной.
// TypeScript допускает здесь лишнее свойство colour.
// Но функция не найдёт color и подставит "серый".
const sale = { text: "SALE", colour: "red" };
console.log(renderBadge(sale)); // [SALE] серый

// 3. Если сразу указать тип Badge,
// TypeScript обнаружит опечатку при создании объекта.
// const saleChecked: Badge = { text: "SALE", colour: "red" };
