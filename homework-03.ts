// Задача 1. Шаги рецепта

type StepHandler = (
  step: string,
  stepNumber: number,
  total: number
) => void;

const pancakes = [
  "Смешать муку и молоко",
  "Добавить яйца",
  "Жарить 2 минуты"
];

function cook(steps: string[], onStep: StepHandler): void {
  steps.forEach((step, index) => {
    onStep(step, index + 1, steps.length);
  });
}

cook(pancakes, (step, stepNumber, total) => {
  console.log(`${stepNumber}/${total}: ${step}`);
});

cook(pancakes, (step) => {
  console.log(step);
});

cook(pancakes, (step, stepNumber) => {
  console.log(`${stepNumber}: ${step}`);
});

// Задача 2. Журнал оценок

function average(marks: [number, ...number[]]): number {
  return marks.reduce((sum, mark) => sum + mark, 0) / marks.length;
}

function isNonEmpty(
  marks: number[]
): marks is [number, ...number[]] {
  return marks.length > 0;
}

function printAverage(student: string, marks: number[]): void {
  if (isNonEmpty(marks)) {
    const result = average(marks);
    console.log(`${student}: ${result}`);
  } else {
    console.log(`${student}: оценок пока нет`);
  }
}

printAverage("Миша", [5, 4, 3]);
printAverage("Даша", []);

// Задача 3. Парковка: перегрузки или union

const parkedCars = ["А123ВС", "К777ММ", "О001ОО"];
const totalPlaces = 10;

function parking(mode: "free"): number;
function parking(mode: "cars"): string[];

function parking(mode: "free" | "cars"): number | string[] {
  if (mode === "free") {
    return totalPlaces - parkedCars.length;
  }

  return parkedCars;
}

function formatPlace(place: number | string): string {
  return `Место №${place}`;
}

console.log(parking("free").toFixed(0));
console.log(parking("cars").join(", "));
console.log(formatPlace(7));
console.log(formatPlace("7"));

// Overloads нужны, потому что parking возвращает разные типы данных в зависимости от запроса
// Для formatPlace достаточно Union, потому что результат всегда string
