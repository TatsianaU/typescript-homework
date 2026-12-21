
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

interface WeatherDTO {
  city_name: string;
  temp_c: number;
  measured_at: string;
  wind_speed?: number;
}

interface Weather {
  readonly city: string;
  temperature: number;
  measuredAt: Date;
  windSpeed?: number;
}

function mapWeatherDto(dto: WeatherDTO): Weather {
  const weather: Weather = {
    city: dto.city_name,
    temperature: dto.temp_c,
    measuredAt: new Date(dto.measured_at),
  };

  if (dto.wind_speed !== undefined) {
    weather.windSpeed = dto.wind_speed;
  }

  return weather;
}

const dto: WeatherDTO = JSON.parse(
  '{"city_name":"Пермь","temp_c":-3,"measured_at":"2026-11-20T09:00:00Z","wind_speed":4}'
);

const weather = mapWeatherDto(dto);

console.log(weather);
console.log(weather.measuredAt.getFullYear());
console.log(weather.windSpeed);

const dtoWithoutWind: WeatherDTO = JSON.parse(
  '{"city_name":"Пермь","temp_c":-3,"measured_at":"2026-11-20T09:00:00Z"}'
);

const weatherWithoutWind = mapWeatherDto(dtoWithoutWind);

console.log(weatherWithoutWind);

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
