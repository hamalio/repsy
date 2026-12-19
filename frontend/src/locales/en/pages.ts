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
    kinds: {
      input: "Typing",
      choice: "Multiple choice",
    },
    topicTitle: "Title ({{language}})",
    create: "Create",
    questions: "Questions",
    noQuestions: "No questions yet",
    newQuestion: "New question",
    purposes: {
      practice: "Practice",
      test: "Test",
    },
    testKindHint: "The first type added becomes the test's type",
    testKindLocked: "This topic's test type: {{kind}}",
    inputSoon: "Creating typing questions — coming soon",
    template: "Sentence",
    templateHint: "Blank — the ___ button or underscores",
    options: "Options",
    optionsHint: "✓ — the correct option",
    defaultOptionsHint: "The topic's default options. ✓ — the correct one",
    explanation: "Explanation",
    defaultOptions: "Default options",
    addDefaultOptions: "+ Add a set",
    defaultOptionsCreateHint: "New choice questions of this topic get them right away. The set cannot be changed later",
    errors: {
      loadTopics: "Could not load topics",
      slugTaken: "A topic with this slug already exists",
      forbidden: "Access denied",
      invalid: "Check that all fields are filled in correctly",
      unknown: "Could not create the topic",
      loadQuestions: "Could not load questions",
      topicNotFound: "Topic not found",
      invalidQuestion: "Check the fields: one blank, at least two options, an explanation",
      createQuestion: "Could not create the question",
      defaultOptionsExist: "The topic already has a default set",
      invalidOptions: "At least two non-empty options are required",
      createOptions: "Could not create the set",
    },
  },
  notFound: {
    title: "Page not found",
    text: "Looks like this page doesn't exist.",
  },
}

export default pages
