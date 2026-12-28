import type { IQuestion } from './types'
import { mockSkills } from '@/entities/skills/model/mockSkills'
import type { Specialization } from '@/entities/specializations/model/types'

const specialization: Specialization = {
  id: 1,
  title: 'Frontend',
  description: 'Frontend-разработка',
  imageSrc: '',
  createdAt: '',
  updatedAt: '',
  createdBy: { id: 'mock', username: 'mock' },
}

const entries = [
  [
    'Что такое замыкание в JavaScript?',
    'Замыкание — функция вместе с лексическим окружением, в котором она была создана. Вложенная функция сохраняет доступ к переменным внешней функции даже после её завершения. Это полезно для инкапсуляции состояния и фабрик функций.',
    'function createCounter() {\n  let count = 0\n  return () => ++count\n}\nconst next = createCounter()\nnext()',
    'замыкание, область видимости',
  ],
  [
    'Чем отличаются var, let и const?',
    '`var` имеет функциональную область видимости и допускает повторное объявление. `let` и `const` ограничены блоком и находятся во временной мёртвой зоне до объявления. `const` запрещает переназначить переменную, но не делает вложенные объекты неизменяемыми.',
    'const user = { name: "Ada" }\nuser.name = "Grace"',
    'переменные, область видимости',
  ],
  [
    'Как работает Event Loop?',
    'JavaScript выполняет синхронный стек вызовов, а асинхронные задачи попадают в очереди. После освобождения стека движок выполняет микрозадачи до следующей макрозадачи. Поэтому обработчики Promise обычно выполняются раньше таймеров.',
    'console.log("A")\nsetTimeout(() => console.log("B"))\nPromise.resolve().then(() => console.log("C"))\nconsole.log("D")',
    'event loop, асинхронность',
  ],
  [
    'Что такое Promise и как обрабатывать ошибки?',
    'Promise представляет будущий результат асинхронной операции и может быть pending, fulfilled или rejected. Цепочка `then` передаёт значения дальше, а `catch` перехватывает отказ. В `async` функциях те же ошибки удобно обрабатывать через `try/catch`.',
    'async function loadUser(id: number) {\n  try {\n    const response = await fetch(`/api/users/${id}`)\n    if (!response.ok) throw new Error("Request failed")\n    return await response.json()\n  } catch (error) {\n    console.error(error)\n    throw error\n  }\n}',
    'promise, асинхронность',
  ],
  [
    'Что такое прототипное наследование?',
    'Объекты JavaScript могут делегировать поиск свойств другому объекту через прототип. Если свойства нет на самом объекте, поиск идёт по цепочке прототипов. Классы предоставляют синтаксис над этой моделью.',
    'const base = { greet() { return "Привет" } }\nconst user = Object.create(base)\nuser.greet()',
    'прототип, объекты',
  ],
  [
    'Чем отличаются == и ===?',
    '`==` сравнивает значения после неявного приведения типов, что может давать неожиданные результаты. `===` требует совпадения и типа, и значения, поэтому обычно предпочтительнее. Исключения стоит применять осознанно и явно.',
    '0 == false\n0 === false\nnull === undefined',
    'типы, сравнение',
  ],
  [
    'Для чего нужны методы map, filter и reduce?',
    '`map` преобразует каждый элемент и возвращает массив той же длины. `filter` оставляет элементы, прошедшие условие. `reduce` сводит коллекцию к одному значению, например сумме или индексу.',
    'const scores = [2, 4, 6]\nconst doubled = scores.map((score) => score * 2)\nconst large = scores.filter((score) => score > 3)\nconst total = scores.reduce((sum, score) => sum + score, 0)',
    'массивы, функциональное программирование',
  ],
  [
    'Как работает this в JavaScript?',
    'Значение `this` зависит от способа вызова функции. Вызов `object.method()` связывает его с объектом слева от точки; обычная функция получает контекст согласно режиму выполнения. Стрелочная функция собственного `this` не создаёт и берёт его из внешней области.',
    'const user = {\n  name: "Ada",\n  say() { return this.name },\n}\nuser.say()',
    'this, функции',
  ],
  [
    'Что такое TypeScript и зачем он нужен?',
    'TypeScript добавляет статическую проверку типов и инструменты разработчика поверх JavaScript. Типы помогают обнаруживать несоответствия до запуска и документировать контракты. После компиляции типы удаляются, а в браузере выполняется JavaScript.',
    'type User = { id: number; name: string }\nfunction greeting(user: User): string {\n  return `Привет, ${user.name}`\n}',
    'typescript, типы',
  ],
  [
    'Чем interface отличается от type в TypeScript?',
    'Оба способа описывают форму данных и часто взаимозаменяемы. Интерфейс поддерживает декларативное объединение одноимённых объявлений, а псевдоним типа позволяет объединения, пересечения, кортежи и примитивы. Выбор зависит от нужной композиции и соглашений проекта.',
    'interface User { id: number }\ntype Admin = User & { role: "admin" }\ntype Result = "ok" | "error"',
    'typescript, interface, type',
  ],
  [
    'Что такое дженерики в TypeScript?',
    'Дженерик позволяет описать функцию или тип, параметризованный типом. Он сохраняет связь между входным и выходным значением, избегая потери точности и небезопасных приведений.',
    'function first<T>(items: T[]): T | undefined {\n  return items[0]\n}\nconst name = first(["Ada", "Grace"])',
    'typescript, generics',
  ],
  [
    'Как устроен жизненный цикл компонента React?',
    'React вызывает функцию компонента для построения дерева интерфейса, затем согласует изменения и применяет их к DOM. Эффекты запускаются после фиксации обновления и очищаются перед повторным запуском или удалением компонента. Состояние и пропсы определяют результат рендера.',
    'function Clock() {\n  const [time, setTime] = useState(() => Date.now())\n  useEffect(() => {\n    const id = setInterval(() => setTime(Date.now()), 1000)\n    return () => clearInterval(id)\n  }, [])\n  return <time>{new Date(time).toLocaleTimeString()}</time>\n}',
    'react, lifecycle, hooks',
  ],
  [
    'Зачем нужны ключи в списках React?',
    'Ключ помогает React сопоставлять элементы между рендерами, когда список меняется. Стабильный уникальный идентификатор позволяет сохранить корректное состояние узлов при вставке и перестановке. Индекс может вызвать ошибки, если порядок или состав списка меняются.',
    'items.map((item) => (\n  <QuestionCard key={item.id} question={item} />\n))',
    'react, списки, key',
  ],
  [
    'Как работают useMemo и useCallback?',
    '`useMemo` сохраняет результат вычисления между рендерами, а `useCallback` — ссылку на функцию. Оба хука сравнивают зависимости и полезны, когда стабильная ссылка предотвращает заметную повторную работу. Они не нужны для каждого значения и сами добавляют сложность.',
    'const visible = useMemo(\n  () => items.filter((item) => item.active),\n  [items],\n)\nconst onSelect = useCallback((id: number) => setSelected(id), [])',
    'react, useMemo, useCallback',
  ],
  [
    'Что такое controlled-компонент в React?',
    'В controlled-компоненте значение элемента формы задаётся состоянием React, а событие изменения обновляет это состояние. Так интерфейс остаётся синхронизирован с данными приложения и его проще валидировать или сбрасывать.',
    'function Search() {\n  const [value, setValue] = useState("")\n  return <input value={value} onChange={(event) => setValue(event.target.value)} />\n}',
    'react, формы, state',
  ],
  [
    'В чём разница между Flexbox и CSS Grid?',
    'Flexbox предназначен преимущественно для размещения элементов в одном измерении: строке или колонке. Grid задаёт двумерную сетку с рядами и колонками. Их можно сочетать: сеткой строить страницу, а Flexbox — выравнивать содержимое карточки.',
    '.layout { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }\n.card { display: flex; align-items: center; gap: .75rem; }',
    'css, flexbox, grid',
  ],
  [
    'Что такое семантическая HTML-разметка?',
    'Семантические элементы выражают назначение содержимого: `main`, `nav`, `article`, `button` и другие. Они помогают вспомогательным технологиям и поисковым системам понимать структуру страницы. Нативные элементы также дают ожидаемое поведение клавиатуры.',
    '<main>\n  <article aria-labelledby="title">\n    <h1 id="title">Вопрос</h1>\n    <button type="button">Сохранить</button>\n  </article>\n</main>',
    'html, accessibility',
  ],
  [
    'Что такое CORS и как браузер его применяет?',
    'CORS — механизм браузера, который ограничивает чтение ответов с другого источника. Сервер разрешает доступ заголовками `Access-Control-Allow-Origin`; для некоторых запросов браузер сначала отправляет preflight OPTIONS. CORS не заменяет авторизацию и серверную проверку прав.',
    'fetch("https://api.example.test/items", {\n  headers: { Accept: "application/json" },\n})',
    'cors, fetch, безопасность',
  ],
]

export const mockQuestions: IQuestion[] = entries.map(
  ([title, longAnswer, code, keywords], index) => ({
    id: index + 1,
    title,
    description: title,
    code,
    imageSrc: '',
    keywords: keywords.split(', '),
    longAnswer: `${longAnswer}\n\n\`\`\`tsx\n${code}\n\`\`\``,
    shortAnswer: longAnswer.split('. ')[0] + '.',
    complexity: (index % 10) + 1,
    rate: (index % 5) + 1,
    questionSkills: [mockSkills[index % mockSkills.length]],
    questionSpecializations: [specialization],
  })
)
