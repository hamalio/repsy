const pages = {
  home: {
    greeting: "Привіт, {{name}}!",
    program: "Програма",
    noTopics: "Тем ще немає",
    noTopicsText: "Щойно вони з'являться, ви побачите їх тут",
    loadTopicsError: "Не вдалося завантажити теми",
  },
  topic: {
    theory: {
      title: "Теорія",
      text: "Правила й приклади",
    },
    training: {
      title: "Тренування",
      text: "Без оцінок, пояснення одразу",
    },
    check: {
      title: "Перевірка",
      text: "10 повторень, пояснення в кінці",
    },
    soon: "скоро",
    loadError: "Не вдалося завантажити тему",
  },
  theory: {
    label: "Теорія",
  },
  practice: {
    correct: "Правильно",
    wrong: "Неправильно",
    next: "Далі",
    finished: "Тренування завершено",
    again: "Ще раз",
    toTopic: "До теми",
    empty: {
      title: "Вправ поки немає",
      text: "Тренування для цієї теми ще готується. Загляни трохи згодом.",
    },
    loadError: "Не вдалося завантажити питання",
    answerError: "Не вдалося перевірити відповідь, спробуй ще раз",
  },
  admin: {
    title: "Адмінка",
    grammar: "Граматика",
    noTopics: "Тем ще немає",
    newTopic: "Нова тема",
    slug: "Slug",
    slugHint: "Малі латинські літери, цифри та дефіс",
    mark: "Позначка",
    kinds: {
      input: "Введення",
      choice: "Вибір варіанта",
    },
    topicTitle: "Назва ({{language}})",
    create: "Створити",
    questions: "Питання",
    noQuestions: "Питань ще немає",
    newQuestion: "Нове питання",
    purposes: {
      practice: "Тренування",
      test: "Перевірка",
    },
    testKindHint: "Перший доданий тип закріпиться за перевіркою",
    testKindLocked: "Тип перевірки цієї теми: {{kind}}",
    inputSoon: "Створення питань з введенням — скоро",
    template: "Речення",
    templateHint: "Пропуск — кнопка ___ або підкреслення",
    options: "Варіанти",
    optionsHint: "✓ — правильний варіант",
    defaultOptionsHint: "Варіанти теми за замовчуванням. ✓ — правильний",
    explanation: "Пояснення",
    defaultOptions: "Варіанти за замовчуванням",
    addDefaultOptions: "+ Додати набір",
    defaultOptionsCreateHint: "Їх одразу отримають нові питання з вибором у цій темі. Змінити набір потім не можна",
    theory: "Теорія",
    addTheory: "+ Додати теорію",
    newTheory: "Нова теорія",
    theoryModes: {
      edit: "Редагування",
      preview: "Перегляд",
    },
    theoryTools: {
      heading: "Заголовок",
      example: "Приклад",
      step: "Крок",
      highlight: "Виділити",
    },
    theoryHint: "## заголовок · - приклад · 1. крок · **слово** — жовтим",
    theoryPlaceholder: `Артикль стоїть перед іменником і підказує, про що мова.

## a / an — одне з багатьох

- I saw **a** dog in the park.

## Як обрати

1. Обидва знаєте, про що саме мова? — the`,
    theoryLeaveConfirm: "Вийти? Написаний текст не збережеться",
    theoryEmpty: "Поки порожньо",
    theorySaveSoon: "Збереження теорії — скоро",
    errors: {
      loadTopics: "Не вдалося завантажити теми",
      slugTaken: "Тема з таким slug уже існує",
      forbidden: "Немає доступу",
      invalid: "Перевірте, чи всі поля заповнено правильно",
      unknown: "Не вдалося створити тему",
      loadQuestions: "Не вдалося завантажити питання",
      topicNotFound: "Тему не знайдено",
      invalidQuestion: "Перевірте поля: один пропуск, щонайменше два варіанти, пояснення",
      createQuestion: "Не вдалося створити питання",
      defaultOptionsExist: "У теми вже є набір за замовчуванням",
      invalidOptions: "Потрібно щонайменше два непорожні варіанти",
      createOptions: "Не вдалося створити набір",
    },
  },
  notFound: {
    title: "Сторінку не знайдено",
    text: "Схоже, такої сторінки не існує.",
  },
}

export default pages
