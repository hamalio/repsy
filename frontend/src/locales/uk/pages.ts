const pages = {
  home: {
    greeting: "Привіт, {{name}}!",
    program: "Програма",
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
  },
  theory: {
    label: "Теорія",
    howToChoose: "Як обрати",
  },
  admin: {
    title: "Адмінка",
    grammar: "Граматика",
    noTopics: "Тем ще немає",
    newTopic: "Нова тема",
    slug: "Slug",
    slugHint: "Малі латинські літери, цифри та дефіс",
    mark: "Позначка",
    testKind: "Тип перевірки",
    testKinds: {
      input: "Введення",
      choice: "Вибір варіанта",
    },
    topicTitle: "Назва ({{language}})",
    create: "Створити",
    errors: {
      loadTopics: "Не вдалося завантажити теми",
      slugTaken: "Тема з таким slug уже існує",
      forbidden: "Немає доступу",
      invalid: "Перевірте, чи всі поля заповнено правильно",
      unknown: "Не вдалося створити тему",
    },
  },
  notFound: {
    title: "Сторінку не знайдено",
    text: "Схоже, такої сторінки не існує.",
  },
}

export default pages
