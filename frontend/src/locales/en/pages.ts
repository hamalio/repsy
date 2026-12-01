const pages = {
  home: {
    greeting: "Hi, {{name}}!",
    program: "Program",
  },
  topic: {
    theory: {
      title: "Theory",
      text: "Rules and examples",
    },
    training: {
      title: "Practice",
      text: "No scoring, explanations right away",
    },
    check: {
      title: "Test",
      text: "10 questions, explanations at the end",
    },
    soon: "soon",
  },
  theory: {
    label: "Theory",
    howToChoose: "How to choose",
  },
  admin: {
    title: "Admin panel",
    grammar: "Grammar",
    noTopics: "No topics yet",
    newTopic: "New topic",
    slug: "Slug",
    slugHint: "Lowercase Latin letters, digits and hyphens",
    mark: "Mark",
    testKind: "Test type",
    testKinds: {
      input: "Typing",
      choice: "Multiple choice",
    },
    topicTitle: "Title ({{language}})",
    create: "Create",
    errors: {
      loadTopics: "Could not load topics",
      slugTaken: "A topic with this slug already exists",
      forbidden: "Access denied",
      invalid: "Check that all fields are filled in correctly",
      unknown: "Could not create the topic",
    },
  },
  notFound: {
    title: "Page not found",
    text: "Looks like this page doesn't exist.",
  },
}

export default pages
