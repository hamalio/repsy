const pages = {
  home: {
    greeting: "Hi, {{name}}!",
    program: "Program",
    noTopics: "No topics yet",
    noTopicsText: "You'll see them here as soon as they're added",
    loadTopicsError: "Could not load topics",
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
    loadError: "Could not load the topic",
  },
  theory: {
    label: "Theory",
  },
  practice: {
    correct: "Correct",
    wrong: "Wrong",
    next: "Next",
    finished: "Practice complete",
    again: "Go again",
    toTopic: "Back to topic",
    empty: {
      title: "No exercises yet",
      text: "Practice for this topic is on the way. Check back a bit later.",
    },
    loadError: "Could not load the questions",
    answerError: "Could not check the answer, try again",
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
    theory: "Theory",
    addTheory: "+ Add theory",
    newTheory: "New theory",
    theoryModes: {
      edit: "Edit",
      preview: "Preview",
    },
    theoryTools: {
      heading: "Heading",
      example: "Example",
      step: "Step",
      highlight: "Highlight",
    },
    theoryHint: "## heading · - example · 1. step · **word** — yellow",
    theoryPlaceholder: `An article goes before a noun and tells what it is about.

## a / an — one of many

- I saw **a** dog in the park.

## How to choose

1. Do you both know which one exactly? — the`,
    theoryLeaveConfirm: "Leave? The text you wrote will not be saved",
    theoryEmpty: "Nothing here yet",
    theorySaveSoon: "Saving theory — coming soon",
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
