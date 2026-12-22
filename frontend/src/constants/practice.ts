import { PracticeQuestion } from "@/types/questions"

const ARTICLE_OPTIONS = ["a", "an", "the", "—"]

// TODO: take the questions from the API
export const PRACTICE: Record<string, PracticeQuestion[]> = {
    "articles": [
        {
            template: "I saw [[1]] elephant at the zoo.",
            options: ARTICLE_OPTIONS,
            answer: "an",
            explanation: "Згадуємо вперше, одна тварина. Перед голосним звуком — an.",
        },
        {
            template: "Could you close [[1]] door, please?",
            options: ARTICLE_OPTIONS,
            answer: "the",
            explanation: "Обидва співрозмовники знають, про які двері йдеться.",
        },
        {
            template: "I've never had [[1]] dog.",
            options: ARTICLE_OPTIONS,
            answer: "a",
            explanation: "Будь-який собака, не конкретний. Перед приголосним звуком — a.",
        },
        {
            template: "I don't drink [[1]] coffee at night.",
            options: ARTICLE_OPTIONS,
            answer: "—",
            explanation: "Кава загалом, незлічуваний іменник, тому без артикля.",
        },
        {
            template: "Look at [[1]] moon! It's so bright tonight.",
            options: ARTICLE_OPTIONS,
            answer: "the",
            explanation: "Місяць на небі єдиний у своєму роді.",
        },
        {
            template: "My sister is [[1]] engineer.",
            options: ARTICLE_OPTIONS,
            answer: "an",
            explanation: "Кажемо, ким хтось є. Перед голосним звуком — an.",
        },
        {
            template: "My grandparents live in [[1]] Lviv.",
            options: ARTICLE_OPTIONS,
            answer: "—",
            explanation: "Назви міст вживаємо без артикля.",
        },
        {
            template: "There is [[1]] cat on the roof.",
            options: ARTICLE_OPTIONS,
            answer: "a",
            explanation: "Після there is згадуємо щось уперше, тому артикль неозначений.",
        },
        {
            template: "I bought a book and a pen, but [[1]] pen doesn't work.",
            options: ARTICLE_OPTIONS,
            answer: "the",
            explanation: "Ручку вже згадали, тож зрозуміло, про яку йдеться.",
        },
        {
            template: "We waited for [[1]] hour.",
            options: ARTICLE_OPTIONS,
            answer: "an",
            explanation: "У слові hour літера h не вимовляється, тому перший звук голосний.",
        },
        {
            template: "He studies at [[1]] university in Poland.",
            options: ARTICLE_OPTIONS,
            answer: "a",
            explanation: "Один з багатьох університетів. Слово починається з приголосного звука [j].",
        },
        {
            template: "My parents love [[1]] music.",
            options: ARTICLE_OPTIONS,
            answer: "—",
            explanation: "Музика загалом, незлічуваний іменник, тому без артикля.",
        },
        {
            template: "He is [[1]] honest man.",
            options: ARTICLE_OPTIONS,
            answer: "an",
            explanation: "У слові honest літера h не вимовляється, тому перший звук голосний.",
        },
        {
            template: "She is afraid of [[1]] spiders.",
            options: ARTICLE_OPTIONS,
            answer: "—",
            explanation: "Павуки загалом, а не конкретні. Множина без артикля.",
        },
        {
            template: "This is [[1]] best pizza I've ever had.",
            options: ARTICLE_OPTIONS,
            answer: "the",
            explanation: "Перед найвищим ступенем порівняння — the.",
        },
        {
            template: "She bought [[1]] one-way ticket to Rome.",
            options: ARTICLE_OPTIONS,
            answer: "a",
            explanation: "Один квиток з багатьох. Слово one починається з приголосного звука [w].",
        },
    ],
}
