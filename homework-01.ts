const dailyGoal = 10000;
const userName = "Ольга";

let bestDay: string | null = null;
const stepsByDay: number[] = [];

function addSteps(steps: number) {
  stepsByDay.push(steps);
}

function goalProgress(steps: number, goal: number) {
  return Math.round((steps / goal) * 100) + "%";
}

addSteps(8200);
addSteps(12000);

bestDay = "суббота";

console.log(userName, bestDay, stepsByDay);
console.log(goalProgress(12000, dailyGoal));

type Channel = "email" | "push" | "sms";

function notify(channel: Channel, text: string, urgent?: boolean) {
  const upperChannel = channel.toUpperCase();

  if (urgent === true) {
    return `СРОЧНО [${upperChannel}] ${text}`;
  }

  return `[${upperChannel}] ${text}`;
}

console.log(notify("sms", "Код: 4821"));
console.log(notify("push", "Скидка 20%", true));

// let preferred = "push" не компилируется: preferred получает тип string,
// а notify() ожидает Channel. Тип string шире, чем "email" | "push" | "sms".

// Способ 1: const сохраняет литеральный тип "push", а он входит в Channel.
const preferred1 = "push";
console.log(notify(preferred1, "Ваш заказ в пути"));

// Способ 2: явная аннотация Channel сразу ограничивает значение переменной.
let preferred2: Channel = "push";
console.log(notify(preferred2, "Ваш заказ в пути"));

// Задание 3. Что даёт strict.
//
// В этом файле две заготовки с ошибками:
// 1. У параметра text нет типа
// 2. В переменную title типа string записывается null.
//
// Со строгим режимом TypeScript показывает две ошибки. Параметр text получает неявный тип any (Parameter 'text' implicitly has an 'any' type).
//
// null нельзя записать в переменную типа string (Type 'null' is not assignable to type 'string').
//
// С флагом --strict false обе ошибки исчезают, так как проверка перестаёт их замечать.
//
// Запуск node strict-test.ts всё равно падает. title равен null, поэтому title.length даёт TypeError: Cannot read properties of null.
//
// Строгий режим поймал бы это до запуска и запретил бы присваивание null переменной типа string. Выключенный strict оставляет ту же ошибку в программе, которая проявляется уже при выполнении.
//
// После проверки этот файл нужно удалить. Иначе он мешает команде npx tsc --noEmit.
